'use client';

import { useState, Fragment } from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { preventSubmit } from '@/components/preventSubmit';

export default function OfferPage() {
  const [S, setS] = useState({ meal: 'Half board', resort: 1 });
  const setState = (patch) => setS((prev) => ({ ...prev, ...patch }));
  const v = (() => {
    const r = (n) => {
      const on = S.resort === n;
      return {
        bg: on ? '#e2434f' : 'rgba(255,255,255,0.08)',
        outline: on ? '2px solid #e2434f' : '2px solid transparent',
        label: on ? '✓ Your free night' : 'Choose this resort',
        pressed: on ? 'true' : 'false',
      };
    };
    const a = r(1),
      b = r(2);
    return {
      meals: ['All meals', 'Half board', 'Full board'].map((l) => ({
        label: l,
        on: S.meal === l,
        off: S.meal !== l,
        pick: () => setState({ meal: l }),
      })),
      mealLabel: S.meal,
      resortLabel: S.resort === 1 ? 'Greenpeak Resorts, Bandarban' : 'Wildwood Island Resort, Rangamati',
      pick1: () => setState({ resort: 1 }),
      pick2: () => setState({ resort: 2 }),
      r1Bg: a.bg,
      r1Outline: a.outline,
      r1Label: a.label,
      r1Pressed: a.pressed,
      r2Bg: b.bg,
      r2Outline: b.outline,
      r2Label: b.label,
      r2Pressed: b.pressed,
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
      <SiteHeader active="Offers" />
      <section className="wrap" style={{ paddingTop: '28px' }}>
        <p className="fu" style={{ margin: '0 0 12px', fontSize: '14px', color: '#c9c1c2' }}>
          <Link href="/">Home</Link>
          {' / '}
          <Link href="/offers">Offers</Link>
          {' / Maldives double honeymoon'}
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', alignItems: 'center' }}>
          <div style={{ flex: '999 1 460px', minWidth: '0' }}>
            <span
              className="glass-red fu pulse"
              style={{
                display: 'inline-block',
                padding: '8px 16px',
                borderRadius: '999px',
                fontSize: '12px',
                fontWeight: '700',
                letterSpacing: '.08em',
                textTransform: 'uppercase',
              }}
            >
              Limited-time · Book 1, get 1 free
            </span>{' '}
            <h1
              className="fu d1"
              lang="bn"
              style={{
                margin: '18px 0 0',
                fontFamily: "'Hind Siliguri', Inter, sans-serif",
                fontWeight: '700',
                fontSize: 'clamp(34px, 4.4vw, 56px)',
                lineHeight: '1.22',
              }}
            >
              {'একবার প্ল্যান করুন, '}
              <span style={{ color: '#ef5560' }}>রোমান্স উপভোগ করুন দুইবার।</span>
            </h1>
            <p className="fu d2" style={{ margin: '14px 0 0', maxWidth: '560px', fontSize: '18px', color: '#e6dcdd' }}>
              Book any Maldives resort honeymoon package and get a free night at a hand-picked Bangladesh resort — two
              getaways to start your life together.
            </p>
            <div className="fu d3" style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '24px' }}>
              <a href="#book" className="btn">
                {'Claim this offer '}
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
              </a>
              <a href="#resorts" className="btn-ghost">
                Choose free stay
              </a>
            </div>
            <p style={{ margin: '16px 0 0', color: '#a9a2a3', fontSize: '14px' }}>
              Valid until [END DATE] or while rooms last.
            </p>
          </div>
          <div className="fu d2" style={{ flex: '1 1 420px', minWidth: '0', position: 'relative', minHeight: '440px' }}>
            <img
              className="float"
              src="/images/maldives-aerial.jpg"
              alt="Heart-shaped overwater villas, Maldives"
              style={{
                position: 'absolute',
                top: '0',
                right: '0',
                width: '86%',
                height: '78%',
                objectFit: 'cover',
                borderRadius: '28px',
                boxShadow: '0 30px 70px rgba(0,0,0,0.55)',
              }}
            />{' '}
            <img
              className="float"
              src="/images/bandarban-resort.jpg"
              alt="Tree houses, Bandarban"
              style={{
                animationDelay: '-3s',
                position: 'absolute',
                left: '0',
                bottom: '0',
                width: '52%',
                height: '44%',
                objectFit: 'cover',
                borderRadius: '22px',
                border: '4px solid #0b0b0d',
                boxShadow: '0 20px 50px rgba(0,0,0,0.55)',
              }}
            />{' '}
            <span
              className="glass"
              style={{
                position: 'absolute',
                right: '12px',
                bottom: '40px',
                padding: '12px 16px',
                borderRadius: '16px',
                fontWeight: '700',
              }}
            >
              01 Maldives + 02 Bangladesh
            </span>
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
            Two getaways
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
            How the offer works
          </h2>
        </div>
        <ol
          style={{
            margin: '24px 0 0',
            padding: '0',
            listStyle: 'none',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
            gap: '16px',
          }}
        >
          <li className="glass" style={{ borderRadius: '22px', padding: '24px' }}>
            <b style={{ fontFamily: 'Saira, sans-serif', fontSize: '40px', color: '#ef5560', lineHeight: '1' }}>01</b>
            <h3 style={{ margin: '10px 0 4px', fontSize: '19px' }}>Book a Maldives honeymoon</h3>
            <p style={{ margin: '0', color: '#b9b2b3', fontSize: '15px' }}>Any island resort package with us.</p>
          </li>
          <li className="glass" style={{ borderRadius: '22px', padding: '24px' }}>
            <b style={{ fontFamily: 'Saira, sans-serif', fontSize: '40px', color: '#ef5560', lineHeight: '1' }}>02</b>
            <h3 style={{ margin: '10px 0 4px', fontSize: '19px' }}>Pick your free night</h3>
            <p style={{ margin: '0', color: '#b9b2b3', fontSize: '15px' }}>
              Hills of Bandarban or a lake in Rangamati.
            </p>
          </li>
          <li className="glass-red" style={{ borderRadius: '22px', padding: '24px' }}>
            <b style={{ fontFamily: 'Saira, sans-serif', fontSize: '40px', color: '#fff', lineHeight: '1' }}>03</b>
            <h3 style={{ margin: '10px 0 4px', fontSize: '19px' }}>Enjoy both</h3>
            <p style={{ margin: '0', color: '#eadfe0', fontSize: '15px' }}>Two memories, one honeymoon.</p>
          </li>
        </ol>
      </section>
      <section className="wrap" style={{ paddingTop: '72px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '32px', alignItems: 'stretch' }}>
          <div
            style={{ flex: '1 1 420px', minWidth: '0', borderRadius: '26px', overflow: 'hidden', minHeight: '360px' }}
          >
            <img
              src="/images/maldives.jpg"
              alt="Overwater villas at sunset"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
          <div
            className="glass"
            style={{ flex: '1.2 1 460px', minWidth: '0', borderRadius: '26px', padding: 'clamp(22px, 3vw, 32px)' }}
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
              Getaway 1
            </span>{' '}
            <h2 style={{ margin: '4px 0 16px', fontFamily: 'Saira, sans-serif', fontSize: '30px' }}>
              Maldives honeymoon package
            </h2>
            <ul
              style={{
                margin: '0',
                padding: '0',
                listStyle: 'none',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                gap: '10px',
              }}
            >
              <li
                style={{
                  display: 'flex',
                  gap: '10px',
                  padding: '12px',
                  borderRadius: '12px',
                  background: 'rgba(0,0,0,0.28)',
                }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#ef5560"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6L9 17l-5-5"></path>
                </svg>
                {' 4–5★ island resort'}
              </li>
              <li
                style={{
                  display: 'flex',
                  gap: '10px',
                  padding: '12px',
                  borderRadius: '12px',
                  background: 'rgba(0,0,0,0.28)',
                }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#ef5560"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6L9 17l-5-5"></path>
                </svg>
                {' Speedboat or seaplane'}
              </li>
              <li
                style={{
                  display: 'flex',
                  gap: '10px',
                  padding: '12px',
                  borderRadius: '12px',
                  background: 'rgba(0,0,0,0.28)',
                }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#ef5560"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6L9 17l-5-5"></path>
                </svg>
                {' Beach dinner for two'}
              </li>
              <li
                style={{
                  display: 'flex',
                  gap: '10px',
                  padding: '12px',
                  borderRadius: '12px',
                  background: 'rgba(0,0,0,0.28)',
                }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#ef5560"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6L9 17l-5-5"></path>
                </svg>
                {' Candlelight setup*'}
              </li>
              <li
                style={{
                  display: 'flex',
                  gap: '10px',
                  padding: '12px',
                  borderRadius: '12px',
                  background: 'rgba(0,0,0,0.28)',
                }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#ef5560"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6L9 17l-5-5"></path>
                </svg>
                {' Cake, bed décor, fruit'}
              </li>
              <li
                style={{
                  display: 'flex',
                  gap: '10px',
                  padding: '12px',
                  borderRadius: '12px',
                  background: 'rgba(0,0,0,0.28)',
                }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#ef5560"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6L9 17l-5-5"></path>
                </svg>
                {' Photoshoot add-on'}
              </li>
            </ul>
            <p style={{ margin: '10px 0 18px', fontSize: '13px', color: '#a9a2a3' }}>*Depends on the resort.</p>{' '}
            <span style={{ fontSize: '12px', color: '#c9c3c4', letterSpacing: '.04em', textTransform: 'uppercase' }}>
              Meal plan
            </span>{' '}
            <div style={{ marginTop: '8px' }}>
              <div role="tablist" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {v.meals.map((c, cIndex) => (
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
          </div>
        </div>
      </section>
      <section id="resorts" className="wrap" style={{ paddingTop: '72px' }}>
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
            Getaway 2 · Free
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
            Choose your free night stay
          </h2>
        </div>
        <p
          lang="bn"
          style={{
            margin: '6px 0 22px',
            fontFamily: "'Hind Siliguri', Inter, sans-serif",
            color: '#b9b2b3',
            fontSize: '18px',
          }}
        >
          আপনার পছন্দের বাংলাদেশ গেটওয়ে বেছে নিন
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          <article
            className="glass card"
            style={{ borderRadius: '26px', overflow: 'hidden', outline: v.r1Outline, outlineOffset: '-2px' }}
          >
            <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '16 / 10' }}>
              <img
                className="zoomable"
                src="/images/bandarban-resort.jpg"
                alt="Tree houses at Greenpeak Resorts, Bandarban"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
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
                Option 1 · Bandarban
              </span>
            </div>
            <div style={{ padding: '20px 22px 22px' }}>
              <h3 style={{ margin: '0', fontFamily: 'Saira, sans-serif', fontSize: '24px' }}>Greenpeak Resorts</h3>
              <p
                lang="bn"
                style={{ margin: '2px 0 12px', fontFamily: "'Hind Siliguri', Inter, sans-serif", color: '#cfc8c9' }}
              >
                মেঘ আর পাহাড়ের মাঝে এক রাত
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px', fontSize: '14px' }}>
                <span style={{ padding: '6px 10px', borderRadius: '8px', background: 'rgba(255,255,255,0.06)' }}>
                  Tree house
                </span>
                <span style={{ padding: '6px 10px', borderRadius: '8px', background: 'rgba(255,255,255,0.06)' }}>
                  Infinity pool
                </span>
                <span style={{ padding: '6px 10px', borderRadius: '8px', background: 'rgba(255,255,255,0.06)' }}>
                  Buffet breakfast
                </span>
              </div>{' '}
              <button
                type="button"
                onClick={v.pick1}
                aria-pressed={v.r1Pressed}
                className="btn"
                style={{ width: '100%', background: v.r1Bg }}
              >
                {v.r1Label}
              </button>
            </div>
          </article>
          <article
            className="glass card"
            style={{ borderRadius: '26px', overflow: 'hidden', outline: v.r2Outline, outlineOffset: '-2px' }}
          >
            <div
              data-picture-slot=""
              style={{
                width: '100%',
                aspectRatio: '16 / 10',
                background: 'rgba(226,67,79,0.16)',
                color: '#d9a4a8',
                fontSize: '13px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              Lake resort photo (Rangamati)
            </div>
            <div style={{ padding: '20px 22px 22px' }}>
              <h3 style={{ margin: '0', fontFamily: 'Saira, sans-serif', fontSize: '24px' }}>Wildwood Island Resort</h3>
              <p
                lang="bn"
                style={{ margin: '2px 0 12px', fontFamily: "'Hind Siliguri', Inter, sans-serif", color: '#cfc8c9' }}
              >
                কাপ্তাই লেকের বুকে বিলাসী অবকাশ
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px', fontSize: '14px' }}>
                <span style={{ padding: '6px 10px', borderRadius: '8px', background: 'rgba(255,255,255,0.06)' }}>
                  Lake-view room
                </span>
                <span style={{ padding: '6px 10px', borderRadius: '8px', background: 'rgba(255,255,255,0.06)' }}>
                  Island activities
                </span>
                <span style={{ padding: '6px 10px', borderRadius: '8px', background: 'rgba(255,255,255,0.06)' }}>
                  Breakfast
                </span>
              </div>{' '}
              <button
                type="button"
                onClick={v.pick2}
                aria-pressed={v.r2Pressed}
                className="btn"
                style={{ width: '100%', background: v.r2Bg }}
              >
                {v.r2Label}
              </button>
            </div>
          </article>
        </div>
      </section>
      <section id="book" className="wrap" style={{ paddingTop: '72px' }}>
        <div
          className="glass"
          style={{
            borderRadius: '28px',
            padding: 'clamp(22px, 4vw, 40px)',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '32px',
          }}
        >
          <div style={{ flex: '1 1 300px', minWidth: '0' }}>
            <h2 lang="bn" style={{ margin: '0', fontFamily: "'Hind Siliguri', Inter, sans-serif", fontSize: '32px' }}>
              বুকিং করুন এখনই
            </h2>
            <p style={{ margin: '6px 0 18px', color: '#b9b2b3' }}>
              Send your details — an agent calls with resort options and prices.
            </p>
            <div
              className="glass-red"
              style={{ borderRadius: '18px', padding: '18px', display: 'flex', flexDirection: 'column', gap: '6px' }}
            >
              <span style={{ fontSize: '12px', color: '#ffc3c7', textTransform: 'uppercase', letterSpacing: '.06em' }}>
                Your selection
              </span>
              <b>
                {'Maldives resort · '}
                {v.mealLabel}
              </b>
              <b>
                {'+ Free night: '}
                {v.resortLabel}
              </b>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '16px' }}>
              <Link href="/contact" className="btn-ghost">
                Call [PHONE]
              </Link>
              <Link href="/contact" className="btn-ghost">
                WhatsApp
              </Link>
            </div>
          </div>
          <form
            style={{
              flex: '1.3 1 380px',
              minWidth: '0',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '14px',
              alignContent: 'start',
            }}
            onSubmit={preventSubmit}
          >
            <div className="field">
              <label htmlFor="o-names">Couple's names</label>
              <input id="o-names" placeholder="e.g. Rafi & Nusrat" />
            </div>
            <div className="field">
              <label htmlFor="o-phone">Phone / WhatsApp</label>
              <input id="o-phone" placeholder="01XXXXXXXXX" />
            </div>
            <div className="field">
              <label htmlFor="o-date">Travel month</label>
              <input id="o-date" type="month" />
            </div>
            <div className="field">
              <label htmlFor="o-budget">Budget</label>
              <select id="o-budget">
                <option>Flexible</option>
                <option>Mid-range</option>
                <option>Luxury</option>
              </select>
            </div>{' '}
            <button type="button" className="btn" style={{ gridColumn: '1 / -1' }}>
              Request my honeymoon quote
            </button>
          </form>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
