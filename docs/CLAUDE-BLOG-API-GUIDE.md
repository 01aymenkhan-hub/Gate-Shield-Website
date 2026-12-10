# GateShield Draft Blog API Guide (For Claude)

Use this endpoint to submit HTML blog articles directly into GateShield's CMS as **drafts**. Every post created through this API is automatically saved with `status: "draft"` until an admin reviews and publishes it in `/admin`.

---

## 1. Endpoint & Authentication

- **Method:** `POST`
- **Production URL:** `https://gateshield.pro/api/v1/blogs`
- **Headers:**
  ```http
  Authorization: Bearer <BLOG_API_TOKEN>
  Content-Type: application/json
  ```
  *(Read `BLOG_API_TOKEN` from your `.env` environment variable.)*

---

## 2. Request Body Fields (JSON)

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `title` | `string` | **Yes** | Main article headline (`H1`). |
| `contentHtml` | `string` | **Yes** | Article body in clean HTML (do **not** send Markdown). Use `<h2>` and `<h3>` for sections (auto-generates Table of Contents), `<p>`, `<ul>`, `<ol>`, `<li>`, `<strong>`, `<em>`, `<blockquote>`, `<table>`, `<img src="..." alt="..." />`, and `<a href="...">`. Do not include `<h1>` or `<script>`. |
| `slug` | `string` | Optional | URL slug (e.g. `qr-visitor-passes-guide`). Auto-generated from `title` if omitted. |
| `subtitle` | `string` | Optional | 2–3 sentence summary shown below the `H1` on the blog page. |
| `excerpt` | `string` | Optional | Short 2–3 line card summary shown on `/blog`. Auto-generated if omitted. |
| `category` | `string` | Optional | Topic label (e.g. `"Visitor Management"`, `"Workplace Security"`, `"Compliance & Safety"`). |
| `imageUrl` | `string` | Optional | Full URL (or `/images/...` path) for the 16:9 featured cover image. (`coverImage` also works). |
| `imageAlt` | `string` | Optional | Alt text for the featured image (`coverImageAlt` also works). |
| `keyFacts` | `string[]` | Optional | 3–4 short bullet strings displayed in the top **Key Facts** callout box. |
| `faqs` | `{question, answer}[]` | Optional | Array of `{ "question": "...", "answer": "..." }` items rendered as an FAQ accordion at the end of the article. |
| `readTime` | `string` | Optional | e.g. `"6 min read"`. Auto-calculated from word count if omitted. |
| `publishedAt` | `string` | Optional | Date in `YYYY-MM-DD` format. Defaults to today. |
| `authorName` | `string` | Optional | Defaults to `"GateShield Editorial Team"`. |
| `authorRole` | `string` | Optional | Defaults to `"Workplace Security & Operations"`. |
| `authorBio` | `string` | Optional | Short author bio paragraph. |
| `inlineCtaTitle` | `string` | Optional | Mid-article demo callout heading. |
| `inlineCtaDescription` | `string` | Optional | Mid-article demo callout subtext. |

---

## 3. Example `curl` Request

```bash
curl -X POST "https://gateshield.pro/api/v1/blogs" \
  -H "Authorization: Bearer $BLOG_API_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Why Digital Visitor Logs Are Essential for Modern Factories",
    "slug": "digital-visitor-logs-modern-factories",
    "subtitle": "Handwritten gate books slow down trucks, contractors, and guests while creating audit blind spots.",
    "excerpt": "See how manufacturing facilities replace paper gate registers with 30-second ID scanning and live occupancy logs.",
    "category": "Industrial Security",
    "imageUrl": "https://gateshield.pro/images/Warehouse%20Management.webp",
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
    ]
  }'
```

---

## 4. Responses

- **`201 Created` (Success):**
  ```json
  {
    "ok": true,
    "message": "Blog post saved in draft mode.",
    "blog": {
      "id": 4,
      "slug": "digital-visitor-logs-modern-factories",
      "title": "Why Digital Visitor Logs Are Essential for Modern Factories",
      "category": "Industrial Security",
      "status": "draft",
      "readTime": "1 min read",
      "coverImage": "https://gateshield.pro/images/Warehouse%20Management.webp",
      "publishedAt": "2026-12-10",
      "createdAt": "2026-12-10T15:45:00.000Z"
    }
  }
  ```
- **`400 Bad Request`:** Missing `title` or `contentHtml`, or invalid JSON.
- **`401 Unauthorized`:** Missing or invalid Bearer token.
- **`429 Too Many Requests`:** Too many failed token attempts from the same IP.
