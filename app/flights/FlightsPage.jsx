'use client';

import { useState, Fragment } from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export default function FlightsPage() {
  const [S, setS] = useState({ trip: 'Round trip', faq: 0 });
  const setState = (patch) => setS((prev) => ({ ...prev, ...patch }));
  const v = (() => {
    return {
      trips: ['Round trip', 'One way', 'Multi-city'].map((l) => ({
        label: l,
        on: S.trip === l,
        off: S.trip !== l,
        pick: () => setState({ trip: l }),
      })),
      showReturn: S.trip === 'Round trip',
      routes: [
        { city: 'Bangkok', code: 'BKK', img: '/images/bangkok-wat-arun.jpg' },
        { city: 'Kuala Lumpur', code: 'KUL', img: '/images/kuala-lumpur.jpg' },
        { city: 'Singapore', code: 'SIN', img: '/images/singapore-gardens.jpg' },
        { city: 'Kathmandu', code: 'KTM', img: '/images/nepal.jpg' },
        { city: 'Mal\u00e9', code: 'MLE', img: '/images/maldives.jpg' },
        { city: 'Delhi', code: 'DEL', img: '/images/india-taj-mahal.jpg' },
        { city: 'London', code: 'LHR', img: '/images/london.jpg' },
        { city: 'Sydney', code: 'SYD', img: '/images/sydney.jpg' },
      ],
      faqs: [
        [
          'Can you change my travel date?',
          'Yes. We handle date changes with the airline; the airline\u2019s change fee and any fare difference apply.',
        ],
        [
          'Do you book group tickets?',
          'Yes \u2014 for 6 or more travellers we request group fares from several airlines and compare them.',
        ],
        ['How do I pay?', '[PAYMENT METHODS \u2014 e.g. bank transfer, bKash, card].'],
        ['Will I get an e-ticket?', 'Yes, your e-ticket and booking reference are sent by email and WhatsApp.'],
      ].map(([q, a], i) => {
        const open = S.faq === i;
        return {
          q,
          a,
          open,
          sign: open ? '−' : '+',
          expanded: open ? 'true' : 'false',
          toggle: () => setState({ faq: open ? -1 : i }),
        };
      }),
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
      <SiteHeader active="Flights" />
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
          src="/images/london.jpg"
          alt="Tower Bridge, London"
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
            {' / Flights'}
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
            Air tickets
          </h1>
          <p
            className="fu d2"
            style={{ margin: '14px 0 0', maxWidth: '620px', fontSize: 'clamp(16px, 1.6vw, 19px)', color: '#e6dcdd' }}
          >
            Domestic and international fares compared across airlines — with date changes and refunds handled by us.
          </p>
        </div>
      </section>
      <section className="wrap" style={{ marginTop: '-30px', position: 'relative' }}>
        <div className="glass fu" style={{ borderRadius: '24px', padding: '22px' }}>
          <div role="tablist" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {v.trips.map((c, cIndex) => (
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
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
              gap: '14px',
              marginTop: '18px',
              alignItems: 'end',
            }}
          >
            <div className="field">
              <label htmlFor="fl-from">From</label>
              <input id="fl-from" defaultValue="Dhaka (DAC)" />
            </div>
            <div className="field">
              <label htmlFor="fl-to">To</label>
              <input id="fl-to" placeholder="City or airport" />
            </div>
            <div className="field">
              <label htmlFor="fl-dep">Depart</label>
              <input id="fl-dep" type="date" />
            </div>
            {v.showReturn && (
              <>
                <div className="field">
                  <label htmlFor="fl-ret">Return</label>
                  <input id="fl-ret" type="date" />
                </div>
              </>
            )}
            <div className="field">
              <label htmlFor="fl-pax">Travellers &amp; class</label>
              <select id="fl-pax">
                <option>1 Adult, Economy</option>
                <option>2 Adults, Economy</option>
                <option>1 Adult, Business</option>
              </select>
            </div>{' '}
            <button className="btn">Search flights</button>
          </div>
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
            Routes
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
            Popular routes from Dhaka
          </h2>
          <p style={{ margin: '8px 0 0', color: '#b9b2b3' }}>Fares change daily — ask for today’s best price.</p>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gap: '18px',
            marginTop: '26px',
          }}
        >
          {v.routes.map((r, rIndex) => (
            <Fragment key={rIndex}>
              <Link
                href="/contact"
                className="card"
                style={{
                  position: 'relative',
                  display: 'block',
                  borderRadius: '22px',
                  overflow: 'hidden',
                  aspectRatio: '4 / 3',
                  color: '#fff',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}
              >
                <img
                  className="zoomable"
                  src={r.img}
                  alt={r.city}
                  style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', objectFit: 'cover' }}
                />{' '}
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: '0',
                    background: 'linear-gradient(180deg, rgba(0,0,0,0) 30%, rgba(0,0,0,0.8) 100%)',
                  }}
                ></div>
                <div
                  style={{
                    position: 'absolute',
                    left: '16px',
                    right: '16px',
                    bottom: '14px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-end',
                    gap: '10px',
                  }}
                >
                  <span>
                    <span style={{ fontSize: '13px', color: '#e6dcdd' }}>
                      {'DAC → '}
                      {r.code}
                    </span>
                    <b style={{ display: 'block', fontFamily: 'Saira, sans-serif', fontSize: '22px' }}>{r.city}</b>
                  </span>{' '}
                  <span
                    className="glass"
                    style={{ padding: '6px 12px', borderRadius: '12px', fontSize: '13px', fontWeight: '700' }}
                  >
                    from ৳ [FARE]
                  </span>
                </div>
              </Link>
            </Fragment>
          ))}
        </div>
      </section>
      <section className="wrap" style={{ paddingTop: '72px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '32px' }}>
          <div style={{ flex: '1 1 360px' }}>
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
                Partners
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
                Airlines we book
              </h2>
              <p style={{ margin: '8px 0 0', color: '#b9b2b3' }}>Full-service and low-cost carriers.</p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '20px' }}>
              <span className="glass" style={{ padding: '10px 16px', borderRadius: '12px' }}>
                Biman Bangladesh
              </span>
              <span className="glass" style={{ padding: '10px 16px', borderRadius: '12px' }}>
                US-Bangla
              </span>
              <span className="glass" style={{ padding: '10px 16px', borderRadius: '12px' }}>
                Emirates
              </span>
              <span className="glass" style={{ padding: '10px 16px', borderRadius: '12px' }}>
                Qatar Airways
              </span>
              <span className="glass" style={{ padding: '10px 16px', borderRadius: '12px' }}>
                Singapore Airlines
              </span>
              <span className="glass" style={{ padding: '10px 16px', borderRadius: '12px' }}>
                Thai Airways
              </span>
              <span className="glass" style={{ padding: '10px 16px', borderRadius: '12px' }}>
                Malaysia Airlines
              </span>
              <span className="glass" style={{ padding: '10px 16px', borderRadius: '12px' }}>
                IndiGo
              </span>
            </div>
          </div>
          <div style={{ flex: '1 1 420px' }}>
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
                FAQ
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
                Ticketing questions
              </h2>
            </div>
            <div style={{ marginTop: '20px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {v.faqs.map((f, fIndex) => (
                  <Fragment key={fIndex}>
                    <div className="glass" style={{ borderRadius: '16px' }}>
                      <button
                        onClick={f.toggle}
                        aria-expanded={f.expanded}
                        style={{
                          width: '100%',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '16px',
                          padding: '18px 20px',
                          background: 'none',
                          border: '0',
                          color: '#fff',
                          cursor: 'pointer',
                          textAlign: 'left',
                          font: '600 16px Inter, sans-serif',
                        }}
                      >
                        <span>{f.q}</span>
                        <span
                          style={{
                            flex: 'none',
                            width: '30px',
                            height: '30px',
                            borderRadius: '50%',
                            background: 'rgba(226,67,79,0.2)',
                            color: '#ef5560',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '18px',
                          }}
                        >
                          {f.sign}
                        </span>
                      </button>{' '}
                      {f.open && (
                        <>
                          <p className="fu" style={{ margin: '0', padding: '0 20px 18px', color: '#c9c1c2' }}>
                            {f.a}
                          </p>
                        </>
                      )}
                    </div>
                  </Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
