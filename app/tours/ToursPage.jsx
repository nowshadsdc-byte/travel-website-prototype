'use client';

import { useState, Fragment } from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export default function ToursPage() {
  const [S, setS] = useState({ country: 'All' });
  const setState = (patch) => setS((prev) => ({ ...prev, ...patch }));
  const v = (() => {
    const all = [
      {
        country: 'Thailand',
        title: 'Bangkok & Pattaya getaway',
        dur: '4N / 5D',
        route: 'Bangkok \u00b7 Pattaya \u00b7 Coral Island',
        img: '/images/bangkok-wat-arun.jpg',
        href: '/tour',
      },
      {
        country: 'Thailand',
        title: 'Phuket, Phi Phi & Krabi',
        dur: '5N / 6D',
        route: 'Island hopping \u00b7 Maya Bay \u00b7 Krabi',
        img: '/images/phuket-phi-phi.jpg',
        href: '/tour',
      },
      {
        country: 'Malaysia',
        title: 'Kuala Lumpur city break',
        dur: '3N / 4D',
        route: 'Petronas Towers \u00b7 Batu Caves',
        img: '/images/kuala-lumpur-aerial.jpg',
        href: '/tour',
      },
      {
        country: 'Singapore',
        title: 'Singapore highlights',
        dur: '3N / 4D',
        route: 'Marina Bay \u00b7 Sentosa \u00b7 Gardens',
        img: '/images/singapore-marina-bay.jpg',
        href: '/tour',
      },
      {
        country: 'Maldives',
        title: 'Maldives resort stay',
        dur: '2N / 3D',
        route: 'Speedboat transfer \u00b7 full board',
        img: '/images/maldives.jpg',
        href: '/offer',
      },
      {
        country: 'Nepal',
        title: 'Kathmandu & Pokhara',
        dur: '5N / 6D',
        route: 'Stupas \u00b7 lakes \u00b7 mountain views',
        img: '/images/nepal.jpg',
        href: '/tour',
      },
      {
        country: 'Sri Lanka',
        title: 'Sri Lanka highlights',
        dur: '4N / 5D',
        route: 'Sigiriya \u00b7 Kandy \u00b7 Bentota',
        img: '/images/sri-lanka-sigiriya.jpg',
        href: '/tour',
      },
      {
        country: 'India',
        title: 'Golden Triangle',
        dur: '5N / 6D',
        route: 'Delhi \u00b7 Agra \u00b7 Jaipur',
        img: '/images/india-taj-mahal.jpg',
        href: '/tour',
      },
      {
        country: 'Indonesia',
        title: 'Bali & Nusa Penida',
        dur: '5N / 6D',
        route: 'Ubud \u00b7 Kelingking \u00b7 beaches',
        img: '/images/bali.jpg',
        href: '/tour',
      },
    ];
    return {
      countries: [
        'All',
        'Thailand',
        'Malaysia',
        'Singapore',
        'Maldives',
        'Nepal',
        'Sri Lanka',
        'India',
        'Indonesia',
      ].map((l) => ({ label: l, on: S.country === l, off: S.country !== l, pick: () => setState({ country: l }) })),
      tours: all.filter((t) => S.country === 'All' || t.country === S.country),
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
      <SiteHeader active="Tours" />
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
          src="/images/bali.jpg"
          alt="Kelingking Beach, Bali"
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
            {' / Tours'}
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
            Tours
          </h1>
          <p
            className="fu d2"
            style={{ margin: '14px 0 0', maxWidth: '620px', fontSize: 'clamp(16px, 1.6vw, 19px)', color: '#e6dcdd' }}
          >
            Guided tours from Dhaka with hotels, transfers and sightseeing — pick a country to start.
          </p>
        </div>
      </section>
      <section className="wrap" style={{ paddingTop: '48px' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '14px',
            alignItems: 'center',
          }}
        >
          <div role="tablist" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {v.countries.map((c, cIndex) => (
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
          </div>{' '}
          <Link href="/destination" className="btn-ghost" style={{ minHeight: '42px' }}>
            {'Explore Thailand guide '}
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
          </Link>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', marginTop: '26px' }}>
          {v.tours.map((t, tIndex) => (
            <Fragment key={tIndex}>
              <Link
                href={t.href}
                className="glass card fu"
                style={{ borderRadius: '24px', overflow: 'hidden', color: '#fff', display: 'flex', flexWrap: 'wrap' }}
              >
                <div style={{ flex: '1 1 280px', minHeight: '200px', overflow: 'hidden' }}>
                  <img
                    className="zoomable"
                    src={t.img}
                    alt={t.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>
                <div
                  style={{
                    flex: '2 1 340px',
                    padding: '22px 24px',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '18px',
                    alignItems: 'center',
                  }}
                >
                  <div style={{ flex: '1 1 260px' }}>
                    <span
                      style={{
                        fontSize: '12px',
                        fontWeight: '700',
                        letterSpacing: '.08em',
                        textTransform: 'uppercase',
                        color: '#f2a3a8',
                      }}
                    >
                      {t.country}
                      {' · '}
                      {t.dur}
                    </span>
                    <h3 style={{ margin: '4px 0 6px', fontFamily: 'Saira, sans-serif', fontSize: '24px' }}>
                      {t.title}
                    </h3>
                    <span style={{ color: '#b9b2b3' }}>{t.route}</span>{' '}
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '8px',
                        marginTop: '12px',
                        fontSize: '13px',
                        color: '#d6cfd0',
                      }}
                    >
                      <span style={{ padding: '5px 10px', borderRadius: '8px', background: 'rgba(255,255,255,0.06)' }}>
                        Hotel
                      </span>
                      <span style={{ padding: '5px 10px', borderRadius: '8px', background: 'rgba(255,255,255,0.06)' }}>
                        Transfers
                      </span>
                      <span style={{ padding: '5px 10px', borderRadius: '8px', background: 'rgba(255,255,255,0.06)' }}>
                        Sightseeing
                      </span>
                      <span style={{ padding: '5px 10px', borderRadius: '8px', background: 'rgba(255,255,255,0.06)' }}>
                        Breakfast
                      </span>
                    </div>
                  </div>
                  <div style={{ flex: '0 0 auto', textAlign: 'right' }}>
                    <span style={{ display: 'block', fontSize: '12px', color: '#a9a2a3' }}>From, per person</span>
                    <b style={{ display: 'block', fontFamily: 'Saira, sans-serif', fontSize: '24px' }}>৳ [PRICE]</b>
                    <span className="btn" style={{ marginTop: '10px', minHeight: '42px' }}>
                      View tour
                    </span>
                  </div>
                </div>
              </Link>
            </Fragment>
          ))}
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
