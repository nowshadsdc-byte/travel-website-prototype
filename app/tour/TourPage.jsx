'use client';

import { useState, Fragment } from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export default function TourPage() {
  const [S, setS] = useState({ open: 1, all: false, date: 0, adults: 2, children: 0, faq: 0 });
  const setState = (patch) => setS((prev) => ({ ...prev, ...patch }));
  const v = (() => {
    const raw = [
      [
        'Arrive in Bangkok',
        'Meet our representative at Suvarnabhumi Airport and transfer to your hotel. Evening free for the river or a night market.',
      ],
      [
        'Bangkok temples & city',
        'Guided tour of the Grand Palace area, Wat Pho and Wat Arun, then shopping time at MBK or Pratunam.',
      ],
      ['Transfer to Pattaya', 'Drive to Pattaya after breakfast. Check in, then an evening on the beach road.'],
      ['Coral Island day', 'Speedboat to Koh Larn for beaches and swimming, with optional water sports.'],
      ['Departure', 'Check out and transfer to Bangkok airport for your flight home to Dhaka.'],
    ];
    const days = raw.map(([title, text], i) => {
      const n = i + 1,
        open = S.all || S.open === n;
      return {
        day: 'Day ' + n,
        title,
        text,
        open,
        sign: open ? '−' : '+',
        expanded: open ? 'true' : 'false',
        toggle: () => setState({ all: false, open: S.open === n && !S.all ? 0 : n }),
      };
    });
    const dl = ['[DATE 1]', '[DATE 2]', '[DATE 3]'];
    const dates = dl.map((label, i) => ({
      label,
      on: S.date === i,
      off: S.date !== i,
      pick: () => setState({ date: i }),
    }));
    const n = S.adults + S.children;
    return {
      days,
      dates,
      expandAll: () => setState({ all: !S.all }),
      expandLabel: S.all ? 'Collapse all' : 'Expand all',
      adults: S.adults,
      children: S.children,
      adMinus: () => setState({ adults: Math.max(1, S.adults - 1) }),
      adPlus: () => setState({ adults: Math.min(20, S.adults + 1) }),
      chMinus: () => setState({ children: Math.max(0, S.children - 1) }),
      chPlus: () => setState({ children: Math.min(10, S.children + 1) }),
      paxLabel: n + (n === 1 ? ' traveller' : ' travellers'),
      dateLabel: dl[S.date],
      faqs: [
        [
          'Is the visa included?',
          'The visa fee is not included, but we process your Thailand e-Visa alongside the tour.',
        ],
        [
          'Can I change the hotel?',
          'Yes \u2014 ask for a 4\u2605 or 5\u2605 upgrade and we will quote the difference.',
        ],
        ['Is this a group tour?', 'It runs privately for your party; we can also add you to a group departure.'],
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
      <SiteHeader active="Tours" />
      <section className="wrap" style={{ paddingTop: '28px' }}>
        <p className="fu" style={{ margin: '0 0 12px', fontSize: '14px', color: '#c9c1c2' }}>
          <Link href="/">Home</Link>
          {' / '}
          <Link href="/tours">Tours</Link>
          {' / '}
          <Link href="/destination">Thailand</Link>
          {' / Bangkok & Pattaya'}
        </p>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '16px',
            alignItems: 'flex-end',
          }}
        >
          <div style={{ flex: '1 1 520px' }}>
            <h1
              className="fu d1"
              style={{
                margin: '0',
                fontFamily: 'Saira, sans-serif',
                fontWeight: '800',
                fontSize: 'clamp(32px, 4.4vw, 54px)',
                lineHeight: '1.05',
              }}
            >
              Bangkok &amp; Pattaya getaway
            </h1>
            <div className="fu d2" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '14px' }}>
              <span
                className="glass"
                style={{ padding: '7px 14px', borderRadius: '999px', fontSize: '14px', fontWeight: '600' }}
              >
                4 nights / 5 days
              </span>
              <span
                className="glass"
                style={{ padding: '7px 14px', borderRadius: '999px', fontSize: '14px', fontWeight: '600' }}
              >
                Bangkok · Pattaya · Coral Island
              </span>
              <span
                className="glass-red"
                style={{ padding: '7px 14px', borderRadius: '999px', fontSize: '14px', fontWeight: '600' }}
              >
                From Dhaka
              </span>
            </div>
          </div>
          <div className="fu d2" style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '13px', color: '#a9a2a3' }}>From, per person</span>
            <b style={{ display: 'block', fontFamily: 'Saira, sans-serif', fontSize: '34px', lineHeight: '1' }}>
              ৳ [PRICE]
            </b>
          </div>
        </div>
        <div className="mosaic fu d3" style={{ marginTop: '24px' }}>
          <img src="/images/bangkok-wat-arun.jpg" alt="Wat Arun at sunset on the Chao Phraya" />{' '}
          <img src="/images/wat-arun-portrait.jpg" alt="Wat Arun spire" />{' '}
          <img src="/images/pattaya.jpg" alt="Pattaya beach from above" />{' '}
          <img src="/images/phuket-phi-phi.jpg" alt="Turquoise bay in the Thai islands" />
        </div>
        <div className="subbar" style={{ marginTop: '28px' }}>
          <nav
            className="glass subnav"
            aria-label="On this page"
            style={{ borderRadius: '999px', padding: '6px', display: 'flex', gap: '4px', overflowX: 'auto' }}
          >
            <a href="#overview">Overview</a>
            <a href="#itinerary">Itinerary</a>
            <a href="#included">What’s included</a>
            <a href="#policies">Policies</a>
            <a href="#faq">FAQ</a>
          </nav>
        </div>
      </section>
      <section className="wrap" style={{ paddingTop: '28px' }}>
        <div className="two">
          <div className="main">
            <section
              id="overview"
              className="glass"
              style={{ borderRadius: '24px', padding: 'clamp(20px, 3vw, 30px)' }}
            >
              <h2 style={{ margin: '0 0 10px', fontFamily: 'Saira, sans-serif', fontSize: '26px' }}>Overview</h2>
              <p style={{ margin: '0', color: '#cfc8c9' }}>
                Temples and night markets in Bangkok, then the beaches of Pattaya and a day on Coral Island. Hotels,
                airport transfers and sightseeing on an AC coach are arranged for you; flights are quoted separately so
                you can choose your airline.
              </p>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                  gap: '10px',
                  marginTop: '20px',
                }}
              >
                <div className="glass" style={{ borderRadius: '18px', padding: '16px 18px' }}>
                  <span
                    style={{
                      display: 'block',
                      fontSize: '12px',
                      color: '#a9a2a3',
                      textTransform: 'uppercase',
                      letterSpacing: '.06em',
                    }}
                  >
                    Hotels
                  </span>
                  <b style={{ fontSize: '17px' }}>3★ standard</b>
                </div>
                <div className="glass" style={{ borderRadius: '18px', padding: '16px 18px' }}>
                  <span
                    style={{
                      display: 'block',
                      fontSize: '12px',
                      color: '#a9a2a3',
                      textTransform: 'uppercase',
                      letterSpacing: '.06em',
                    }}
                  >
                    Meals
                  </span>
                  <b style={{ fontSize: '17px' }}>Daily breakfast</b>
                </div>
                <div className="glass" style={{ borderRadius: '18px', padding: '16px 18px' }}>
                  <span
                    style={{
                      display: 'block',
                      fontSize: '12px',
                      color: '#a9a2a3',
                      textTransform: 'uppercase',
                      letterSpacing: '.06em',
                    }}
                  >
                    Transfers
                  </span>
                  <b style={{ fontSize: '17px' }}>Private, AC</b>
                </div>
                <div className="glass" style={{ borderRadius: '18px', padding: '16px 18px' }}>
                  <span
                    style={{
                      display: 'block',
                      fontSize: '12px',
                      color: '#a9a2a3',
                      textTransform: 'uppercase',
                      letterSpacing: '.06em',
                    }}
                  >
                    Group
                  </span>
                  <b style={{ fontSize: '17px' }}>2–20 people</b>
                </div>
              </div>
              <h3 style={{ margin: '22px 0 10px', fontSize: '18px' }}>Highlights</h3>
              <ul
                style={{
                  margin: '0',
                  padding: '0',
                  listStyle: 'none',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                  gap: '10px',
                }}
              >
                <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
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
                  {' Grand Palace & Wat Pho'}
                </li>
                <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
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
                  {' Wat Arun by the river'}
                </li>
                <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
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
                  {' Coral Island by speedboat'}
                </li>
                <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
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
                  {' Free evenings for markets'}
                </li>
              </ul>
            </section>
            <section
              id="itinerary"
              className="glass"
              style={{ borderRadius: '24px', padding: 'clamp(20px, 3vw, 30px)' }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '12px',
                  marginBottom: '18px',
                }}
              >
                <h2 style={{ margin: '0', fontFamily: 'Saira, sans-serif', fontSize: '26px' }}>Day-by-day itinerary</h2>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={v.expandAll}
                  style={{ minHeight: '40px', fontSize: '14px' }}
                >
                  {v.expandLabel}
                </button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {v.days.map((d, dIndex) => (
                  <Fragment key={dIndex}>
                    <div className="tl-day">
                      <span
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          left: '0',
                          top: '14px',
                          width: '20px',
                          height: '20px',
                          borderRadius: '50%',
                          background: '#e2434f',
                          boxShadow: '0 0 0 5px rgba(226,67,79,0.2)',
                        }}
                      ></span>{' '}
                      <div
                        style={{
                          borderRadius: '16px',
                          background: 'rgba(0,0,0,0.28)',
                          border: '1px solid rgba(255,255,255,0.08)',
                        }}
                      >
                        <button
                          onClick={d.toggle}
                          aria-expanded={d.expanded}
                          style={{
                            width: '100%',
                            display: 'flex',
                            gap: '14px',
                            alignItems: 'center',
                            padding: '14px 16px',
                            background: 'none',
                            border: '0',
                            color: '#fff',
                            cursor: 'pointer',
                            textAlign: 'left',
                            font: '600 16px Inter, sans-serif',
                          }}
                        >
                          <span
                            style={{
                              flex: 'none',
                              fontFamily: 'Saira, sans-serif',
                              fontWeight: '800',
                              color: '#ef5560',
                            }}
                          >
                            {d.day}
                          </span>
                          <span style={{ flex: '1' }}>{d.title}</span>
                          <span style={{ color: '#ef5560', fontSize: '20px' }}>{d.sign}</span>
                        </button>{' '}
                        {d.open && (
                          <>
                            <p
                              className="fu"
                              style={{ margin: '0', padding: '0 16px 16px', color: '#c9c1c2', fontSize: '15px' }}
                            >
                              {d.text}
                            </p>
                          </>
                        )}
                      </div>
                    </div>
                  </Fragment>
                ))}
              </div>
            </section>
            <section
              id="included"
              style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '18px' }}
            >
              <div className="glass" style={{ borderRadius: '24px', padding: '24px' }}>
                <h2 style={{ margin: '0 0 14px', fontFamily: 'Saira, sans-serif', fontSize: '22px' }}>Included</h2>
                <ul
                  style={{
                    margin: '0',
                    padding: '0',
                    listStyle: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                    color: '#d6cfd0',
                  }}
                >
                  <li style={{ display: 'flex', gap: '10px' }}>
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
                    {' 4 nights hotel with breakfast'}
                  </li>
                  <li style={{ display: 'flex', gap: '10px' }}>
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
                    {' Airport pick-up and drop'}
                  </li>
                  <li style={{ display: 'flex', gap: '10px' }}>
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
                    {' Bangkok city & temple tour'}
                  </li>
                  <li style={{ display: 'flex', gap: '10px' }}>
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
                    {' Coral Island speedboat trip'}
                  </li>
                  <li style={{ display: 'flex', gap: '10px' }}>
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
                    {' All transfers on AC coach'}
                  </li>
                </ul>
              </div>
              <div className="glass" style={{ borderRadius: '24px', padding: '24px' }}>
                <h2 style={{ margin: '0 0 14px', fontFamily: 'Saira, sans-serif', fontSize: '22px' }}>Not included</h2>
                <ul
                  style={{
                    margin: '0',
                    padding: '0',
                    listStyle: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                    color: '#b9b2b3',
                  }}
                >
                  <li style={{ display: 'flex', gap: '10px' }}>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#8d8687"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M18 6L6 18M6 6l12 12"></path>
                    </svg>
                    {' Return air ticket'}
                  </li>
                  <li style={{ display: 'flex', gap: '10px' }}>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#8d8687"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M18 6L6 18M6 6l12 12"></path>
                    </svg>
                    {' Visa fee'}
                  </li>
                  <li style={{ display: 'flex', gap: '10px' }}>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#8d8687"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M18 6L6 18M6 6l12 12"></path>
                    </svg>
                    {' Lunch and dinner'}
                  </li>
                  <li style={{ display: 'flex', gap: '10px' }}>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#8d8687"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M18 6L6 18M6 6l12 12"></path>
                    </svg>
                    {' Personal expenses and tips'}
                  </li>
                </ul>
              </div>
            </section>
            <section
              id="policies"
              className="glass"
              style={{ borderRadius: '24px', padding: 'clamp(20px, 3vw, 30px)' }}
            >
              <h2 style={{ margin: '0 0 14px', fontFamily: 'Saira, sans-serif', fontSize: '26px' }}>
                Booking &amp; cancellation
              </h2>
              <div
                style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px' }}
              >
                <div style={{ padding: '16px', borderRadius: '14px', background: 'rgba(0,0,0,0.28)' }}>
                  <b style={{ display: 'block' }}>To book</b>
                  <span style={{ color: '#b9b2b3', fontSize: '15px' }}>[DEPOSIT] deposit per person</span>
                </div>
                <div style={{ padding: '16px', borderRadius: '14px', background: 'rgba(0,0,0,0.28)' }}>
                  <b style={{ display: 'block' }}>[X]+ days before</b>
                  <span style={{ color: '#b9b2b3', fontSize: '15px' }}>[REFUND POLICY]</span>
                </div>
                <div style={{ padding: '16px', borderRadius: '14px', background: 'rgba(0,0,0,0.28)' }}>
                  <b style={{ display: 'block' }}>Under [X] days</b>
                  <span style={{ color: '#b9b2b3', fontSize: '15px' }}>[REFUND POLICY]</span>
                </div>
              </div>
            </section>
            <section id="faq">
              <h2 style={{ margin: '0 0 16px', fontFamily: 'Saira, sans-serif', fontSize: '26px' }}>Questions</h2>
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
            </section>
          </div>
          <aside className="side">
            <div
              className="glass fu d2"
              style={{ borderRadius: '26px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <b style={{ fontFamily: 'Saira, sans-serif', fontSize: '28px' }}>৳ [PRICE]</b>
                <span style={{ color: '#a9a2a3', fontSize: '14px' }}>per person</span>
              </div>
              <div>
                <span
                  style={{ fontSize: '12px', color: '#c9c3c4', letterSpacing: '.04em', textTransform: 'uppercase' }}
                >
                  Departure
                </span>{' '}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '8px' }}>
                  {v.dates.map((x, xIndex) => (
                    <Fragment key={xIndex}>
                      {x.on && (
                        <>
                          <button type="button" className="chip on" onClick={x.pick} aria-pressed="true">
                            {x.label}
                          </button>
                        </>
                      )}
                      {x.off && (
                        <>
                          <button type="button" className="chip" onClick={x.pick} aria-pressed="false">
                            {x.label}
                          </button>
                        </>
                      )}
                    </Fragment>
                  ))}
                </div>
              </div>
              <div
                style={{
                  borderTop: '1px solid rgba(255,255,255,0.08)',
                  borderBottom: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <div
                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0' }}
                >
                  <span>
                    <b style={{ display: 'block' }}>Adults</b>
                  </span>{' '}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <button
                      type="button"
                      onClick={v.adMinus}
                      aria-label="Fewer adults"
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '10px',
                        border: '1px solid rgba(255,255,255,0.16)',
                        background: 'rgba(255,255,255,0.06)',
                        color: '#fff',
                        fontSize: '18px',
                        cursor: 'pointer',
                      }}
                    >
                      −
                    </button>
                    <b style={{ minWidth: '20px', textAlign: 'center' }}>{v.adults}</b>
                    <button
                      type="button"
                      onClick={v.adPlus}
                      aria-label="More adults"
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '10px',
                        border: '1px solid rgba(255,255,255,0.16)',
                        background: 'rgba(255,255,255,0.06)',
                        color: '#fff',
                        fontSize: '18px',
                        cursor: 'pointer',
                      }}
                    >
                      +
                    </button>
                  </div>
                </div>
                <div
                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0' }}
                >
                  <span>
                    <b style={{ display: 'block' }}>Children</b>
                  </span>{' '}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <button
                      type="button"
                      onClick={v.chMinus}
                      aria-label="Fewer children"
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '10px',
                        border: '1px solid rgba(255,255,255,0.16)',
                        background: 'rgba(255,255,255,0.06)',
                        color: '#fff',
                        fontSize: '18px',
                        cursor: 'pointer',
                      }}
                    >
                      −
                    </button>
                    <b style={{ minWidth: '20px', textAlign: 'center' }}>{v.children}</b>
                    <button
                      type="button"
                      onClick={v.chPlus}
                      aria-label="More children"
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '10px',
                        border: '1px solid rgba(255,255,255,0.16)',
                        background: 'rgba(255,255,255,0.06)',
                        color: '#fff',
                        fontSize: '18px',
                        cursor: 'pointer',
                      }}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
              <div className="field">
                <label htmlFor="room">Room</label>
                <select id="room">
                  <option>Twin sharing</option>
                  <option>Single</option>
                  <option>Triple sharing</option>
                </select>
              </div>
              <div
                style={{
                  padding: '14px',
                  borderRadius: '14px',
                  background: 'rgba(0,0,0,0.3)',
                  fontSize: '15px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#c9c1c2' }}>{v.paxLabel}</span>
                  <span>× ৳ [PRICE]</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#c9c1c2' }}>Departure</span>
                  <span>{v.dateLabel}</span>
                </div>
              </div>{' '}
              <Link href="/contact" className="btn">
                Book with a deposit
              </Link>{' '}
              <Link href="/contact" className="btn-ghost">
                Ask on WhatsApp
              </Link>{' '}
              <p style={{ margin: '0', fontSize: '13px', color: '#a9a2a3' }}>
                Nothing is charged until an agent confirms dates and hotel with you.
              </p>
            </div>
          </aside>
        </div>
      </section>
      <section className="wrap" style={{ paddingTop: '64px' }}>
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
            You may also like
          </h2>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '18px',
            marginTop: '22px',
          }}
        >
          <Link href="/tour" className="glass card" style={{ borderRadius: '22px', overflow: 'hidden', color: '#fff' }}>
            <div style={{ overflow: 'hidden', aspectRatio: '16 / 10' }}>
              <img
                className="zoomable"
                src="/images/phuket-phi-phi.jpg"
                alt="Phi Phi Islands"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
            <div style={{ padding: '16px 18px' }}>
              <span style={{ fontSize: '13px', color: '#f2a3a8' }}>5N / 6D</span>
              <b style={{ display: 'block', fontFamily: 'Saira, sans-serif', fontSize: '19px' }}>
                Phuket, Phi Phi &amp; Krabi
              </b>
            </div>
          </Link>{' '}
          <Link href="/tour" className="glass card" style={{ borderRadius: '22px', overflow: 'hidden', color: '#fff' }}>
            <div style={{ overflow: 'hidden', aspectRatio: '16 / 10' }}>
              <img
                className="zoomable"
                src="/images/singapore-gardens.jpg"
                alt="Singapore"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
            <div style={{ padding: '16px 18px' }}>
              <span style={{ fontSize: '13px', color: '#f2a3a8' }}>3N / 4D</span>
              <b style={{ display: 'block', fontFamily: 'Saira, sans-serif', fontSize: '19px' }}>
                Singapore highlights
              </b>
            </div>
          </Link>{' '}
          <Link href="/tour" className="glass card" style={{ borderRadius: '22px', overflow: 'hidden', color: '#fff' }}>
            <div style={{ overflow: 'hidden', aspectRatio: '16 / 10' }}>
              <img
                className="zoomable"
                src="/images/kuala-lumpur.jpg"
                alt="Kuala Lumpur"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
            <div style={{ padding: '16px 18px' }}>
              <span style={{ fontSize: '13px', color: '#f2a3a8' }}>3N / 4D</span>
              <b style={{ display: 'block', fontFamily: 'Saira, sans-serif', fontSize: '19px' }}>
                Kuala Lumpur city break
              </b>
            </div>
          </Link>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
