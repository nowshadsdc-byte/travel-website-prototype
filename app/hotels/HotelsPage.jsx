'use client';

import { useState, Fragment } from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export default function HotelsPage() {
  const [S, setS] = useState({ type: 'Hotels' });
  const setState = (patch) => setS((prev) => ({ ...prev, ...patch }));
  const v = (() => {
    const label = S.type === 'Resorts' ? 'Resorts' : S.type === 'Apartments' ? 'Serviced apartments' : 'Hotels';
    return {
      types: ['Hotels', 'Resorts', 'Apartments'].map((l) => ({
        label: l,
        on: S.type === l,
        off: S.type !== l,
        pick: () => setState({ type: l }),
      })),
      cities: [
        { city: 'Bangkok', country: 'Thailand', img: '/images/bangkok-wat-arun.jpg' },
        { city: 'Kuala Lumpur', country: 'Malaysia', img: '/images/kuala-lumpur-aerial.jpg' },
        { city: 'Singapore', country: 'Singapore', img: '/images/singapore-marina-bay.jpg' },
        { city: 'Maldives', country: 'Island resorts', img: '/images/maldives.jpg' },
        { city: 'Pattaya', country: 'Thailand', img: '/images/pattaya.jpg' },
        { city: 'Bali', country: 'Indonesia', img: '/images/bali.jpg' },
      ].map((c) => Object.assign({ typeLabel: label }, c)),
    };
  })();

  return (
    <div
      style={{
        position: 'relative',
        overflow: 'clip',
        minHeight: '100vh',
        background: '#0b0b0d',
        color: '#f4f1f1',
        fontFamily: 'Inter, system-ui, sans-serif',
        fontSize: '16px',
        lineHeight: '1.55',
      }}
    >
      <div
        className="drift"
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-200px',
          right: '-180px',
          width: '700px',
          height: '700px',
          borderRadius: '50%',
          background: 'rgba(226,62,74,0.26)',
          filter: 'blur(140px)',
          pointerEvents: 'none',
        }}
      ></div>
      <div
        className="drift"
        aria-hidden="true"
        style={{
          animationDelay: '-9s',
          position: 'absolute',
          top: '1400px',
          left: '-240px',
          width: '620px',
          height: '620px',
          borderRadius: '50%',
          background: 'rgba(226,62,74,0.16)',
          filter: 'blur(140px)',
          pointerEvents: 'none',
        }}
      ></div>
      <SiteHeader active="Hotels" />
      <section
        style={{
          position: 'relative',
          minHeight: '360px',
          display: 'flex',
          alignItems: 'flex-end',
          overflow: 'hidden',
        }}
      >
        <img
          className="zoom"
          src="/images/maldives.jpg"
          alt="Maldives resort at sunset"
          style={{
            position: 'absolute',
            inset: '0',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
          }}
        />{' '}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: '0',
            background: 'linear-gradient(180deg, rgba(11,11,13,0.35) 0%, rgba(11,11,13,0.55) 55%, #0b0b0d 100%)',
          }}
        ></div>
        <div
          className="wrap"
          style={{ position: 'relative', width: '100%', paddingTop: '72px', paddingBottom: '44px' }}
        >
          <p className="fu" style={{ margin: '0 0 10px', fontSize: '14px', color: '#e6dcdd' }}>
            <Link href="/">Home</Link>
            {' / Hotels'}
          </p>
          <h1
            className="fu d1"
            style={{
              margin: '0',
              fontFamily: 'Saira, sans-serif',
              fontStyle: 'italic',
              fontWeight: '800',
              fontSize: 'clamp(40px, 6vw, 72px)',
              lineHeight: '1',
              textTransform: 'uppercase',
            }}
          >
            Hotels &amp; resorts
          </h1>
          <p
            className="fu d2"
            style={{ margin: '14px 0 0', maxWidth: '620px', fontSize: 'clamp(16px, 1.6vw, 19px)', color: '#e6dcdd' }}
          >
            City hotels, beach resorts and island villas — booked with confirmed vouchers.
          </p>
        </div>
      </section>
      <section className="wrap" style={{ marginTop: '-30px', position: 'relative' }}>
        <div
          className="glass fu"
          style={{
            borderRadius: '24px',
            padding: '22px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '14px',
            alignItems: 'end',
          }}
        >
          <div className="field" style={{ gridColumn: '1 / -1' }}>
            <label htmlFor="h-city">City, area or hotel</label>
            <input id="h-city" placeholder="e.g. Bangkok, Sukhumvit" />
          </div>
          <div className="field">
            <label htmlFor="h-in">Check-in</label>
            <input id="h-in" type="date" />
          </div>
          <div className="field">
            <label htmlFor="h-out">Check-out</label>
            <input id="h-out" type="date" />
          </div>
          <div className="field">
            <label htmlFor="h-g">Rooms &amp; guests</label>
            <select id="h-g">
              <option>1 room, 2 guests</option>
              <option>1 room, 1 guest</option>
              <option>2 rooms, 4 guests</option>
            </select>
          </div>{' '}
          <button className="btn">Search hotels</button>
        </div>
      </section>
      <section className="wrap" style={{ paddingTop: '72px' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '16px',
          }}
        >
          <div>
            <span
              style={{
                fontSize: '12px',
                fontWeight: '700',
                letterSpacing: '.1em',
                textTransform: 'uppercase',
                color: '#f2a3a8',
              }}
            >
              Stay
            </span>
            <h2
              style={{
                margin: '4px 0 0',
                fontFamily: 'Saira, sans-serif',
                fontWeight: '700',
                fontSize: 'clamp(28px, 3.2vw, 38px)',
                lineHeight: '1.1',
              }}
            >
              Popular hotel cities
            </h2>
          </div>
          <div role="tablist" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {v.types.map((c, cIndex) => (
              <Fragment key={cIndex}>
                {c.on && (
                  <>
                    <button role="tab" aria-selected="true" className="chip on" onClick={c.pick}>
                      {c.label}
                    </button>
                  </>
                )}
                {c.off && (
                  <>
                    <button role="tab" aria-selected="false" className="chip" onClick={c.pick}>
                      {c.label}
                    </button>
                  </>
                )}
              </Fragment>
            ))}
          </div>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '20px',
            marginTop: '26px',
          }}
        >
          {v.cities.map((h, hIndex) => (
            <Fragment key={hIndex}>
              <Link
                href="/contact"
                className="glass card"
                style={{ borderRadius: '22px', overflow: 'hidden', color: '#fff', display: 'flex' }}
              >
                <div style={{ width: '42%', flex: 'none', overflow: 'hidden' }}>
                  <img
                    className="zoomable"
                    src={h.img}
                    alt={h.city}
                    style={{ width: '100%', height: '100%', minHeight: '160px', objectFit: 'cover', display: 'block' }}
                  />
                </div>
                <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span
                    style={{
                      fontSize: '12px',
                      fontWeight: '700',
                      color: '#f2a3a8',
                      textTransform: 'uppercase',
                      letterSpacing: '.06em',
                    }}
                  >
                    {h.country}
                  </span>
                  <b style={{ fontFamily: 'Saira, sans-serif', fontSize: '22px' }}>{h.city}</b>
                  <span style={{ color: '#b9b2b3', fontSize: '14px' }}>
                    {h.typeLabel}
                    {' from ৳ [PRICE] / night'}
                  </span>
                  <span
                    style={{
                      marginTop: 'auto',
                      color: '#ef5560',
                      fontWeight: '600',
                      display: 'flex',
                      gap: '6px',
                      alignItems: 'center',
                    }}
                  >
                    {'Ask for rates '}
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6"></path>
                    </svg>
                  </span>
                </div>
              </Link>
            </Fragment>
          ))}
        </div>
      </section>
      <section className="wrap" style={{ paddingTop: '72px' }}>
        <div>
          <span
            style={{
              fontSize: '12px',
              fontWeight: '700',
              letterSpacing: '.1em',
              textTransform: 'uppercase',
              color: '#f2a3a8',
            }}
          >
            Featured
          </span>
          <h2
            style={{
              margin: '4px 0 0',
              fontFamily: 'Saira, sans-serif',
              fontWeight: '700',
              fontSize: 'clamp(28px, 3.2vw, 38px)',
              lineHeight: '1.1',
            }}
          >
            Resort picks
          </h2>
          <p style={{ margin: '8px 0 0', color: '#b9b2b3' }}>Stays travellers ask us for again and again.</p>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '20px',
            marginTop: '26px',
          }}
        >
          <Link
            href="/offer"
            className="card"
            style={{
              position: 'relative',
              display: 'block',
              minHeight: '340px',
              borderRadius: '26px',
              overflow: 'hidden',
              color: '#fff',
            }}
          >
            <img
              className="zoomable"
              src="/images/maldives-aerial.jpg"
              alt="Overwater villas, Maldives"
              style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: '0',
                background: 'linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.85))',
              }}
            ></div>
            <div style={{ position: 'absolute', left: '22px', right: '22px', bottom: '20px' }}>
              <span style={{ fontSize: '13px', color: '#ffc3c7' }}>Maldives · Overwater villas</span>
              <b style={{ display: 'block', fontFamily: 'Saira, sans-serif', fontSize: '26px' }}>
                Island resort honeymoon
              </b>
            </div>
          </Link>{' '}
          <Link
            href="/offer"
            className="card"
            style={{
              position: 'relative',
              display: 'block',
              minHeight: '340px',
              borderRadius: '26px',
              overflow: 'hidden',
              color: '#fff',
            }}
          >
            <img
              className="zoomable"
              src="/images/bandarban-resort.jpg"
              alt="Tree houses in Bandarban"
              style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: '0',
                background: 'linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.85))',
              }}
            ></div>
            <div style={{ position: 'absolute', left: '22px', right: '22px', bottom: '20px' }}>
              <span style={{ fontSize: '13px', color: '#ffc3c7' }}>Bandarban · Tree houses</span>
              <b style={{ display: 'block', fontFamily: 'Saira, sans-serif', fontSize: '26px' }}>Greenpeak Resorts</b>
            </div>
          </Link>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
