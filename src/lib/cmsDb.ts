import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import type {
  BlogPost,
  BlogPostInput,
  CaseStudy,
  CaseStudyInput,
  PublishStatus,
} from '@/types/cms';
import { getCmsDbPath, sanitizeSlug } from './cmsPaths';
import { SAMPLE_BLOG_POSTS, SAMPLE_CASE_STUDIES } from './cmsSeed';

const globalForCmsDb = globalThis as unknown as {
  __gateshieldCmsDb?: { db: DatabaseSync; dbPath: string };
};

function parseJsonSafe<T>(raw: unknown, fallback: T): T {
  if (typeof raw !== 'string' || !raw.trim()) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function getDb(): DatabaseSync {
  const targetPath = getCmsDbPath();
  if (
    globalForCmsDb.__gateshieldCmsDb &&
    globalForCmsDb.__gateshieldCmsDb.dbPath === targetPath &&
    typeof globalForCmsDb.__gateshieldCmsDb.db?.prepare === 'function'
  ) {
    return globalForCmsDb.__gateshieldCmsDb.db;
  }

  if (globalForCmsDb.__gateshieldCmsDb) {
    try {
      globalForCmsDb.__gateshieldCmsDb.db.close();
    } catch {
      // ignore close error
    }
  }

  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  const db = new DatabaseSync(targetPath);

  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA busy_timeout = 5000;

    CREATE TABLE IF NOT EXISTS cms_meta (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS blog_posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      subtitle TEXT NOT NULL DEFAULT '',
      excerpt TEXT NOT NULL DEFAULT '',
      category TEXT NOT NULL DEFAULT 'General',
      cover_image TEXT NOT NULL DEFAULT '',
      cover_image_alt TEXT NOT NULL DEFAULT '',
      author_name TEXT NOT NULL DEFAULT 'GateShield Team',
      author_role TEXT NOT NULL DEFAULT '',
      author_bio TEXT NOT NULL DEFAULT '',
      read_time TEXT NOT NULL DEFAULT '5 min read',
      key_facts_json TEXT NOT NULL DEFAULT '[]',
      content_html TEXT NOT NULL DEFAULT '',
      inline_cta_title TEXT NOT NULL DEFAULT '',
      inline_cta_description TEXT NOT NULL DEFAULT '',
      faqs_json TEXT NOT NULL DEFAULT '[]',
      meta_title TEXT NOT NULL DEFAULT '',
      meta_description TEXT NOT NULL DEFAULT '',
      canonical_url TEXT NOT NULL DEFAULT '',
      robots_tag TEXT NOT NULL DEFAULT 'index, follow',
      og_title TEXT NOT NULL DEFAULT '',
      og_description TEXT NOT NULL DEFAULT '',
      og_image TEXT NOT NULL DEFAULT '',
      og_image_alt TEXT NOT NULL DEFAULT '',
      og_type TEXT NOT NULL DEFAULT 'article',
      og_url TEXT NOT NULL DEFAULT '',
      article_schema_json TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'published',
      published_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_blog_posts_status_published
      ON blog_posts (status, published_at DESC);

    CREATE TABLE IF NOT EXISTS case_studies (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      company_name TEXT NOT NULL,
      company_monogram TEXT NOT NULL DEFAULT 'GS',
      industry TEXT NOT NULL DEFAULT 'Enterprise',
      location TEXT NOT NULL DEFAULT '',
      plan_badge TEXT NOT NULL DEFAULT '',
      summary TEXT NOT NULL DEFAULT '',
      cover_image TEXT NOT NULL DEFAULT '',
      client_logo TEXT NOT NULL DEFAULT '',
      is_featured INTEGER NOT NULL DEFAULT 0,
      snapshot_json TEXT NOT NULL DEFAULT '{}',
      hero_stats_json TEXT NOT NULL DEFAULT '[]',
      context_text TEXT NOT NULL DEFAULT '',
      about_company_text TEXT NOT NULL DEFAULT '',
      challenges_intro TEXT NOT NULL DEFAULT '',
      challenges_json TEXT NOT NULL DEFAULT '[]',
      solution_text TEXT NOT NULL DEFAULT '',
      implementation_checklist_json TEXT NOT NULL DEFAULT '[]',
      transformation_rows_json TEXT NOT NULL DEFAULT '[]',
      results_intro TEXT NOT NULL DEFAULT '',
      results_json TEXT NOT NULL DEFAULT '[]',
      quote_text TEXT NOT NULL DEFAULT '',
      quote_author TEXT NOT NULL DEFAULT '',
      quote_role TEXT NOT NULL DEFAULT '',
      ideal_for_json TEXT NOT NULL DEFAULT '[]',
      faqs_json TEXT NOT NULL DEFAULT '[]',
      status TEXT NOT NULL DEFAULT 'published',
      published_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_case_studies_status_published
      ON case_studies (status, is_featured DESC, published_at DESC);
  `);

  migrateBlogSeoColumnsIfNeeded(db);
  globalForCmsDb.__gateshieldCmsDb = { db, dbPath: targetPath };
  seedInitialDataIfNeeded(db);
  return db;
}

function migrateBlogSeoColumnsIfNeeded(db: DatabaseSync): void {
  const cols = db
    .prepare('PRAGMA table_info(blog_posts)')
    .all() as { name?: string }[];
  const existingNames = new Set(cols.map((c) => String(c.name || '')));

  const migrations: [string, string][] = [
    ['meta_title', "TEXT NOT NULL DEFAULT ''"],
    ['meta_description', "TEXT NOT NULL DEFAULT ''"],
    ['canonical_url', "TEXT NOT NULL DEFAULT ''"],
    ['robots_tag', "TEXT NOT NULL DEFAULT 'index, follow'"],
    ['og_title', "TEXT NOT NULL DEFAULT ''"],
    ['og_description', "TEXT NOT NULL DEFAULT ''"],
    ['og_image', "TEXT NOT NULL DEFAULT ''"],
    ['og_image_alt', "TEXT NOT NULL DEFAULT ''"],
    ['og_type', "TEXT NOT NULL DEFAULT 'article'"],
    ['og_url', "TEXT NOT NULL DEFAULT ''"],
    ['article_schema_json', "TEXT NOT NULL DEFAULT ''"],
  ];

  for (const [colName, colDef] of migrations) {
    if (!existingNames.has(colName)) {
      db.exec(`ALTER TABLE blog_posts ADD COLUMN ${colName} ${colDef};`);
    }
  }
}

function seedInitialDataIfNeeded(db: DatabaseSync): void {
  const seededRow = db
    .prepare("SELECT value FROM cms_meta WHERE key = 'initial_seed_v1' LIMIT 1")
    .get() as { value?: string } | undefined;

  if (seededRow?.value === 'done') {
    return;
  }

  const blogCountRow = db
    .prepare('SELECT COUNT(*) as cnt FROM blog_posts')
    .get() as { cnt?: number };
  const csCountRow = db
    .prepare('SELECT COUNT(*) as cnt FROM case_studies')
    .get() as { cnt?: number };

  if (Number(blogCountRow?.cnt ?? 0) === 0) {
    for (const sample of SAMPLE_BLOG_POSTS) {
      insertBlogInternal(db, sample);
    }
  }

  if (Number(csCountRow?.cnt ?? 0) === 0) {
    for (const sample of SAMPLE_CASE_STUDIES) {
      insertCaseStudyInternal(db, sample);
    }
  }

  db.prepare(
    "INSERT OR REPLACE INTO cms_meta (key, value) VALUES ('initial_seed_v1', 'done')"
  ).run();
}

function rowToBlogPost(row: Record<string, unknown>): BlogPost {
  return {
    id: Number(row.id),
    slug: String(row.slug),
    title: String(row.title),
    subtitle: String(row.subtitle ?? ''),
    excerpt: String(row.excerpt ?? ''),
    category: String(row.category ?? 'General'),
    coverImage: String(row.cover_image ?? ''),
    coverImageAlt: String(row.cover_image_alt ?? ''),
    authorName: String(row.author_name ?? 'GateShield Team'),
    authorRole: String(row.author_role ?? ''),
    authorBio: String(row.author_bio ?? ''),
    readTime: String(row.read_time ?? '5 min read'),
    keyFacts: parseJsonSafe<string[]>(row.key_facts_json, []),
    contentHtml: String(row.content_html ?? ''),
    inlineCtaTitle: String(row.inline_cta_title ?? ''),
    inlineCtaDescription: String(row.inline_cta_description ?? ''),
    faqs: parseJsonSafe(row.faqs_json, []),
    metaTitle: String(row.meta_title ?? ''),
    metaDescription: String(row.meta_description ?? ''),
    canonicalUrl: String(row.canonical_url ?? ''),
    robotsTag: String(row.robots_tag || 'index, follow'),
    ogTitle: String(row.og_title ?? ''),
    ogDescription: String(row.og_description ?? ''),
    ogImage: String(row.og_image ?? ''),
    ogImageAlt: String(row.og_image_alt ?? ''),
    ogType: String(row.og_type || 'article'),
    ogUrl: String(row.og_url ?? ''),
    articleSchemaJson: String(row.article_schema_json ?? ''),
    status: (row.status === 'draft' ? 'draft' : 'published') as PublishStatus,
    publishedAt: String(row.published_at),
    updatedAt: String(row.updated_at),
    createdAt: String(row.created_at),
  };
}

function rowToCaseStudy(row: Record<string, unknown>): CaseStudy {
  return {
    id: Number(row.id),
    slug: String(row.slug),
    title: String(row.title),
    companyName: String(row.company_name),
    companyMonogram: String(row.company_monogram ?? 'GS'),
    industry: String(row.industry ?? 'Enterprise'),
    location: String(row.location ?? ''),
    planBadge: String(row.plan_badge ?? ''),
    summary: String(row.summary ?? ''),
    coverImage: String(row.cover_image ?? ''),
    clientLogo: String(row.client_logo ?? ''),
    isFeatured: Number(row.is_featured ?? 0) === 1,
    snapshot: parseJsonSafe(row.snapshot_json, {
      locations: '',
      plan: '',
      keyContact: '',
      checkInType: '',
      automation: '',
    }),
    heroStats: parseJsonSafe(row.hero_stats_json, []),
    contextText: String(row.context_text ?? ''),
    aboutCompanyText: String(row.about_company_text ?? ''),
    challengesIntro: String(row.challenges_intro ?? ''),
    challenges: parseJsonSafe(row.challenges_json, []),
    solutionText: String(row.solution_text ?? ''),
    implementationChecklist: parseJsonSafe(
      row.implementation_checklist_json,
      []
    ),
    transformationRows: parseJsonSafe(row.transformation_rows_json, []),
    resultsIntro: String(row.results_intro ?? ''),
    results: parseJsonSafe(row.results_json, []),
    quoteText: String(row.quote_text ?? ''),
    quoteAuthor: String(row.quote_author ?? ''),
    quoteRole: String(row.quote_role ?? ''),
    idealFor: parseJsonSafe(row.ideal_for_json, []),
    faqs: parseJsonSafe(row.faqs_json, []),
    status: (row.status === 'draft' ? 'draft' : 'published') as PublishStatus,
    publishedAt: String(row.published_at),
    updatedAt: String(row.updated_at),
    createdAt: String(row.created_at),
  };
}

function ensureUniqueSlug(
  db: DatabaseSync,
  table: 'blog_posts' | 'case_studies',
  desiredSlug: string,
  excludeId?: number
): string {
  const base = sanitizeSlug(desiredSlug) || `item-${Date.now()}`;
  let candidate = base;
  let counter = 2;

  while (true) {
    const existing = excludeId
      ? (db
          .prepare(
            `SELECT id FROM ${table} WHERE slug = ? AND id != ? LIMIT 1`
          )
          .get(candidate, excludeId) as { id?: number } | undefined)
      : (db
          .prepare(`SELECT id FROM ${table} WHERE slug = ? LIMIT 1`)
          .get(candidate) as { id?: number } | undefined);

    if (!existing) return candidate;
    candidate = `${base}-${counter}`;
    counter += 1;
  }
}

function insertBlogInternal(db: DatabaseSync, input: BlogPostInput): BlogPost {
  const nowIso = new Date().toISOString();
  const slug = ensureUniqueSlug(db, 'blog_posts', input.slug || input.title);
  const publishedAt =
    input.publishedAt?.trim() || nowIso.slice(0, 10);

  const res = db
    .prepare(
      `INSERT INTO blog_posts (
        slug, title, subtitle, excerpt, category,
        cover_image, cover_image_alt, author_name, author_role, author_bio,
        read_time, key_facts_json, content_html, inline_cta_title, inline_cta_description,
        faqs_json, meta_title, meta_description, canonical_url, robots_tag,
        og_title, og_description, og_image, og_image_alt, og_type, og_url, article_schema_json,
        status, published_at, updated_at, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      slug,
      input.title.trim(),
      (input.subtitle || '').trim(),
      (input.excerpt || '').trim(),
      (input.category || 'General').trim(),
      (input.coverImage || '').trim(),
      (input.coverImageAlt || input.title || '').trim(),
      (input.authorName || 'GateShield Team').trim(),
      (input.authorRole || '').trim(),
      (input.authorBio || '').trim(),
      (input.readTime || '5 min read').trim(),
      JSON.stringify(input.keyFacts || []),
      input.contentHtml || '',
      (input.inlineCtaTitle || '').trim(),
      (input.inlineCtaDescription || '').trim(),
      JSON.stringify(input.faqs || []),
      (input.metaTitle || '').trim(),
      (input.metaDescription || '').trim(),
      (input.canonicalUrl || '').trim(),
      (input.robotsTag || 'index, follow').trim(),
      (input.ogTitle || '').trim(),
      (input.ogDescription || '').trim(),
      (input.ogImage || '').trim(),
      (input.ogImageAlt || '').trim(),
      (input.ogType || 'article').trim(),
      (input.ogUrl || '').trim(),
      (input.articleSchemaJson || '').trim(),
      input.status === 'draft' ? 'draft' : 'published',
      publishedAt,
      nowIso,
      nowIso
    );

  const row = db
    .prepare('SELECT * FROM blog_posts WHERE id = ? LIMIT 1')
    .get(Number(res.lastInsertRowid)) as Record<string, unknown>;
  return rowToBlogPost(row);
}

function insertCaseStudyInternal(
  db: DatabaseSync,
  input: CaseStudyInput
): CaseStudy {
  const nowIso = new Date().toISOString();
  const slug = ensureUniqueSlug(
    db,
    'case_studies',
    input.slug || `${input.companyName}-${input.title}`
  );
  const publishedAt =
    input.publishedAt?.trim() || nowIso.slice(0, 10);

  if (input.isFeatured) {
    db.prepare('UPDATE case_studies SET is_featured = 0 WHERE is_featured = 1').run();
  }

  const monogram =
    (input.companyMonogram || '')
      .trim()
      .toUpperCase()
      .slice(0, 3) ||
    input.companyName
      .split(/\s+/)
      .map((w) => w[0] || '')
      .join('')
      .toUpperCase()
      .slice(0, 2) ||
    'GS';

  const res = db
    .prepare(
      `INSERT INTO case_studies (
        slug, title, company_name, company_monogram, industry,
        location, plan_badge, summary, cover_image, client_logo,
        is_featured, snapshot_json, hero_stats_json, context_text, about_company_text,
        challenges_intro, challenges_json, solution_text, implementation_checklist_json,
        transformation_rows_json, results_intro, results_json,
        quote_text, quote_author, quote_role, ideal_for_json, faqs_json,
        status, published_at, updated_at, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      slug,
      input.title.trim(),
      input.companyName.trim(),
      monogram,
      (input.industry || 'Enterprise').trim(),
      (input.location || '').trim(),
      (input.planBadge || '').trim(),
      (input.summary || '').trim(),
      (input.coverImage || '').trim(),
      (input.clientLogo || '').trim(),
      input.isFeatured ? 1 : 0,
      JSON.stringify(
        input.snapshot || {
          locations: '',
          plan: '',
          keyContact: '',
          checkInType: '',
          automation: '',
        }
      ),
      JSON.stringify(input.heroStats || []),
      (input.contextText || '').trim(),
      (input.aboutCompanyText || '').trim(),
      (input.challengesIntro || '').trim(),
      JSON.stringify(input.challenges || []),
      (input.solutionText || '').trim(),
      JSON.stringify(input.implementationChecklist || []),
      JSON.stringify(input.transformationRows || []),
      (input.resultsIntro || '').trim(),
      JSON.stringify(input.results || []),
      (input.quoteText || '').trim(),
      (input.quoteAuthor || '').trim(),
      (input.quoteRole || '').trim(),
      JSON.stringify(input.idealFor || []),
      JSON.stringify(input.faqs || []),
      input.status === 'draft' ? 'draft' : 'published',
      publishedAt,
      nowIso,
      nowIso
    );

  const row = db
    .prepare('SELECT * FROM case_studies WHERE id = ? LIMIT 1')
    .get(Number(res.lastInsertRowid)) as Record<string, unknown>;
  return rowToCaseStudy(row);
}

/* ─── Public & Admin Blog Queries ──────────────────────────────────────────── */

export function listBlogPosts(options?: {
  includeDrafts?: boolean;
}): BlogPost[] {
  const db = getDb();
  const rows = options?.includeDrafts
    ? (db
        .prepare(
          'SELECT * FROM blog_posts ORDER BY published_at DESC, id DESC'
        )
        .all() as Record<string, unknown>[])
    : (db
        .prepare(
          "SELECT * FROM blog_posts WHERE status = 'published' ORDER BY published_at DESC, id DESC"
        )
        .all() as Record<string, unknown>[]);

  return rows.map(rowToBlogPost);
}

export function getBlogPostBySlug(
  slug: string,
  options?: { includeDrafts?: boolean }
): BlogPost | null {
  const db = getDb();
  const row = options?.includeDrafts
    ? (db
        .prepare('SELECT * FROM blog_posts WHERE slug = ? LIMIT 1')
        .get(slug) as Record<string, unknown> | undefined)
    : (db
        .prepare(
          "SELECT * FROM blog_posts WHERE slug = ? AND status = 'published' LIMIT 1"
        )
        .get(slug) as Record<string, unknown> | undefined);

  return row ? rowToBlogPost(row) : null;
}

export function getBlogPostById(id: number): BlogPost | null {
  const db = getDb();
  const row = db
    .prepare('SELECT * FROM blog_posts WHERE id = ? LIMIT 1')
    .get(id) as Record<string, unknown> | undefined;
  return row ? rowToBlogPost(row) : null;
}

export function createBlogPost(input: BlogPostInput): BlogPost {
  const db = getDb();
  return insertBlogInternal(db, input);
}

export function updateBlogPost(
  id: number,
  input: BlogPostInput
): BlogPost | null {
  const db = getDb();
  const existing = getBlogPostById(id);
  if (!existing) return null;

  const nowIso = new Date().toISOString();
  const slug = ensureUniqueSlug(
    db,
    'blog_posts',
    input.slug || input.title,
    id
  );
  const publishedAt =
    input.publishedAt?.trim() || existing.publishedAt || nowIso.slice(0, 10);

  db.prepare(
    `UPDATE blog_posts SET
      slug = ?, title = ?, subtitle = ?, excerpt = ?, category = ?,
      cover_image = ?, cover_image_alt = ?, author_name = ?, author_role = ?, author_bio = ?,
      read_time = ?, key_facts_json = ?, content_html = ?, inline_cta_title = ?, inline_cta_description = ?,
      faqs_json = ?, meta_title = ?, meta_description = ?, canonical_url = ?, robots_tag = ?,
      og_title = ?, og_description = ?, og_image = ?, og_image_alt = ?, og_type = ?, og_url = ?,
      article_schema_json = ?, status = ?, published_at = ?, updated_at = ?
    WHERE id = ?`
  ).run(
    slug,
    input.title.trim(),
    (input.subtitle || '').trim(),
    (input.excerpt || '').trim(),
    (input.category || 'General').trim(),
    (input.coverImage || '').trim(),
    (input.coverImageAlt || input.title || '').trim(),
    (input.authorName || 'GateShield Team').trim(),
    (input.authorRole || '').trim(),
    (input.authorBio || '').trim(),
    (input.readTime || '5 min read').trim(),
    JSON.stringify(input.keyFacts || []),
    input.contentHtml || '',
    (input.inlineCtaTitle || '').trim(),
    (input.inlineCtaDescription || '').trim(),
    JSON.stringify(input.faqs || []),
    (input.metaTitle || '').trim(),
    (input.metaDescription || '').trim(),
    (input.canonicalUrl || '').trim(),
    (input.robotsTag || 'index, follow').trim(),
    (input.ogTitle || '').trim(),
    (input.ogDescription || '').trim(),
    (input.ogImage || '').trim(),
    (input.ogImageAlt || '').trim(),
    (input.ogType || 'article').trim(),
    (input.ogUrl || '').trim(),
    (input.articleSchemaJson || '').trim(),
    input.status === 'draft' ? 'draft' : 'published',
    publishedAt,
    nowIso,
    id
  );

  return getBlogPostById(id);
}

export function deleteBlogPost(id: number): boolean {
  const db = getDb();
  const res = db.prepare('DELETE FROM blog_posts WHERE id = ?').run(id);
  return Number(res.changes ?? 0) > 0;
}

/* ─── Public & Admin Case Study Queries ────────────────────────────────────── */

export function listCaseStudies(options?: {
  includeDrafts?: boolean;
}): CaseStudy[] {
  const db = getDb();
  const rows = options?.includeDrafts
    ? (db
        .prepare(
          'SELECT * FROM case_studies ORDER BY is_featured DESC, published_at DESC, id DESC'
        )
        .all() as Record<string, unknown>[])
    : (db
        .prepare(
          "SELECT * FROM case_studies WHERE status = 'published' ORDER BY is_featured DESC, published_at DESC, id DESC"
        )
        .all() as Record<string, unknown>[]);

  return rows.map(rowToCaseStudy);
}

export function getCaseStudyBySlug(
  slug: string,
  options?: { includeDrafts?: boolean }
): CaseStudy | null {
  const db = getDb();
  const row = options?.includeDrafts
    ? (db
        .prepare('SELECT * FROM case_studies WHERE slug = ? LIMIT 1')
        .get(slug) as Record<string, unknown> | undefined)
    : (db
        .prepare(
          "SELECT * FROM case_studies WHERE slug = ? AND status = 'published' LIMIT 1"
        )
        .get(slug) as Record<string, unknown> | undefined);

  return row ? rowToCaseStudy(row) : null;
}

export function getCaseStudyById(id: number): CaseStudy | null {
  const db = getDb();
  const row = db
    .prepare('SELECT * FROM case_studies WHERE id = ? LIMIT 1')
    .get(id) as Record<string, unknown> | undefined;
  return row ? rowToCaseStudy(row) : null;
}

export function createCaseStudy(input: CaseStudyInput): CaseStudy {
  const db = getDb();
  return insertCaseStudyInternal(db, input);
}

export function updateCaseStudy(
  id: number,
  input: CaseStudyInput
): CaseStudy | null {
  const db = getDb();
  const existing = getCaseStudyById(id);
  if (!existing) return null;

  const nowIso = new Date().toISOString();
  const slug = ensureUniqueSlug(
    db,
    'case_studies',
    input.slug || `${input.companyName}-${input.title}`,
    id
  );
  const publishedAt =
    input.publishedAt?.trim() || existing.publishedAt || nowIso.slice(0, 10);

  if (input.isFeatured) {
    db.prepare(
      'UPDATE case_studies SET is_featured = 0 WHERE is_featured = 1 AND id != ?'
    ).run(id);
  }

  const monogram =
    (input.companyMonogram || '')
      .trim()
      .toUpperCase()
      .slice(0, 3) ||
    input.companyName
      .split(/\s+/)
      .map((w) => w[0] || '')
      .join('')
      .toUpperCase()
      .slice(0, 2) ||
    'GS';

  db.prepare(
    `UPDATE case_studies SET
      slug = ?, title = ?, company_name = ?, company_monogram = ?, industry = ?,
      location = ?, plan_badge = ?, summary = ?, cover_image = ?, client_logo = ?,
      is_featured = ?, snapshot_json = ?, hero_stats_json = ?, context_text = ?, about_company_text = ?,
      challenges_intro = ?, challenges_json = ?, solution_text = ?, implementation_checklist_json = ?,
      transformation_rows_json = ?, results_intro = ?, results_json = ?,
      quote_text = ?, quote_author = ?, quote_role = ?, ideal_for_json = ?, faqs_json = ?,
      status = ?, published_at = ?, updated_at = ?
    WHERE id = ?`
  ).run(
    slug,
    input.title.trim(),
    input.companyName.trim(),
    monogram,
    (input.industry || 'Enterprise').trim(),
    (input.location || '').trim(),
    (input.planBadge || '').trim(),
    (input.summary || '').trim(),
    (input.coverImage || '').trim(),
    (input.clientLogo || '').trim(),
    input.isFeatured ? 1 : 0,
    JSON.stringify(
      input.snapshot || {
        locations: '',
        plan: '',
        keyContact: '',
        checkInType: '',
        automation: '',
      }
    ),
    JSON.stringify(input.heroStats || []),
    (input.contextText || '').trim(),
    (input.aboutCompanyText || '').trim(),
    (input.challengesIntro || '').trim(),
    JSON.stringify(input.challenges || []),
    (input.solutionText || '').trim(),
    JSON.stringify(input.implementationChecklist || []),
    JSON.stringify(input.transformationRows || []),
    (input.resultsIntro || '').trim(),
    JSON.stringify(input.results || []),
    (input.quoteText || '').trim(),
    (input.quoteAuthor || '').trim(),
    (input.quoteRole || '').trim(),
    JSON.stringify(input.idealFor || []),
    JSON.stringify(input.faqs || []),
    input.status === 'draft' ? 'draft' : 'published',
    publishedAt,
    nowIso,
    id
  );

  return getCaseStudyById(id);
}

export function deleteCaseStudy(id: number): boolean {
  const db = getDb();
  const res = db.prepare('DELETE FROM case_studies WHERE id = ?').run(id);
  return Number(res.changes ?? 0) > 0;
}
