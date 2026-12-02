import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { NextRequest, NextResponse } from 'next/server';
import sharp from 'sharp';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import { getCmsUploadsDir, sanitizeSlug } from '@/lib/cmsPaths';

export const runtime = 'nodejs';

const MAX_UPLOAD_BYTES = 12 * 1024 * 1024; // 12 MB
const ALLOWED_MIME = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/avif',
]);

export async function POST(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { error: 'Invalid multipart upload.' },
      { status: 400 }
    );
  }

  const file = formData.get('file');
  if (!(file instanceof File)) {
    return NextResponse.json(
      { error: 'No image file provided.' },
      { status: 400 }
    );
  }

  if (!ALLOWED_MIME.has(file.type)) {
    return NextResponse.json(
      { error: 'Only JPG, PNG, WebP, AVIF, or GIF images are supported.' },
      { status: 400 }
    );
  }

  if (file.size <= 0 || file.size > MAX_UPLOAD_BYTES) {
    return NextResponse.json(
      { error: 'Image must be smaller than 12 MB.' },
      { status: 400 }
    );
  }

  const rawBuffer = Buffer.from(await file.arrayBuffer());
  const baseName =
    sanitizeSlug(path.parse(file.name).name).slice(0, 48) || 'image';
  const uniqueSuffix = `${Date.now()}-${crypto.randomBytes(4).toString('hex')}`;
  const outFilename = `${baseName}-${uniqueSuffix}.webp`;

  try {
    const optimized = await sharp(rawBuffer)
      .rotate()
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 84 })
      .toBuffer();

    const outPath = path.join(getCmsUploadsDir(), outFilename);
    await fs.writeFile(outPath, optimized);

    return NextResponse.json({
      ok: true,
      url: `/api/uploads/${outFilename}`,
      filename: outFilename,
    });
  } catch {
    return NextResponse.json(
      { error: 'Failed to process uploaded image.' },
      { status: 400 }
    );
  }
}
