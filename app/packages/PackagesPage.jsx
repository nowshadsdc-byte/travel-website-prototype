'use client';

import { useState, Fragment } from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export default function PackagesPage() {
  const [S, setS] = useState({ cat: 'All' });
  const setState = (patch) => setS((prev) => ({ ...prev, ...patch }));
  const v = (() => {
    const all = [
      {
        cat: 'Honeymoon',
        title: 'Maldives double honeymoon',
        dur: '3N / 4D',
        note: 'Maldives + free Bangladesh resort night',
        img: '/images/maldives-aerial.jpg',
        href: '/offer',
      },
      {
        cat: 'Family',
        title: 'Bangkok & Pattaya getaway',
        dur: '4N / 5D',
        note: 'City temples, beaches and Coral Island',
        img: '/images/bangkok-wat-arun.jpg',
        href: '/tour',
      },
      {
        cat: 'Family',
        title: 'Singapore city & Sentosa',
        dur: '3N / 4D',
        note: 'Gardens by the Bay, Sentosa, Marina Bay',
        img: '/images/singapore-gardens.jpg',
        href: '/tour',
      },
      {
        cat: 'Honeymoon',
        title: 'Bali island escape',
        dur: '5N / 6D',
        note: 'Ubud, Nusa Penida and beach villas',
        img: '/images/bali.jpg',
        href: '/tour',
      },
      {
        cat: 'Group',
        title: 'Kuala Lumpur & Genting',
        dur: '3N / 4D',
        note: 'Petronas Towers, Batu Caves, Genting',
        img: '/images/kuala-lumpur.jpg',
        href: '/tour',
      },
      {
        cat: 'Adventure',
        title: 'Nepal: Kathmandu & Pokhara',
        dur: '5N / 6D',
        note: 'Himalaya views, lakes and old towns',
        img: '/images/nepal.jpg',
        href: '/tour',
      },
      {
        cat: 'Family',
        title: 'Sri Lanka highlights',
        dur: '4N / 5D',
        note: 'Sigiriya, Kandy and the south coast',
        img: '/images/sri-lanka-sigiriya.jpg',
        href: '/tour',
      },
      {
        cat: 'Group',
        title: 'India Golden Triangle',
        dur: '5N / 6D',
        note: 'Delhi, Agra and Jaipur',
        img: '/images/india-taj-mahal.jpg',
        href: '/tour',
      },
      {
        cat: 'Adventure',
        title: 'Phuket & Phi Phi islands',
        dur: '4N / 5D',
        note: 'Island hopping and snorkelling',
        img: '/images/phuket-phi-phi.jpg',
        href: '/tour',
      },
    ];
    const items = all.filter((p) => S.cat === 'All' || p.cat === S.cat);
    return {
      cats: ['All', 'Family', 'Honeymoon', 'Group', 'Adventure'].map((l) => ({
        label: l,
        on: S.cat === l,
        off: S.cat !== l,
        pick: () => setState({ cat: l }),
      })),
      items,
      countLabel: items.length + ' packages',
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
      <SiteHeader active="Packages" />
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
          src="/images/phuket-phi-phi.jpg"
          alt="Phi Phi Islands bay"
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
            {' / Packages'}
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
            Holiday packages
          </h1>
          <p
            className="fu d2"
            style={{ margin: '14px 0 0', maxWidth: '620px', fontSize: 'clamp(16px, 1.6vw, 19px)', color: '#e6dcdd' }}
          >
            Hotels, transfers and sightseeing bundled — pick a style, we handle the rest.
          </p>
        </div>
      </section>
      <section className="wrap" style={{ paddingTop: '48px' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          <div role="tablist" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {v.cats.map((c, cIndex) => (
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
          <span style={{ color: '#b9b2b3', fontSize: '14px' }}>{v.countLabel}</span>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '22px',
            marginTop: '28px',
          }}
        >
          {v.items.map((p, pIndex) => (
            <Fragment key={pIndex}>
              <Link
                href={p.href}
                className="glass card fu"
                style={{
                  borderRadius: '24px',
                  overflow: 'hidden',
                  color: '#fff',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '16 / 11' }}>
                  <img
                    className="zoomable"
                    src={p.img}
                    alt={p.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />{' '}
                  <span
                    className="glass"
                    style={{
                      position: 'absolute',
                      top: '14px',
                      left: '14px',
                      padding: '6px 12px',
                      borderRadius: '999px',
                      fontSize: '12px',
                      fontWeight: '700',
                    }}
                  >
                    {p.cat}
                  </span>{' '}
                  <span
                    style={{
                      position: 'absolute',
                      top: '14px',
                      right: '14px',
                      padding: '6px 12px',
                      borderRadius: '999px',
                      fontSize: '12px',
                      fontWeight: '700',
                      background: '#e2434f',
                    }}
                  >
                    {p.dur}
                  </span>
                </div>
                <div
                  style={{ padding: '20px 22px 22px', display: 'flex', flexDirection: 'column', gap: '6px', flex: '1' }}
                >
                  <h3 style={{ margin: '0', fontFamily: 'Saira, sans-serif', fontSize: '22px', lineHeight: '1.2' }}>
                    {p.title}
                  </h3>{' '}
                  <span style={{ color: '#b9b2b3', fontSize: '15px' }}>{p.note}</span>{' '}
                  <div
                    style={{
                      marginTop: 'auto',
                      paddingTop: '14px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <span>
                      <span style={{ display: 'block', fontSize: '12px', color: '#a9a2a3' }}>From, per person</span>
                      <b style={{ fontFamily: 'Saira, sans-serif', fontSize: '20px' }}>৳ [PRICE]</b>
                    </span>
                    <span
                      style={{ color: '#ef5560', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '6px' }}
                    >
                      {'View '}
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
        <div
          className="glass-red"
          style={{
            borderRadius: '28px',
            padding: 'clamp(24px, 4vw, 44px)',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '24px',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ flex: '1 1 380px' }}>
            <div>
              <h2
                style={{
                  margin: '4px 0 0',
                  fontFamily: 'Saira, sans-serif',
                  fontWeight: '700',
                  fontSize: 'clamp(28px, 3.2vw, 38px)',
                  lineHeight: '1.1',
                }}
              >
                Want something custom?
              </h2>
              <p style={{ margin: '8px 0 0', color: '#b9b2b3' }}>
                Tell us dates, budget and who is travelling — we build the package around you.
              </p>
            </div>
          </div>{' '}
          <Link href="/contact" className="btn" style={{ background: '#fff', color: '#1a1112' }}>
            Request a custom package
          </Link>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
