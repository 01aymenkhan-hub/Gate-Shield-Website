import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { NextRequest, NextResponse } from 'next/server';
import sharp from 'sharp';
import { verifyBlogApiToken } from '@/lib/blogApiAuth';
import { getCmsUploadsDir, sanitizeSlug } from '@/lib/cmsPaths';

export const runtime = 'nodejs';

const MAX_UPLOAD_BYTES = 12 * 1024 * 1024; // 12 MB
const ALLOWED_FORMATS = new Set(['jpeg', 'png', 'webp', 'gif', 'avif']);

function resolvePublicOrigin(request: NextRequest): string {
  const proto =
    request.headers.get('x-forwarded-proto')?.split(',')[0]?.trim() ||
    request.nextUrl.protocol.replace(/:$/, '') ||
    'https';
  const host =
    request.headers.get('x-forwarded-host')?.split(',')[0]?.trim() ||
    request.headers.get('host')?.trim();

  if (!host) return 'https://gateshield.pro';
  return `${proto}://${host}`;
}

/**
 * POST /api/v1/upload
 * Token-authenticated image upload endpoint for Claude Code.
 * Supports:
 *   1. Preferred: `multipart/form-data` with field `file`
 *   2. Fallback: `application/json` with `{ "base64": "...", "filename": "optional.png" }`
 */
export async function POST(request: NextRequest) {
  const authError = verifyBlogApiToken(request);
  if (authError) return authError;

  const contentType = (request.headers.get('content-type') || '').toLowerCase();
  let rawBuffer: Buffer | null = null;
  let originalName = 'blog-image';

  if (contentType.includes('multipart/form-data')) {
    let formData: FormData;
    try {
      formData = await request.formData();
    } catch {
      return NextResponse.json(
        { ok: false, error: 'Invalid multipart/form-data payload.' },
        { status: 400 }
      );
    }

    const file = formData.get('file');
    if (!(file instanceof File)) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Missing image file in multipart form field "file".',
        },
        { status: 400 }
      );
    }

    if (file.size <= 0 || file.size > MAX_UPLOAD_BYTES) {
      return NextResponse.json(
        { ok: false, error: 'Image size must be between 1 byte and 12 MB.' },
        { status: 400 }
      );
    }

    originalName = file.name || 'blog-image';
    rawBuffer = Buffer.from(await file.arrayBuffer());
  } else if (contentType.includes('application/json')) {
    let body: { base64?: unknown; filename?: unknown } | null = null;
    try {
      body = (await request.json()) as {
        base64?: unknown;
        filename?: unknown;
      };
    } catch {
      return NextResponse.json(
        { ok: false, error: 'Invalid JSON payload.' },
        { status: 400 }
      );
    }

    if (typeof body?.base64 !== 'string' || !body.base64.trim()) {
      return NextResponse.json(
        {
          ok: false,
          error:
            'Send multipart/form-data with field "file" (preferred), or JSON with field "base64".',
        },
        { status: 400 }
      );
    }

    const cleanedBase64 = body.base64
      .trim()
      .replace(/^data:image\/[a-zA-Z0-9.+-]+;base64,/, '');

    rawBuffer = Buffer.from(cleanedBase64, 'base64');
    if (rawBuffer.length <= 0 || rawBuffer.length > MAX_UPLOAD_BYTES) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Decoded image size must be between 1 byte and 12 MB.',
        },
        { status: 400 }
      );
    }

    if (typeof body.filename === 'string' && body.filename.trim()) {
      originalName = body.filename.trim();
    }
  } else {
    return NextResponse.json(
      {
        ok: false,
        error:
          'Unsupported Content-Type. Use multipart/form-data (preferred) with field "file", or application/json with "base64".',
      },
      { status: 415 }
    );
  }

  try {
    const metadata = await sharp(rawBuffer).metadata();
    if (!metadata.format || !ALLOWED_FORMATS.has(metadata.format)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            'Unsupported image format. Only JPG, PNG, WebP, AVIF, or GIF are allowed.',
        },
        { status: 400 }
      );
    }

    const optimized = await sharp(rawBuffer)
      .rotate()
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 84 })
      .toBuffer();

    const baseSlug =
      sanitizeSlug(path.parse(originalName).name).slice(0, 48) || 'blog-image';
    const uniqueSuffix = `${Date.now()}-${crypto.randomBytes(4).toString('hex')}`;
    const filename = `${baseSlug}-${uniqueSuffix}.webp`;

    const outPath = path.join(getCmsUploadsDir(), filename);
    await fs.writeFile(outPath, optimized);

    const imagePath = `/api/uploads/${filename}`;
    const fullUrl = `${resolvePublicOrigin(request)}${imagePath}`;

    return NextResponse.json(
      {
        ok: true,
        message: 'Image uploaded successfully.',
        path: imagePath,
        url: fullUrl,
        filename,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Failed to decode or optimize the uploaded image.' },
      { status: 400 }
    );
  }
}
