'use client';

import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  Eye,
  ImagePlus,
  Plus,
  Save,
  Sparkles,
  Trash2,
} from 'lucide-react';
import type { BlogPost, BlogPostInput, FaqItem } from '@/types/cms';
import { slugifyClient, uploadImageFile } from './uploadHelper';

interface BlogEditorFormProps {
  initialPost: BlogPost | null;
  onCancel: () => void;
  onSaved: () => void;
}

export const BlogEditorForm: React.FC<BlogEditorFormProps> = ({
  initialPost,
  onCancel,
  onSaved,
}) => {
  const [title, setTitle] = useState(initialPost?.title || '');
  const [slug, setSlug] = useState(initialPost?.slug || '');
  const [slugTouched, setSlugTouched] = useState(Boolean(initialPost));
  const [status, setStatus] = useState<'published' | 'draft'>(
    initialPost?.status || 'published'
  );
  const [category, setCategory] = useState(
    initialPost?.category || 'Workplace Security'
  );
  const [publishedAt, setPublishedAt] = useState(
    initialPost?.publishedAt || new Date().toISOString().slice(0, 10)
  );
  const [readTime, setReadTime] = useState(
    initialPost?.readTime || '5 min read'
  );
  const [coverImage, setCoverImage] = useState(initialPost?.coverImage || '');
  const [coverImageAlt, setCoverImageAlt] = useState(
    initialPost?.coverImageAlt || ''
  );
  const [subtitle, setSubtitle] = useState(initialPost?.subtitle || '');
  const [excerpt, setExcerpt] = useState(initialPost?.excerpt || '');
  const [keyFacts, setKeyFacts] = useState<string[]>(
    initialPost?.keyFacts?.length ? initialPost.keyFacts : ['']
  );
  const [contentHtml, setContentHtml] = useState(
    initialPost?.contentHtml ||
      '<h2>Introduction</h2>\n<p>Write your article content here...</p>'
  );
  const [inlineCtaTitle, setInlineCtaTitle] = useState(
    initialPost?.inlineCtaTitle ||
      'See the Digital Records Your Gate Desk Could Be Producing'
  );
  const [inlineCtaDescription, setInlineCtaDescription] = useState(
    initialPost?.inlineCtaDescription ||
      'Replace handwritten registers with 30-second CNIC scanning and QR passes.'
  );
  const [authorName, setAuthorName] = useState(
    initialPost?.authorName || 'GateShield Editorial Team'
  );
  const [authorRole, setAuthorRole] = useState(
    initialPost?.authorRole || 'Workplace Security & Operations'
  );
  const [authorBio, setAuthorBio] = useState(
    initialPost?.authorBio ||
      'Practical research and operational guides from the GateShield team.'
  );
  const [faqs, setFaqs] = useState<FaqItem[]>(
    initialPost?.faqs?.length ? initialPost.faqs : []
  );

  // SEO, Canonical, Robots, Open Graph & Article Schema Fields
  const [metaTitle, setMetaTitle] = useState(initialPost?.metaTitle || '');
  const [metaDescription, setMetaDescription] = useState(
    initialPost?.metaDescription || ''
  );
  const [canonicalUrl, setCanonicalUrl] = useState(
    initialPost?.canonicalUrl || ''
  );
  const [robotsTag, setRobotsTag] = useState(
    initialPost?.robotsTag || 'index, follow'
  );
  const [ogTitle, setOgTitle] = useState(initialPost?.ogTitle || '');
  const [ogDescription, setOgDescription] = useState(
    initialPost?.ogDescription || ''
  );
  const [ogType, setOgType] = useState(initialPost?.ogType || 'article');
  const [ogUrl, setOgUrl] = useState(initialPost?.ogUrl || '');
  const [ogImage, setOgImage] = useState(initialPost?.ogImage || '');
  const [ogImageAlt, setOgImageAlt] = useState(initialPost?.ogImageAlt || '');
  const [articleSchemaJson, setArticleSchemaJson] = useState(
    initialPost?.articleSchemaJson || ''
  );

  const [previewMode, setPreviewMode] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingOg, setUploadingOg] = useState(false);
  const [uploadingInline, setUploadingInline] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const insertSnippet = (before: string, after = '') => {
    const el = textareaRef.current;
    if (!el) {
      setContentHtml((prev) => `${prev}\n${before}${after}`);
      return;
    }
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = contentHtml.slice(start, end) || 'Text here';
    const next =
      contentHtml.slice(0, start) +
      before +
      selected +
      after +
      contentHtml.slice(end);
    setContentHtml(next);
    setTimeout(() => {
      el.focus();
      el.setSelectionRange(
        start + before.length,
        start + before.length + selected.length
      );
    }, 0);
  };

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingCover(true);
    setError('');
    try {
      const url = await uploadImageFile(file);
      setCoverImage(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Cover upload failed');
    } finally {
      setUploadingCover(false);
      e.target.value = '';
    }
  };

  const handleOgImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingOg(true);
    setError('');
    try {
      const url = await uploadImageFile(file);
      setOgImage(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'OG image upload failed');
    } finally {
      setUploadingOg(false);
      e.target.value = '';
    }
  };

  const handleInlineImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingInline(true);
    setError('');
    try {
      const url = await uploadImageFile(file);
      setContentHtml(
        (prev) =>
          `${prev}\n<img src="${url}" alt="${title || 'Article visual'}" />\n`
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Image upload failed');
    } finally {
      setUploadingInline(false);
      e.target.value = '';
    }
  };

  const handleGenerateSchemaTemplate = () => {
    const effectiveSlug = (slug || slugifyClient(title) || 'article').trim();
    const fullUrl =
      canonicalUrl.trim() || `https://gateshield.pro/blog/${effectiveSlug}`;
    const rawImg = ogImage.trim() || coverImage.trim();
    const fullImg = rawImg
      ? rawImg.startsWith('http')
        ? rawImg
        : `https://gateshield.pro${rawImg.startsWith('/') ? rawImg : `/${rawImg}`}`.replace(
            / /g,
            '%20'
          )
      : 'https://gateshield.pro/images/Home%20Page%20Banner.webp';

    const template = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': fullUrl,
      },
      headline: title.trim() || 'Article Headline',
      description:
        metaDescription.trim() ||
        excerpt.trim() ||
        subtitle.trim() ||
        'Article description',
      image: [fullImg],
      author: {
        '@type': 'Organization',
        name: authorName.trim() || 'GateShield',
        url: 'https://gateshield.pro/',
      },
      publisher: {
        '@type': 'Organization',
        '@id': 'https://gateshield.pro/#organization',
        name: 'GateShield',
        url: 'https://gateshield.pro/',
      },
      datePublished: publishedAt || new Date().toISOString().slice(0, 10),
      dateModified: new Date().toISOString().slice(0, 10),
    };

    setArticleSchemaJson(JSON.stringify(template, null, 2));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Blog title is required.');
      return;
    }
    setSaving(true);
    setError('');

    const payload: BlogPostInput = {
      title: title.trim(),
      slug: (slug || slugifyClient(title)).trim(),
      status,
      category: category.trim() || 'General',
      publishedAt,
      readTime: readTime.trim() || '5 min read',
      coverImage: coverImage.trim(),
      coverImageAlt: coverImageAlt.trim() || title.trim(),
      subtitle: subtitle.trim(),
      excerpt: excerpt.trim() || subtitle.trim(),
      keyFacts: keyFacts.map((k) => k.trim()).filter(Boolean),
      contentHtml,
      inlineCtaTitle: inlineCtaTitle.trim(),
      inlineCtaDescription: inlineCtaDescription.trim(),
      authorName: authorName.trim() || 'GateShield Editorial Team',
      authorRole: authorRole.trim(),
      authorBio: authorBio.trim(),
      faqs: faqs
        .map((f) => ({
          question: f.question.trim(),
          answer: f.answer.trim(),
        }))
        .filter((f) => f.question && f.answer),
      metaTitle: metaTitle.trim(),
      metaDescription: metaDescription.trim(),
      canonicalUrl: canonicalUrl.trim(),
      robotsTag: robotsTag.trim() || 'index, follow',
      ogTitle: ogTitle.trim(),
      ogDescription: ogDescription.trim(),
      ogType: ogType.trim() || 'article',
      ogUrl: ogUrl.trim(),
      ogImage: ogImage.trim(),
      ogImageAlt: ogImageAlt.trim(),
      articleSchemaJson: articleSchemaJson.trim(),
    };

    try {
      const endpoint = initialPost
        ? `/api/admin/blogs/${initialPost.id}`
        : '/api/admin/blogs';
      const method = initialPost ? 'PUT' : 'POST';

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!res.ok || !data?.ok) {
        setError(data?.error || 'Could not save blog post.');
        return;
      }

      onSaved();
    } catch {
      setError('Network error while saving blog post.');
    } finally {
      setSaving(false);
    }
  };

  const effectiveSlugPreview =
    slug || slugifyClient(title) || 'your-article-slug';

  return (
    <form onSubmit={handleSubmit} className="adm-editor-wrap">
      <div className="adm-editor-topbar">
        <button type="button" onClick={onCancel} className="adm-back-btn">
          <ArrowLeft size={15} />
          <span>Back to Blogs</span>
        </button>

        <div className="adm-editor-actions">
          <select
            value={status}
            onChange={(e) =>
              setStatus(e.target.value === 'draft' ? 'draft' : 'published')
            }
            className="adm-status-select"
          >
            <option value="published">Status: Published</option>
            <option value="draft">Status: Draft</option>
          </select>

          <button type="submit" disabled={saving} className="adm-primary-btn">
            <Save size={15} />
            <span>
              {saving
                ? 'Saving…'
                : initialPost
                  ? 'Update Blog'
                  : 'Publish Blog'}
            </span>
          </button>
        </div>
      </div>

      {error && <div className="adm-alert-error">{error}</div>}

      {/* Card 1: Core Details */}
      <div className="adm-section-card">
        <h3>1. Article Header &amp; Listing Card</h3>

        <div className="adm-grid-2">
          <div className="adm-field">
            <label>Blog Title (H1) *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (!slugTouched) {
                  setSlug(slugifyClient(e.target.value));
                }
              }}
              placeholder="e.g. How Digital Gate Passes Improve Workplace Safety"
              required
            />
          </div>

          <div className="adm-field">
            <label>URL Slug (/blog/slug)</label>
            <input
              type="text"
              value={slug}
              onChange={(e) => {
                setSlugTouched(true);
                setSlug(slugifyClient(e.target.value));
              }}
              placeholder="digital-gate-passes-workplace-safety"
            />
          </div>
        </div>

        <div className="adm-grid-3">
          <div className="adm-field">
            <label>Category</label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Visitor Management"
            />
          </div>

          <div className="adm-field">
            <label>Publish Date</label>
            <input
              type="date"
              value={publishedAt}
              onChange={(e) => setPublishedAt(e.target.value)}
            />
          </div>

          <div className="adm-field">
            <label>Read Time</label>
            <input
              type="text"
              value={readTime}
              onChange={(e) => setReadTime(e.target.value)}
              placeholder="6 min read"
            />
          </div>
        </div>

        <div className="adm-field">
          <label>
            Hero Summary / Subtitle (Shown under H1 on single blog page)
          </label>
          <textarea
            rows={2}
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            placeholder="2-3 sentence summary introducing the article..."
          />
        </div>

        <div className="adm-field">
          <label>Listing Card Excerpt (3-line preview on /blog grid)</label>
          <textarea
            rows={2}
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="Short summary displayed on the blog card..."
          />
        </div>

        {/* Cover Image Upload */}
        <div className="adm-grid-2">
          <div className="adm-field">
            <label>Featured Cover Image (16:9 recommended)</label>
            <div className="adm-upload-row">
              <input
                type="text"
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
                placeholder="/api/uploads/... or /images/..."
              />
              <label className="adm-upload-btn">
                <ImagePlus size={15} />
                <span>{uploadingCover ? 'Uploading…' : 'Upload'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCoverUpload}
                  hidden
                />
              </label>
            </div>
            {coverImage && (
              <img
                src={coverImage}
                alt="Cover preview"
                className="adm-img-preview"
              />
            )}
          </div>

          <div className="adm-field">
            <label>Cover Image Alt Text</label>
            <input
              type="text"
              value={coverImageAlt}
              onChange={(e) => setCoverImageAlt(e.target.value)}
              placeholder="Describe the cover image..."
            />
          </div>
        </div>
      </div>

      {/* Card 2: Key Facts Box */}
      <div className="adm-section-card">
        <div className="adm-section-head-row">
          <h3>2. Key Facts Callout Box (Top of Article)</h3>
          <button
            type="button"
            className="adm-small-btn"
            onClick={() => setKeyFacts((prev) => [...prev, ''])}
          >
            <Plus size={14} />
            <span>Add Key Fact</span>
          </button>
        </div>

        {keyFacts.map((fact, idx) => (
          <div key={idx} className="adm-list-row">
            <input
              type="text"
              value={fact}
              onChange={(e) =>
                setKeyFacts((prev) =>
                  prev.map((item, i) => (i === idx ? e.target.value : item))
                )
              }
              placeholder={`Key fact #${idx + 1}...`}
            />
            <button
              type="button"
              className="adm-icon-del"
              onClick={() =>
                setKeyFacts((prev) => prev.filter((_, i) => i !== idx))
              }
              title="Remove"
            >
              <Trash2 size={15} />
            </button>
          </div>
        ))}
      </div>

      {/* Card 3: Rich Article Content */}
      <div className="adm-section-card">
        <div className="adm-section-head-row">
          <h3>
            3. Article Body Content (Auto-generates Table of Contents from H2
            &amp; H3)
          </h3>
          <button
            type="button"
            className="adm-small-btn"
            onClick={() => setPreviewMode((p) => !p)}
          >
            <Eye size={14} />
            <span>{previewMode ? 'Edit Content' : 'Live Preview'}</span>
          </button>
        </div>

        {!previewMode ? (
          <>
            <div className="adm-toolbar">
              <button
                type="button"
                onClick={() => insertSnippet('<h2>', '</h2>')}
              >
                H2 Heading
              </button>
              <button
                type="button"
                onClick={() => insertSnippet('<h3>', '</h3>')}
              >
                H3 Subheading
              </button>
              <button
                type="button"
                onClick={() => insertSnippet('<p>', '</p>')}
              >
                Paragraph
              </button>
              <button
                type="button"
                onClick={() => insertSnippet('<strong>', '</strong>')}
              >
                Bold
              </button>
              <button
                type="button"
                onClick={() =>
                  insertSnippet(
                    '<ul>\n  <li>',
                    '</li>\n  <li>Second item</li>\n</ul>'
                  )
                }
              >
                Bullet List
              </button>
              <button
                type="button"
                onClick={() =>
                  insertSnippet(
                    '<ol>\n  <li>',
                    '</li>\n  <li>Second step</li>\n</ol>'
                  )
                }
              >
                Numbered List
              </button>
              <button
                type="button"
                onClick={() => insertSnippet('<blockquote>', '</blockquote>')}
              >
                Quote
              </button>
              <button
                type="button"
                onClick={() =>
                  insertSnippet(
                    '<table>\n  <thead>\n    <tr><th>Column 1</th><th>Column 2</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>',
                    '</td><td>Details</td></tr>\n  </tbody>\n</table>'
                  )
                }
              >
                Table
              </button>
              <label className="adm-toolbar-upload">
                <ImagePlus size={13} />
                <span>{uploadingInline ? 'Uploading…' : 'Insert Image'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleInlineImageUpload}
                  hidden
                />
              </label>
            </div>

            <textarea
              ref={textareaRef}
              rows={16}
              value={contentHtml}
              onChange={(e) => setContentHtml(e.target.value)}
              className="adm-code-textarea"
            />
          </>
        ) : (
          <div
            className="gs-blog-prose adm-prose-preview"
            dangerouslySetInnerHTML={{ __html: contentHtml }}
          />
        )}
      </div>

      {/* Card 4: Inline CTA & Author Bio */}
      <div className="adm-section-card">
        <h3>4. Mid-Article CTA Box &amp; Author Bio</h3>

        <div className="adm-grid-2">
          <div className="adm-field">
            <label>Inline CTA Heading</label>
            <input
              type="text"
              value={inlineCtaTitle}
              onChange={(e) => setInlineCtaTitle(e.target.value)}
            />
          </div>
          <div className="adm-field">
            <label>Inline CTA Subtext</label>
            <input
              type="text"
              value={inlineCtaDescription}
              onChange={(e) => setInlineCtaDescription(e.target.value)}
            />
          </div>
        </div>

        <div className="adm-grid-2">
          <div className="adm-field">
            <label>Author Name</label>
            <input
              type="text"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
            />
          </div>
          <div className="adm-field">
            <label>Author Role / Title</label>
            <input
              type="text"
              value={authorRole}
              onChange={(e) => setAuthorRole(e.target.value)}
            />
          </div>
        </div>

        <div className="adm-field">
          <label>Author Bio</label>
          <textarea
            rows={2}
            value={authorBio}
            onChange={(e) => setAuthorBio(e.target.value)}
          />
        </div>
      </div>

      {/* Card 5: FAQs Builder */}
      <div className="adm-section-card">
        <div className="adm-section-head-row">
          <h3>5. Frequently Asked Questions (Optional)</h3>
          <button
            type="button"
            className="adm-small-btn"
            onClick={() =>
              setFaqs((prev) => [...prev, { question: '', answer: '' }])
            }
          >
            <Plus size={14} />
            <span>Add FAQ</span>
          </button>
        </div>

        {faqs.map((faq, idx) => (
          <div key={idx} className="adm-nested-box">
            <div className="adm-nested-head">
              <strong>FAQ #{idx + 1}</strong>
              <button
                type="button"
                className="adm-icon-del"
                onClick={() =>
                  setFaqs((prev) => prev.filter((_, i) => i !== idx))
                }
              >
                <Trash2 size={15} />
              </button>
            </div>
            <div className="adm-field">
              <label>Question</label>
              <input
                type="text"
                value={faq.question}
                onChange={(e) =>
                  setFaqs((prev) =>
                    prev.map((item, i) =>
                      i === idx ? { ...item, question: e.target.value } : item
                    )
                  )
                }
                placeholder="e.g. Does GateShield work on standard tablets?"
              />
            </div>
            <div className="adm-field">
              <label>Answer</label>
              <textarea
                rows={2}
                value={faq.answer}
                onChange={(e) =>
                  setFaqs((prev) =>
                    prev.map((item, i) =>
                      i === idx ? { ...item, answer: e.target.value } : item
                    )
                  )
                }
                placeholder="Write a clear answer..."
              />
            </div>
          </div>
        ))}
      </div>

      {/* Card 6: SEO, Canonical, Robots, Open Graph & Article Schema */}
      <div className="adm-section-card">
        <h3>6. SEO, Canonical, Robots, Open Graph &amp; Article Schema</h3>

        <div className="adm-grid-2">
          <div className="adm-field">
            <label>SEO Meta Title (Defaults to Blog Title if empty)</label>
            <input
              type="text"
              value={metaTitle}
              onChange={(e) => setMetaTitle(e.target.value)}
              placeholder={
                title
                  ? `${title} | GateShield Blog`
                  : 'Custom SEO <title>...'
              }
            />
          </div>

          <div className="adm-field">
            <label>Robots Meta Tag</label>
            <input
              type="text"
              list="adm-robots-presets"
              value={robotsTag}
              onChange={(e) => setRobotsTag(e.target.value)}
              placeholder="index, follow"
            />
            <datalist id="adm-robots-presets">
              <option value="index, follow" />
              <option value="index, follow, max-image-preview:large" />
              <option value="noindex, nofollow" />
              <option value="noindex, follow" />
              <option value="index, nofollow" />
            </datalist>
          </div>
        </div>

        <div className="adm-field">
          <label>SEO Meta Description (Defaults to Excerpt if empty)</label>
          <textarea
            rows={2}
            value={metaDescription}
            onChange={(e) => setMetaDescription(e.target.value)}
            placeholder={
              excerpt || '150–160 character search engine meta description...'
            }
          />
        </div>

        <div className="adm-field">
          <label>Canonical URL</label>
          <div className="adm-upload-row">
            <input
              type="url"
              value={canonicalUrl}
              onChange={(e) => setCanonicalUrl(e.target.value)}
              placeholder={`https://gateshield.pro/blog/${effectiveSlugPreview}`}
            />
            <button
              type="button"
              className="adm-small-btn"
              onClick={() =>
                setCanonicalUrl(
                  `https://gateshield.pro/blog/${effectiveSlugPreview}`
                )
              }
            >
              Auto-fill URL
            </button>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid #e2e8f0',
            paddingTop: '14px',
            marginTop: '4px',
          }}
        >
          <strong style={{ fontSize: '14px', color: '#0f172a' }}>
            Open Graph Tags (Facebook / LinkedIn / WhatsApp / X)
          </strong>
        </div>

        <div className="adm-grid-3">
          <div className="adm-field">
            <label>OG Title (og:title)</label>
            <input
              type="text"
              value={ogTitle}
              onChange={(e) => setOgTitle(e.target.value)}
              placeholder={metaTitle || title || 'Defaults to Meta/Blog Title'}
            />
          </div>

          <div className="adm-field">
            <label>OG Type (og:type)</label>
            <select
              value={ogType}
              onChange={(e) => setOgType(e.target.value)}
              className="adm-status-select"
              style={{ width: '100%' }}
            >
              <option value="article">article</option>
              <option value="website">website</option>
            </select>
          </div>

          <div className="adm-field">
            <label>OG URL (og:url)</label>
            <input
              type="url"
              value={ogUrl}
              onChange={(e) => setOgUrl(e.target.value)}
              placeholder={
                canonicalUrl ||
                `https://gateshield.pro/blog/${effectiveSlugPreview}`
              }
            />
          </div>
        </div>

        <div className="adm-field">
          <label>OG Description (og:description)</label>
          <textarea
            rows={2}
            value={ogDescription}
            onChange={(e) => setOgDescription(e.target.value)}
            placeholder={
              metaDescription ||
              excerpt ||
              'Defaults to Meta Description / Excerpt'
            }
          />
        </div>

        <div className="adm-grid-2">
          <div className="adm-field">
            <label>OG Image (og:image — Defaults to Cover Image)</label>
            <div className="adm-upload-row">
              <input
                type="text"
                value={ogImage}
                onChange={(e) => setOgImage(e.target.value)}
                placeholder={coverImage || '/api/uploads/...'}
              />
              <label className="adm-upload-btn">
                <ImagePlus size={15} />
                <span>{uploadingOg ? 'Uploading…' : 'Upload'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleOgImageUpload}
                  hidden
                />
              </label>
            </div>
          </div>

          <div className="adm-field">
            <label>OG Image Alt (og:image:alt)</label>
            <input
              type="text"
              value={ogImageAlt}
              onChange={(e) => setOgImageAlt(e.target.value)}
              placeholder={coverImageAlt || title || 'OG image description'}
            />
          </div>
        </div>

        <div
          className="adm-section-head-row"
          style={{
            borderTop: '1px solid #e2e8f0',
            paddingTop: '14px',
            marginTop: '4px',
          }}
        >
          <strong style={{ fontSize: '14px', color: '#0f172a' }}>
            Article Schema (JSON-LD)
          </strong>
          <button
            type="button"
            className="adm-small-btn"
            onClick={handleGenerateSchemaTemplate}
          >
            <Sparkles size={14} />
            <span>Generate Article Schema Template</span>
          </button>
        </div>

        <div className="adm-field">
          <label>
            Paste JSON-LD Object (or &lt;script
            type=&quot;application/ld+json&quot;&gt;...&lt;/script&gt;)
          </label>
          <textarea
            rows={12}
            value={articleSchemaJson}
            onChange={(e) => setArticleSchemaJson(e.target.value)}
            className="adm-code-textarea"
            placeholder={`{\n  "@context": "https://schema.org",\n  "@type": "Article",\n  "headline": "..."\n}`}
          />
        </div>
      </div>
    </form>
  );
};
