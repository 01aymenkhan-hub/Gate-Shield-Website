export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

function stripTags(html: string): string {
  return html
    .replace(/<[^>]*>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .trim();
}

function slugifyHeading(text: string, index: number): string {
  const base = text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return base ? `${base}-${index + 1}` : `section-${index + 1}`;
}

/**
 * Injects deterministic `id` attributes into `<h2>` and `<h3>` headings
 * and extracts a structured Table of Contents list.
 */
export function prepareBlogContent(rawHtml: string): {
  html: string;
  toc: TocItem[];
} {
  const toc: TocItem[] = [];
  let index = 0;

  const html = rawHtml.replace(
    /<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi,
    (_full, levelStr: string, attrs: string, inner: string) => {
      const level = Number(levelStr) === 3 ? 3 : 2;
      const plain = stripTags(inner);
      if (!plain) {
        return `<h${level}${attrs}>${inner}</h${level}>`;
      }

      const existingIdMatch = attrs.match(/\bid=["']([^"']+)["']/i);
      const id = existingIdMatch?.[1] || slugifyHeading(plain, index);
      index += 1;

      toc.push({ id, text: plain, level });

      if (existingIdMatch) {
        return `<h${level}${attrs}>${inner}</h${level}>`;
      }
      return `<h${level}${attrs} id="${id}">${inner}</h${level}>`;
    }
  );

  return { html, toc };
}

export function formatDisplayDate(dateStr: string): string {
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(parsed);
}
