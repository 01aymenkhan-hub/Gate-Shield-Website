'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Home,
  ChevronRight,
  ChevronDown,
  Check,
  Minus,
  Plus,
  Sparkles,
  ArrowUpRight,
  Users,
  LayoutGrid,
  Infinity as InfinityIcon,
  Calendar,
  Truck,
  Clock,
  HardHat,
  Building2,
  Package,
  ShieldCheck,
  CreditCard,
  Sliders,
  HelpCircle,
  MessageSquare,
  Calculator,
  Tag,
} from 'lucide-react';
import {
  VISITOR_PLANS,
  WORKPLACE_PLANS,
  VISITOR_COMPARISON_GROUPS,
  WORKPLACE_COMPARISON_GROUPS,
  ADDON_RATE_CARDS,
  PRICING_FAQ_CATEGORIES,
  type PricingSuiteMode,
  type AddonRateCard,
} from '@/data/pricingPageData';
import { SUPPORTED_CURRENCIES } from '@/lib/currency';
import { useCurrency } from '@/components/common/CurrencyProvider';
import { useContactModal } from '@/components/common/ContactModal';

function renderAddonIcon(icon: AddonRateCard['icon']) {
  const props = { size: 19, strokeWidth: 2 };
  switch (icon) {
    case 'users':
      return <Users {...props} />;
    case 'infinity':
      return <InfinityIcon {...props} />;
    case 'calendar':
      return <Calendar {...props} />;
    case 'truck':
      return <Truck {...props} />;
    case 'clock':
      return <Clock {...props} />;
    case 'hardhat':
      return <HardHat {...props} />;
    case 'building':
      return <Building2 {...props} />;
    case 'package':
      return <Package {...props} />;
    default:
      return <Sparkles {...props} />;
  }
}

function renderFaqCatIcon(icon: 'billing' | 'capacity' | 'setup') {
  const props = { size: 17, strokeWidth: 2 };
  switch (icon) {
    case 'billing':
      return <CreditCard {...props} />;
    case 'capacity':
      return <Sliders {...props} />;
    case 'setup':
      return <ShieldCheck {...props} />;
  }
}

export const PricingPageClient: React.FC = () => {
  const {
    currency,
    currencyInfo,
    setCurrency,
    formatNumberFromPkr,
    formatInlineFromPkr,
  } = useCurrency();
  const { openModal } = useContactModal();

  // Primary page switches
  const [suiteMode, setSuiteMode] = useState<PricingSuiteMode>('visitor');
  const [billing, setBilling] = useState<'annual' | 'monthly'>('annual');

  // Interactive Capacity Calculator state
  const [calcTier, setCalcTier] = useState<'starter' | 'premium'>('starter');
  const [calcLocations, setCalcLocations] = useState(1);
  const [calcCheckinMode, setCalcCheckinMode] = useState<'metered' | 'unlimited'>('metered');
  const [calcCheckinsMonthly, setCalcCheckinsMonthly] = useState(300);
  const [calcRooms, setCalcRooms] = useState(3);
  const [calcEmployees, setCalcEmployees] = useState(25);
  const [calcContractors, setCalcContractors] = useState(50);

  // FAQ state
  const [activeFaqCat, setActiveFaqCat] = useState(PRICING_FAQ_CATEGORIES[0].id);
  const [openFaqKey, setOpenFaqKey] = useState<string>(`${PRICING_FAQ_CATEGORIES[0].id}-0`);

  const activePlans = suiteMode === 'visitor' ? VISITOR_PLANS : WORKPLACE_PLANS;
  const activeComparison =
    suiteMode === 'visitor' ? VISITOR_COMPARISON_GROUPS : WORKPLACE_COMPARISON_GROUPS;

  // Dynamic annual savings banner copy
  const starterPlan = activePlans[0];
  const premiumPlan = activePlans[1];
  const starterAnnualSavingsPkr =
    starterPlan.monthlyPkr && starterPlan.annualTotalPkr
      ? starterPlan.monthlyPkr * 12 - starterPlan.annualTotalPkr
      : 0;
  const premiumAnnualSavingsPkr =
    premiumPlan.monthlyPkr && premiumPlan.annualTotalPkr
      ? premiumPlan.monthlyPkr * 12 - premiumPlan.annualTotalPkr
      : 0;

  // Calculator quotas & pricing (mirrors Full Workplace Suite transparent capacity model)
  const calcBreakdown = useMemo(() => {
    const isStarter = calcTier === 'starter';
    const baseAnnualPkr = isStarter ? 168000 : 288000;
    const includedLocations = isStarter ? 1 : 3;
    const includedCheckins = isStarter ? 300 : 1000;
    const includedRooms = isStarter ? 3 : 10;
    const includedEmployees = isStarter ? 25 : 100;
    const includedContractors = isStarter ? 50 : 150;

    const extraLocations = Math.max(0, calcLocations - includedLocations);
    const extraLocationsAnnualPkr = extraLocations * 7000 * 12;

    let extraCheckinsAnnualPkr = 0;
    let checkinsLineLabel = '';
    if (calcCheckinMode === 'unlimited') {
      extraCheckinsAnnualPkr = 6500 * 12 * calcLocations;
      checkinsLineLabel = `Unlimited Check-ins (${calcLocations} ${calcLocations === 1 ? 'gate' : 'gates'})`;
    } else {
      const excessCheckins = Math.max(0, calcCheckinsMonthly - includedCheckins);
      if (excessCheckins > 0) {
        const blocks = Math.ceil(excessCheckins / 100);
        extraCheckinsAnnualPkr = blocks * 1500 * 12;
        checkinsLineLabel = `+${blocks * 100} check-ins/mo (${blocks} × 100-pack)`;
      }
    }

    const extraRooms = Math.max(0, calcRooms - includedRooms);
    const extraRoomsAnnualPkr = extraRooms * 600 * 12;

    const excessEmployees = Math.max(0, calcEmployees - includedEmployees);
    const extraEmployeePacks = excessEmployees > 0 ? Math.ceil(excessEmployees / 25) : 0;
    const extraEmployeesAnnualPkr = extraEmployeePacks * 1500 * 12;

    const excessContractors = Math.max(0, calcContractors - includedContractors);
    const extraContractorPacks = excessContractors > 0 ? Math.ceil(excessContractors / 50) : 0;
    const extraContractorsAnnualPkr = extraContractorPacks * 1200 * 12;

    const lines: { label: string; amountPkr: number }[] = [
      {
        label: `${isStarter ? 'Starter Suite' : 'Premium Suite'} (all 7 modules · ${includedLocations} ${includedLocations === 1 ? 'gate' : 'gates'})`,
        amountPkr: baseAnnualPkr,
      },
    ];

    if (extraLocations > 0) {
      lines.push({
        label: `+${extraLocations} extra ${extraLocations === 1 ? 'location / gate' : 'locations / gates'}`,
        amountPkr: extraLocationsAnnualPkr,
      });
    }
    if (extraCheckinsAnnualPkr > 0) {
      lines.push({
        label: checkinsLineLabel,
        amountPkr: extraCheckinsAnnualPkr,
      });
    }
    if (extraRooms > 0) {
      lines.push({
        label: `+${extraRooms} extra meeting ${extraRooms === 1 ? 'room' : 'rooms'}`,
        amountPkr: extraRoomsAnnualPkr,
      });
    }
    if (extraEmployeePacks > 0) {
      lines.push({
        label: `+${extraEmployeePacks * 25} employee seats`,
        amountPkr: extraEmployeesAnnualPkr,
      });
    }
    if (extraContractorPacks > 0) {
      lines.push({
        label: `+${extraContractorPacks * 50} contractor profiles`,
        amountPkr: extraContractorsAnnualPkr,
      });
    }

    const totalAnnualPkr = lines.reduce((sum, l) => sum + l.amountPkr, 0);
    const effectiveMonthlyPkr = Math.round(totalAnnualPkr / 12);

    return {
      includedLocations,
      includedCheckins,
      includedRooms,
      includedEmployees,
      includedContractors,
      lines,
      totalAnnualPkr,
      effectiveMonthlyPkr,
    };
  }, [
    calcTier,
    calcLocations,
    calcCheckinMode,
    calcCheckinsMonthly,
    calcRooms,
    calcEmployees,
    calcContractors,
  ]);

  const currentFaqCategory =
    PRICING_FAQ_CATEGORIES.find((c) => c.id === activeFaqCat) ||
    PRICING_FAQ_CATEGORIES[0];

  const handleTierSwitch = (tier: 'starter' | 'premium') => {
    setCalcTier(tier);
    if (tier === 'starter') {
      setCalcLocations(1);
      setCalcCheckinsMonthly(300);
      setCalcRooms(3);
      setCalcEmployees(25);
      setCalcContractors(50);
    } else {
      setCalcLocations(3);
      setCalcCheckinsMonthly(1000);
      setCalcRooms(10);
      setCalcEmployees(100);
      setCalcContractors(150);
    }
  };

  const renderCellValue = (val: string | boolean) => {
    if (val === true) {
      return (
        <span className="gs-pr-cell-check" aria-label="Included">
          <Check size={14} strokeWidth={3} />
        </span>
      );
    }
    if (val === false) {
      return (
        <span className="gs-pr-cell-no" aria-label="Not included">
          <Minus size={14} />
        </span>
      );
    }
    return <span className="gs-pr-cell-text">{val}</span>;
  };

  return (
    <div className="gs-pr-page">
      {/* ================================================================
          1. DARK HERO + SUITE / CURRENCY / BILLING CONTROLS
          ================================================================ */}
      <section className="gs-pr-hero">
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
                Pricing
              </li>
            </ol>
          </nav>

          <div className="gs-pr-hero-center">
            <span className="gs-prod-eyebrow gs-prod-eyebrow--dark">
              <span className="gs-prod-eyebrow-dot" />
              <span>TRANSPARENT PRICING</span>
            </span>

            <h1 className="gs-pr-hero-h1">
              Pricing that fits how much of the{' '}
              <span className="gs-prod-hero-accent">workplace you run</span>
            </h1>

            <p className="gs-pr-hero-sub">
              Start with Visitor Management on its own, or deploy the Full
              Workplace Suite with all 7 GateShield modules bundled. Every plan,
              quota, and rate is published clearly below.
            </p>

            {/* Annual Offer Strip (Mirrors Vizitor launch-offer banner) */}
            <div className="gs-pr-offer-bar">
              <div className="gs-pr-offer-left">
                <span className="gs-pr-offer-badge">
                  <Tag size={12} />
                  <span>ANNUAL SAVINGS</span>
                </span>
                <span className="gs-pr-offer-text">
                  Save up to <strong>30%</strong> on annual plans — plus free
                  onboarding &amp; English/Urdu gate configuration.
                </span>
              </div>
              <button
                type="button"
                className="gs-pr-offer-btn"
                onClick={() => {
                  setBilling('annual');
                  const el = document.getElementById('pricing-plans');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>See Annual Plans</span>
                <ArrowUpRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          2. SUITE TABS + CONTROLS BAR + 3-COLUMN PRICING CARDS (Warm Light Canvas)
          ================================================================ */}
      <section className="gs-pr-plans-section" id="pricing-plans">
        <div className="gs-prod-container">
          {/* Suite Mode Switcher + Caption (Connected directly with pricing controls & cards) */}
          <div className="gs-pr-suite-wrap">
            <div
              className="gs-pr-suite-tabs"
              role="tablist"
              aria-label="Pricing Suite Selection"
            >
              <button
                type="button"
                role="tab"
                aria-selected={suiteMode === 'visitor'}
                className={`gs-pr-suite-tab ${suiteMode === 'visitor' ? 'active' : ''}`}
                onClick={() => setSuiteMode('visitor')}
              >
                <span className="gs-pr-suite-tab-icon">
                  <Users size={16} />
                </span>
                <span>Visitor Management</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={suiteMode === 'workplace'}
                className={`gs-pr-suite-tab ${suiteMode === 'workplace' ? 'active' : ''}`}
                onClick={() => setSuiteMode('workplace')}
              >
                <span className="gs-pr-suite-tab-icon">
                  <LayoutGrid size={16} />
                </span>
                <span>Full Workplace Suite</span>
                <span className="gs-pr-suite-pill">7 Modules</span>
              </button>
            </div>

            <p className="gs-pr-suite-caption">
              {suiteMode === 'visitor'
                ? 'Gate & lobby visitor management on its own, priced per location.'
                : 'All 7 GateShield modules bundled under one platform — Visitors, Meeting Rooms, Mailroom, Employees, Warehouse Gate, Contractors & VIPs.'}
            </p>
          </div>

          {/* Controls Strip: Currency + Billing Toggle + Savings Pill */}
          <div className="gs-pr-controls-bar">
            <div
              className="gs-pr-currency-group"
              role="group"
              aria-label="Select pricing currency"
            >
              {SUPPORTED_CURRENCIES.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  className={`gs-pr-curr-tab ${currency === item.code ? 'active' : ''}`}
                  onClick={() => setCurrency(item.code)}
                  title={`${item.label} (${item.region})`}
                >
                  {item.code}
                </button>
              ))}
            </div>

            <div className="gs-pr-billing-group" role="group" aria-label="Billing cycle">
              <button
                type="button"
                className={`gs-pr-billing-btn ${billing === 'annual' ? 'active' : ''}`}
                onClick={() => setBilling('annual')}
              >
                <span>Yearly</span>
                <span className="gs-pr-billing-tag">
                  SAVE {suiteMode === 'visitor' ? 'UP TO 30%' : '25%'}
                </span>
              </button>
              <button
                type="button"
                className={`gs-pr-billing-btn ${billing === 'monthly' ? 'active' : ''}`}
                onClick={() => setBilling('monthly')}
              >
                <span>Monthly</span>
              </button>
            </div>

            <div className="gs-pr-savings-pill">
              <Sparkles size={13} />
              <span>
                Yearly saves{' '}
                <strong>{formatInlineFromPkr(starterAnnualSavingsPkr)}</strong> on{' '}
                {starterPlan.name} &amp;{' '}
                <strong>{formatInlineFromPkr(premiumAnnualSavingsPkr)}</strong> on{' '}
                {premiumPlan.name}
              </span>
            </div>
          </div>

          {/* 3-Column Pricing Grid */}
          <div className="gs-pr-cards-grid">
            {activePlans.map((plan) => {
              const isCustom = plan.monthlyPkr === null || plan.annualMonthlyPkr === null;
              const displayMonthlyPkr =
                billing === 'annual' ? plan.annualMonthlyPkr : plan.monthlyPkr;
              const annualSavingsPkr =
                plan.monthlyPkr && plan.annualTotalPkr
                  ? plan.monthlyPkr * 12 - plan.annualTotalPkr
                  : 0;

              return (
                <div
                  key={`${suiteMode}-${plan.id}`}
                  className={`gs-pr-card ${plan.recommended ? 'gs-pr-card--featured' : ''}`}
                >
                  {plan.recommended && (
                    <div className="gs-pr-rec-ribbon">
                      <Sparkles size={11} />
                      <span>Recommended</span>
                    </div>
                  )}

                  <div className="gs-pr-card-top">
                    <span className="gs-pr-tier-tag">{plan.badge}</span>
                    <h2 className="gs-pr-plan-title">{plan.name}</h2>
                    <p className="gs-pr-plan-tagline">{plan.tagline}</p>
                  </div>

                  {/* Price Display */}
                  <div className="gs-pr-price-block">
                    {isCustom ? (
                      <>
                        <div className="gs-pr-price-line">
                          <span className="gs-pr-price-custom">Custom</span>
                        </div>
                        <p className="gs-pr-price-sub">
                          Tailored for multi-site &amp; high-volume facilities
                        </p>
                        <div className="gs-pr-billing-chip gs-pr-billing-chip--neutral">
                          Dedicated onboarding, SLA &amp; custom integrations
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="gs-pr-price-line">
                          <span className="gs-pr-price-sym">{currencyInfo.symbol}</span>
                          <span className="gs-pr-price-num">
                            {formatNumberFromPkr(displayMonthlyPkr!)}
                          </span>
                          <span className="gs-pr-price-per">/month</span>
                        </div>
                        <p className="gs-pr-price-sub">{plan.unitLabel}</p>

                        {billing === 'annual' ? (
                          <div className="gs-pr-billing-chip">
                            Billed annually at{' '}
                            <strong>{formatInlineFromPkr(plan.annualTotalPkr!)}</strong>
                            {' · '}Save {formatInlineFromPkr(annualSavingsPkr)} (
                            {plan.savingsPercent}%)
                          </div>
                        ) : (
                          <div className="gs-pr-billing-chip gs-pr-billing-chip--muted">
                            Switch to Yearly for{' '}
                            <strong>
                              {formatInlineFromPkr(plan.annualMonthlyPkr!)}/mo
                            </strong>{' '}
                            (save {plan.savingsPercent}%)
                          </div>
                        )}
                      </>
                    )}
                  </div>

                  {/* Quick Quota Pills */}
                  <div className="gs-pr-quota-pills">
                    {plan.quotaPills.map((pill) => (
                      <span key={pill} className="gs-pr-quota-pill">
                        {pill}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={openModal}
                    className={`gs-pr-card-cta ${
                      plan.recommended
                        ? 'gs-pr-card-cta--solid'
                        : 'gs-pr-card-cta--primary'
                    }`}
                  >
                    <span>{plan.ctaLabel}</span>
                    <ArrowUpRight size={15} />
                  </button>

                  <div className="gs-pr-card-divider" />

                  <div className="gs-pr-features-label">{plan.featuresHeading}</div>
                  <ul className="gs-pr-features-list">
                    {plan.features.map((feat) => (
                      <li key={feat}>
                        <span className="gs-pr-feat-check" aria-hidden="true">
                          <Check size={12} strokeWidth={3} />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="gs-pr-assurance-row">
            <ShieldCheck size={16} />
            <span>
              Prices exclude applicable taxes · 14-day free trial · Zero hidden setup
              fees · Live currency conversion synced across site
            </span>
          </div>
        </div>
      </section>

      {/* ================================================================
          3. SIDE-BY-SIDE PLAN COMPARISON MATRIX (Mirrors Vizitor Table)
          ================================================================ */}
      <section className="gs-prod-white-section" id="compare-plans">
        <div className="gs-prod-container">
          <div className="gs-prod-section-header">
            <span className="gs-prod-eyebrow gs-prod-eyebrow--light">
              <span className="gs-prod-eyebrow-dot" />
              <span>COMPARE PLANS</span>
            </span>
            <h2 className="gs-prod-h2 gs-prod-h2--light">
              {suiteMode === 'visitor'
                ? 'Visitor Management, side by side'
                : 'Every module, in full, on every tier'}
            </h2>
            <p className="gs-prod-sub gs-prod-sub--light">
              {suiteMode === 'visitor'
                ? 'Every limit and capability across our three Visitor Management tiers.'
                : 'GateShield Workplace Suite bundles all 7 modules together. Compare exact quotas and included workflows across tiers.'}
            </p>
          </div>

          <div className="gs-pr-matrix-wrap">
            <div className="gs-pr-matrix-note">
              <span>
                {suiteMode === 'visitor'
                  ? `Visitor Management plans · shown in ${currency} (${billing === 'annual' ? 'billed annually' : 'billed monthly'})`
                  : `Full Workplace Suite (all 7 modules) · shown in ${currency} (${billing === 'annual' ? 'billed annually' : 'billed monthly'})`}
              </span>
              <button
                type="button"
                className="gs-pr-matrix-switch"
                onClick={() =>
                  setSuiteMode(suiteMode === 'visitor' ? 'workplace' : 'visitor')
                }
              >
                <span>
                  Switch to{' '}
                  {suiteMode === 'visitor'
                    ? 'Full Workplace Suite'
                    : 'Visitor Management'}
                </span>
                <ArrowUpRight size={13} />
              </button>
            </div>

            <div className="gs-pr-matrix-scroll">
              <table className="gs-pr-matrix-table">
                <thead>
                  <tr>
                    <th className="gs-pr-th-cap">Capability</th>
                    <th>
                      <span className="gs-pr-th-name">{activePlans[0].name}</span>
                      <span className="gs-pr-th-price">
                        {formatInlineFromPkr(
                          billing === 'annual'
                            ? activePlans[0].annualMonthlyPkr!
                            : activePlans[0].monthlyPkr!
                        )}{' '}
                        /mo
                      </span>
                    </th>
                    <th className="gs-pr-col-featured">
                      <span className="gs-pr-th-name">{activePlans[1].name}</span>
                      <span className="gs-pr-th-price">
                        {formatInlineFromPkr(
                          billing === 'annual'
                            ? activePlans[1].annualMonthlyPkr!
                            : activePlans[1].monthlyPkr!
                        )}{' '}
                        /mo
                      </span>
                    </th>
                    <th>
                      <span className="gs-pr-th-name">{activePlans[2].name}</span>
                      <span className="gs-pr-th-price">Custom</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {activeComparison.map((group) => (
                    <React.Fragment key={group.id}>
                      <tr className="gs-pr-group-row">
                        <td colSpan={4}>
                          <div className="gs-pr-group-title-wrap">
                            <span>{group.title}</span>
                            {group.badge && (
                              <span className="gs-pr-group-badge">{group.badge}</span>
                            )}
                          </div>
                        </td>
                      </tr>
                      {group.rows.map((row) => (
                        <tr key={`${group.id}-${row.feature}`}>
                          <td className="gs-pr-td-cap">{row.feature}</td>
                          <td>{renderCellValue(row.starter)}</td>
                          <td className="gs-pr-col-featured">
                            {renderCellValue(row.premium)}
                          </td>
                          <td>{renderCellValue(row.enterprise)}</td>
                        </tr>
                      ))}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          4. ADD-ONS & EXTRA CAPACITY (Mirrors Vizitor 8-Card Rates Grid)
          ================================================================ */}
      <section className="gs-prod-light-section" id="addons">
        <div className="gs-prod-container">
          <div className="gs-prod-section-header">
            <span className="gs-prod-eyebrow gs-prod-eyebrow--light">
              <span className="gs-prod-eyebrow-dot" />
              <span>ADD-ONS &amp; EXTRA CAPACITY</span>
            </span>
            <h2 className="gs-prod-h2 gs-prod-h2--light">
              Every rate, in full, no surprises
            </h2>
            <p className="gs-prod-sub gs-prod-sub--light">
              Scale gates, check-in volume, meeting rooms, employees, or
              contractors individually — only pay for capacity above your
              included quota without being forced into an unnecessary tier jump.
            </p>
          </div>

          <div className="gs-prod-cap-grid">
            {ADDON_RATE_CARDS.map((card) => (
              <div key={card.id} className="gs-prod-feat-card gs-pr-addon-card">
                <div className="gs-pr-addon-top">
                  <div className="gs-prod-icon-box" style={{ marginBottom: 0 }}>
                    {renderAddonIcon(card.icon)}
                  </div>
                  <span className="gs-pr-addon-tag">{card.billingTag}</span>
                </div>

                <h3 className="gs-prod-feat-title" style={{ marginTop: 16 }}>
                  {card.title}
                </h3>

                <div className="gs-pr-addon-price">
                  {card.pricePkr !== null ? (
                    <>
                      <strong>{formatInlineFromPkr(card.pricePkr)}</strong>
                      <span>{card.priceSuffix}</span>
                    </>
                  ) : (
                    <>
                      <strong className="gs-pr-addon-free">Free / Unlimited</strong>
                      <span>{card.priceSuffix}</span>
                    </>
                  )}
                </div>

                <p className="gs-prod-feat-desc" style={{ marginBottom: 0 }}>
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          5. INTERACTIVE CAPACITY & ANNUAL COST CALCULATOR
          ================================================================ */}
      <section className="gs-prod-white-section" id="calculator">
        <div className="gs-prod-container">
          <div className="gs-prod-section-header">
            <span className="gs-prod-eyebrow gs-prod-eyebrow--light">
              <span className="gs-prod-eyebrow-dot" />
              <span>CAPACITY CALCULATOR</span>
            </span>
            <h2 className="gs-prod-h2 gs-prod-h2--light">
              Work out your annual total
            </h2>
            <p className="gs-prod-sub gs-prod-sub--light">
              Choose your Full Workplace Suite tier, number of gates, and
              capacity. Anything within your included quota adds zero extra cost.
            </p>
          </div>

          <div className="gs-pr-calc-grid">
            {/* Left Controls Panel */}
            <div className="gs-pr-calc-controls">
              {/* Tier selector */}
              <div className="gs-pr-calc-row">
                <div>
                  <div className="gs-pr-calc-label">Base Suite Tier</div>
                  <div className="gs-pr-calc-hint">
                    Enterprise multi-campus plans are quoted custom by sales.
                  </div>
                </div>
                <div className="gs-pr-calc-seg">
                  <button
                    type="button"
                    className={calcTier === 'starter' ? 'active' : ''}
                    onClick={() => handleTierSwitch('starter')}
                  >
                    Starter Suite
                  </button>
                  <button
                    type="button"
                    className={calcTier === 'premium' ? 'active' : ''}
                    onClick={() => handleTierSwitch('premium')}
                  >
                    Premium Suite
                  </button>
                </div>
              </div>

              {/* Locations / Gates */}
              <div className="gs-pr-calc-row">
                <div>
                  <div className="gs-pr-calc-label">Locations / Active Gates</div>
                  <div className="gs-pr-calc-hint">
                    {calcBreakdown.includedLocations} included ·{' '}
                    {formatInlineFromPkr(7000)}/mo per extra gate
                  </div>
                </div>
                <div className="gs-pr-stepper">
                  <button
                    type="button"
                    aria-label="Decrease locations"
                    onClick={() => setCalcLocations((v) => Math.max(1, v - 1))}
                  >
                    <Minus size={14} />
                  </button>
                  <span>{calcLocations}</span>
                  <button
                    type="button"
                    aria-label="Increase locations"
                    onClick={() => setCalcLocations((v) => Math.min(25, v + 1))}
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              {/* Visitor check-ins */}
              <div className="gs-pr-calc-row gs-pr-calc-row--stack">
                <div className="gs-pr-calc-row-head">
                  <div>
                    <div className="gs-pr-calc-label">Monthly Visitor Check-ins</div>
                    <div className="gs-pr-calc-hint">
                      {calcBreakdown.includedCheckins.toLocaleString()} included/mo ·{' '}
                      {formatInlineFromPkr(1500)} per extra 100/mo, or{' '}
                      {formatInlineFromPkr(6500)}/mo unlimited
                    </div>
                  </div>
                  <div className="gs-pr-calc-seg">
                    <button
                      type="button"
                      className={calcCheckinMode === 'metered' ? 'active' : ''}
                      onClick={() => setCalcCheckinMode('metered')}
                    >
                      Metered
                    </button>
                    <button
                      type="button"
                      className={calcCheckinMode === 'unlimited' ? 'active' : ''}
                      onClick={() => setCalcCheckinMode('unlimited')}
                    >
                      Unlimited
                    </button>
                  </div>
                </div>

                {calcCheckinMode === 'metered' && (
                  <div className="gs-pr-calc-subrow">
                    <span>Expected monthly check-ins</span>
                    <div className="gs-pr-stepper">
                      <button
                        type="button"
                        aria-label="Decrease check-ins"
                        onClick={() =>
                          setCalcCheckinsMonthly((v) => Math.max(100, v - 100))
                        }
                      >
                        <Minus size={14} />
                      </button>
                      <span>{calcCheckinsMonthly.toLocaleString()}</span>
                      <button
                        type="button"
                        aria-label="Increase check-ins"
                        onClick={() =>
                          setCalcCheckinsMonthly((v) => Math.min(10000, v + 100))
                        }
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Meeting rooms */}
              <div className="gs-pr-calc-row">
                <div>
                  <div className="gs-pr-calc-label">Meeting Rooms</div>
                  <div className="gs-pr-calc-hint">
                    {calcBreakdown.includedRooms} included ·{' '}
                    {formatInlineFromPkr(600)}/mo per extra room
                  </div>
                </div>
                <div className="gs-pr-stepper">
                  <button
                    type="button"
                    aria-label="Decrease meeting rooms"
                    onClick={() => setCalcRooms((v) => Math.max(1, v - 1))}
                  >
                    <Minus size={14} />
                  </button>
                  <span>{calcRooms}</span>
                  <button
                    type="button"
                    aria-label="Increase meeting rooms"
                    onClick={() => setCalcRooms((v) => Math.min(50, v + 1))}
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              {/* Employees */}
              <div className="gs-pr-calc-row">
                <div>
                  <div className="gs-pr-calc-label">Employees (Portal &amp; HODs)</div>
                  <div className="gs-pr-calc-hint">
                    {calcBreakdown.includedEmployees} included ·{' '}
                    {formatInlineFromPkr(1500)}/mo per extra 25 seats
                  </div>
                </div>
                <div className="gs-pr-stepper">
                  <button
                    type="button"
                    aria-label="Decrease employees"
                    onClick={() => setCalcEmployees((v) => Math.max(10, v - 25))}
                  >
                    <Minus size={14} />
                  </button>
                  <span>{calcEmployees}</span>
                  <button
                    type="button"
                    aria-label="Increase employees"
                    onClick={() => setCalcEmployees((v) => Math.min(1000, v + 25))}
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              {/* Contractors */}
              <div className="gs-pr-calc-row">
                <div>
                  <div className="gs-pr-calc-label">Contractor &amp; Labor Profiles</div>
                  <div className="gs-pr-calc-hint">
                    {calcBreakdown.includedContractors} included ·{' '}
                    {formatInlineFromPkr(1200)}/mo per extra 50 profiles
                  </div>
                </div>
                <div className="gs-pr-stepper">
                  <button
                    type="button"
                    aria-label="Decrease contractors"
                    onClick={() => setCalcContractors((v) => Math.max(25, v - 50))}
                  >
                    <Minus size={14} />
                  </button>
                  <span>{calcContractors}</span>
                  <button
                    type="button"
                    aria-label="Increase contractors"
                    onClick={() => setCalcContractors((v) => Math.min(1000, v + 50))}
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              <div className="gs-pr-calc-free-note">
                <Check size={14} strokeWidth={3} />
                <span>
                  Mailroom parcels, Warehouse Gate cargo logs &amp; VIP Guest passes
                  are <strong>unlimited on every tier</strong> — never billed extra.
                </span>
              </div>
            </div>

            {/* Right Sticky Summary Card */}
            <aside className="gs-pr-calc-summary">
              <div className="gs-pr-calc-summary-head">
                <span className="gs-pr-calc-summary-eyebrow">
                  <Calculator size={13} />
                  <span>ESTIMATED ANNUAL TOTAL</span>
                </span>
                <div className="gs-pr-calc-total-num">
                  {formatInlineFromPkr(calcBreakdown.totalAnnualPkr)}
                </div>
                <div className="gs-pr-calc-total-sub">
                  per year, billed annually ·{' '}
                  <strong>
                    {formatInlineFromPkr(calcBreakdown.effectiveMonthlyPkr)} /mo
                  </strong>{' '}
                  effective
                </div>
              </div>

              <div className="gs-pr-calc-breakdown">
                {calcBreakdown.lines.map((line) => (
                  <div key={line.label} className="gs-pr-calc-line">
                    <span>{line.label}</span>
                    <strong>{formatInlineFromPkr(line.amountPkr)}</strong>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={openModal}
                className="gs-pr-calc-cta"
              >
                <span>Request This Custom Quote</span>
                <ArrowUpRight size={15} />
              </button>

              <p className="gs-pr-calc-footnote">
                Prices displayed in {currency} exclude applicable taxes. Need 5+
                gates or ERP integration? Ask for Enterprise volume pricing.
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* ================================================================
          6. CATEGORIZED INTERACTIVE FAQ ACCORDION
          ================================================================ */}
      <section className="gs-prod-light-section" id="pricing-faq">
        <div className="gs-prod-container">
          <div className="gs-prod-section-header">
            <span className="gs-prod-eyebrow gs-prod-eyebrow--light">
              <span className="gs-prod-eyebrow-dot" />
              <span>PRICING FAQS</span>
            </span>
            <h2 className="gs-prod-h2 gs-prod-h2--light">
              Frequently Asked Questions
            </h2>
            <p className="gs-prod-sub gs-prod-sub--light">
              Clear answers on GateShield plans, annual discounts, multi-gate
              deployments, add-on capacities, and onboarding.
            </p>
          </div>

          <div className="gs-prod-faq-grid">
            <div>
              <div
                className="gs-prod-faq-cats"
                role="tablist"
                aria-label="Pricing FAQ categories"
              >
                {PRICING_FAQ_CATEGORIES.map((cat) => {
                  const isActive = cat.id === currentFaqCategory.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`gs-prod-faq-cat ${isActive ? 'active' : ''}`}
                      onClick={() => {
                        setActiveFaqCat(cat.id);
                        setOpenFaqKey(`${cat.id}-0`);
                      }}
                    >
                      <span className="gs-prod-faq-cat-icon">
                        {renderFaqCatIcon(cat.icon)}
                      </span>
                      <span className="gs-prod-faq-cat-name">{cat.label}</span>
                      <span className="gs-prod-faq-cat-count">
                        {cat.items.length}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="gs-prod-faq-cta-box" style={{ background: '#ffffff' }}>
                <div className="gs-prod-faq-cta-left">
                  <MessageSquare size={18} style={{ color: '#3a57a1' }} />
                  <div>
                    <div>Still have questions?</div>
                    <div
                      style={{
                        fontSize: 12,
                        fontWeight: 500,
                        color: '#64748b',
                      }}
                    >
                      Our team replies quickly.
                    </div>
                  </div>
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
              {currentFaqCategory.items.map((item, idx) => {
                const key = `${currentFaqCategory.id}-${idx}`;
                const isOpen = openFaqKey === key;
                const num = String(idx + 1).padStart(2, '0');
                return (
                  <div
                    key={key}
                    className={`gs-prod-faq-item ${isOpen ? 'open' : ''}`}
                    style={{ background: isOpen ? '#ffffff' : '#faf8f4' }}
                  >
                    <button
                      type="button"
                      className="gs-prod-faq-q"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqKey(isOpen ? '' : key)}
                    >
                      <span className="gs-prod-faq-num">{num}</span>
                      <span className="gs-prod-faq-q-text">{item.q}</span>
                      <ChevronDown size={18} className="gs-prod-faq-chevron" />
                    </button>
                    {isOpen && <div className="gs-prod-faq-a">{item.a}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          7. FINAL DARK CONVERSION CTA BANNER
          ================================================================ */}
      <section className="gs-prod-final-cta">
        <div className="gs-prod-container">
          <div className="gs-prod-final-cta-inner">
            <span className="gs-prod-eyebrow gs-prod-eyebrow--dark">
              <span className="gs-prod-eyebrow-dot" />
              <span>GET STARTED WITH GATESHIELD</span>
            </span>
            <h2 className="gs-prod-final-cta-h2">
              Pick a plan, or have us size it with you
            </h2>
            <p className="gs-prod-final-cta-sub">
              Start your 14-day free trial in minutes, or share your gates,
              meeting rooms, and daily visitor numbers and we&apos;ll send a
              tailored quote.
            </p>
            <div className="gs-prod-final-cta-btns">
              <button
                type="button"
                onClick={openModal}
                className="gs-prod-btn-primary"
              >
                <span>Start 14-Day Free Trial</span>
                <ArrowUpRight size={16} />
              </button>
              <button
                type="button"
                onClick={openModal}
                className="gs-prod-btn-secondary"
              >
                <HelpCircle size={15} />
                <span>Talk to Sales</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
