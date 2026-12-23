'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  Building2,
  Calendar,
  Check,
  ChevronDown,
  ChevronRight,
  CreditCard,
  Factory,
  Globe,
  Home,
  Hospital,
  IdCard,
  Info,
  MessageSquare,
  Monitor,
  QrCode,
  Quote,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Star,
  Tablet,
} from 'lucide-react';
import { visitorManagementData } from '@/data/visitorManagementData';
import { useContactModal } from '@/components/common/ContactModal';
import { useCurrency } from '@/components/common/CurrencyProvider';
import { SUPPORTED_CURRENCIES } from '@/lib/currency';

function renderCapabilityIcon(name: string) {
  switch (name) {
    case 'calendar':
      return <Calendar size={20} />;
    case 'scan':
      return <ScanLine size={20} />;
    case 'qr':
      return <QrCode size={20} />;
    case 'bell':
      return <Bell size={20} />;
    case 'badge':
      return <IdCard size={20} />;
    case 'shield':
      return <ShieldCheck size={20} />;
    case 'chart':
      return <BarChart3 size={20} />;
    case 'building':
      return <Building2 size={20} />;
    default:
      return <ShieldCheck size={20} />;
  }
}

function renderSimpleCardIcon(name: string) {
  switch (name) {
    case 'monitor':
      return <Monitor size={20} />;
    case 'tablet':
      return <Tablet size={20} />;
    case 'globe':
      return <Globe size={20} />;
    case 'office':
      return <Building2 size={20} />;
    case 'factory':
      return <Factory size={20} />;
    case 'hospital':
      return <Hospital size={20} />;
    default:
      return <Building2 size={20} />;
  }
}

function renderFaqCategoryIcon(name: string) {
  switch (name) {
    case 'info':
      return <Info size={16} />;
    case 'device':
      return <Tablet size={16} />;
    case 'shield':
      return <ShieldCheck size={16} />;
    case 'pricing':
      return <CreditCard size={16} />;
    default:
      return <Info size={16} />;
  }
}

export const VisitorManagementClient: React.FC = () => {
  const { openModal } = useContactModal();
  const {
    currency,
    setCurrency,
    currencyInfo,
    formatNumberFromPkr,
    formatInlineFromPkr,
  } = useCurrency();

  const [activeWorkflowScreen, setActiveWorkflowScreen] = useState(
    visitorManagementData.howItWorks.screens[0].id
  );
  const [activeSecurityTab, setActiveSecurityTab] = useState(
    visitorManagementData.securitySection.tabs[0].id
  );
  const [billingCycle, setBillingCycle] = useState<'annual' | 'monthly'>('annual');
  const [activeFaqCat, setActiveFaqCat] = useState(
    visitorManagementData.faqs.categories[0].id
  );
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const currentWorkflowScreen =
    visitorManagementData.howItWorks.screens.find(
      (s) => s.id === activeWorkflowScreen
    ) || visitorManagementData.howItWorks.screens[0];

  const currentSecurityTab =
    visitorManagementData.securitySection.tabs.find(
      (t) => t.id === activeSecurityTab
    ) || visitorManagementData.securitySection.tabs[0];

  const currentFaqCategory =
    visitorManagementData.faqs.categories.find((c) => c.id === activeFaqCat) ||
    visitorManagementData.faqs.categories[0];

  const handleSelectFaqCategory = (catId: string) => {
    setActiveFaqCat(catId);
    setOpenFaqIndex(0);
  };

  return (
    <div className="gs-prod-page">
      {/* ================================================================
          SECTION 1: BREADCRUMB + 2-COLUMN HERO
          ================================================================ */}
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
                {visitorManagementData.breadcrumbLabel}
              </li>
            </ol>
          </nav>

          <div className="gs-prod-hero-grid">
            {/* Left Content */}
            <div>
              <span className="gs-prod-eyebrow gs-prod-eyebrow--dark">
                <span className="gs-prod-eyebrow-dot" />
                <span>{visitorManagementData.hero.eyebrow}</span>
              </span>

              <h1 className="gs-prod-hero-h1">
                {visitorManagementData.hero.headingPrefix}
                <span className="gs-prod-hero-accent">
                  {visitorManagementData.hero.headingAccent}
                </span>
              </h1>

              <p className="gs-prod-hero-sub">
                {visitorManagementData.hero.subheading}
              </p>

              <div className="gs-prod-hero-ctas">
                <button
                  type="button"
                  onClick={openModal}
                  className="gs-prod-btn-primary"
                >
                  <span>{visitorManagementData.hero.primaryCta}</span>
                  <ArrowUpRight size={16} />
                </button>

                <button
                  type="button"
                  onClick={openModal}
                  className="gs-prod-btn-secondary"
                >
                  <span>{visitorManagementData.hero.secondaryCta}</span>
                  <ArrowUpRight size={16} />
                </button>
              </div>

              <p className="gs-prod-hero-meta">
                {visitorManagementData.hero.metricsLine.map((m, idx) => (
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
                {visitorManagementData.hero.sectors.map((sector) => (
                  <span key={sector} className="gs-prod-sector-tag">
                    {sector}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Real GateShield Dashboard Visual */}
            <div className="gs-prod-hero-visual">
              <div className="gs-prod-hero-chip gs-prod-hero-chip--top">
                <span className="gs-prod-chip-dot gs-prod-chip-dot--green" />
                <div>
                  <span className="gs-prod-chip-title">CNIC & ID Scanned</span>
                  <span className="gs-prod-chip-sub">
                    Auto-filled in under 30s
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
                    company.gateshield.pro/dashboard
                  </span>
                </div>
                <img
                  src={visitorManagementData.hero.heroImage}
                  alt={visitorManagementData.hero.heroImageAlt}
                  width={1600}
                  height={1000}
                  className="gs-prod-browser-img"
                />
              </div>

              <div className="gs-prod-hero-chip gs-prod-hero-chip--bottom">
                <span className="gs-prod-chip-dot gs-prod-chip-dot--blue" />
                <div>
                  <span className="gs-prod-chip-title">
                    Live Gate Control
                  </span>
                  <span className="gs-prod-chip-sub">
                    English & Urdu · Dark & Light Mode
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 2: 4-COLUMN FULL-WIDTH BRAND STATS BAR
          ================================================================ */}
      <section className="gs-prod-stats-bar" aria-label="Key metrics">
        <div className="gs-prod-container">
          <div className="gs-prod-stats-grid">
            {visitorManagementData.statsBar.map((stat) => (
              <div key={stat.value + stat.label} className="gs-prod-stat-item">
                <div className="gs-prod-stat-num">{stat.value}</div>
                <p className="gs-prod-stat-text">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 3: DEFINITION + REAL GATESHIELD REGISTRY SHOWCASE
          ================================================================ */}
      <section className="gs-prod-def-section">
        <div className="gs-prod-container">
          <div className="gs-prod-def-copy">
            <span className="gs-prod-eyebrow gs-prod-eyebrow--dark">
              <span className="gs-prod-eyebrow-dot" />
              <span>{visitorManagementData.definition.eyebrow}</span>
            </span>

            <h2 className="gs-prod-h2 gs-prod-h2--dark">
              {visitorManagementData.definition.title}
            </h2>

            {visitorManagementData.definition.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}

            <Link
              href={visitorManagementData.definition.guideHref}
              className="gs-prod-ctx-link gs-prod-ctx-link--light"
            >
              <span>{visitorManagementData.definition.guideLinkText}</span>
              <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="gs-prod-wide-frame-wrap">
            <div className="gs-prod-browser-frame">
              <div className="gs-prod-browser-bar">
                <div className="gs-prod-browser-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="gs-prod-browser-url">
                  {visitorManagementData.definition.showcaseUrl}
                </span>
              </div>
              <img
                src={visitorManagementData.definition.showcaseImage}
                alt={visitorManagementData.definition.showcaseImageAlt}
                width={1600}
                height={1000}
                className="gs-prod-browser-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 4: HOW IT WORKS — 4-STEP JOURNEY + INTERACTIVE SCREENS
          ================================================================ */}
      <section className="gs-prod-light-section" id="how-it-works">
        <div className="gs-prod-container">
          <div className="gs-prod-section-header">
            <span className="gs-prod-eyebrow gs-prod-eyebrow--light">
              <span className="gs-prod-eyebrow-dot" />
              <span>{visitorManagementData.howItWorks.eyebrow}</span>
            </span>
            <h2 className="gs-prod-h2 gs-prod-h2--light">
              {visitorManagementData.howItWorks.title}
            </h2>
            <p className="gs-prod-sub gs-prod-sub--light">
              {visitorManagementData.howItWorks.subtitle}
            </p>
          </div>

          <div className="gs-prod-how-steps">
            {visitorManagementData.howItWorks.steps.map((step) => (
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

          {/* Interactive GateShield Screen Tabs */}
          <div
            className="gs-prod-screen-tabs"
            role="tablist"
            aria-label="GateShield visitor workflow screens"
          >
            {visitorManagementData.howItWorks.screens.map((scr) => (
              <button
                key={scr.id}
                type="button"
                role="tab"
                aria-selected={activeWorkflowScreen === scr.id}
                onClick={() => setActiveWorkflowScreen(scr.id)}
                className={`gs-prod-screen-tab ${
                  activeWorkflowScreen === scr.id ? 'active' : ''
                }`}
              >
                <span>{scr.label}</span>
              </button>
            ))}
          </div>

          <div className="gs-prod-wide-frame-wrap">
            <div className="gs-prod-browser-frame gs-prod-browser-frame--light">
              <div className="gs-prod-browser-bar">
                <div className="gs-prod-browser-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="gs-prod-browser-url">
                  {currentWorkflowScreen.url}
                </span>
              </div>
              <img
                key={currentWorkflowScreen.image}
                src={currentWorkflowScreen.image}
                alt={currentWorkflowScreen.alt}
                width={1600}
                height={1000}
                className="gs-prod-browser-img"
              />
            </div>
          </div>

          <p className="gs-prod-how-footnote">
            {visitorManagementData.howItWorks.footnoteText}{' '}
            <a href="#pricing" className="gs-prod-ctx-link">
              {visitorManagementData.howItWorks.footnoteLinkLabel}
            </a>
          </p>
        </div>
      </section>

      {/* ================================================================
          SECTION 5: PRODUCT CAPABILITIES — 8-CARD (4x2) FEATURE GRID
          ================================================================ */}
      <section className="gs-prod-white-section" id="capabilities">
        <div className="gs-prod-container">
          <div className="gs-prod-section-header">
            <span className="gs-prod-eyebrow gs-prod-eyebrow--light">
              <span className="gs-prod-eyebrow-dot" />
              <span>{visitorManagementData.capabilities.eyebrow}</span>
            </span>
            <h2 className="gs-prod-h2 gs-prod-h2--light">
              {visitorManagementData.capabilities.title}
            </h2>
            <p className="gs-prod-sub gs-prod-sub--light">
              {visitorManagementData.capabilities.subtitle}
            </p>
          </div>

          <div className="gs-prod-cap-grid">
            {visitorManagementData.capabilities.items.map((item) => (
              <div key={item.tag} className="gs-prod-feat-card">
                <div className="gs-prod-icon-box">
                  {renderCapabilityIcon(item.iconName)}
                </div>
                <small className="gs-prod-feat-meta">{item.tag}</small>
                <h3 className="gs-prod-feat-title">{item.title}</h3>
                <p className="gs-prod-feat-desc">{item.description}</p>
                <button
                  type="button"
                  onClick={openModal}
                  className="gs-prod-feat-action"
                >
                  <span>{item.actionLabel}</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 6: WEB-BASED / CLOUD VISITOR MANAGEMENT — 3-CARD GRID
          ================================================================ */}
      <section className="gs-prod-light-section" id="web-based-check-in">
        <div className="gs-prod-container">
          <div className="gs-prod-section-header">
            <span className="gs-prod-eyebrow gs-prod-eyebrow--light">
              <span className="gs-prod-eyebrow-dot" />
              <span>{visitorManagementData.cloudSection.eyebrow}</span>
            </span>
            <h2 className="gs-prod-h2 gs-prod-h2--light">
              {visitorManagementData.cloudSection.title}
            </h2>
            <p className="gs-prod-sub gs-prod-sub--light">
              {visitorManagementData.cloudSection.subtitle}
            </p>
          </div>

          <div className="gs-prod-grid-3">
            {visitorManagementData.cloudSection.cards.map((card) => (
              <div key={card.title} className="gs-prod-feat-card">
                <div className="gs-prod-icon-box">
                  {renderSimpleCardIcon(card.iconName)}
                </div>
                <h3 className="gs-prod-feat-title">{card.title}</h3>
                <p className="gs-prod-feat-desc">{card.description}</p>
              </div>
            ))}
          </div>

          <div className="gs-prod-center-action">
            <button
              type="button"
              onClick={openModal}
              className="gs-prod-btn-ghost"
            >
              <span>{visitorManagementData.cloudSection.ctaLabel}</span>
              <ArrowUpRight size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 7: WHY IT MATTERS — 2-COLUMN SPLIT + CHECKLIST CARD
          ================================================================ */}
      <section className="gs-prod-white-section">
        <div className="gs-prod-container">
          <div className="gs-prod-split-grid">
            <div className="gs-prod-split-copy">
              <span className="gs-prod-eyebrow gs-prod-eyebrow--light">
                <span className="gs-prod-eyebrow-dot" />
                <span>{visitorManagementData.whyItMatters.eyebrow}</span>
              </span>
              <h2 className="gs-prod-h2 gs-prod-h2--light">
                {visitorManagementData.whyItMatters.title}
              </h2>
              {visitorManagementData.whyItMatters.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
              <div className="gs-prod-split-cta">
                <button
                  type="button"
                  onClick={openModal}
                  className="gs-prod-btn-ghost"
                >
                  <span>{visitorManagementData.whyItMatters.ctaLabel}</span>
                  <ArrowUpRight size={15} />
                </button>
              </div>
            </div>

            <div className="gs-prod-insight-card">
              <h3 className="gs-prod-insight-title">
                {visitorManagementData.whyItMatters.cardTitle}
              </h3>
              <ul className="gs-prod-checklist">
                {visitorManagementData.whyItMatters.checklist.map((item) => (
                  <li key={item}>
                    <span className="gs-prod-check-icon" aria-hidden="true">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 8: WHO IT'S BUILT FOR — 3 WORKPLACE INDUSTRY CARDS
          ================================================================ */}
      <section className="gs-prod-light-section">
        <div className="gs-prod-container">
          <div className="gs-prod-section-header">
            <span className="gs-prod-eyebrow gs-prod-eyebrow--light">
              <span className="gs-prod-eyebrow-dot" />
              <span>{visitorManagementData.workplaceNeeds.eyebrow}</span>
            </span>
            <h2 className="gs-prod-h2 gs-prod-h2--light">
              {visitorManagementData.workplaceNeeds.title}
            </h2>
            <p className="gs-prod-sub gs-prod-sub--light">
              {visitorManagementData.workplaceNeeds.subtitle}
            </p>
          </div>

          <div className="gs-prod-grid-3">
            {visitorManagementData.workplaceNeeds.cards.map((card) => (
              <div key={card.title} className="gs-prod-feat-card">
                <div className="gs-prod-icon-box">
                  {renderSimpleCardIcon(card.iconName)}
                </div>
                <h3 className="gs-prod-feat-title">{card.title}</h3>
                <p className="gs-prod-feat-desc">{card.description}</p>
                {card.href && card.linkLabel && (
                  <Link href={card.href} className="gs-prod-feat-action">
                    <span>{card.linkLabel}</span>
                    <ArrowUpRight size={14} />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 9: INTERACTIVE PRICING PLANS (Synced with useCurrency)
          ================================================================ */}
      <section className="gs-prod-white-section" id="pricing">
        <div className="gs-prod-container">
          <div className="gs-prod-section-header">
            <span className="gs-prod-eyebrow gs-prod-eyebrow--light">
              <span className="gs-prod-eyebrow-dot" />
              <span>Transparent Pricing</span>
            </span>
            <h2 className="gs-prod-h2 gs-prod-h2--light">
              Plans That Fit Every Workplace Size
            </h2>
            <p className="gs-prod-sub gs-prod-sub--light">
              Start with a 14-day free trial and see GateShield running at your
              reception or main gate. No credit card required. Pick the plan
              that fits your facility today and scale as you grow.
            </p>
          </div>

          {/* Currency Selector + Monthly/Annual Toggle (Mirrors Reference Pattern) */}
          <div className="gs-prod-pricing-controls">
            <div
              className="gs-prod-currency-pills"
              role="group"
              aria-label="Select currency"
            >
              {SUPPORTED_CURRENCIES.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setCurrency(item.code)}
                  className={`gs-prod-curr-btn ${
                    currency === item.code ? 'active' : ''
                  }`}
                >
                  {item.code}
                </button>
              ))}
            </div>

            <div className="gs-prod-billing-toggle">
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className={`gs-prod-billing-label ${
                  billingCycle === 'monthly' ? 'active' : ''
                }`}
              >
                Monthly
              </button>

              <button
                type="button"
                role="switch"
                aria-checked={billingCycle === 'annual'}
                aria-label="Toggle annual billing"
                onClick={() =>
                  setBillingCycle((prev) =>
                    prev === 'annual' ? 'monthly' : 'annual'
                  )
                }
                className={`gs-prod-switch ${
                  billingCycle === 'annual' ? 'annual' : ''
                }`}
              >
                <span className="gs-prod-switch-knob" />
              </button>

              <button
                type="button"
                onClick={() => setBillingCycle('annual')}
                className={`gs-prod-billing-label ${
                  billingCycle === 'annual' ? 'active' : ''
                }`}
              >
                Annual
              </button>

              <span className="gs-prod-save-badge">Save up to 30%</span>
            </div>
          </div>

          {/* 3-Card Pricing Grid */}
          <div className="gs-prod-pricing-grid">
            {/* Starter */}
            <div className="gs-prod-price-card">
              <h3 className="gs-prod-plan-name">Starter</h3>
              <p className="gs-prod-plan-sub">
                Ideal for single offices replacing their handwritten register.
              </p>

              <div className="gs-prod-price-row">
                <span className="gs-prod-price-curr">
                  {currencyInfo.symbol}
                </span>
                <span className="gs-prod-price-val">
                  {formatNumberFromPkr(
                    billingCycle === 'annual' ? 7000 : 9950
                  )}
                </span>
                <span className="gs-prod-price-period">/month</span>
              </div>

              <p className="gs-prod-price-note">
                {billingCycle === 'annual'
                  ? `Billed annually at ${formatInlineFromPkr(84000)} · Save ${formatInlineFromPkr(36000)}/yr (30%)`
                  : `Or ${formatInlineFromPkr(7000)}/mo billed annually (${formatInlineFromPkr(84000)}/yr)`}
              </p>

              <div className="gs-prod-price-divider" />

              <ul className="gs-prod-plan-features">
                <li>
                  <span className="gs-prod-plan-check">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span>250 check-ins /month</span>
                </li>
                <li>
                  <span className="gs-prod-plan-check">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span>Up to 10 Employees</span>
                </li>
                <li>
                  <span className="gs-prod-plan-check">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span>Single location</span>
                </li>
                <li>
                  <span className="gs-prod-plan-check">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span>CNIC / ID scan & Vehicle entries</span>
                </li>
                <li>
                  <span className="gs-prod-plan-check">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span>Standard support</span>
                </li>
              </ul>

              <button
                type="button"
                onClick={openModal}
                className="gs-prod-plan-btn gs-prod-plan-btn--outline"
              >
                <span>Start Free Trial</span>
                <ArrowRight size={15} />
              </button>
            </div>

            {/* Premium (Recommended) */}
            <div className="gs-prod-price-card gs-prod-price-card--featured">
              <div className="gs-prod-recommended-ribbon">
                <Sparkles size={11} />
                <span>Recommended</span>
              </div>

              <h3 className="gs-prod-plan-name">Premium</h3>
              <p className="gs-prod-plan-sub">
                Built for growing teams managing multiple gates and host alerts.
              </p>

              <div className="gs-prod-price-row">
                <span className="gs-prod-price-curr">
                  {currencyInfo.symbol}
                </span>
                <span className="gs-prod-price-val">
                  {formatNumberFromPkr(
                    billingCycle === 'annual' ? 12000 : 14950
                  )}
                </span>
                <span className="gs-prod-price-period">/month</span>
              </div>

              <p className="gs-prod-price-note">
                {billingCycle === 'annual'
                  ? `Billed annually at ${formatInlineFromPkr(144000)} · Save ${formatInlineFromPkr(36000)}/yr (20%)`
                  : `Or ${formatInlineFromPkr(12000)}/mo billed annually (${formatInlineFromPkr(144000)}/yr)`}
              </p>

              <div className="gs-prod-price-divider" />

              <ul className="gs-prod-plan-features">
                <li>
                  <span className="gs-prod-plan-check">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span>500 check-ins /month</span>
                </li>
                <li>
                  <span className="gs-prod-plan-check">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span>Up to 50 Employees</span>
                </li>
                <li>
                  <span className="gs-prod-plan-check">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span>Up to 2 locations</span>
                </li>
                <li>
                  <span className="gs-prod-plan-check">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span>WhatsApp Integration & Meeting Rooms</span>
                </li>
                <li>
                  <span className="gs-prod-plan-check">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span>QR badges, Vehicle entries & CSV reports</span>
                </li>
              </ul>

              <button
                type="button"
                onClick={openModal}
                className="gs-prod-plan-btn gs-prod-plan-btn--solid"
              >
                <span>Start Free Trial</span>
                <ArrowRight size={15} />
              </button>
            </div>

            {/* Enterprise */}
            <div className="gs-prod-price-card">
              <h3 className="gs-prod-plan-name">Enterprise</h3>
              <p className="gs-prod-plan-sub">
                Tailored security & multi-site deployment for large facilities.
              </p>

              <div className="gs-prod-price-row">
                <span className="gs-prod-price-val">Custom</span>
              </div>

              <p className="gs-prod-price-note">
                Volume pricing for unlimited gates, operators & dedicated SLA
              </p>

              <div className="gs-prod-price-divider" />

              <ul className="gs-prod-plan-features">
                <li>
                  <span className="gs-prod-plan-check">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span>Unlimited visitors & employees</span>
                </li>
                <li>
                  <span className="gs-prod-plan-check">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span>Unlimited gates & operators</span>
                </li>
                <li>
                  <span className="gs-prod-plan-check">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span>Visitor blacklisting & evacuation alerts</span>
                </li>
                <li>
                  <span className="gs-prod-plan-check">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span>WhatsApp integration & custom workflows</span>
                </li>
                <li>
                  <span className="gs-prod-plan-check">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span>Dedicated onboarding & SLA</span>
                </li>
              </ul>

              <button
                type="button"
                onClick={openModal}
                className="gs-prod-plan-btn gs-prod-plan-btn--outline"
              >
                <span>Contact Sales</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 10: CHOOSING A PROVIDER — 2-COLUMN SPLIT + 5 QUESTIONS
          ================================================================ */}
      <section className="gs-prod-light-section">
        <div className="gs-prod-container">
          <div className="gs-prod-split-grid">
            <div className="gs-prod-split-copy">
              <span className="gs-prod-eyebrow gs-prod-eyebrow--light">
                <span className="gs-prod-eyebrow-dot" />
                <span>{visitorManagementData.choosingProvider.eyebrow}</span>
              </span>
              <h2 className="gs-prod-h2 gs-prod-h2--light">
                {visitorManagementData.choosingProvider.title}
              </h2>
              {visitorManagementData.choosingProvider.paragraphs.map(
                (p, idx) => (
                  <p key={idx}>{p}</p>
                )
              )}
              <div className="gs-prod-split-cta">
                <Link
                  href={visitorManagementData.choosingProvider.linkHref}
                  className="gs-prod-ctx-link"
                >
                  <span>
                    {visitorManagementData.choosingProvider.linkLabel}
                  </span>
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>

            <div className="gs-prod-insight-card">
              <h3 className="gs-prod-insight-title">
                {visitorManagementData.choosingProvider.cardTitle}
              </h3>
              <ul className="gs-prod-checklist">
                {visitorManagementData.choosingProvider.questions.map(
                  (q, idx) => (
                    <li key={q}>
                      <span className="gs-prod-check-icon" aria-hidden="true">
                        {idx + 1}
                      </span>
                      <span>{q}</span>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 11: SECURITY & COMPLIANCE + REAL AUDIT / ACCESS SCREENS
          ================================================================ */}
      <section className="gs-prod-security-section" id="security">
        <div className="gs-prod-container">
          <div className="gs-prod-section-header">
            <span className="gs-prod-eyebrow gs-prod-eyebrow--dark">
              <span className="gs-prod-eyebrow-dot" />
              <span>{visitorManagementData.securitySection.eyebrow}</span>
            </span>
            <h2 className="gs-prod-h2 gs-prod-h2--dark">
              {visitorManagementData.securitySection.title}
            </h2>
            <p className="gs-prod-sub gs-prod-sub--dark">
              {visitorManagementData.securitySection.subtitle}
            </p>
            <div style={{ marginTop: 24 }}>
              <button
                type="button"
                onClick={openModal}
                className="gs-prod-btn-primary"
              >
                <span>{visitorManagementData.securitySection.ctaLabel}</span>
                <ArrowUpRight size={16} />
              </button>
            </div>
          </div>

          <div
            className="gs-prod-screen-tabs"
            role="tablist"
            aria-label="GateShield security screens"
          >
            {visitorManagementData.securitySection.tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeSecurityTab === tab.id}
                onClick={() => setActiveSecurityTab(tab.id)}
                className={`gs-prod-screen-tab gs-prod-screen-tab--dark ${
                  activeSecurityTab === tab.id ? 'active' : ''
                }`}
              >
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="gs-prod-wide-frame-wrap">
            <div className="gs-prod-browser-frame">
              <div className="gs-prod-browser-bar">
                <div className="gs-prod-browser-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="gs-prod-browser-url">
                  {currentSecurityTab.url}
                </span>
              </div>
              <img
                key={currentSecurityTab.image}
                src={currentSecurityTab.image}
                alt={currentSecurityTab.alt}
                width={1600}
                height={1000}
                className="gs-prod-browser-img"
              />
            </div>
          </div>

          <div className="gs-prod-security-prose">
            <h3>{visitorManagementData.securitySection.proseTitle}</h3>
            <p>{visitorManagementData.securitySection.proseBody}</p>
          </div>

          <p className="gs-prod-security-footnote">
            {visitorManagementData.securitySection.footnote}
          </p>
        </div>
      </section>

      {/* ================================================================
          SECTION 12: WORKPLACE FEEDBACK / REVIEWS
          ================================================================ */}
      <section className="gs-prod-light-section">
        <div className="gs-prod-container">
          <div className="gs-prod-section-header">
            <span className="gs-prod-eyebrow gs-prod-eyebrow--light">
              <span className="gs-prod-eyebrow-dot" />
              <span>{visitorManagementData.reviews.eyebrow}</span>
            </span>
            <h2 className="gs-prod-h2 gs-prod-h2--light">
              {visitorManagementData.reviews.title}
            </h2>
            <p className="gs-prod-sub gs-prod-sub--light">
              {visitorManagementData.reviews.subtitle}
            </p>
          </div>

          {/* Featured Review Card */}
          <figure className="gs-prod-testi-featured">
            <div>
              <div className="gs-prod-testi-stars" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} size={15} fill="currentColor" />
                ))}
              </div>
              <h3 className="gs-prod-testi-title">
                {visitorManagementData.reviews.featured.title}
              </h3>
              <blockquote className="gs-prod-testi-quote" style={{ marginBottom: 0 }}>
                {visitorManagementData.reviews.featured.quote}
              </blockquote>
            </div>
            <div>
              <span
                className="gs-prod-testi-badge"
                style={{ display: 'inline-block', marginBottom: 16 }}
              >
                {visitorManagementData.reviews.featured.badge}
              </span>
              <figcaption className="gs-prod-testi-author">
                <span className="gs-prod-testi-avatar">
                  {visitorManagementData.reviews.featured.avatar}
                </span>
                <div>
                  <span className="gs-prod-testi-name">
                    {visitorManagementData.reviews.featured.author}
                  </span>
                  <span className="gs-prod-testi-role">
                    {visitorManagementData.reviews.featured.role}
                  </span>
                </div>
              </figcaption>
            </div>
          </figure>

          {/* 3-Column Reviews Grid */}
          <div className="gs-prod-testi-grid">
            {visitorManagementData.reviews.cards.map((rev) => (
              <figure key={rev.author} className="gs-prod-testi-card">
                <div>
                  <div className="gs-prod-testi-top">
                    <Quote size={24} color="#3a57a1" opacity={0.45} />
                    <span className="gs-prod-testi-badge">{rev.badge}</span>
                  </div>
                  <div
                    className="gs-prod-testi-stars"
                    aria-label="5 out of 5 stars"
                  >
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} size={14} fill="currentColor" />
                    ))}
                  </div>
                  <h3 className="gs-prod-testi-title">{rev.title}</h3>
                  <blockquote className="gs-prod-testi-quote">
                    {rev.quote}
                  </blockquote>
                </div>
                <figcaption className="gs-prod-testi-author">
                  <span className="gs-prod-testi-avatar">{rev.avatar}</span>
                  <div>
                    <span className="gs-prod-testi-name">{rev.author}</span>
                    <span className="gs-prod-testi-role">{rev.role}</span>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Trust Summary Pills */}
          <ul className="gs-prod-trust-pills" aria-label="Platform highlights">
            {visitorManagementData.reviews.trustPills.map((pill) => (
              <li key={pill.label} className="gs-prod-trust-pill">
                <span>{pill.label}:</span>
                <span>{pill.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================================================================
          SECTION 13: CATEGORIZED INTERACTIVE FAQ ACCORDION
          ================================================================ */}
      <section className="gs-prod-white-section" id="faqs">
        <div className="gs-prod-container">
          <div className="gs-prod-section-header">
            <span className="gs-prod-eyebrow gs-prod-eyebrow--light">
              <span className="gs-prod-eyebrow-dot" />
              <span>{visitorManagementData.faqs.eyebrow}</span>
            </span>
            <h2 className="gs-prod-h2 gs-prod-h2--light">
              {visitorManagementData.faqs.title}
            </h2>
            <p className="gs-prod-sub gs-prod-sub--light">
              {visitorManagementData.faqs.subtitle}
            </p>
          </div>

          <div className="gs-prod-faq-grid">
            {/* Left Category Sidebar */}
            <div>
              <div className="gs-prod-faq-cats" role="tablist">
                {visitorManagementData.faqs.categories.map((cat) => {
                  const isActive = cat.id === currentFaqCategory.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSelectFaqCategory(cat.id)}
                      className={`gs-prod-faq-cat ${isActive ? 'active' : ''}`}
                    >
                      <span className="gs-prod-faq-cat-icon">
                        {renderFaqCategoryIcon(cat.iconName)}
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

            {/* Right Accordion Panel */}
            <div className="gs-prod-faq-list" role="tabpanel">
              {currentFaqCategory.items.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={faq.question}
                    className={`gs-prod-faq-item ${isOpen ? 'open' : ''}`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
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

      {/* ================================================================
          SECTION 14: FINAL CONVERSION CTA BANNER
          ================================================================ */}
      <section className="gs-prod-final-cta">
        <div className="gs-prod-container">
          <div className="gs-prod-final-cta-inner">
            <h2 className="gs-prod-final-cta-h2">
              {visitorManagementData.finalCta.title}
            </h2>
            <p className="gs-prod-final-cta-sub">
              {visitorManagementData.finalCta.subtitle}
            </p>
            <div className="gs-prod-final-cta-btns">
              <button
                type="button"
                onClick={openModal}
                className="gs-prod-btn-primary"
              >
                <span>{visitorManagementData.finalCta.primaryLabel}</span>
                <ArrowUpRight size={16} />
              </button>
              <button
                type="button"
                onClick={openModal}
                className="gs-prod-btn-secondary"
              >
                <span>{visitorManagementData.finalCta.secondaryLabel}</span>
                <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
