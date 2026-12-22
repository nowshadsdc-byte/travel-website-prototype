'use client';

import { useState, Fragment } from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export default function DestinationPage() {
  const [S, setS] = useState({ city: 'All', month: 0 });
  const setState = (patch) => setS((prev) => ({ ...prev, ...patch }));
  const v = (() => {
    const names = [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ];
    const ms = [
      ['Jan', 'best'],
      ['Feb', 'best'],
      ['Mar', 'good'],
      ['Apr', 'hot'],
      ['May', 'hot'],
      ['Jun', 'wet'],
      ['Jul', 'wet'],
      ['Aug', 'wet'],
      ['Sep', 'wet'],
      ['Oct', 'wet'],
      ['Nov', 'best'],
      ['Dec', 'best'],
    ];
    const notes = {
      best: 'Dry and cooler \u2014 the most popular time, so book early.',
      good: 'Warm and mostly dry; fewer crowds.',
      hot: 'Hot and humid; Songkran water festival in mid-April.',
      wet: 'Rainy season with short heavy showers \u2014 lower prices.',
    };
    const months = ms.map(([label, lvl], i) => {
      const sel = S.month === i;
      return {
        label,
        pressed: sel ? 'true' : 'false',
        pick: () => setState({ month: i }),
        bg: lvl === 'best' ? '#e2434f' : lvl === 'wet' ? 'rgba(255,255,255,0.08)' : 'rgba(226,67,79,0.45)',
        border: sel ? '2px solid #ffffff' : '2px solid transparent',
      };
    });
    const all = [
      ['Bangkok', 'Grand Palace & Wat Pho', 'The royal complex and the reclining Buddha.'],
      ['Bangkok', 'Chao Phraya river cruise', 'Temples and skyline from the water at sunset.'],
      ['Bangkok', 'Chatuchak weekend market', 'Thousands of stalls for clothes, food and gifts.'],
      ['Pattaya', 'Coral Island (Koh Larn)', 'Clear water a short boat ride away.'],
      ['Pattaya', 'Sanctuary of Truth', 'A hand-carved wooden temple by the sea.'],
      ['Phuket', 'Phi Phi Islands', 'Day trip to Maya Bay and limestone lagoons.'],
      ['Phuket', 'Old Phuket Town', 'Colourful shophouses, caf\u00e9s and street art.'],
      ['Phuket', 'Phang Nga Bay', 'Sea-kayak through limestone caves.'],
    ];
    return {
      months,
      monthName: names[S.month],
      monthNote: notes[ms[S.month][1]],
      cities: ['All', 'Bangkok', 'Pattaya', 'Phuket'].map((l) => ({
        label: l,
        on: S.city === l,
        off: S.city !== l,
        pick: () => setState({ city: l }),
      })),
      things: all
        .filter((t) => S.city === 'All' || t[0] === S.city)
        .map(([city, name, note]) => ({ city, name, note })),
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
          minHeight: '560px',
          display: 'flex',
          alignItems: 'flex-end',
          overflow: 'hidden',
        }}
      >
        <img
          className="zoom"
          src="/images/phuket-phi-phi.jpg"
          alt="Maya Bay, Phi Phi Islands"
          style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', objectFit: 'cover' }}
        />{' '}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: '0',
            background: 'linear-gradient(180deg, rgba(11,11,13,0.2) 0%, rgba(11,11,13,0.45) 55%, #0b0b0d 100%)',
          }}
        ></div>
        <div className="wrap" style={{ position: 'relative', width: '100%', paddingBottom: '36px' }}>
          <p className="fu" style={{ margin: '0 0 12px', fontSize: '14px', color: '#c9c1c2' }}>
            <Link href="/">Home</Link>
            {' / '}
            <Link href="/tours">Destinations</Link>
            {' / Thailand'}
          </p>
          <h1
            className="fu d1"
            style={{
              margin: '0',
              fontFamily: 'Saira, sans-serif',
              fontStyle: 'italic',
              fontWeight: '800',
              fontSize: 'clamp(60px, 11vw, 150px)',
              lineHeight: '.9',
              textTransform: 'uppercase',
            }}
          >
            Thailand
          </h1>
          <p className="fu d2" style={{ margin: '14px 0 0', maxWidth: '560px', fontSize: '19px', color: '#ece3e4' }}>
            Temples, street food and island beaches — a short hop from Dhaka.
          </p>
          <div
            className="glass fu d3"
            style={{
              marginTop: '26px',
              borderRadius: '22px',
              padding: '6px',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            }}
          >
            <div style={{ padding: '14px 18px' }}>
              <span
                style={{
                  display: 'block',
                  fontSize: '12px',
                  color: '#c9c1c2',
                  textTransform: 'uppercase',
                  letterSpacing: '.06em',
                }}
              >
                Flight from Dhaka
              </span>
              <b>About 2.5 hours</b>
            </div>
            <div style={{ padding: '14px 18px' }}>
              <span
                style={{
                  display: 'block',
                  fontSize: '12px',
                  color: '#c9c1c2',
                  textTransform: 'uppercase',
                  letterSpacing: '.06em',
                }}
              >
                Best time
              </span>
              <b>November – February</b>
            </div>
            <div style={{ padding: '14px 18px' }}>
              <span
                style={{
                  display: 'block',
                  fontSize: '12px',
                  color: '#c9c1c2',
                  textTransform: 'uppercase',
                  letterSpacing: '.06em',
                }}
              >
                Currency
              </span>
              <b>Thai Baht (THB)</b>
            </div>
            <div style={{ padding: '14px 18px' }}>
              <span
                style={{
                  display: 'block',
                  fontSize: '12px',
                  color: '#c9c1c2',
                  textTransform: 'uppercase',
                  letterSpacing: '.06em',
                }}
              >
                Visa
              </span>
              <b>
                <Link href="/visa">e-Visa required</Link>
              </b>
            </div>
          </div>
        </div>
      </section>
      <section className="wrap">
        <div className="subbar" style={{ marginTop: '28px' }}>
          <nav
            className="glass subnav"
            aria-label="On this page"
            style={{ borderRadius: '999px', padding: '6px', display: 'flex', gap: '4px', overflowX: 'auto' }}
          >
            <a href="#overview">Overview</a>
            <a href="#todo">Things to do</a>
            <a href="#when">When to go</a>
            <a href="#tours">Tours</a>
            <a href="#visa">Visa</a>
          </nav>
        </div>
      </section>
      <section id="overview" className="wrap" style={{ paddingTop: '48px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '32px', alignItems: 'center' }}>
          <div style={{ flex: '1 1 380px', minWidth: '0' }}>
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
                Overview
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
                Why Thailand
              </h2>
            </div>
            <p style={{ margin: '14px 0 0', color: '#cfc8c9', fontSize: '17px' }}>
              Bangkok's temples and markets, Pattaya's beaches within two hours' drive, and the islands of Phuket and
              Phi Phi in the south. Most Bangladeshi travellers combine a city and a beach in 4–6 nights.
            </p>
          </div>
          <div style={{ flex: '1.4 1 480px', minWidth: '0' }} className="mosaic">
            <img src="/images/bangkok-wat-arun.jpg" alt="Wat Arun at sunset" />
            <img src="/images/wat-arun-portrait.jpg" alt="Wat Arun spire" />
            <img src="/images/pattaya.jpg" alt="Pattaya beach" />
            <img
              src="/images/phuket-phi-phi.jpg"
              alt="Phi Phi Islands lagoon"
              style={{ objectPosition: 'center 70%' }}
            />
          </div>
        </div>
      </section>
      <section id="todo" className="wrap" style={{ paddingTop: '72px' }}>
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
              Explore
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
              Things to do
            </h2>
          </div>
          <div role="tablist" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {v.cities.map((c, cIndex) => (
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
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '14px',
            marginTop: '22px',
          }}
        >
          {v.things.map((t, tIndex) => (
            <Fragment key={tIndex}>
              <div
                className="glass card fu"
                style={{
                  borderRadius: '18px',
                  padding: '18px',
                  display: 'flex',
                  gap: '14px',
                  alignItems: 'flex-start',
                }}
              >
                <span
                  style={{
                    flex: 'none',
                    width: '42px',
                    height: '42px',
                    borderRadius: '12px',
                    background: 'rgba(226,67,79,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#ef5560"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"></path>
                    <circle cx="12" cy="9.5" r="2.5"></circle>
                  </svg>
                </span>
                <span>
                  <span
                    style={{
                      fontSize: '12px',
                      fontWeight: '700',
                      color: '#f2a3a8',
                      textTransform: 'uppercase',
                      letterSpacing: '.05em',
                    }}
                  >
                    {t.city}
                  </span>
                  <b style={{ display: 'block' }}>{t.name}</b>
                  <span style={{ color: '#b9b2b3', fontSize: '14px' }}>{t.note}</span>
                </span>
              </div>
            </Fragment>
          ))}
        </div>
      </section>
      <section id="when" className="wrap" style={{ paddingTop: '72px' }}>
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
            Weather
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
            When to go
          </h2>
          <p style={{ margin: '8px 0 0', color: '#b9b2b3' }}>Tap a month to see what to expect.</p>
        </div>
        <div className="glass" style={{ borderRadius: '24px', padding: '20px', marginTop: '22px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(70px, 1fr))', gap: '8px' }}>
            {v.months.map((m, mIndex) => (
              <Fragment key={mIndex}>
                <button
                  type="button"
                  onClick={m.pick}
                  aria-pressed={m.pressed}
                  style={{
                    padding: '14px 6px',
                    borderRadius: '14px',
                    border: m.border,
                    background: m.bg,
                    color: '#fff',
                    cursor: 'pointer',
                    font: '600 15px Inter, sans-serif',
                  }}
                >
                  {m.label}
                </button>
              </Fragment>
            ))}
          </div>
          <p className="fu" style={{ margin: '16px 0 0', fontSize: '16px' }}>
            <b>{v.monthName}:</b> <span style={{ color: '#cfc8c9' }}>{v.monthNote}</span>
          </p>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '16px',
              marginTop: '12px',
              fontSize: '13px',
              color: '#b9b2b3',
            }}
          >
            <span style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              <span style={{ width: '12px', height: '12px', borderRadius: '4px', background: '#e2434f' }}></span>
              Best
            </span>
            <span style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              <span
                style={{ width: '12px', height: '12px', borderRadius: '4px', background: 'rgba(226,67,79,0.45)' }}
              ></span>
              Good / hot
            </span>
            <span style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              <span
                style={{ width: '12px', height: '12px', borderRadius: '4px', background: 'rgba(255,255,255,0.1)' }}
              ></span>
              Rainy
            </span>
          </div>
        </div>
      </section>
      <section id="tours" className="wrap" style={{ paddingTop: '72px' }}>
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
            Thailand tours
          </h2>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '18px',
            marginTop: '22px',
          }}
        >
          <Link href="/tour" className="glass card" style={{ borderRadius: '22px', overflow: 'hidden', color: '#fff' }}>
            <div style={{ overflow: 'hidden', aspectRatio: '16 / 10' }}>
              <img
                className="zoomable"
                src="/images/bangkok-wat-arun.jpg"
                alt="Wat Arun"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
            <div
              style={{ padding: '16px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
            >
              <span>
                <span style={{ fontSize: '13px', color: '#f2a3a8' }}>4N / 5D</span>
                <b style={{ display: 'block', fontFamily: 'Saira, sans-serif', fontSize: '19px' }}>
                  Bangkok &amp; Pattaya
                </b>
              </span>
              <b>৳ [PRICE]</b>
            </div>
          </Link>{' '}
          <Link href="/tour" className="glass card" style={{ borderRadius: '22px', overflow: 'hidden', color: '#fff' }}>
            <div style={{ overflow: 'hidden', aspectRatio: '16 / 10' }}>
              <img
                className="zoomable"
                src="/images/phuket-phi-phi.jpg"
                alt="Phi Phi"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
            <div
              style={{ padding: '16px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
            >
              <span>
                <span style={{ fontSize: '13px', color: '#f2a3a8' }}>5N / 6D</span>
                <b style={{ display: 'block', fontFamily: 'Saira, sans-serif', fontSize: '19px' }}>
                  Phuket, Phi Phi &amp; Krabi
                </b>
              </span>
              <b>৳ [PRICE]</b>
            </div>
          </Link>{' '}
          <Link href="/tour" className="glass card" style={{ borderRadius: '22px', overflow: 'hidden', color: '#fff' }}>
            <div style={{ overflow: 'hidden', aspectRatio: '16 / 10' }}>
              <img
                className="zoomable"
                src="/images/pattaya.jpg"
                alt="Pattaya"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
            <div
              style={{ padding: '16px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
            >
              <span>
                <span style={{ fontSize: '13px', color: '#f2a3a8' }}>3N / 4D</span>
                <b style={{ display: 'block', fontFamily: 'Saira, sans-serif', fontSize: '19px' }}>
                  Pattaya beach break
                </b>
              </span>
              <b>৳ [PRICE]</b>
            </div>
          </Link>
        </div>
      </section>
      <section id="visa" className="wrap" style={{ paddingTop: '56px' }}>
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
          <div style={{ flex: '1 1 360px' }}>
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
                Need a Thailand e-Visa?
              </h2>
              <p style={{ margin: '8px 0 0', color: '#b9b2b3' }}>We prepare and check your file, then apply for you.</p>
            </div>
          </div>{' '}
          <Link href="/visa" className="btn" style={{ background: '#fff', color: '#1a1112' }}>
            {'See visa details '}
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
      </section>
      <SiteFooter />
    </div>
  );
}
