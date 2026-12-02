'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Link2,
  List,
  Share2,
} from 'lucide-react';
import type { BlogPost, CaseStudy } from '@/types/cms';
import type { TocItem } from '@/lib/blogUtils';
import { formatDisplayDate } from '@/lib/blogUtils';
import { SidebarLeadCard } from '@/components/common/SidebarLeadCard';
import { useContactModal } from '@/components/common/ContactModal';

interface BlogDetailClientProps {
  post: BlogPost;
  preparedHtml: string;
  toc: TocItem[];
  relatedPosts: BlogPost[];
  featuredCaseStudy: CaseStudy | null;
}

export const BlogDetailClient: React.FC<BlogDetailClientProps> = ({
  post,
  preparedHtml,
  toc,
  relatedPosts,
  featuredCaseStudy,
}) => {
  const { openModal } = useContactModal();
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);

  const authorInitial = (post.authorName || 'G').trim().charAt(0).toUpperCase();
  const updatedDate = post.updatedAt
    ? post.updatedAt.slice(0, 10)
    : post.publishedAt;

  const shareUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `https://gateshield.pro/blog/${post.slug}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <>
      {/* ── Article Hero Header (Vizitor 2-Column Split in GateShield Dark Theme) ── */}
      <section className="gs-post-hero">
        <div className="gs-blog-container">
          {/* Breadcrumbs */}
          <nav className="gs-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={13} />
            <Link href="/blog">Blog</Link>
            <ChevronRight size={13} />
            <span className="gs-breadcrumb-current">{post.title}</span>
          </nav>

          <div className="gs-post-hero-grid">
            <div className="gs-post-hero-left">
              {post.category && (
                <span className="gs-post-cat-pill">{post.category}</span>
              )}

              <h1 className="gs-post-h1">{post.title}</h1>

              {post.subtitle && (
                <p className="gs-post-subtitle">{post.subtitle}</p>
              )}

              {/* Author + Metadata Row */}
              <div className="gs-post-meta-row">
                <div className="gs-post-author-chip">
                  <span className="gs-author-avatar">{authorInitial}</span>
                  <div>
                    <span className="gs-author-name">{post.authorName}</span>
                    <span className="gs-post-date">
                      {formatDisplayDate(post.publishedAt)}
                    </span>
                  </div>
                </div>

                {post.readTime && (
                  <span className="gs-meta-pill">
                    <Clock size={13} />
                    <span>{post.readTime}</span>
                  </span>
                )}

                <span className="gs-meta-pill">
                  Updated {updatedDate}
                </span>
              </div>

              {/* Social Share Row */}
              <div className="gs-share-row">
                <span className="gs-share-label">
                  <Share2 size={13} />
                  <span>Share:</span>
                </span>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(
                    `${post.title} - https://gateshield.pro/blog/${post.slug}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gs-share-btn"
                  title="Share on WhatsApp"
                >
                  WhatsApp
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                    `https://gateshield.pro/blog/${post.slug}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gs-share-btn"
                  title="Share on LinkedIn"
                >
                  LinkedIn
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                    post.title
                  )}&url=${encodeURIComponent(
                    `https://gateshield.pro/blog/${post.slug}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gs-share-btn"
                  title="Share on X"
                >
                  X
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                    `https://gateshield.pro/blog/${post.slug}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gs-share-btn"
                  title="Share on Facebook"
                >
                  Facebook
                </a>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="gs-share-btn"
                  title="Copy article link"
                >
                  {copied ? <Check size={13} /> : <Link2 size={13} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div className="gs-post-hero-right">
              <div className="gs-post-featured-img-wrap">
                <img
                  src={post.coverImage || '/images/Visitor Management.webp'}
                  alt={post.coverImageAlt || post.title}
                  className="gs-post-featured-img"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2-Column Article Body on Warm Light Canvas ── */}
      <div className="light-canvas-wrapper light-canvas-top light-canvas-bottom">
        <section className="gs-post-body-section">
          <div className="gs-blog-container">
            <div className="gs-post-body-grid">
              {/* Left Sticky Sidebar (~30%): TOC + Lead Form */}
              <aside className="gs-post-left-sidebar">
                <div className="gs-post-sticky-stack">
                  {toc.length > 0 && (
                    <div className="gs-toc-card">
                      <div className="gs-toc-header">
                        <List size={15} />
                        <span>Table of Contents</span>
                      </div>
                      <ul className="gs-toc-list">
                        {toc.map((item) => (
                          <li
                            key={item.id}
                            className={`gs-toc-item ${
                              item.level === 3 ? 'sub' : ''
                            }`}
                          >
                            <a href={`#${item.id}`}>{item.text}</a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <SidebarLeadCard
                    title="Try GateShield for Free!"
                    subtitle="Digitize your gate or reception desk in under 50 minutes."
                    buttonLabel="Submit"
                  />
                </div>
              </aside>

              {/* Right Main Prose (~70%) */}
              <div className="gs-post-main-col">
                {/* Key Facts Callout Box */}
                {post.keyFacts.length > 0 && (
                  <div className="gs-key-facts-box">
                    <div className="gs-key-facts-title">Key Facts</div>
                    <ul className="gs-key-facts-list">
                      {post.keyFacts.map((fact, idx) => (
                        <li key={idx}>{fact}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Article Rich HTML Content */}
                <div
                  className="gs-blog-prose"
                  dangerouslySetInnerHTML={{ __html: preparedHtml }}
                />

                {/* Inline Mid/End CTA Callout Box */}
                {post.inlineCtaTitle && (
                  <div className="gs-inline-cta-callout">
                    <div>
                      <h4 className="gs-inline-cta-h4">
                        {post.inlineCtaTitle}
                      </h4>
                      {post.inlineCtaDescription && (
                        <p className="gs-inline-cta-p">
                          {post.inlineCtaDescription}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={openModal}
                      className="gs-inline-cta-btn"
                    >
                      <span>Book a Demo</span>
                      <ArrowRight size={15} />
                    </button>
                  </div>
                )}

                {/* Collapsible FAQs Accordion */}
                {post.faqs.length > 0 && (
                  <div className="gs-post-faq-block">
                    <h2 className="gs-post-sub-h2">
                      Frequently Asked Questions
                    </h2>
                    <div className="gs-faq-accordion">
                      {post.faqs.map((faq, idx) => {
                        const isOpen = openFaqIdx === idx;
                        return (
                          <div
                            key={idx}
                            className={`gs-faq-item ${isOpen ? 'open' : ''}`}
                          >
                            <button
                              type="button"
                              className="gs-faq-question"
                              onClick={() =>
                                setOpenFaqIdx(isOpen ? null : idx)
                              }
                              aria-expanded={isOpen}
                            >
                              <span>{faq.question}</span>
                              <ChevronDown
                                size={17}
                                className={`gs-faq-chevron ${
                                  isOpen ? 'rotated' : ''
                                }`}
                              />
                            </button>
                            {isOpen && (
                              <div className="gs-faq-answer">{faq.answer}</div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Inline Case Study Callout Card */}
                {featuredCaseStudy && (
                  <div className="gs-cs-callout-card">
                    <span className="gs-cs-callout-eyebrow">
                      Case study · {featuredCaseStudy.industry}
                    </span>
                    <h4 className="gs-cs-callout-title">
                      See how {featuredCaseStudy.companyName} transformed gate
                      operations
                    </h4>
                    <p className="gs-cs-callout-desc">
                      {featuredCaseStudy.summary}
                    </p>
                    <Link
                      href={`/case-studies/${featuredCaseStudy.slug}`}
                      className="gs-cs-callout-link"
                    >
                      <span>Read the case study</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                )}

                {/* Author Bio Card */}
                <div className="gs-author-bio-card">
                  <div className="gs-author-bio-avatar">{authorInitial}</div>
                  <div className="gs-author-bio-content">
                    <span className="gs-author-bio-eyebrow">AUTHOR BIO</span>
                    <h4 className="gs-author-bio-name">{post.authorName}</h4>
                    {post.authorRole && (
                      <div className="gs-author-bio-role">{post.authorRole}</div>
                    )}
                    {post.authorBio && (
                      <p className="gs-author-bio-text">{post.authorBio}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Product CTA Strip */}
            <div className="gs-product-cta-strip">
              <div className="gs-product-cta-left">
                <span className="gs-eyebrow-label">
                  VISITOR MANAGEMENT SOFTWARE
                </span>
                <h3>
                  See GateShield in action — check in a visitor in under 30
                  seconds
                </h3>
                <p>
                  No proprietary hardware needed · Works on any tablet or
                  browser · 14-day free trial
                </p>
              </div>
              <div className="gs-product-cta-actions">
                <Link href="/#pricing" className="gs-btn-solid-primary">
                  View Pricing
                </Link>
                <button
                  type="button"
                  onClick={openModal}
                  className="gs-btn-outline-primary"
                >
                  Try For Free
                </button>
              </div>
            </div>

            {/* Related / Latest Blogs Section */}
            {relatedPosts.length > 0 && (
              <div className="gs-related-blogs-block">
                <div className="gs-related-header">
                  <h2 className="gs-blog-section-h2">Latest Blog</h2>
                  <Link href="/blog" className="gs-view-all-link">
                    <span>View all articles</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>

                <div className="gs-blog-cards-grid">
                  {relatedPosts.map((rel) => (
                    <article key={rel.id} className="gs-blog-card">
                      <Link
                        href={`/blog/${rel.slug}`}
                        className="gs-blog-card-thumb-wrap"
                      >
                        <img
                          src={
                            rel.coverImage || '/images/Visitor Management.webp'
                          }
                          alt={rel.coverImageAlt || rel.title}
                          className="gs-blog-card-thumb"
                        />
                        {rel.category && (
                          <span className="gs-blog-card-cat-tag">
                            {rel.category}
                          </span>
                        )}
                      </Link>
                      <div className="gs-blog-card-body">
                        <h3 className="gs-blog-card-title">
                          <Link href={`/blog/${rel.slug}`}>{rel.title}</Link>
                        </h3>
                        <div className="gs-blog-card-meta">
                          <span className="gs-blog-meta-item">
                            <Calendar size={13} />
                            <span>{formatDisplayDate(rel.publishedAt)}</span>
                          </span>
                        </div>
                        <p className="gs-blog-card-excerpt">{rel.excerpt}</p>
                        <Link
                          href={`/blog/${rel.slug}`}
                          className="gs-blog-card-link"
                        >
                          <span>Know more</span>
                          <ArrowRight size={15} />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  );
};
