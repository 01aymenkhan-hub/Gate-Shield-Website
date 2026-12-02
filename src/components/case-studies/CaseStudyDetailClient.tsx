'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronRight,
  MapPin,
  Minus,
  Plus,
  X,
} from 'lucide-react';
import type { CaseStudy } from '@/types/cms';
import { SidebarLeadCard } from '@/components/common/SidebarLeadCard';
import { useContactModal } from '@/components/common/ContactModal';

interface CaseStudyDetailClientProps {
  caseStudy: CaseStudy;
  moreStudies: CaseStudy[];
}

function splitParagraphs(text: string): string[] {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

export const CaseStudyDetailClient: React.FC<CaseStudyDetailClientProps> = ({
  caseStudy,
  moreStudies,
}) => {
  const { openModal } = useContactModal();
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const snapshotRows = [
    { label: 'COMPANY', value: caseStudy.companyName },
    { label: 'INDUSTRY', value: caseStudy.industry },
    { label: 'LOCATIONS', value: caseStudy.snapshot.locations || caseStudy.location },
    { label: 'PLAN', value: caseStudy.snapshot.plan || caseStudy.planBadge },
    { label: 'KEY CONTACT', value: caseStudy.snapshot.keyContact || caseStudy.quoteAuthor },
    { label: 'CHECK-IN TYPE', value: caseStudy.snapshot.checkInType },
    { label: 'AUTOMATION', value: caseStudy.snapshot.automation },
  ].filter((r) => r.value);

  return (
    <>
      {/* ── 2-Column Hero (Hard Rock Reference Layout in GateShield Dark Theme) ── */}
      <section className="gs-csd-hero">
        <div className="gs-cs-container">
          <nav className="gs-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={13} />
            <Link href="/case-studies">Case Studies</Link>
            <ChevronRight size={13} />
            <span className="gs-breadcrumb-current">
              {caseStudy.companyName}
            </span>
          </nav>

          <div className="gs-csd-hero-grid">
            {/* Left (~60%) */}
            <div className="gs-csd-hero-left">
              <div className="gs-csd-hero-pills">
                <span className="gs-csd-pill-solid">{caseStudy.industry}</span>
                {caseStudy.planBadge && (
                  <span className="gs-csd-pill-subtle">
                    {caseStudy.planBadge}
                  </span>
                )}
              </div>

              <h1 className="gs-csd-h1">{caseStudy.title}</h1>

              {caseStudy.summary && (
                <p className="gs-csd-summary">{caseStudy.summary}</p>
              )}

              {caseStudy.heroStats.length > 0 && (
                <div className="gs-csd-hero-stats">
                  {caseStudy.heroStats.slice(0, 4).map((st, idx) => (
                    <div key={idx} className="gs-csd-hero-stat-item">
                      <strong>{st.value}</strong>
                      <span>{st.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Right (~40%): Client Brand Card + Quote */}
            <div className="gs-csd-hero-right">
              <div className="gs-csd-client-card">
                {caseStudy.clientLogo ? (
                  <img
                    src={caseStudy.clientLogo}
                    alt={caseStudy.companyName}
                    className="gs-csd-client-logo"
                  />
                ) : (
                  <div className="gs-csd-monogram-badge">
                    {caseStudy.companyMonogram}
                  </div>
                )}

                <h2 className="gs-csd-client-name">{caseStudy.companyName}</h2>

                {caseStudy.location && (
                  <div className="gs-csd-client-loc">
                    <MapPin size={14} />
                    <span>{caseStudy.location}</span>
                  </div>
                )}

                {caseStudy.quoteText && (
                  <div className="gs-csd-hero-quote-box">
                    <p>“{caseStudy.quoteText}”</p>
                    <span>
                      — {caseStudy.quoteAuthor || caseStudy.companyName}
                      {caseStudy.quoteRole ? `, ${caseStudy.quoteRole}` : ''}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2-Column Narrative + Sticky Right Sidebar on Warm Light Canvas ── */}
      <div className="light-canvas-wrapper light-canvas-top light-canvas-bottom">
        <section className="gs-csd-body-section">
          <div className="gs-cs-container">
            <div className="gs-csd-body-grid">
              {/* Left Main Narrative (~67%) */}
              <div className="gs-csd-main-col">
                {caseStudy.coverImage && (
                  <div className="gs-csd-cover-frame">
                    <img
                      src={caseStudy.coverImage}
                      alt={caseStudy.companyName}
                      className="gs-csd-cover-img"
                    />
                  </div>
                )}

                {/* 1. Context */}
                {caseStudy.contextText && (
                  <div className="gs-csd-block">
                    <span className="gs-csd-eyebrow">CONTEXT</span>
                    <h2 className="gs-csd-h2">Operational Background</h2>
                    {splitParagraphs(caseStudy.contextText).map((p, i) => (
                      <p key={i} className="gs-csd-p">
                        {p}
                      </p>
                    ))}
                  </div>
                )}

                {/* 2. About the Company */}
                {caseStudy.aboutCompanyText && (
                  <div className="gs-csd-block">
                    <span className="gs-csd-eyebrow">ABOUT THE COMPANY</span>
                    <h2 className="gs-csd-h2">About {caseStudy.companyName}</h2>
                    {splitParagraphs(caseStudy.aboutCompanyText).map((p, i) => (
                      <p key={i} className="gs-csd-p">
                        {p}
                      </p>
                    ))}
                  </div>
                )}

                {/* 3. The Challenge */}
                {caseStudy.challenges.length > 0 && (
                  <div className="gs-csd-block">
                    <span className="gs-csd-eyebrow">THE CHALLENGE</span>
                    <h2 className="gs-csd-h2">Key Friction Points Before GateShield</h2>
                    {caseStudy.challengesIntro && (
                      <p className="gs-csd-p">{caseStudy.challengesIntro}</p>
                    )}
                    <div className="gs-csd-challenge-grid">
                      {caseStudy.challenges.map((ch, idx) => (
                        <div key={idx} className="gs-csd-challenge-card">
                          <div className="gs-csd-challenge-icon">
                            <AlertTriangle size={17} />
                          </div>
                          <div>
                            <h4>{ch.title}</h4>
                            <p>{ch.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 4. The Solution + Implementation Checklist */}
                {(caseStudy.solutionText ||
                  caseStudy.implementationChecklist.length > 0) && (
                  <div className="gs-csd-block">
                    <span className="gs-csd-eyebrow">THE SOLUTION</span>
                    <h2 className="gs-csd-h2">How GateShield Was Deployed</h2>
                    {splitParagraphs(caseStudy.solutionText).map((p, i) => (
                      <p key={i} className="gs-csd-p">
                        {p}
                      </p>
                    ))}

                    {caseStudy.implementationChecklist.length > 0 && (
                      <div className="gs-csd-checklist-card">
                        <h4>Implementation &amp; Onboarding</h4>
                        <ul>
                          {caseStudy.implementationChecklist.map((item, idx) => (
                            <li key={idx}>
                              <CheckCircle2 size={17} className="gs-csd-check-icon" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                {/* 5. Before / After Transformation Table */}
                {caseStudy.transformationRows.length > 0 && (
                  <div className="gs-csd-block">
                    <span className="gs-csd-eyebrow">TRANSFORMATION</span>
                    <h2 className="gs-csd-h2">Before vs. After GateShield</h2>
                    <div className="gs-csd-transform-table-wrap">
                      <table className="gs-csd-transform-table">
                        <thead>
                          <tr>
                            <th className="before-col">Before GateShield</th>
                            <th className="after-col">After GateShield</th>
                          </tr>
                        </thead>
                        <tbody>
                          {caseStudy.transformationRows.map((row, idx) => (
                            <tr key={idx}>
                              <td className="before-cell">
                                <X size={15} className="before-x" />
                                <span>{row.before}</span>
                              </td>
                              <td className="after-cell">
                                <Check size={15} className="after-check" />
                                <span>{row.after}</span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* 6. The Results (Numbered Outcome Cards) */}
                {caseStudy.results.length > 0 && (
                  <div className="gs-csd-block">
                    <span className="gs-csd-eyebrow">THE RESULTS</span>
                    <h2 className="gs-csd-h2">Measurable Business Impact</h2>
                    {caseStudy.resultsIntro && (
                      <p className="gs-csd-p">{caseStudy.resultsIntro}</p>
                    )}

                    <div className="gs-csd-results-stack">
                      {caseStudy.results.map((res, idx) => (
                        <div key={idx} className="gs-csd-result-card">
                          <div className="gs-csd-result-head">
                            <span className="gs-csd-result-num">
                              0{idx + 1}
                            </span>
                            <div>
                              <h4>{res.title}</h4>
                              {res.summary && <p>{res.summary}</p>}
                            </div>
                          </div>
                          {res.bullets.length > 0 && (
                            <ul className="gs-csd-result-bullets">
                              {res.bullets.map((b, bIdx) => (
                                <li key={bIdx}>
                                  <ArrowRight size={14} />
                                  <span>{b}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 7. Impact at a Glance (4-Column Stat Cards) */}
                {caseStudy.heroStats.length > 0 && (
                  <div className="gs-csd-block">
                    <span className="gs-csd-eyebrow">KEY OUTCOMES</span>
                    <h2 className="gs-csd-h2">Impact at a Glance</h2>
                    <div className="gs-csd-impact-grid">
                      {caseStudy.heroStats.map((st, idx) => (
                        <div key={idx} className="gs-csd-impact-card">
                          <strong>{st.value}</strong>
                          <span>{st.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 8. Full-Width Royal Blue Testimonial Card */}
                {caseStudy.quoteText && (
                  <div className="gs-csd-testimonial-banner">
                    <p className="gs-csd-testimonial-quote">
                      “{caseStudy.quoteText}”
                    </p>
                    <div className="gs-csd-testimonial-author">
                      <span className="gs-csd-testimonial-avatar">
                        {caseStudy.companyMonogram}
                      </span>
                      <div>
                        <strong>
                          {caseStudy.quoteAuthor || caseStudy.companyName}
                        </strong>
                        {caseStudy.quoteRole && (
                          <span>{caseStudy.quoteRole}</span>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* 9. Who This Solution Is Ideal For */}
                {caseStudy.idealFor.length > 0 && (
                  <div className="gs-csd-block">
                    <span className="gs-csd-eyebrow">IDEAL FOR</span>
                    <h2 className="gs-csd-h2">
                      Who This Solution Is Ideal For
                    </h2>
                    <div className="gs-csd-challenge-grid">
                      {caseStudy.idealFor.map((item, idx) => (
                        <div key={idx} className="gs-csd-persona-card">
                          <div className="gs-csd-persona-icon">
                            <Building2 size={17} />
                          </div>
                          <div>
                            <h4>{item.title}</h4>
                            <p>{item.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 10. Case Study FAQs */}
                {caseStudy.faqs.length > 0 && (
                  <div className="gs-csd-block">
                    <span className="gs-csd-eyebrow">FAQ</span>
                    <h2 className="gs-csd-h2">Frequently Asked Questions</h2>
                    <div className="gs-faq-accordion">
                      {caseStudy.faqs.map((faq, idx) => {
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
                            >
                              <span>{faq.question}</span>
                              {isOpen ? (
                                <Minus size={16} className="gs-faq-chevron" />
                              ) : (
                                <Plus size={16} className="gs-faq-chevron" />
                              )}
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
              </div>

              {/* Right Sticky Sidebar (~33%) */}
              <aside className="gs-csd-sidebar">
                <div className="gs-csd-sticky-stack">
                  {/* 1. Case Study Snapshot Card */}
                  {snapshotRows.length > 0 && (
                    <div className="gs-csd-snapshot-card">
                      <h3 className="gs-csd-snapshot-title">
                        Case Study Snapshot
                      </h3>
                      <dl className="gs-csd-snapshot-list">
                        {snapshotRows.map((row, idx) => (
                          <div key={idx} className="gs-csd-snapshot-row">
                            <dt>{row.label}</dt>
                            <dd>{row.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  )}

                  {/* 2. Book a Demo Lead Card */}
                  <SidebarLeadCard
                    title="Book a Demo Now!"
                    subtitle="Get a custom walkthrough tailored to your facility and visitor volume."
                    buttonLabel="Submit"
                  />

                  {/* 3. More Case Studies Card */}
                  {moreStudies.length > 0 && (
                    <div className="gs-csd-more-card">
                      <h4 className="gs-csd-more-title">More Case Studies</h4>
                      <div className="gs-csd-more-list">
                        {moreStudies.map((ms) => (
                          <Link
                            key={ms.id}
                            href={`/case-studies/${ms.slug}`}
                            className="gs-csd-more-item"
                          >
                            <span className="gs-csd-more-monogram">
                              {ms.companyMonogram}
                            </span>
                            <div>
                              <strong>{ms.companyName}</strong>
                              <span>
                                {ms.industry}
                                {ms.heroStats[0]
                                  ? ` · ${ms.heroStats[0].value} ${ms.heroStats[0].label}`
                                  : ''}
                              </span>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </aside>
            </div>

            {/* Bottom Royal Blue CTA Banner */}
            <div className="gs-csd-bottom-cta">
              <h2>
                Ready to Automate Your Gate Check-In Like{' '}
                {caseStudy.companyName}?
              </h2>
              <p>
                Move beyond paper registers with CNIC scanning, QR passes, and
                real-time occupancy visibility.
              </p>
              <div className="gs-csd-bottom-cta-btns">
                <button
                  type="button"
                  onClick={openModal}
                  className="gs-csd-cta-white"
                >
                  <span>Book a Free Demo</span>
                  <ArrowRight size={15} />
                </button>
                <Link href="/case-studies" className="gs-csd-cta-outline">
                  View All Case Studies
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};
