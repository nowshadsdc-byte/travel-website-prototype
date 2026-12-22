'use client';

import { useState, Fragment } from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { preventSubmit } from '@/components/preventSubmit';

export default function BlogPage() {
  const [S, setS] = useState({ cat: 'All' });
  const setState = (patch) => setS((prev) => ({ ...prev, ...patch }));
  const v = (() => {
    const all = [
      {
        cat: 'Visa tips',
        title: 'Thailand e-Visa: a checklist for Bangladeshi travellers',
        excerpt: 'The documents, photo rules and bank papers that most often hold up an application.',
        img: '/images/wat-arun-portrait.jpg',
        read: '6 min',
      },
      {
        cat: 'Destinations',
        title: 'When to visit the Maldives \u2014 month by month',
        excerpt: 'Dry season, monsoon and the shoulder months that save you money.',
        img: '/images/maldives.jpg',
        read: '5 min',
      },
      {
        cat: 'Destinations',
        title: 'Five days in Bali on a mid-range budget',
        excerpt: 'Ubud, Nusa Penida and the south coast without rushing.',
        img: '/images/bali.jpg',
        read: '7 min',
      },
      {
        cat: 'Flights',
        title: 'How to read a fare: baggage, changes and refunds',
        excerpt: 'What the fine print on an air ticket actually means.',
        img: '/images/singapore-marina-bay.jpg',
        read: '4 min',
      },
      {
        cat: 'Destinations',
        title: 'Sigiriya and Kandy: Sri Lanka in four days',
        excerpt: 'A short loop through the cultural triangle.',
        img: '/images/sri-lanka-sigiriya.jpg',
        read: '5 min',
      },
      {
        cat: 'Visa tips',
        title: 'UK Standard Visitor visa: preparing a strong file',
        excerpt: 'Bank statements, ties to Bangladesh and the cover letter.',
        img: '/images/london.jpg',
        read: '8 min',
      },
    ];
    return {
      cats: ['All', 'Visa tips', 'Destinations', 'Flights'].map((l) => ({
        label: l,
        on: S.cat === l,
        off: S.cat !== l,
        pick: () => setState({ cat: l }),
      })),
      posts: all.filter((p) => S.cat === 'All' || p.cat === S.cat),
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
      <SiteHeader active="Blog" />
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
          src="/images/nepal.jpg"
          alt="Himalayan stupa, Nepal"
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
            {' / Blog'}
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
            Travel blog
          </h1>
          <p
            className="fu d2"
            style={{ margin: '14px 0 0', maxWidth: '620px', fontSize: 'clamp(16px, 1.6vw, 19px)', color: '#e6dcdd' }}
          >
            Visa guides, destination tips and fare advice from our team.
          </p>
        </div>
      </section>
      <section className="wrap" style={{ paddingTop: '48px' }}>
        <Link
          href="/blog"
          className="glass card"
          style={{ borderRadius: '28px', overflow: 'hidden', color: '#fff', display: 'flex', flexWrap: 'wrap' }}
        >
          <div style={{ flex: '1 1 420px', minHeight: '300px', overflow: 'hidden' }}>
            <img
              className="zoomable"
              src="/images/phuket-phi-phi.jpg"
              alt="Phi Phi Islands"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
          <div
            style={{
              flex: '1 1 360px',
              padding: 'clamp(22px, 4vw, 40px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: '10px',
            }}
          >
            <span
              style={{
                fontSize: '12px',
                fontWeight: '700',
                letterSpacing: '.1em',
                textTransform: 'uppercase',
                color: '#f2a3a8',
              }}
            >
              Featured guide · 9 min read
            </span>{' '}
            <h2
              style={{
                margin: '0',
                fontFamily: 'Saira, sans-serif',
                fontSize: 'clamp(26px, 3vw, 36px)',
                lineHeight: '1.12',
              }}
            >
              Thailand's islands: Phuket, Phi Phi and Krabi compared
            </h2>
            <p style={{ margin: '0', color: '#c9c1c2' }}>
              Which base suits families, couples and first-timers — and how many nights each really needs.
            </p>{' '}
            <span
              style={{
                color: '#ef5560',
                fontWeight: '600',
                display: 'flex',
                gap: '6px',
                alignItems: 'center',
                marginTop: '6px',
              }}
            >
              {'Read the guide '}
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
              Latest articles
            </h2>
          </div>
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
          </div>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '22px',
            marginTop: '26px',
          }}
        >
          {v.posts.map((p, pIndex) => (
            <Fragment key={pIndex}>
              <Link
                href="/blog"
                className="glass card fu"
                style={{
                  borderRadius: '22px',
                  overflow: 'hidden',
                  color: '#fff',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div style={{ overflow: 'hidden', aspectRatio: '16 / 10' }}>
                  <img
                    className="zoomable"
                    src={p.img}
                    alt=""
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>
                <div
                  style={{ padding: '18px 20px 20px', display: 'flex', flexDirection: 'column', gap: '8px', flex: '1' }}
                >
                  <span
                    style={{
                      fontSize: '12px',
                      fontWeight: '700',
                      letterSpacing: '.08em',
                      textTransform: 'uppercase',
                      color: '#f2a3a8',
                    }}
                  >
                    {p.cat}
                    {' · '}
                    {p.read}
                    {' read'}
                  </span>
                  <h3 style={{ margin: '0', fontFamily: 'Saira, sans-serif', fontSize: '20px', lineHeight: '1.25' }}>
                    {p.title}
                  </h3>
                  <p style={{ margin: '0', color: '#b9b2b3', fontSize: '15px' }}>{p.excerpt}</p>
                  <span style={{ marginTop: 'auto', paddingTop: '8px', color: '#a9a2a3', fontSize: '13px' }}>
                    Air Confidence team
                  </span>
                </div>
              </Link>
            </Fragment>
          ))}
        </div>
      </section>
      <section className="wrap" style={{ paddingTop: '72px' }}>
        <div
          className="glass-red"
          style={{
            borderRadius: '26px',
            padding: 'clamp(22px, 4vw, 40px)',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '20px',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ flex: '1 1 340px' }}>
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
                Get travel tips by email
              </h2>
              <p style={{ margin: '8px 0 0', color: '#b9b2b3' }}>One short email a month. No spam.</p>
            </div>
          </div>
          <form style={{ flex: '1 1 360px', display: 'flex', flexWrap: 'wrap', gap: '10px' }} onSubmit={preventSubmit}>
            <div className="field" style={{ flex: '1 1 220px' }}>
              <label
                htmlFor="nl-email"
                style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden' }}
              >
                Email
              </label>
              <input id="nl-email" type="email" placeholder="you@example.com" />
            </div>
            <button type="button" className="btn" style={{ background: '#fff', color: '#1a1112' }}>
              Subscribe
            </button>
          </form>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
