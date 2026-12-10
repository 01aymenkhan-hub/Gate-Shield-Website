# GateShield Blog & Image Upload API Guide (For Claude)

Use these two endpoints in sequence to publish draft blog articles—complete with **images, Canonical tag, Robots tag, Open Graph tags, and Article JSON-LD Schema**—to GateShield:

1. **Upload Image (`POST /api/v1/upload`)** — Upload the cover/OG image (and any inline images) first and save the returned `path` and `url`.
2. **Create Draft Blog (`POST /api/v1/blogs`)** — Submit the HTML blog article and SEO metadata. Every post is automatically saved with `status: "draft"` until published in `/admin`.

Both endpoints share the same `BLOG_API_TOKEN`.

---

## Authentication (Shared by Both Endpoints)

```http
Authorization: Bearer <BLOG_API_TOKEN>
```
*(Read `BLOG_API_TOKEN` from `.env`.)*

---

## Step 1: Upload Image (`POST /api/v1/upload`)

- **Production URL:** `https://gateshield.pro/api/v1/upload`
- **Local Dev URL:** `http://localhost:3000/api/v1/upload`
- **Supported Formats:** JPG, PNG, WebP, AVIF, GIF (up to 12 MB; automatically optimized to `.webp`).

### Preferred: `multipart/form-data` File Upload
```bash
curl -X POST "https://gateshield.pro/api/v1/upload" \
  -H "Authorization: Bearer $BLOG_API_TOKEN" \
  -F "file=@./cover-image.png"
```

### Fallback: Base64 JSON Upload (`application/json`)
```bash
curl -X POST "https://gateshield.pro/api/v1/upload" \
  -H "Authorization: Bearer $BLOG_API_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"filename":"cover-image.png","base64":"iVBORw0KGgoAAAANSUhEUgAA..."}'
```

### Upload Response (`201 Created`)
```json
{
  "ok": true,
  "message": "Image uploaded successfully.",
  "path": "/api/uploads/cover-image-1765392000-8f3a1b2c.webp",
  "url": "https://gateshield.pro/api/uploads/cover-image-1765392000-8f3a1b2c.webp",
  "filename": "cover-image-1765392000-8f3a1b2c.webp"
}
```

---

## Step 2: Create Draft Blog With Full SEO (`POST /api/v1/blogs`)

- **Production URL:** `https://gateshield.pro/api/v1/blogs`
- **Local Dev URL:** `http://localhost:3000/api/v1/blogs`
- **Headers:**
  - `Authorization: Bearer <BLOG_API_TOKEN>`
  - `Content-Type: application/json`

### Content Fields

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `title` | `string` | **Yes** | Main article headline (`H1`). |
| `contentHtml` | `string` | **Yes** | Article body in clean HTML (do **not** send Markdown). Use `<h2>` and `<h3>` for sections (auto-generates Table of Contents), `<p>`, `<ul>`, `<ol>`, `<li>`, `<strong>`, `<em>`, `<blockquote>`, `<table>`, `<img src="/api/uploads/..." alt="..." />`, and `<a href="...">`. Do not include `<h1>` or `<script>`. |
| `slug` | `string` | Recommended | Clean kebab-case URL slug (e.g. `digital-visitor-logs-factories`). |
| `subtitle` | `string` | Optional | 2–3 sentence summary shown below `H1` on the blog page. |
| `excerpt` | `string` | Optional | Short 2–3 line card summary shown on `/blog`. |
| `category` | `string` | Optional | Topic label (e.g. `"Visitor Management"`, `"Workplace Security"`). |
| `imageUrl` | `string` | Recommended | Pass `path` or `url` returned from Step 1. |
| `imageAlt` | `string` | Optional | Alt text for the featured image. |
| `keyFacts` | `string[]` | Optional | 3–4 short bullet strings for the top **Key Facts** callout box. |
| `faqs` | `{question, answer}[]` | Optional | Array of `{ "question": "...", "answer": "..." }` items for the FAQ accordion. |
| `readTime` | `string` | Optional | e.g. `"6 min read"`. Auto-calculated if omitted. |
| `publishedAt` | `string` | Optional | Date in `YYYY-MM-DD` format. Defaults to today. |
| `authorName` | `string` | Optional | Defaults to `"GateShield Editorial Team"`. |
| `authorRole` | `string` | Optional | Defaults to `"Workplace Security & Operations"`. |
| `authorBio` | `string` | Optional | Short author bio paragraph. |

### SEO, Canonical, Robots, Open Graph & Article Schema Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `metaTitle` | `string` | SEO `<title>` tag (e.g. `"Digital Visitor Logs for Factories | GateShield"`). |
| `metaDescription` | `string` | SEO `<meta name="description">` (150–160 characters). |
| `canonicalUrl` | `string` | Full canonical URL: `"https://gateshield.pro/blog/<slug>"`. |
| `robotsTag` | `string` | Robots meta directive, e.g. `"index, follow"` or `"index, follow, max-image-preview:large"`. |
| `ogTitle` | `string` | Open Graph `og:title`. |
| `ogDescription` | `string` | Open Graph `og:description`. |
| `ogType` | `string` | Open Graph `og:type` (`"article"` recommended for blog posts). |
| `ogUrl` | `string` | Open Graph `og:url` (`"https://gateshield.pro/blog/<slug>"`). |
| `ogImage` | `string` | Open Graph `og:image` (full `url` from Step 1 recommended). |
| `ogImageAlt` | `string` | Open Graph `og:image:alt`. |
| `articleSchema` | `object` or `string` | Valid Schema.org `Article` (or `BlogPosting`) JSON-LD object (or JSON string). Rendered as `<script type="application/ld+json">` on `/blog/<slug>`. |

---

## Complete Example Payload (With All SEO Fields)

```json
{
  "title": "Why Digital Visitor Logs Are Essential for Modern Factories",
  "slug": "digital-visitor-logs-modern-factories",
  "subtitle": "Handwritten gate books slow down trucks, contractors, and guests while creating audit blind spots.",
  "excerpt": "See how manufacturing facilities replace paper gate registers with 30-second ID scanning and live occupancy logs.",
  "category": "Industrial Security",
  "imageUrl": "/api/uploads/cover-image-1765392000-8f3a1b2c.webp",
  "imageAlt": "Factory gate visitor and vehicle management dashboard",
  "keyFacts": [
    "Cuts gate check-in wait times by up to 80%.",
    "Logs visitors, contractors, and cargo vehicles in dedicated registers.",
    "Provides an instant live headcount for compliance and emergencies."
  ],
  "contentHtml": "<h2>The Problem With Paper Gate Registers</h2><p>Handwritten registers are slow, illegible, and offer zero real-time visibility into who is currently inside your facility.</p><h2>How Digital Check-Ins Work</h2><ul><li><strong>Scan ID:</strong> Capture CNIC or driving licence details in seconds.</li><li><strong>Notify Host:</strong> Send instant arrival alerts via mobile or WhatsApp.</li><li><strong>Issue QR Pass:</strong> Track exact entry and exit timestamps automatically.</li></ul>",
  "faqs": [
    {
      "question": "Does GateShield require proprietary hardware?",
      "answer": "No. GateShield runs on any standard tablet, iPad, smartphone, or web browser."
    }
  ],
  "metaTitle": "Why Digital Visitor Logs Are Essential for Modern Factories | GateShield",
  "metaDescription": "Discover how factories replace handwritten gate registers with 30-second CNIC scanning, QR visitor passes, and audit-ready digital occupancy logs.",
  "canonicalUrl": "https://gateshield.pro/blog/digital-visitor-logs-modern-factories",
  "robotsTag": "index, follow, max-image-preview:large",
  "ogTitle": "Why Digital Visitor Logs Are Essential for Modern Factories",
  "ogDescription": "Replace paper factory gate registers with 30-second CNIC scanning, QR passes, and live contractor tracking.",
  "ogType": "article",
  "ogUrl": "https://gateshield.pro/blog/digital-visitor-logs-modern-factories",
  "ogImage": "https://gateshield.pro/api/uploads/cover-image-1765392000-8f3a1b2c.webp",
  "ogImageAlt": "Factory gate visitor and vehicle management dashboard",
  "articleSchema": {
    "@context": "https://schema.org",
    "@type": "Article",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://gateshield.pro/blog/digital-visitor-logs-modern-factories"
    },
    "headline": "Why Digital Visitor Logs Are Essential for Modern Factories",
    "description": "Discover how factories replace handwritten gate registers with 30-second CNIC scanning, QR visitor passes, and audit-ready digital occupancy logs.",
    "image": [
      "https://gateshield.pro/api/uploads/cover-image-1765392000-8f3a1b2c.webp"
    ],
    "author": {
      "@type": "Organization",
      "name": "GateShield",
      "url": "https://gateshield.pro/"
    },
    "publisher": {
      "@type": "Organization",
      "@id": "https://gateshield.pro/#organization",
      "name": "GateShield",
      "url": "https://gateshield.pro/"
    },
    "datePublished": "2026-12-10",
    "dateModified": "2026-12-10"
  }
}
```
