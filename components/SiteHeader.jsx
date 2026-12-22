'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function SiteHeader({ active }) {
  const [menu, setMenu] = useState(false);
  const v = {
    menuOpen: menu,
    menuExpanded: menu ? 'true' : 'false',
    toggleMenu: () => setMenu(!menu),
  };
  return (
    <header className="site-header">
      <div className="topbar">
        <div
          className="wrap"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '16px',
            minHeight: '38px',
          }}
        >
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <span>Call: [PHONE]</span>
            <span>Email: [EMAIL]</span>
            <span>Hours: [OFFICE HOURS]</span>
          </div>
          <nav className="tl" aria-label="Company" style={{ display: 'flex', gap: '4px' }}>
            <Link
              href="/about"
              className={active === 'About' ? 'on' : undefined}
              aria-current={active === 'About' ? 'page' : undefined}
            >
              About
            </Link>
            <Link
              href="/blog"
              className={active === 'Blog' ? 'on' : undefined}
              aria-current={active === 'Blog' ? 'page' : undefined}
            >
              Blog
            </Link>
            <Link
              href="/teams"
              className={active === 'Teams' ? 'on' : undefined}
              aria-current={active === 'Teams' ? 'page' : undefined}
            >
              Teams
            </Link>
            <Link
              href="/feedback"
              className={active === 'Feedback' ? 'on' : undefined}
              aria-current={active === 'Feedback' ? 'page' : undefined}
            >
              Feedback
            </Link>
          </nav>
        </div>
      </div>
      <div className="mainnav">
        <div className="wrap" style={{ display: 'flex', alignItems: 'center', gap: '14px', minHeight: '74px' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', flex: 'none' }}>
            <img
              src="/images/logo-horizontal.png"
              alt="Air Confidence BD home"
              style={{ height: '40px', width: 'auto', display: 'block' }}
            />
          </Link>{' '}
          <nav className="nl" aria-label="Main" style={{ display: 'flex', gap: '2px', marginLeft: 'auto' }}>
            <Link
              href="/"
              className={active === 'Home' ? 'on' : undefined}
              aria-current={active === 'Home' ? 'page' : undefined}
            >
              Home
            </Link>
            <Link
              href="/packages"
              className={active === 'Packages' ? 'on' : undefined}
              aria-current={active === 'Packages' ? 'page' : undefined}
            >
              Packages
            </Link>
            <Link
              href="/flights"
              className={active === 'Flights' ? 'on' : undefined}
              aria-current={active === 'Flights' ? 'page' : undefined}
            >
              Flights
            </Link>
            <Link
              href="/hotels"
              className={active === 'Hotels' ? 'on' : undefined}
              aria-current={active === 'Hotels' ? 'page' : undefined}
            >
              Hotels
            </Link>
            <Link
              href="/visas"
              className={active === 'Visas' ? 'on' : undefined}
              aria-current={active === 'Visas' ? 'page' : undefined}
            >
              Visas
            </Link>
            <Link
              href="/tours"
              className={active === 'Tours' ? 'on' : undefined}
              aria-current={active === 'Tours' ? 'page' : undefined}
            >
              Tours
            </Link>
            <Link
              href="/offers"
              className={active === 'Offers' ? 'on' : undefined}
              aria-current={active === 'Offers' ? 'page' : undefined}
            >
              Offers
            </Link>
            <Link
              href="/contact"
              className={active === 'Contact' ? 'on' : undefined}
              aria-current={active === 'Contact' ? 'page' : undefined}
            >
              Contact
            </Link>
          </nav>{' '}
          <Link
            href="/contact"
            className="btn cta-top"
            style={{ minHeight: '44px', padding: '0 18px', fontSize: '14px' }}
          >
            Talk to an agent
          </Link>{' '}
          <button
            className="burger"
            onClick={v.toggleMenu}
            aria-label="Open menu"
            aria-expanded={v.menuExpanded}
            style={{
              marginLeft: 'auto',
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              border: '1px solid rgba(255,255,255,0.16)',
              background: 'rgba(255,255,255,0.06)',
              color: '#fff',
              cursor: 'pointer',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 7h16M4 12h16M4 17h16"></path>
            </svg>
          </button>
        </div>
        {v.menuOpen && (
          <>
            <div className="wrap mpanel fu" style={{ paddingBottom: '18px' }}>
              <nav
                aria-label="Mobile"
                style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '8px' }}
              >
                <Link
                  href="/"
                  className={active === 'Home' ? 'on' : undefined}
                  aria-current={active === 'Home' ? 'page' : undefined}
                >
                  Home
                </Link>
                <Link
                  href="/about"
                  className={active === 'About' ? 'on' : undefined}
                  aria-current={active === 'About' ? 'page' : undefined}
                >
                  About
                </Link>
                <Link
                  href="/packages"
                  className={active === 'Packages' ? 'on' : undefined}
                  aria-current={active === 'Packages' ? 'page' : undefined}
                >
                  Packages
                </Link>
                <Link
                  href="/flights"
                  className={active === 'Flights' ? 'on' : undefined}
                  aria-current={active === 'Flights' ? 'page' : undefined}
                >
                  Flights
                </Link>
                <Link
                  href="/hotels"
                  className={active === 'Hotels' ? 'on' : undefined}
                  aria-current={active === 'Hotels' ? 'page' : undefined}
                >
                  Hotels
                </Link>
                <Link
                  href="/visas"
                  className={active === 'Visas' ? 'on' : undefined}
                  aria-current={active === 'Visas' ? 'page' : undefined}
                >
                  Visas
                </Link>
                <Link
                  href="/tours"
                  className={active === 'Tours' ? 'on' : undefined}
                  aria-current={active === 'Tours' ? 'page' : undefined}
                >
                  Tours
                </Link>
                <Link
                  href="/offers"
                  className={active === 'Offers' ? 'on' : undefined}
                  aria-current={active === 'Offers' ? 'page' : undefined}
                >
                  Offers
                </Link>
                <Link
                  href="/blog"
                  className={active === 'Blog' ? 'on' : undefined}
                  aria-current={active === 'Blog' ? 'page' : undefined}
                >
                  Blog
                </Link>
                <Link
                  href="/teams"
                  className={active === 'Teams' ? 'on' : undefined}
                  aria-current={active === 'Teams' ? 'page' : undefined}
                >
                  Teams
                </Link>
                <Link
                  href="/feedback"
                  className={active === 'Feedback' ? 'on' : undefined}
                  aria-current={active === 'Feedback' ? 'page' : undefined}
                >
                  Feedback
                </Link>
                <Link
                  href="/contact"
                  className={active === 'Contact' ? 'on' : undefined}
                  aria-current={active === 'Contact' ? 'page' : undefined}
                >
                  Contact
                </Link>
              </nav>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '10px',
                  marginTop: '12px',
                  fontSize: '14px',
                  color: '#c9c1c2',
                }}
              >
                <span>Call: [PHONE]</span>
                <span>WhatsApp: [WHATSAPP]</span>
              </div>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
