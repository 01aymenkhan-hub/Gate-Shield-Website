'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  ArrowUpRight,
  MessageCircle,
  Globe,
  ChevronDown,
  Check,
  Users,
  Calendar,
  Package,
  Clock,
  Truck,
  HardHat,
  Crown,
} from 'lucide-react';
import { landingData } from '@/data/landingData';
import { ALL_GATESHIELD_MODULES } from '@/data/products/sharedModules';
import type { ProductIconName } from '@/types/productPage';
import { useCurrency } from '@/components/common/CurrencyProvider';
import { useContactModal } from '@/components/common/ContactModal';
import { SUPPORTED_CURRENCIES, type CurrencyCode } from '@/lib/currency';

const PRODUCT_ICON_MAP: Partial<Record<ProductIconName, React.ReactNode>> = {
  users: <Users size={16} />,
  calendar: <Calendar size={16} />,
  package: <Package size={16} />,
  clock: <Clock size={16} />,
  truck: <Truck size={16} />,
  hardhat: <HardHat size={16} />,
  crown: <Crown size={16} />,
};

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const productsDropdownRef = useRef<HTMLDivElement>(null);
  const productsCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const currencyDropdownRef = useRef<HTMLDivElement>(null);
  const { navigation } = landingData;
  const { currency, setCurrency } = useCurrency();
  const { openModal } = useContactModal();

  const isProductRoute = ALL_GATESHIELD_MODULES.some((m) => m.href === pathname);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setProductsOpen(false);
    setMobileMenuOpen(false);
    setMobileProductsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!currencyOpen && !productsOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        currencyOpen &&
        currencyDropdownRef.current &&
        !currencyDropdownRef.current.contains(target)
      ) {
        setCurrencyOpen(false);
      }
      if (
        productsOpen &&
        productsDropdownRef.current &&
        !productsDropdownRef.current.contains(target)
      ) {
        setProductsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setCurrencyOpen(false);
        setProductsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [currencyOpen, productsOpen]);

  useEffect(() => {
    return () => {
      if (productsCloseTimerRef.current) {
        clearTimeout(productsCloseTimerRef.current);
      }
    };
  }, []);

  const handleProductsMouseEnter = () => {
    if (productsCloseTimerRef.current) {
      clearTimeout(productsCloseTimerRef.current);
      productsCloseTimerRef.current = null;
    }
    setProductsOpen(true);
  };

  const handleProductsMouseLeave = () => {
    productsCloseTimerRef.current = setTimeout(() => {
      setProductsOpen(false);
    }, 140);
  };

  const handleSelectCurrency = (code: CurrencyCode) => {
    setCurrency(code);
    setCurrencyOpen(false);
  };

  return (
    <header className={`navbar-container ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-inner">
        {/* Left: Brand Logo */}
        <div className="navbar-brand-group">
          <Link href="/" className="navbar-logo-wrap">
            <img
              src="/logo/logo-white.png"
              alt="GateShield Logo"
              width={145}
              height={38}
              className="navbar-logo-img"
            />
          </Link>
        </div>

        {/* Center: Glass Pill Navigation Menu */}
        <nav className="navbar-pill-menu" aria-label="Main Navigation">
          {/* Products Dropdown */}
          <div
            className="navbar-products-wrap"
            ref={productsDropdownRef}
            onMouseEnter={handleProductsMouseEnter}
            onMouseLeave={handleProductsMouseLeave}
          >
            <button
              type="button"
              className={`navbar-link navbar-products-trigger ${
                productsOpen || isProductRoute ? 'active' : ''
              }`}
              onClick={() => setProductsOpen((prev) => !prev)}
              aria-haspopup="menu"
              aria-expanded={productsOpen}
            >
              <span>Products</span>
              <ChevronDown
                size={14}
                className={`navbar-products-chevron ${productsOpen ? 'rotated' : ''}`}
              />
            </button>

            {productsOpen && (
              <div
                className="navbar-products-menu"
                role="menu"
                aria-label="GateShield Products"
              >
                <div className="navbar-products-header">
                  <span className="navbar-products-eyebrow">
                    GATESHIELD SUITE · {ALL_GATESHIELD_MODULES.length} MODULES
                  </span>
                  <Link
                    href="/#modules"
                    className="navbar-products-overview-link"
                    onClick={() => setProductsOpen(false)}
                  >
                    <span>Suite Overview</span>
                    <ArrowUpRight size={13} />
                  </Link>
                </div>

                <div className="navbar-products-grid">
                  {ALL_GATESHIELD_MODULES.map((mod) => {
                    const isActive = pathname === mod.href;
                    return (
                      <Link
                        key={mod.href}
                        href={mod.href}
                        role="menuitem"
                        className={`navbar-product-item ${isActive ? 'active' : ''}`}
                        onClick={() => setProductsOpen(false)}
                      >
                        <span className="navbar-product-icon" aria-hidden="true">
                          {PRODUCT_ICON_MAP[mod.icon] ?? <Users size={16} />}
                        </span>
                        <span className="navbar-product-text">
                          <span className="navbar-product-title-row">
                            <span className="navbar-product-title">{mod.title}</span>
                            <ArrowUpRight size={13} className="navbar-product-arrow" />
                          </span>
                          <span className="navbar-product-desc">{mod.description}</span>
                        </span>
                      </Link>
                    );
                  })}

                  <button
                    type="button"
                    role="menuitem"
                    className="navbar-product-item navbar-product-item--cta"
                    onClick={() => {
                      setProductsOpen(false);
                      openModal();
                    }}
                  >
                    <span className="navbar-product-icon navbar-product-icon--cta" aria-hidden="true">
                      <ArrowUpRight size={16} />
                    </span>
                    <span className="navbar-product-text">
                      <span className="navbar-product-title-row">
                        <span className="navbar-product-title">Book a Full Suite Demo</span>
                        <ArrowUpRight size={13} className="navbar-product-arrow" />
                      </span>
                      <span className="navbar-product-desc">
                        See all 7 GateShield modules working together live.
                      </span>
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {navigation.links.map((link) => {
            const resolvedHref = link.href.startsWith('#')
              ? `/${link.href}`
              : link.href;
            const isActive = pathname === resolvedHref;
            return (
              <Link
                key={link.href}
                href={resolvedHref}
                className={`navbar-link ${isActive ? 'active' : ''}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Currency Selector & CTA Actions */}
        <div className="navbar-actions">
          {/* Currency Dropdown */}
          <div className="navbar-currency-wrap" ref={currencyDropdownRef}>
            <button
              type="button"
              className={`navbar-currency-btn ${currencyOpen ? 'open' : ''}`}
              onClick={() => setCurrencyOpen((prev) => !prev)}
              aria-haspopup="listbox"
              aria-expanded={currencyOpen}
              aria-label="Select currency"
              title="Change pricing currency"
            >
              <Globe size={14} />
              <span className="navbar-currency-code">{currency}</span>
              <ChevronDown
                size={13}
                className={`navbar-currency-chevron ${currencyOpen ? 'rotated' : ''}`}
              />
            </button>

            {currencyOpen && (
              <div
                className="navbar-currency-menu"
                role="listbox"
                aria-label="Available currencies"
              >
                {SUPPORTED_CURRENCIES.map((item) => {
                  const isSelected = item.code === currency;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      className={`navbar-currency-option ${isSelected ? 'active' : ''}`}
                      onClick={() => handleSelectCurrency(item.code)}
                    >
                      <span className="currency-option-left">
                        <span className="currency-option-code">{item.code}</span>
                        <span className="currency-option-label">{item.label}</span>
                      </span>
                      <span className="currency-option-right">
                        <span className="currency-option-symbol">{item.symbol}</span>
                        {isSelected && <Check size={13} className="currency-option-check" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <Link
            href={navigation.ctaWhatsApp.href}
            target="_blank"
            rel="noopener noreferrer"
            className="navbar-cta-btn whatsapp-cta"
            title="Chat directly on WhatsApp"
          >
            <MessageCircle size={15} />
            <span>WhatsApp</span>
          </Link>

          <button
            type="button"
            onClick={openModal}
            className="navbar-cta-btn"
          >
            <span>{navigation.ctaContact.label}</span>
            <ArrowUpRight size={15} />
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="navbar-mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="navbar-mobile-drawer">
          {/* Mobile Products Accordion */}
          <div className="navbar-drawer-products">
            <button
              type="button"
              className={`navbar-link navbar-drawer-products-toggle ${
                mobileProductsOpen || isProductRoute ? 'active' : ''
              }`}
              onClick={() => setMobileProductsOpen((prev) => !prev)}
              aria-expanded={mobileProductsOpen}
            >
              <span>Products</span>
              <ChevronDown
                size={16}
                className={`navbar-products-chevron ${mobileProductsOpen ? 'rotated' : ''}`}
              />
            </button>

            {mobileProductsOpen && (
              <div className="navbar-drawer-products-list">
                {ALL_GATESHIELD_MODULES.map((mod) => {
                  const isActive = pathname === mod.href;
                  return (
                    <Link
                      key={mod.href}
                      href={mod.href}
                      className={`navbar-drawer-product-link ${isActive ? 'active' : ''}`}
                      onClick={() => {
                        setMobileProductsOpen(false);
                        setMobileMenuOpen(false);
                      }}
                    >
                      <span className="navbar-drawer-product-icon" aria-hidden="true">
                        {PRODUCT_ICON_MAP[mod.icon] ?? <Users size={15} />}
                      </span>
                      <span className="navbar-drawer-product-title">{mod.title}</span>
                      <ArrowUpRight size={14} className="navbar-drawer-product-arrow" />
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {navigation.links.map((link) => {
            const resolvedHref = link.href.startsWith('#')
              ? `/${link.href}`
              : link.href;
            return (
              <Link
                key={link.href}
                href={resolvedHref}
                className="navbar-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}

          {/* Mobile Currency Picker */}
          <div className="navbar-drawer-currency">
            <div className="navbar-drawer-currency-label">
              <Globe size={13} />
              <span>Currency</span>
            </div>
            <div className="navbar-drawer-currency-grid">
              {SUPPORTED_CURRENCIES.map((item) => {
                const isSelected = item.code === currency;
                return (
                  <button
                    key={item.code}
                    type="button"
                    className={`navbar-drawer-currency-btn ${isSelected ? 'active' : ''}`}
                    onClick={() => handleSelectCurrency(item.code)}
                  >
                    <span>{item.code}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="navbar-mobile-drawer-actions">
            <Link
              href={navigation.ctaWhatsApp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="navbar-cta-btn whatsapp-cta navbar-drawer-btn"
              onClick={() => setMobileMenuOpen(false)}
            >
              <MessageCircle size={16} />
              <span>WhatsApp Chat</span>
            </Link>
            <button
              type="button"
              className="navbar-cta-btn navbar-drawer-btn"
              onClick={() => {
                setMobileMenuOpen(false);
                openModal();
              }}
            >
              <span>{navigation.ctaContact.label}</span>
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
