'use client';

import { useState, Fragment } from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export default function VisasPage() {
  const [S, setS] = useState({ region: 'All' });
  const setState = (patch) => setS((prev) => ({ ...prev, ...patch }));
  const v = (() => {
    const all = [
      {
        region: 'Asia',
        country: 'Thailand',
        code: 'TH',
        type: 'Tourist e-Visa',
        img: '/images/wat-arun-portrait.jpg',
        hasImg: true,
        noImg: false,
      },
      {
        region: 'Asia',
        country: 'Malaysia',
        code: 'MY',
        type: 'Tourist e-Visa',
        img: '/images/kuala-lumpur-portrait.jpg',
        hasImg: true,
        noImg: false,
      },
      {
        region: 'Asia',
        country: 'Singapore',
        code: 'SG',
        type: 'Tourist e-Visa',
        img: '/images/singapore-marina-bay.jpg',
        hasImg: true,
        noImg: false,
      },
      {
        region: 'Asia',
        country: 'India',
        code: 'IN',
        type: 'Tourist visa',
        img: '/images/india-taj-mahal.jpg',
        hasImg: true,
        noImg: false,
      },
      {
        region: 'Asia',
        country: 'Sri Lanka',
        code: 'LK',
        type: 'ETA',
        img: '/images/sri-lanka-elephants.jpg',
        hasImg: true,
        noImg: false,
      },
      {
        region: 'Asia',
        country: 'Nepal',
        code: 'NP',
        type: 'Tourist visa',
        img: '/images/nepal.jpg',
        hasImg: true,
        noImg: false,
      },
      {
        region: 'Europe',
        country: 'United Kingdom',
        code: 'UK',
        type: 'Standard Visitor',
        img: '/images/london.jpg',
        hasImg: true,
        noImg: false,
      },
      {
        region: 'Oceania',
        country: 'Australia',
        code: 'AU',
        type: 'Visitor (600)',
        img: '/images/sydney.jpg',
        hasImg: true,
        noImg: false,
      },
      {
        region: 'Americas',
        country: 'United States',
        code: 'US',
        type: 'B1/B2 Visitor',
        img: '',
        hasImg: false,
        noImg: true,
      },
      {
        region: 'Middle East',
        country: 'United Arab Emirates',
        code: 'AE',
        type: 'Tourist visa',
        img: '',
        hasImg: false,
        noImg: true,
      },
    ];
    return {
      regions: ['All', 'Asia', 'Europe', 'Middle East', 'Oceania', 'Americas'].map((l) => ({
        label: l,
        on: S.region === l,
        off: S.region !== l,
        pick: () => setState({ region: l }),
      })),
      visas: all.filter((v) => S.region === 'All' || v.region === S.region),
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
      <SiteHeader active="Visas" />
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
          src="/images/india-taj-mahal.jpg"
          alt="Taj Mahal, India"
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
            {' / Visas'}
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
            Visa processing
          </h1>
          <p
            className="fu d2"
            style={{ margin: '14px 0 0', maxWidth: '620px', fontSize: 'clamp(16px, 1.6vw, 19px)', color: '#e6dcdd' }}
          >
            Tourist, business and student visas — your file checked by a visa officer before it goes to the embassy.
          </p>
        </div>
      </section>
      <section className="wrap" style={{ paddingTop: '48px' }}>
        <div
          className="glass"
          style={{
            borderRadius: '22px',
            padding: '18px',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '14px',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div role="tablist" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {v.regions.map((c, cIndex) => (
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
          <div className="field" style={{ flex: '0 1 280px' }}>
            <label htmlFor="vq" style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden' }}>
              Search country
            </label>
            <input id="vq" placeholder="Search a country…" />
          </div>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '20px',
            marginTop: '26px',
          }}
        >
          {v.visas.map((v, vIndex) => (
            <Fragment key={vIndex}>
              <Link
                href="/visa"
                className="glass card fu"
                style={{
                  borderRadius: '22px',
                  overflow: 'hidden',
                  color: '#fff',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div
                  style={{
                    position: 'relative',
                    height: '150px',
                    overflow: 'hidden',
                    background: 'rgba(226,67,79,0.2)',
                  }}
                >
                  {v.hasImg && (
                    <>
                      <img
                        className="zoomable"
                        src={v.img}
                        alt={v.country}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      />
                    </>
                  )}
                  {v.noImg && (
                    <>
                      <div
                        aria-hidden="true"
                        style={{
                          height: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontFamily: 'Saira, sans-serif',
                          fontStyle: 'italic',
                          fontWeight: '800',
                          fontSize: '64px',
                          color: 'rgba(255,255,255,0.25)',
                        }}
                      >
                        {v.code}
                      </div>
                    </>
                  )}{' '}
                  <span
                    className="glass"
                    style={{
                      position: 'absolute',
                      left: '12px',
                      top: '12px',
                      padding: '5px 10px',
                      borderRadius: '10px',
                      fontFamily: 'Saira, sans-serif',
                      fontWeight: '700',
                    }}
                  >
                    {v.code}
                  </span>
                </div>
                <div
                  style={{ padding: '16px 18px 18px', display: 'flex', flexDirection: 'column', gap: '4px', flex: '1' }}
                >
                  <b style={{ fontSize: '18px' }}>{v.country}</b>
                  <span style={{ color: '#b9b2b3', fontSize: '14px' }}>
                    {v.type}
                    {' · '}
                    {v.region}
                  </span>{' '}
                  <div
                    style={{
                      marginTop: 'auto',
                      paddingTop: '12px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <b style={{ fontFamily: 'Saira, sans-serif', fontSize: '18px' }}>৳ [FEE]</b>
                    <span
                      style={{ color: '#ef5560', fontWeight: '600', display: 'flex', gap: '6px', alignItems: 'center' }}
                    >
                      {'Apply '}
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
                </div>
              </Link>
            </Fragment>
          ))}
        </div>
      </section>
      <section className="wrap" style={{ paddingTop: '80px' }}>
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
            Process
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
            How visa processing works
          </h2>
        </div>
        <ol
          style={{
            margin: '26px 0 0',
            padding: '0',
            listStyle: 'none',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '16px',
          }}
        >
          <li className="glass" style={{ borderRadius: '20px', padding: '22px', position: 'relative' }}>
            <b style={{ fontFamily: 'Saira, sans-serif', fontSize: '34px', color: '#ef5560' }}>01</b>
            <h3 style={{ margin: '4px 0', fontSize: '18px' }}>Share documents</h3>
            <p style={{ margin: '0', color: '#b9b2b3', fontSize: '15px' }}>WhatsApp, email or at our office.</p>
          </li>
          <li className="glass" style={{ borderRadius: '20px', padding: '22px' }}>
            <b style={{ fontFamily: 'Saira, sans-serif', fontSize: '34px', color: '#ef5560' }}>02</b>
            <h3 style={{ margin: '4px 0', fontSize: '18px' }}>Officer review</h3>
            <p style={{ margin: '0', color: '#b9b2b3', fontSize: '15px' }}>Every page checked; gaps flagged early.</p>
          </li>
          <li className="glass" style={{ borderRadius: '20px', padding: '22px' }}>
            <b style={{ fontFamily: 'Saira, sans-serif', fontSize: '34px', color: '#ef5560' }}>03</b>
            <h3 style={{ margin: '4px 0', fontSize: '18px' }}>Submission</h3>
            <p style={{ margin: '0', color: '#b9b2b3', fontSize: '15px' }}>Applied online or at the embassy.</p>
          </li>
          <li className="glass" style={{ borderRadius: '20px', padding: '22px' }}>
            <b style={{ fontFamily: 'Saira, sans-serif', fontSize: '34px', color: '#ef5560' }}>04</b>
            <h3 style={{ margin: '4px 0', fontSize: '18px' }}>Decision</h3>
            <p style={{ margin: '0', color: '#b9b2b3', fontSize: '15px' }}>Status updates until your visa arrives.</p>
          </li>
        </ol>
      </section>
      <SiteFooter />
    </div>
  );
}
