const SITE_ORIGIN = 'https://gateshield.pro';

/**
 * Normalizes `articleSchema` / `articleSchemaJson` from either a parsed JSON object/array,
 * a raw JSON string, or a pasted `<script type="application/ld+json">...</script>` snippet.
 */
export function normalizeArticleSchemaInput(
  raw: unknown
): { ok: true; json: string } | { ok: false; error: string } {
  if (raw === null || raw === undefined) {
    return { ok: true, json: '' };
  }

  if (typeof raw === 'object') {
    try {
      return { ok: true, json: JSON.stringify(raw, null, 2) };
    } catch {
      return { ok: false, error: 'Invalid Article Schema JSON object.' };
    }
  }

  if (typeof raw !== 'string') {
    return {
      ok: false,
      error: 'Article Schema must be a valid JSON object or JSON string.',
    };
  }

  let cleaned = raw.trim();
  if (!cleaned) {
    return { ok: true, json: '' };
  }

  // Strip outer <script type="application/ld+json">...</script> if pasted directly
  cleaned = cleaned
    .replace(/^\s*<script[^>]*>/i, '')
    .replace(/<\/script>\s*$/i, '')
    .trim();

  if (!cleaned) {
    return { ok: true, json: '' };
  }

  // Replace smart curly quotes if pasted from Docs/chat
  const straightQuoted = cleaned
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u00A0/g, ' ');

  try {
    const parsed = JSON.parse(straightQuoted);
    if (!parsed || typeof parsed !== 'object') {
      return {
        ok: false,
        error: 'Article Schema JSON must be an object or array.',
      };
    }
    return { ok: true, json: JSON.stringify(parsed, null, 2) };
  } catch {
    return {
      ok: false,
      error: 'Invalid JSON syntax in Article Schema. Please check quotes and commas.',
    };
  }
}

export function toAbsoluteGateShieldUrl(urlOrPath: string): string {
  const trimmed = urlOrPath.trim();
  if (!trimmed) return `${SITE_ORIGIN}/images/Home%20Page%20Banner.webp`;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  const withLeadingSlash = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return `${SITE_ORIGIN}${withLeadingSlash.replace(/ /g, '%20')}`;
}
