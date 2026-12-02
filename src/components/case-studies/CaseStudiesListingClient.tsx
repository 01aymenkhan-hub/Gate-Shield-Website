'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronDown,
  MapPin,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import type { CaseStudy } from '@/types/cms';
import { useContactModal } from '@/components/common/ContactModal';
import { landingData } from '@/data/landingData';

interface CaseStudiesListingClientProps {
  caseStudies: CaseStudy[];
}

const LISTING_FAQ_TABS = [
  {
    id: 'implementation',
    label: 'Implementation (3)',
    items: [
      {
        q: 'How quickly can our facility go live with GateShield?',
        a: 'Most single-site offices and factory gates configure their registers and train security guards in under 50 minutes using existing tablets or reception PCs.',
      },
      {
        q: 'Do we need proprietary kiosks or turnstile replacements?',
        a: 'No. GateShield runs directly on standard iPads, Android tablets, smartphones, and web browsers—zero proprietary hardware lock-in.',
      },
      {
        q: 'Can our security team receive onboarding in Urdu and English?',
        a: 'Yes. Our specialists conduct live demos and operator walkthroughs in both English and Urdu so every gate guard feels confident on day one.',
      },
    ],
  },
  {
    id: 'roi',
    label: 'Results & ROI (3)',
    items: [
      {
        q: 'How much lobby or gate wait time does GateShield typically save?',
        a: 'Organizations replacing handwritten CNIC logs typically reduce check-in wait times by up to 80%, completing verified entries in 25 to 30 seconds.',
      },
      {
        q: 'Does GateShield satisfy ISO, buyer compliance, and safety audits?',
        a: 'Yes. Every entry, photo, host approval, and vehicle document is timestamped in a tamper-proof digital log ready for instant inspection.',
      },
      {
        q: 'Can we manage multiple branches or factory gates together?',
        a: 'Yes. Multi-location dashboards let administrators monitor live occupancy and visitor history across every site from one screen.',
      },
    ],
  },
  {
    id: 'industries',
    label: 'Industries (3)',
    items: [
      {
        q: 'Does GateShield work for industrial plants and cargo warehouses?',
        a: 'Yes. Dedicated Contractor and Warehouse Gate modules log labour crews, truck numbers, and photos of incoming/outgoing delivery slips.',
      },
      {
        q: 'Can corporate offices handle job interviews and parcels separately?',
        a: 'Yes. HR teams get a dedicated Interview Candidate Register while receptionists photograph and route parcels with instant staff alerts.',
      },
      {
        q: 'Is GateShield suitable for hospitals, campuses, and residential societies?',
        a: 'Absolutely. Time-bound QR badges and live inside-facility lists help receptions manage visiting hours, campus guests, and gated society entries.',
      },
    ],
  },
];

export const CaseStudiesListingClient: React.FC<
  CaseStudiesListingClientProps
> = ({ caseStudies }) => {
  const { openModal } = useContactModal();
  const [selectedIndustry, setSelectedIndustry] = useState('All Industries');
  const [activeFaqTab, setActiveFaqTab] = useState('implementation');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const industries = useMemo(() => {
    const unique = Array.from(
      new Set(caseStudies.map((cs) => cs.industry).filter(Boolean))
    );
    return ['All Industries', ...unique];
  }, [caseStudies]);

  const featuredStudy = useMemo(() => {
    return caseStudies.find((cs) => cs.isFeatured) || caseStudies[0] || null;
  }, [caseStudies]);

  const filteredStudies = useMemo(() => {
    if (selectedIndustry === 'All Industries') return caseStudies;
    return caseStudies.filter((cs) => cs.industry === selectedIndustry);
  }, [caseStudies, selectedIndustry]);

  const currentFaqGroup =
    LISTING_FAQ_TABS.find((t) => t.id === activeFaqTab) || LISTING_FAQ_TABS[0];

  return (
    <>
      {/* ── Centered Hero (Vizitor Case Studies Hero in GateShield Dark Navy Theme) ── */}
      <section className="gs-cs-hero">
        <div className="gs-cs-container gs-cs-hero-centered">
          <div className="pill-badge">
            <span className="dot-indicator" />
            <span>CASE STUDIES · PROVEN OUTCOMES</span>
          </div>

          <h1 className="gs-cs-hero-h1">
            Real Businesses.{' '}
            <span className="gs-cs-hero-accent">Real Results.</span>
          </h1>

          <p className="gs-cs-hero-sub">
            See how manufacturing plants, corporate headquarters, and medical
            campuses replaced paper registers with GateShield.
          </p>

          {/* 4-Column Stat Summary Strip */}
          <div className="gs-cs-hero-stats-bar">
            <div className="gs-cs-hero-stat">
              <strong>80%</strong>
              <span>Lobby Wait Reduction</span>
            </div>
            <div className="gs-cs-hero-stat">
              <strong>30s</strong>
              <span>Avg Visitor Check-In</span>
            </div>
            <div className="gs-cs-hero-stat">
              <strong>100%</strong>
              <span>Digital Audit Trail</span>
            </div>
            <div className="gs-cs-hero-stat">
              <strong>8+</strong>
              <span>Industries Served</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Main Content on Warm Light Canvas ── */}
      <div className="light-canvas-wrapper light-canvas-top light-canvas-bottom">
        <section className="gs-cs-list-section">
          <div className="gs-cs-container">
            {/* Industry Filter Pills */}
            <div className="gs-cs-filter-row">
              {industries.map((ind) => (
                <button
                  key={ind}
                  type="button"
                  className={`gs-filter-pill ${
                    selectedIndustry === ind ? 'active' : ''
                  }`}
                  onClick={() => setSelectedIndustry(ind)}
                >
                  {ind}
                </button>
              ))}
            </div>

            {/* Featured Case Study Spotlight Card */}
            {featuredStudy && selectedIndustry === 'All Industries' && (
              <div className="gs-cs-featured-card">
                <div className="gs-cs-featured-media">
                  <img
                    src={
                      featuredStudy.coverImage ||
                      '/images/Contrators & Labor.webp'
                    }
                    alt={featuredStudy.companyName}
                    className="gs-cs-featured-img"
                  />
                </div>

                <div className="gs-cs-featured-content">
                  <div className="gs-cs-featured-badges">
                    <span className="gs-cs-ind-pill">
                      {featuredStudy.industry}
                    </span>
                    <span className="gs-cs-featured-label">
                      <Sparkles size={13} />
                      <span>Featured Case Study</span>
                    </span>
                  </div>

                  <h2 className="gs-cs-featured-h3">
                    <Link href={`/case-studies/${featuredStudy.slug}`}>
                      {featuredStudy.title}
                    </Link>
                  </h2>

                  <p className="gs-cs-featured-summary">
                    {featuredStudy.summary}
                  </p>

                  {featuredStudy.quoteText && (
                    <blockquote className="gs-cs-featured-quote">
                      “{featuredStudy.quoteText}”
                      <footer>
                        — {featuredStudy.quoteAuthor || featuredStudy.companyName}
                        {featuredStudy.quoteRole
                          ? `, ${featuredStudy.quoteRole}`
                          : ''}
                      </footer>
                    </blockquote>
                  )}

                  {featuredStudy.heroStats.length > 0 && (
                    <div className="gs-cs-featured-metrics">
                      {featuredStudy.heroStats.slice(0, 3).map((st, idx) => (
                        <div key={idx} className="gs-cs-metric-cell">
                          <strong>{st.value}</strong>
                          <span>{st.label}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <Link
                    href={`/case-studies/${featuredStudy.slug}`}
                    className="gs-cs-featured-btn"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            )}

            {/* 3-Column Case Studies Grid */}
            <div className="gs-cs-grid">
              {filteredStudies.map((cs) => (
                <article key={cs.id} className="gs-cs-card">
                  <Link
                    href={`/case-studies/${cs.slug}`}
                    className="gs-cs-card-visual"
                  >
                    {cs.coverImage ? (
                      <img
                        src={cs.coverImage}
                        alt={cs.companyName}
                        className="gs-cs-card-img"
                      />
                    ) : (
                      <div className="gs-cs-card-monogram-banner">
                        <span className="gs-cs-monogram-circle">
                          {cs.companyMonogram}
                        </span>
                        <strong>{cs.companyName}</strong>
                        {cs.location && <span>{cs.location}</span>}
                      </div>
                    )}
                    <span className="gs-cs-card-ind-overlay">{cs.industry}</span>
                  </Link>

                  <div className="gs-cs-card-body">
                    <h3 className="gs-cs-card-title">
                      <Link href={`/case-studies/${cs.slug}`}>{cs.title}</Link>
                    </h3>

                    <p className="gs-cs-card-excerpt">{cs.summary}</p>

                    {/* 2-Column Metric Highlight Box */}
                    {cs.heroStats.length > 0 && (
                      <div className="gs-cs-card-metric-box">
                        {cs.heroStats.slice(0, 2).map((m, i) => (
                          <div key={i} className="gs-cs-card-metric-item">
                            <strong>{m.value}</strong>
                            <span>{m.label}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Client Spokesperson Row */}
                    <div className="gs-cs-card-author-row">
                      <span className="gs-cs-card-avatar">
                        {cs.companyMonogram}
                      </span>
                      <div>
                        <strong>{cs.quoteAuthor || cs.companyName}</strong>
                        <span>
                          {cs.quoteRole || cs.location || cs.industry}
                        </span>
                      </div>
                    </div>

                    <Link
                      href={`/case-studies/${cs.slug}`}
                      className="gs-cs-card-cta"
                    >
                      <span>Read Case Study</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {/* Mid-Page Royal Blue CTA Banner */}
            <div className="gs-cs-mid-cta-banner">
              <div>
                <h3>Want Results Like These for Your Business?</h3>
                <p>
                  See GateShield running live for your gates, visitors, and
                  contractors in a 15-minute walkthrough.
                </p>
              </div>
              <button
                type="button"
                onClick={openModal}
                className="gs-cs-mid-cta-btn"
              >
                <span>Book a Free Demo</span>
                <ArrowRight size={15} />
              </button>
            </div>

            {/* Tabbed FAQ Section (Vizitor Reference Pattern) */}
            <div className="gs-cs-faq-section">
              <div className="gs-cs-faq-header">
                <span className="gs-eyebrow-label">FAQ</span>
                <h2 className="gs-blog-section-h2">
                  Common Questions From Operations Leaders
                </h2>
              </div>

              <div className="gs-cs-faq-layout">
                <div className="gs-cs-faq-tabs">
                  {LISTING_FAQ_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      className={`gs-cs-faq-tab-btn ${
                        activeFaqTab === tab.id ? 'active' : ''
                      }`}
                      onClick={() => {
                        setActiveFaqTab(tab.id);
                        setOpenFaqIdx(0);
                      }}
                    >
                      <span>{tab.label}</span>
                      <ArrowRight size={14} />
                    </button>
                  ))}

                  <div className="gs-cs-faq-talk-box">
                    <span>Still have questions? Chat directly with us.</span>
                    <a
                      href={landingData.navigation.ctaWhatsApp.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gs-cs-talk-link"
                    >
                      <MessageCircle size={14} />
                      <span>Talk to us</span>
                    </a>
                  </div>
                </div>

                <div className="gs-cs-faq-items">
                  {currentFaqGroup.items.map((item, idx) => {
                    const isOpen = openFaqIdx === idx;
                    return (
                      <div
                        key={idx}
                        className={`gs-faq-item ${isOpen ? 'open' : ''}`}
                      >
                        <button
                          type="button"
                          className="gs-faq-question"
                          onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        >
                          <span className="gs-cs-faq-num-wrap">
                            <span className="gs-cs-faq-num">
                              0{idx + 1}
                            </span>
                            <span>{item.q}</span>
                          </span>
                          <ChevronDown
                            size={17}
                            className={`gs-faq-chevron ${
                              isOpen ? 'rotated' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="gs-faq-answer">{item.a}</div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};
