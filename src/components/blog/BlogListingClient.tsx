'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Search,
  ShieldCheck,
} from 'lucide-react';
import type { BlogPost } from '@/types/cms';
import { formatDisplayDate } from '@/lib/blogUtils';
import { useContactModal } from '@/components/common/ContactModal';

interface BlogListingClientProps {
  posts: BlogPost[];
}

export const BlogListingClient: React.FC<BlogListingClientProps> = ({
  posts,
}) => {
  const { openModal } = useContactModal();
  const [searchInput, setSearchInput] = useState('');
  const [appliedQuery, setAppliedQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [pageSize, setPageSize] = useState(12);
  const [currentPage, setCurrentPage] = useState(1);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(posts.map((p) => p.category).filter(Boolean))
    );
    return ['All', ...unique];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const q = appliedQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const categoryMatch =
        selectedCategory === 'All' || post.category === selectedCategory;
      if (!categoryMatch) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q)
      );
    });
  }, [posts, appliedQuery, selectedCategory]);

  const totalItems = filteredPosts.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * pageSize;
  const paginatedPosts = filteredPosts.slice(startIdx, startIdx + pageSize);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedQuery(searchInput);
    setCurrentPage(1);
  };

  return (
    <>
      {/* ── Hero Section (Vizitor 2-Col Split in GateShield Dark Navy Theme) ── */}
      <section className="gs-blog-hero">
        <div className="gs-blog-hero-container">
          <div className="gs-blog-hero-left">
            <div className="pill-badge">
              <span className="dot-indicator" />
              <span>OUR BLOG · WORKPLACE INSIGHTS</span>
            </div>

            <h1 className="gs-blog-hero-h1">
              Insights For{' '}
              <span className="gs-blog-hero-accent">Smarter Workplaces.</span>
            </h1>

            <p className="gs-blog-hero-sub">
              Practical strategies on visitor management, gate compliance,
              contractor safety, and modern reception operations.
            </p>

            <div className="gs-blog-hero-capture">
              <button
                type="button"
                onClick={openModal}
                className="gs-blog-hero-primary-btn"
              >
                <ShieldCheck size={17} />
                <span>Try GateShield For Free</span>
                <ArrowRight size={15} />
              </button>
              <Link href="/case-studies" className="gs-blog-hero-secondary-btn">
                <span>Explore Case Studies</span>
              </Link>
            </div>
          </div>

          <div className="gs-blog-hero-right">
            <div className="gs-blog-hero-visual-card">
              <img
                src="/images/Visitor Management.webp"
                alt="GateShield Workplace Reception Dashboard"
                className="gs-blog-hero-img"
              />
              <div className="gs-blog-hero-float-chip">
                <span className="gs-float-dot" />
                <div>
                  <strong>30-Second Check-Ins</strong>
                  <span>CNIC Scan · Watchlist · QR Pass</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Main Listing Body on GateShield Warm Light Canvas ── */}
      <div className="light-canvas-wrapper light-canvas-top light-canvas-bottom">
        <section className="gs-blog-list-section">
          <div className="gs-blog-container">
            {/* Sub-header & Search Row */}
            <div className="gs-blog-subheader-row">
              <div className="gs-blog-subheader-left">
                <span className="gs-eyebrow-label">OUR BLOG</span>
                <h2 className="gs-blog-section-h2">Latest News &amp; Guides</h2>
                <p className="gs-blog-editorial-note">
                  Written and reviewed by the GateShield Workplace Security Team
                </p>
              </div>

              <form
                onSubmit={handleSearchSubmit}
                className="gs-blog-search-form"
                role="search"
              >
                <Search size={17} className="gs-blog-search-icon" />
                <input
                  type="search"
                  placeholder="Search articles and guides..."
                  value={searchInput}
                  onChange={(e) => {
                    setSearchInput(e.target.value);
                    setAppliedQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="gs-blog-search-input"
                />
                <button type="submit" className="gs-blog-search-btn">
                  SEARCH
                </button>
              </form>
            </div>

            {/* Category Filter Pills */}
            {categories.length > 2 && (
              <div className="gs-filter-pills-row">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`gs-filter-pill ${
                      selectedCategory === cat ? 'active' : ''
                    }`}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setCurrentPage(1);
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}

            {/* 3-Column Blog Cards Grid */}
            {paginatedPosts.length === 0 ? (
              <div className="gs-empty-state">
                <h3>No matching articles found</h3>
                <p>Try clearing your search filter or selecting another topic.</p>
                <button
                  type="button"
                  className="gs-reset-filter-btn"
                  onClick={() => {
                    setSearchInput('');
                    setAppliedQuery('');
                    setSelectedCategory('All');
                    setCurrentPage(1);
                  }}
                >
                  Show all articles
                </button>
              </div>
            ) : (
              <div className="gs-blog-cards-grid">
                {paginatedPosts.map((post) => (
                  <article key={post.id} className="gs-blog-card">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="gs-blog-card-thumb-wrap"
                    >
                      <img
                        src={post.coverImage || '/images/Visitor Management.webp'}
                        alt={post.coverImageAlt || post.title}
                        className="gs-blog-card-thumb"
                      />
                      {post.category && (
                        <span className="gs-blog-card-cat-tag">
                          {post.category}
                        </span>
                      )}
                    </Link>

                    <div className="gs-blog-card-body">
                      <h3 className="gs-blog-card-title">
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h3>

                      <div className="gs-blog-card-meta">
                        <span className="gs-blog-meta-item">
                          <Calendar size={13} />
                          <span>{formatDisplayDate(post.publishedAt)}</span>
                        </span>
                        {post.readTime && (
                          <span className="gs-blog-meta-item">
                            <Clock size={13} />
                            <span>{post.readTime}</span>
                          </span>
                        )}
                      </div>

                      <p className="gs-blog-card-excerpt">{post.excerpt}</p>

                      <Link
                        href={`/blog/${post.slug}`}
                        className="gs-blog-card-link"
                      >
                        <span>Know more</span>
                        <ArrowRight size={15} />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Full-Width Pagination Bar (Vizitor Reference Pattern) */}
            {totalItems > 0 && (
              <div className="gs-pagination-bar">
                <div className="gs-pagination-left">
                  <label htmlFor="blog-page-size">Items per page:</label>
                  <select
                    id="blog-page-size"
                    value={pageSize}
                    onChange={(e) => {
                      setPageSize(Number(e.target.value));
                      setCurrentPage(1);
                    }}
                    className="gs-pagination-select"
                  >
                    {[6, 12, 24, 50].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="gs-pagination-center">
                  Showing {startIdx + 1}–
                  {Math.min(startIdx + pageSize, totalItems)} of {totalItems}{' '}
                  {totalItems === 1 ? 'article' : 'articles'}
                </div>

                <div className="gs-pagination-right">
                  <button
                    type="button"
                    className="gs-page-nav-btn"
                    disabled={safePage <= 1}
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    aria-label="Previous page"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <span className="gs-page-indicator">
                    {safePage} / {totalPages}
                  </span>
                  <button
                    type="button"
                    className="gs-page-nav-btn"
                    disabled={safePage >= totalPages}
                    onClick={() =>
                      setCurrentPage((p) => Math.min(totalPages, p + 1))
                    }
                    aria-label="Next page"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  );
};
