import fs from 'node:fs';
import path from 'node:path';

/**
 * Resolves the persistent shared directory for CMS SQLite data & uploaded images.
 * On the VPS, `LEADS_DB_PATH` points to `/opt/gateshield-website/shared/leads.db`,
 * so `getCmsSharedDir()` automatically uses `/opt/gateshield-website/shared`
 * (which is already whitelisted in systemd `ReadWritePaths` and survives releases).
 */
export function getCmsSharedDir(): string {
  const explicitDir = process.env.CMS_DATA_DIR?.trim();
  if (explicitDir) {
    return path.resolve(explicitDir);
  }

  const leadsDbPath = process.env.LEADS_DB_PATH?.trim();
  if (leadsDbPath) {
    return path.dirname(path.resolve(leadsDbPath));
  }

  return path.join(process.cwd(), 'data');
}

export function getCmsDbPath(): string {
  const explicitDb = process.env.CMS_DB_PATH?.trim();
  if (explicitDb) {
    return path.resolve(explicitDb);
  }
  return path.join(getCmsSharedDir(), 'cms.db');
}

export function getCmsUploadsDir(): string {
  const dir = path.join(getCmsSharedDir(), 'uploads');
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

export function sanitizeSlug(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/['’"]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120);
}
