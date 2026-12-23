'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowUpRight,
  BarChart3,
  Bell,
  Briefcase,
  Building2,
  Calendar,
  Camera,
  Car,
  Check,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Clock,
  CreditCard,
  Crown,
  Factory,
  FileText,
  Globe,
  HardHat,
  Home,
  Hospital,
  IdCard,
  Info,
  KeyRound,
  Layers,
  Lock,
  Mail,
  MessageSquare,
  Package,
  QrCode,
  ScanLine,
  ShieldCheck,
  Smartphone,
  Tablet,
  Truck,
  Users,
  Zap,
} from 'lucide-react';
import type { ProductIconName, ProductPageConfig } from '@/types/productPage';
import { useContactModal } from '@/components/common/ContactModal';

function renderIcon(name: ProductIconName, size = 20) {
  switch (name) {
    case 'shield':
      return <ShieldCheck size={size} />;
    case 'scan':
      return <ScanLine size={size} />;
    case 'qr':
      return <QrCode size={size} />;
    case 'bell':
      return <Bell size={size} />;
    case 'badge':
      return <IdCard size={size} />;
    case 'chart':
      return <BarChart3 size={size} />;
    case 'building':
      return <Building2 size={size} />;
    case 'calendar':
      return <Calendar size={size} />;
    case 'package':
      return <Package size={size} />;
    case 'truck':
      return <Truck size={size} />;
    case 'users':
      return <Users size={size} />;
    case 'crown':
      return <Crown size={size} />;
    case 'clock':
      return <Clock size={size} />;
    case 'check':
      return <Check size={size} />;
    case 'alert':
      return <AlertTriangle size={size} />;
    case 'file':
      return <FileText size={size} />;
    case 'lock':
      return <Lock size={size} />;
    case 'globe':
      return <Globe size={size} />;
    case 'layers':
      return <Layers size={size} />;
    case 'zap':
      return <Zap size={size} />;
    case 'camera':
      return <Camera size={size} />;
    case 'car':
      return <Car size={size} />;
    case 'clipboard':
      return <ClipboardCheck size={size} />;
    case 'factory':
      return <Factory size={size} />;
    case 'hospital':
      return <Hospital size={size} />;
    case 'briefcase':
      return <Briefcase size={size} />;
    case 'hardhat':
      return <HardHat size={size} />;
    case 'key':
      return <KeyRound size={size} />;
    case 'mail':
      return <Mail size={size} />;
    case 'smartphone':
      return <Smartphone size={size} />;
    default:
      return <ShieldCheck size={size} />;
  }
}

function renderFaqCatIcon(name: 'info' | 'device' | 'shield' | 'pricing') {
  switch (name) {
    case 'info':
      return <Info size={16} />;
    case 'device':
      return <Tablet size={16} />;
    case 'shield':
      return <ShieldCheck size={16} />;
    case 'pricing':
      return <CreditCard size={16} />;
  }
}

export const ProductModulePageClient: React.FC<{
  config: ProductPageConfig;
}> = ({ config }) => {
  const { openModal } = useContactModal();

  const [activeFeatureTab, setActiveFeatureTab] = useState(
    config.featureTabs?.tabs[0]?.id ?? ''
  );
  const [activeFaqCat, setActiveFaqCat] = useState(
    config.faqs.categories[0]?.id ?? ''
  );
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const currentTab =
    config.featureTabs?.tabs.find((t) => t.id === activeFeatureTab) ??
    config.featureTabs?.tabs[0];

  const currentFaqCategory =
    config.faqs.categories.find((c) => c.id === activeFaqCat) ??
    config.faqs.categories[0];

  const renderStatsBar = () => {
    if (!config.statsBar) return null;
    const isThree = config.statsBar.items.length === 3;
    return (
      <section className="gs-prod-stats-bar" aria-label="Key metrics">
        <div className="gs-prod-container">
          <div
            className={`gs-prod-stats-grid ${
              isThree ? 'gs-prod-stats-grid--3' : ''
            }`}
          >
            {config.statsBar.items.map((stat) => (
              <div key={stat.value + stat.label} className="gs-prod-stat-item">
                <div className="gs-prod-stat-num">{stat.value}</div>
                <p className="gs-prod-stat-text">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  const renderFinalCta = () => (
    <section className="gs-prod-final-cta">
      <div className="gs-prod-container">
        <div className="gs-prod-final-cta-inner">
          <h2 className="gs-prod-final-cta-h2">{config.finalCta.title}</h2>
          <p className="gs-prod-final-cta-sub">{config.finalCta.subtitle}</p>
          <div className="gs-prod-final-cta-btns">
            <button
              type="button"
              onClick={openModal}
              className="gs-prod-btn-primary"
            >
              <span>{config.finalCta.primaryLabel}</span>
              <ArrowUpRight size={16} />
            </button>
            <button
              type="button"
              onClick={openModal}
              className="gs-prod-btn-secondary"
            >
              <span>{config.finalCta.secondaryLabel}</span>
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );

  const renderFaqSection = () => (
    <section className="gs-prod-white-section" id="faqs">
      <div className="gs-prod-container">
        <div className="gs-prod-section-header">
          <span className="gs-prod-eyebrow gs-prod-eyebrow--light">
            <span className="gs-prod-eyebrow-dot" />
            <span>{config.faqs.eyebrow}</span>
          </span>
          <h2 className="gs-prod-h2 gs-prod-h2--light">{config.faqs.title}</h2>
          <p className="gs-prod-sub gs-prod-sub--light">
            {config.faqs.subtitle}
          </p>
        </div>

        <div className="gs-prod-faq-grid">
          <div>
            <div className="gs-prod-faq-cats" role="tablist">
              {config.faqs.categories.map((cat) => {
                const isActive = cat.id === currentFaqCategory?.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveFaqCat(cat.id);
                      setOpenFaqIdx(0);
                    }}
                    className={`gs-prod-faq-cat ${isActive ? 'active' : ''}`}
                  >
                    <span className="gs-prod-faq-cat-icon">
                      {renderFaqCatIcon(cat.icon)}
                    </span>
                    <span className="gs-prod-faq-cat-name">{cat.label}</span>
                    <span className="gs-prod-faq-cat-count">
                      {cat.items.length}
                    </span>
                    <ChevronRight size={15} />
                  </button>
                );
              })}
            </div>

            <div className="gs-prod-faq-cta-box">
              <div className="gs-prod-faq-cta-left">
                <MessageSquare size={18} color="#3a57a1" />
                <span>Still have questions?</span>
              </div>
              <button
                type="button"
                onClick={openModal}
                className="gs-prod-faq-cta-btn"
              >
                Talk to us
              </button>
            </div>
          </div>

          <div className="gs-prod-faq-list" role="tabpanel">
            {currentFaqCategory?.items.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.question}
                  className={`gs-prod-faq-item ${isOpen ? 'open' : ''}`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="gs-prod-faq-q"
                  >
                    <span className="gs-prod-faq-num">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="gs-prod-faq-q-text">{faq.question}</span>
                    <ChevronDown size={18} className="gs-prod-faq-chevron" />
                  </button>
                  {isOpen && (
                    <div className="gs-prod-faq-a">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );

  return (
    <div className="gs-prod-page">
      {/* 1. BREADCRUMB + 2-COLUMN HERO */}
      <section className="gs-prod-hero">
        <div className="gs-prod-container">
          <nav className="gs-prod-breadcrumb" aria-label="Breadcrumb">
            <ol className="gs-prod-bc-list">
              <li>
                <Link href="/" className="gs-prod-bc-link">
                  <Home size={13} />
                  <span>Home</span>
                </Link>
              </li>
              <li className="gs-prod-bc-sep" aria-hidden="true">
                <ChevronRight size={13} />
              </li>
              <li className="gs-prod-bc-current" aria-current="page">
                {config.breadcrumbLabel}
              </li>
            </ol>
          </nav>

          <div className="gs-prod-hero-grid">
            <div>
              <span className="gs-prod-eyebrow gs-prod-eyebrow--dark">
                <span className="gs-prod-eyebrow-dot" />
                <span>{config.hero.eyebrow}</span>
              </span>

              <h1 className="gs-prod-hero-h1">
                {config.hero.headingPrefix}
                <span className="gs-prod-hero-accent">
                  {config.hero.headingAccent}
                </span>
              </h1>

              <p className="gs-prod-hero-sub">{config.hero.subheading}</p>

              <div className="gs-prod-hero-ctas">
                <button
                  type="button"
                  onClick={openModal}
                  className="gs-prod-btn-primary"
                >
                  <span>{config.hero.primaryCta}</span>
                  <ArrowUpRight size={16} />
                </button>
                <button
                  type="button"
                  onClick={openModal}
                  className="gs-prod-btn-secondary"
                >
                  <span>{config.hero.secondaryCta}</span>
                  <ArrowUpRight size={16} />
                </button>
              </div>

              <p className="gs-prod-hero-meta">
                {config.hero.metricsLine.map((m, idx) => (
                  <React.Fragment key={m.strong}>
                    {idx > 0 && ' · '}
                    <strong>{m.strong}</strong> {m.text}
                  </React.Fragment>
                ))}
              </p>

              <div
                className="gs-prod-hero-sectors"
                aria-label="Industries served"
              >
                {config.hero.sectors.map((sector) => (
                  <span key={sector} className="gs-prod-sector-tag">
                    {sector}
                  </span>
                ))}
              </div>
            </div>

            <div className="gs-prod-hero-visual">
              <div className="gs-prod-hero-chip gs-prod-hero-chip--top">
                <span className="gs-prod-chip-dot gs-prod-chip-dot--green" />
                <div>
                  <span className="gs-prod-chip-title">
                    {config.hero.chipTop.title}
                  </span>
                  <span className="gs-prod-chip-sub">
                    {config.hero.chipTop.sub}
                  </span>
                </div>
              </div>

              <div className="gs-prod-browser-frame">
                <div className="gs-prod-browser-bar">
                  <div className="gs-prod-browser-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="gs-prod-browser-url">
                    {config.hero.heroUrl}
                  </span>
                </div>
                <img
                  src={config.hero.heroImage}
                  alt={config.hero.heroImageAlt}
                  width={1600}
                  height={1000}
                  className="gs-prod-browser-img"
                />
              </div>

              <div className="gs-prod-hero-chip gs-prod-hero-chip--bottom">
                <span className="gs-prod-chip-dot gs-prod-chip-dot--blue" />
                <div>
                  <span className="gs-prod-chip-title">
                    {config.hero.chipBottom.title}
                  </span>
                  <span className="gs-prod-chip-sub">
                    {config.hero.chipBottom.sub}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Optional Stats Bar right after hero */}
      {config.statsBar?.placement === 'after-hero' && renderStatsBar()}

      {/* 2. EXPLAINER / WHAT IS SECTION */}
      {config.explainer && (
        <section
          className={
            config.explainer.theme === 'dark'
              ? 'gs-prod-def-section'
              : 'gs-prod-light-section'
          }
        >
          <div className="gs-prod-container">
            {config.explainer.theme === 'dark' ? (
              <>
                <div className="gs-prod-def-copy">
                  <span className="gs-prod-eyebrow gs-prod-eyebrow--dark">
                    <span className="gs-prod-eyebrow-dot" />
                    <span>{config.explainer.eyebrow}</span>
                  </span>
                  <h2 className="gs-prod-h2 gs-prod-h2--dark">
                    {config.explainer.title}
                  </h2>
                  {config.explainer.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                  {config.explainer.guideLink && (
                    <Link
                      href={config.explainer.guideLink.href}
                      className="gs-prod-ctx-link gs-prod-ctx-link--light"
                    >
                      <span>{config.explainer.guideLink.label}</span>
                      <ArrowUpRight size={15} />
                    </Link>
                  )}
                </div>

                {config.explainer.image && (
                  <div className="gs-prod-wide-frame-wrap">
                    <div className="gs-prod-browser-frame">
                      <div className="gs-prod-browser-bar">
                        <div
                          className="gs-prod-browser-dots"
                          aria-hidden="true"
                        >
                          <span />
                          <span />
                          <span />
                        </div>
                        <span className="gs-prod-browser-url">
                          {config.explainer.screenUrl || 'company.gateshield.pro'}
                        </span>
                      </div>
                      <img
                        src={config.explainer.image}
                        alt={config.explainer.imageAlt || config.explainer.title}
                        width={1600}
                        height={1000}
                        className="gs-prod-browser-img"
                      />
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="gs-prod-explainer-card">
                <span className="gs-prod-eyebrow gs-prod-eyebrow--light">
                  <span className="gs-prod-eyebrow-dot" />
                  <span>{config.explainer.eyebrow}</span>
                </span>
                <h2 className="gs-prod-h2 gs-prod-h2--light">
                  {config.explainer.title}
                </h2>
                {config.explainer.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
                {config.explainer.guideLink && (
                  <div style={{ marginTop: 18 }}>
                    <Link
                      href={config.explainer.guideLink.href}
                      className="gs-prod-ctx-link"
                    >
                      <span>{config.explainer.guideLink.label}</span>
                      <ArrowUpRight size={15} />
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 3. PROBLEMS / PAIN POINTS GRID */}
      {config.problems && (
        <section className="gs-prod-white-section">
          <div className="gs-prod-container">
            <div className="gs-prod-section-header">
              <span className="gs-prod-eyebrow gs-prod-eyebrow--light">
                <span className="gs-prod-eyebrow-dot" />
                <span>{config.problems.eyebrow}</span>
              </span>
              <h2 className="gs-prod-h2 gs-prod-h2--light">
                {config.problems.title}
              </h2>
              <p className="gs-prod-sub gs-prod-sub--light">
                {config.problems.subtitle}
              </p>
            </div>

            <div className="gs-prod-grid-3">
              {config.problems.cards.map((card) => (
                <div key={card.title} className="gs-prod-feat-card">
                  <div className="gs-prod-icon-box">
                    {renderIcon(card.icon)}
                  </div>
                  <h3 className="gs-prod-feat-title">{card.title}</h3>
                  {card.subtitle && (
                    <div className="gs-prod-card-subtitle">{card.subtitle}</div>
                  )}
                  <p
                    className="gs-prod-feat-desc"
                    style={{ marginBottom: 0 }}
                  >
                    {card.description}
                  </p>
                </div>
              ))}
            </div>

            {config.problems.bottomNote && (
              <div className="gs-prod-bottom-note">
                {config.problems.bottomNote}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Optional Stats Bar right after problems */}
      {config.statsBar?.placement === 'after-problems' && renderStatsBar()}

      {/* 4. SPLIT SOLUTION + LIVE PREVIEW */}
      {config.solutionSplit && (
        <section className="gs-prod-light-section">
          <div className="gs-prod-container">
            <div className="gs-prod-section-header">
              <span className="gs-prod-eyebrow gs-prod-eyebrow--light">
                <span className="gs-prod-eyebrow-dot" />
                <span>{config.solutionSplit.eyebrow}</span>
              </span>
              <h2 className="gs-prod-h2 gs-prod-h2--light">
                {config.solutionSplit.title}
              </h2>
              <p className="gs-prod-sub gs-prod-sub--light">
                {config.solutionSplit.subtitle}
              </p>
            </div>

            <div className="gs-prod-sol-grid">
              <div>
                <ul className="gs-prod-sol-bullets">
                  {config.solutionSplit.bullets.map((b) => (
                    <li key={b}>
                      <span className="gs-prod-check-icon" aria-hidden="true">
                        <Check size={13} strokeWidth={3} />
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="gs-prod-sol-actions">
                  <button
                    type="button"
                    onClick={openModal}
                    className="gs-prod-btn-primary"
                  >
                    <span>{config.solutionSplit.primaryCta}</span>
                    <ArrowUpRight size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={openModal}
                    className="gs-prod-btn-ghost"
                  >
                    <span>{config.solutionSplit.secondaryCta}</span>
                    <ArrowUpRight size={15} />
                  </button>
                </div>
              </div>

              <div>
                <div className="gs-prod-browser-frame gs-prod-browser-frame--light">
                  <div className="gs-prod-browser-bar">
                    <div className="gs-prod-browser-dots" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </div>
                    <span className="gs-prod-browser-url">
                      {config.solutionSplit.screenUrl}
                    </span>
                  </div>
                  <img
                    src={config.solutionSplit.image}
                    alt={config.solutionSplit.imageAlt}
                    width={1600}
                    height={1000}
                    className="gs-prod-browser-img"
                  />
                </div>

                <div className="gs-prod-preview-stats">
                  {config.solutionSplit.previewStats.map((st) => (
                    <div
                      key={st.label}
                      className="gs-prod-preview-stat-box"
                    >
                      <strong>{st.value}</strong>
                      <span>{st.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 5. INTERACTIVE VERTICAL FEATURE TABS SHOWCASE */}
      {config.featureTabs && currentTab && (
        <section className="gs-prod-white-section" id="features">
          <div className="gs-prod-container">
            <div className="gs-prod-section-header">
              <span className="gs-prod-eyebrow gs-prod-eyebrow--light">
                <span className="gs-prod-eyebrow-dot" />
                <span>{config.featureTabs.eyebrow}</span>
              </span>
              <h2 className="gs-prod-h2 gs-prod-h2--light">
                {config.featureTabs.title}
              </h2>
              <p className="gs-prod-sub gs-prod-sub--light">
                {config.featureTabs.subtitle}
              </p>
            </div>

            <div className="gs-prod-vtabs-layout">
              <div
                className="gs-prod-vtabs-nav"
                role="tablist"
                aria-label="Product feature tabs"
              >
                {config.featureTabs.tabs.map((tab) => {
                  const isActive = tab.id === currentTab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFeatureTab(tab.id)}
                      className={`gs-prod-vtab-btn ${isActive ? 'active' : ''}`}
                    >
                      <span className="gs-prod-vtab-icon">
                        {renderIcon(tab.icon, 17)}
                      </span>
                      <span>{tab.tabLabel}</span>
                    </button>
                  );
                })}
              </div>

              <div className="gs-prod-vtab-panel" role="tabpanel">
                <div className="gs-prod-browser-frame gs-prod-browser-frame--light">
                  <div className="gs-prod-browser-bar">
                    <div className="gs-prod-browser-dots" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </div>
                    <span className="gs-prod-browser-url">
                      {currentTab.screenUrl}
                    </span>
                  </div>
                  <img
                    key={currentTab.image}
                    src={currentTab.image}
                    alt={currentTab.imageAlt}
                    width={1600}
                    height={1000}
                    className="gs-prod-browser-img"
                  />
                </div>

                <div className="gs-prod-vtab-copy">
                  <h3>{currentTab.heading}</h3>
                  <p>{currentTab.description}</p>
                  <ul className="gs-prod-checklist">
                    {currentTab.bullets.map((b) => (
                      <li key={b}>
                        <span className="gs-prod-check-icon" aria-hidden="true">
                          <Check size={13} strokeWidth={3} />
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 6. HOW IT WORKS — 4-STEP HORIZONTAL JOURNEY */}
      <section className="gs-prod-light-section" id="how-it-works">
        <div className="gs-prod-container">
          <div className="gs-prod-section-header">
            <span className="gs-prod-eyebrow gs-prod-eyebrow--light">
              <span className="gs-prod-eyebrow-dot" />
              <span>{config.howItWorks.eyebrow}</span>
            </span>
            <h2 className="gs-prod-h2 gs-prod-h2--light">
              {config.howItWorks.title}
            </h2>
            <p className="gs-prod-sub gs-prod-sub--light">
              {config.howItWorks.subtitle}
            </p>
          </div>

          <div className="gs-prod-how-steps">
            {config.howItWorks.steps.map((step) => (
              <div
                key={step.number}
                id={`step-${step.number}`}
                className="gs-prod-how-step"
              >
                <div className="gs-prod-how-num">{step.number}</div>
                <div>
                  <span className="gs-prod-how-tag">{step.phase}</span>
                  <h3 className="gs-prod-how-title">{step.title}</h3>
                  <p className="gs-prod-how-desc">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          {config.howItWorks.ctaRow && (
            <div className="gs-prod-center-action">
              <div
                style={{
                  display: 'inline-flex',
                  flexWrap: 'wrap',
                  gap: 12,
                  justifyContent: 'center',
                }}
              >
                <button
                  type="button"
                  onClick={openModal}
                  className="gs-prod-btn-primary"
                >
                  <span>Start 14-Day Free Trial</span>
                  <ArrowUpRight size={15} />
                </button>
                <button
                  type="button"
                  onClick={openModal}
                  className="gs-prod-btn-ghost"
                >
                  <span>Book a Live Demo</span>
                  <ArrowUpRight size={15} />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 7. OPTIONAL CAPABILITIES GRID (3-col or 4-col) */}
      {config.capabilitiesGrid && (
        <section
          className={
            config.capabilitiesGrid.surface === 'white'
              ? 'gs-prod-white-section'
              : 'gs-prod-light-section'
          }
        >
          <div className="gs-prod-container">
            <div className="gs-prod-section-header">
              <span className="gs-prod-eyebrow gs-prod-eyebrow--light">
                <span className="gs-prod-eyebrow-dot" />
                <span>{config.capabilitiesGrid.eyebrow}</span>
              </span>
              <h2 className="gs-prod-h2 gs-prod-h2--light">
                {config.capabilitiesGrid.title}
              </h2>
              <p className="gs-prod-sub gs-prod-sub--light">
                {config.capabilitiesGrid.subtitle}
              </p>
            </div>

            <div
              className={
                config.capabilitiesGrid.columns === 4
                  ? 'gs-prod-cap-grid'
                  : 'gs-prod-grid-3'
              }
            >
              {config.capabilitiesGrid.cards.map((card) => (
                <div key={card.title} className="gs-prod-feat-card">
                  <div className="gs-prod-icon-box">
                    {renderIcon(card.icon)}
                  </div>
                  {card.tag && (
                    <small className="gs-prod-feat-meta">{card.tag}</small>
                  )}
                  <h3 className="gs-prod-feat-title">{card.title}</h3>
                  <p className="gs-prod-feat-desc">{card.description}</p>
                  {card.actionLabel && (
                    <button
                      type="button"
                      onClick={openModal}
                      className="gs-prod-feat-action"
                    >
                      <span>{card.actionLabel}</span>
                      <ArrowUpRight size={14} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. OPTIONAL COMPARISON TABLE (Manual vs GateShield) */}
      {config.comparisonTable && (
        <section className="gs-prod-white-section">
          <div className="gs-prod-container">
            <div className="gs-prod-section-header">
              <span className="gs-prod-eyebrow gs-prod-eyebrow--light">
                <span className="gs-prod-eyebrow-dot" />
                <span>{config.comparisonTable.eyebrow}</span>
              </span>
              <h2 className="gs-prod-h2 gs-prod-h2--light">
                {config.comparisonTable.title}
              </h2>
              <p className="gs-prod-sub gs-prod-sub--light">
                {config.comparisonTable.subtitle}
              </p>
            </div>

            <div className="gs-prod-table-wrap">
              <table className="gs-prod-cmp-table">
                <thead>
                  <tr>
                    <th>Operational Area</th>
                    <th>{config.comparisonTable.manualHeader}</th>
                    <th>{config.comparisonTable.gateshieldHeader}</th>
                  </tr>
                </thead>
                <tbody>
                  {config.comparisonTable.rows.map((row) => (
                    <tr key={row.criterion}>
                      <td>{row.criterion}</td>
                      <td>{row.manual}</td>
                      <td>{row.gateshield}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* 9. OPTIONAL REPORTS OR COMPLIANCE SECTION */}
      {config.reportsOrCompliance && (
        <section
          className={
            config.reportsOrCompliance.surface === 'dark'
              ? 'gs-prod-security-section'
              : config.reportsOrCompliance.surface === 'white'
                ? 'gs-prod-white-section'
                : 'gs-prod-light-section'
          }
        >
          <div className="gs-prod-container">
            <div className="gs-prod-section-header">
              <span
                className={`gs-prod-eyebrow ${
                  config.reportsOrCompliance.surface === 'dark'
                    ? 'gs-prod-eyebrow--dark'
                    : 'gs-prod-eyebrow--light'
                }`}
              >
                <span className="gs-prod-eyebrow-dot" />
                <span>{config.reportsOrCompliance.eyebrow}</span>
              </span>
              <h2
                className={`gs-prod-h2 ${
                  config.reportsOrCompliance.surface === 'dark'
                    ? 'gs-prod-h2--dark'
                    : 'gs-prod-h2--light'
                }`}
              >
                {config.reportsOrCompliance.title}
              </h2>
              <p
                className={`gs-prod-sub ${
                  config.reportsOrCompliance.surface === 'dark'
                    ? 'gs-prod-sub--dark'
                    : 'gs-prod-sub--light'
                }`}
              >
                {config.reportsOrCompliance.subtitle}
              </p>
            </div>

            <div
              className={
                config.reportsOrCompliance.columns === 4
                  ? 'gs-prod-cap-grid'
                  : 'gs-prod-grid-3'
              }
            >
              {config.reportsOrCompliance.cards.map((card) => (
                <div
                  key={card.title}
                  className={
                    config.reportsOrCompliance?.surface === 'dark'
                      ? 'gs-prod-dark-card'
                      : 'gs-prod-feat-card'
                  }
                >
                  <div className="gs-prod-icon-box">
                    {renderIcon(card.icon)}
                  </div>
                  <h3 className="gs-prod-feat-title">{card.title}</h3>
                  <p
                    className="gs-prod-feat-desc"
                    style={{ marginBottom: 0 }}
                  >
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 10. INDUSTRIES / BUILT FOR SECTION */}
      <section className="gs-prod-light-section">
        <div className="gs-prod-container">
          <div className="gs-prod-section-header">
            <span className="gs-prod-eyebrow gs-prod-eyebrow--light">
              <span className="gs-prod-eyebrow-dot" />
              <span>{config.industries.eyebrow}</span>
            </span>
            <h2 className="gs-prod-h2 gs-prod-h2--light">
              {config.industries.title}
            </h2>
            <p className="gs-prod-sub gs-prod-sub--light">
              {config.industries.subtitle}
            </p>
          </div>

          <div
            className={
              config.industries.cards.length === 4
                ? 'gs-prod-cap-grid'
                : 'gs-prod-grid-3'
            }
          >
            {config.industries.cards.map((card) => (
              <div key={card.title} className="gs-prod-feat-card">
                <div className="gs-prod-icon-box">
                  {renderIcon(card.icon)}
                </div>
                <h3 className="gs-prod-feat-title">{card.title}</h3>
                <p className="gs-prod-feat-desc">{card.description}</p>
                <Link href="/case-studies" className="gs-prod-feat-action">
                  <span>See workplace results</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. CONNECTED WORKPLACE PLATFORM (Cross-links to all GateShield modules) */}
      <section className="gs-prod-white-section">
        <div className="gs-prod-container">
          <div className="gs-prod-platform-grid">
            <div>
              <span className="gs-prod-eyebrow gs-prod-eyebrow--light">
                <span className="gs-prod-eyebrow-dot" />
                <span>{config.connectedPlatform.eyebrow}</span>
              </span>
              <h2 className="gs-prod-h2 gs-prod-h2--light">
                {config.connectedPlatform.title}
              </h2>
              <p
                className="gs-prod-sub gs-prod-sub--light"
                style={{ marginBottom: 14 }}
              >
                {config.connectedPlatform.subtitle}
              </p>
              <p
                style={{
                  fontSize: 15,
                  lineHeight: 1.7,
                  color: '#4b4842',
                  marginBottom: 22,
                }}
              >
                {config.connectedPlatform.description}
              </p>
              <button
                type="button"
                onClick={openModal}
                className="gs-prod-btn-ghost"
              >
                <span>Explore Full Platform Demo</span>
                <ArrowUpRight size={15} />
              </button>
            </div>

            <div className="gs-prod-platform-links">
              {config.connectedPlatform.modules.map((mod) => (
                <Link
                  key={mod.href}
                  href={mod.href}
                  className="gs-prod-platform-link-card"
                >
                  <span className="gs-prod-platform-link-icon">
                    {renderIcon(mod.icon, 18)}
                  </span>
                  <div>
                    <strong>
                      <span>{mod.title}</span>
                      <ArrowUpRight size={13} />
                    </strong>
                    <span>{mod.description}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 12. OPTIONAL SCALING / WHY GATESHIELD GRID */}
      {config.scalingOrWhyGrid && (
        <section className="gs-prod-light-section">
          <div className="gs-prod-container">
            <div className="gs-prod-section-header">
              <span className="gs-prod-eyebrow gs-prod-eyebrow--light">
                <span className="gs-prod-eyebrow-dot" />
                <span>{config.scalingOrWhyGrid.eyebrow}</span>
              </span>
              <h2 className="gs-prod-h2 gs-prod-h2--light">
                {config.scalingOrWhyGrid.title}
              </h2>
              <p className="gs-prod-sub gs-prod-sub--light">
                {config.scalingOrWhyGrid.subtitle}
              </p>
            </div>

            <div className="gs-prod-grid-3">
              {config.scalingOrWhyGrid.cards.map((card) => (
                <div key={card.title} className="gs-prod-feat-card">
                  <div className="gs-prod-icon-box">
                    {renderIcon(card.icon)}
                  </div>
                  <h3 className="gs-prod-feat-title">{card.title}</h3>
                  <p className="gs-prod-feat-desc">{card.description}</p>
                  {card.badges && card.badges.length > 0 && (
                    <div className="gs-prod-card-badges">
                      {card.badges.map((b) => (
                        <span key={b} className="gs-prod-mini-badge">
                          {b}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 13 & 14. FAQ + FINAL CTA (ordered per reference pattern) */}
      {config.finalCta.ctaPosition === 'before-faq' ? (
        <>
          {renderFinalCta()}
          {renderFaqSection()}
        </>
      ) : (
        <>
          {renderFaqSection()}
          {renderFinalCta()}
        </>
      )}
    </div>
  );
};
