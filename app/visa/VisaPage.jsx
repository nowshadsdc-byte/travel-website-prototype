'use client';

import { useState, Fragment } from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { preventSubmit } from '@/components/preventSubmit';

export default function VisaPage() {
  const [S, setS] = useState({ profile: 'Job holder', done: {}, faq: 0 });
  const setState = (patch) => setS((prev) => ({ ...prev, ...patch }));
  const v = (() => {
    const all = {
      'Job holder': [
        ['Passport', 'Valid 6+ months, with blank pages and old passports.'],
        ['Photo', 'White background, taken in the last 3 months.'],
        ['Bank statement', 'Last 6 months with solvency certificate.'],
        ['NOC from employer', 'On letterhead, with leave dates.'],
        ['Salary slips', 'Last 3 months.'],
        ['Visiting card', 'Office ID or visiting card.'],
      ],
      'Business owner': [
        ['Passport', 'Valid 6+ months, with blank pages and old passports.'],
        ['Photo', 'White background, taken in the last 3 months.'],
        ['Bank statement', 'Personal and company, last 6 months.'],
        ['Trade licence', 'Notarised English translation.'],
        ['Company pad', 'Letter introducing you and the trip.'],
        ['TIN / tax return', 'Latest certificate.'],
      ],
      Student: [
        ['Passport', 'Valid 6+ months, with blank pages and old passports.'],
        ['Photo', 'White background, taken in the last 3 months.'],
        ['Student ID', 'Current, both sides.'],
        ['Institution letter', 'Leave / NOC from school or university.'],
        ['Sponsor documents', 'Parent\u2019s bank statement and NOC.'],
        ['Birth certificate', 'English copy.'],
      ],
    };
    const list = all[S.profile];
    const done = S.done[S.profile] || {};
    const docs = list.map(([title, note], i) => ({
      title,
      note,
      done: !!done[i],
      toggle: () =>
        setState({ done: Object.assign({}, S.done, { [S.profile]: Object.assign({}, done, { [i]: !done[i] }) }) }),
    }));
    const n = docs.filter((d) => d.done).length;
    return {
      profiles: ['Job holder', 'Business owner', 'Student'].map((l) => ({
        label: l,
        on: S.profile === l,
        off: S.profile !== l,
        pick: () => setState({ profile: l }),
      })),
      docs,
      doneLabel: n + ' of ' + docs.length + ' ready',
      pct: Math.round((n / docs.length) * 100) + '%',
      faqs: [
        [
          'Can you apply if I was refused before?',
          'Yes. Tell us the refusal reason and we will strengthen the file before re-applying.',
        ],
        [
          'Do I need to visit the embassy?',
          'No \u2014 the e-Visa is applied online. We may need you to sign a few papers.',
        ],
        ['How early should I apply?', 'At least [X] weeks before travel, earlier in peak season.'],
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
      <SiteHeader active="Visas" />
      <section className="wrap" style={{ paddingTop: '28px' }}>
        <p className="fu" style={{ margin: '0 0 12px', fontSize: '14px', color: '#c9c1c2' }}>
          <Link href="/">Home</Link>
          {' / '}
          <Link href="/visas">Visas</Link>
          {' / Thailand'}
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '32px', alignItems: 'center' }}>
          <div style={{ flex: '999 1 480px', minWidth: '0' }}>
            <span
              className="glass-red fu"
              style={{
                display: 'inline-block',
                padding: '7px 14px',
                borderRadius: '999px',
                fontSize: '13px',
                fontWeight: '700',
              }}
            >
              Thailand · e-Visa · Tourist
            </span>{' '}
            <h1
              className="fu d1"
              style={{
                margin: '16px 0 0',
                fontFamily: 'Saira, sans-serif',
                fontStyle: 'italic',
                fontWeight: '800',
                fontSize: 'clamp(36px, 5vw, 62px)',
                lineHeight: '1.02',
                textTransform: 'uppercase',
              }}
            >
              {'Thailand tourist '}
              <span style={{ color: '#ef5560' }}>e-Visa</span>
            </h1>
            <p className="fu d2" style={{ margin: '14px 0 0', maxWidth: '560px', fontSize: '18px', color: '#cfc8c9' }}>
              For Bangladeshi passport holders visiting for holidays or family visits. We prepare your file, check every
              page and apply for you.
            </p>
            <div className="fu d3" style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '22px' }}>
              <a href="#apply" className="btn">
                {'Start application '}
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
              <a href="#documents" className="btn-ghost">
                See documents
              </a>
            </div>
          </div>
          <div className="fu d2" style={{ flex: '1 1 360px', minWidth: '0', position: 'relative' }}>
            <img
              className="float"
              src="/images/bangkok-wat-arun.jpg"
              alt="Wat Arun, Bangkok"
              style={{
                width: '100%',
                aspectRatio: '4 / 3',
                objectFit: 'cover',
                borderRadius: '26px',
                display: 'block',
                boxShadow: '0 30px 60px rgba(0,0,0,0.5)',
              }}
            />{' '}
            <div
              className="glass"
              style={{
                position: 'absolute',
                left: '-12px',
                bottom: '-18px',
                borderRadius: '18px',
                padding: '14px 18px',
              }}
            >
              <span style={{ fontSize: '12px', color: '#c9c1c2' }}>Fee per person</span>
              <b style={{ display: 'block', fontFamily: 'Saira, sans-serif', fontSize: '24px' }}>৳ [FEE]</b>
            </div>
          </div>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
            gap: '12px',
            marginTop: '44px',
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
              Stay
            </span>
            <b style={{ fontSize: '17px' }}>[X] days</b>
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
              Validity
            </span>
            <b style={{ fontSize: '17px' }}>[X] days</b>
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
              Processing
            </span>
            <b style={{ fontSize: '17px' }}>[X] working days</b>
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
              Entry
            </span>
            <b style={{ fontSize: '17px' }}>Single</b>
          </div>
        </div>
        <div className="subbar" style={{ marginTop: '28px' }}>
          <nav
            className="glass subnav"
            aria-label="On this page"
            style={{ borderRadius: '999px', padding: '6px', display: 'flex', gap: '4px', overflowX: 'auto' }}
          >
            <a href="#documents">Documents</a>
            <a href="#process">Process</a>
            <a href="#fees">Fees</a>
            <a href="#faq">FAQ</a>
            <a href="#apply">Apply</a>
          </nav>
        </div>
      </section>
      <section className="wrap" style={{ paddingTop: '28px' }}>
        <div className="two">
          <div className="main">
            <section
              id="documents"
              className="glass"
              style={{ borderRadius: '24px', padding: 'clamp(20px, 3vw, 30px)' }}
            >
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: '12px',
                  alignItems: 'baseline',
                }}
              >
                <h2 style={{ margin: '0', fontFamily: 'Saira, sans-serif', fontSize: '26px' }}>Required documents</h2>
                <b style={{ color: '#f2a3a8' }}>{v.doneLabel}</b>
              </div>
              <p style={{ margin: '6px 0 16px', color: '#b9b2b3', fontSize: '15px' }}>
                Pick your profile, then tick what you already have.
              </p>
              <div role="tablist" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {v.profiles.map((c, cIndex) => (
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
                  height: '8px',
                  borderRadius: '99px',
                  background: 'rgba(255,255,255,0.08)',
                  overflow: 'hidden',
                  margin: '18px 0',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: v.pct,
                    background: '#e2434f',
                    borderRadius: '99px',
                    transition: 'width .4s ease',
                  }}
                ></div>
              </div>
              <div
                style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '10px' }}
              >
                {v.docs.map((d, dIndex) => (
                  <Fragment key={dIndex}>
                    <label
                      style={{
                        display: 'flex',
                        gap: '12px',
                        alignItems: 'flex-start',
                        padding: '14px 16px',
                        borderRadius: '14px',
                        background: 'rgba(0,0,0,0.3)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        cursor: 'pointer',
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={d.done}
                        onChange={d.toggle}
                        style={{
                          width: '20px',
                          height: '20px',
                          margin: '2px 0 0',
                          accentColor: '#e2434f',
                          flex: 'none',
                        }}
                      />{' '}
                      <span>
                        <b style={{ display: 'block', fontWeight: '600' }}>{d.title}</b>
                        <span style={{ color: '#b9b2b3', fontSize: '14px' }}>{d.note}</span>
                      </span>
                    </label>
                  </Fragment>
                ))}
              </div>
            </section>
            <section id="process" className="glass" style={{ borderRadius: '24px', padding: 'clamp(20px, 3vw, 30px)' }}>
              <h2 style={{ margin: '0 0 18px', fontFamily: 'Saira, sans-serif', fontSize: '26px' }}>How it works</h2>
              <ol
                style={{
                  margin: '0',
                  padding: '0',
                  listStyle: 'none',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                  gap: '12px',
                }}
              >
                <li
                  style={{
                    padding: '16px',
                    borderRadius: '16px',
                    background: 'rgba(0,0,0,0.28)',
                    borderTop: '3px solid #e2434f',
                  }}
                >
                  <b style={{ fontFamily: 'Saira, sans-serif', color: '#ef5560' }}>STEP 1</b>
                  <b style={{ display: 'block', marginTop: '4px' }}>Send documents</b>
                  <span style={{ color: '#b9b2b3', fontSize: '14px' }}>WhatsApp, email or office.</span>
                </li>
                <li
                  style={{
                    padding: '16px',
                    borderRadius: '16px',
                    background: 'rgba(0,0,0,0.28)',
                    borderTop: '3px solid #e2434f',
                  }}
                >
                  <b style={{ fontFamily: 'Saira, sans-serif', color: '#ef5560' }}>STEP 2</b>
                  <b style={{ display: 'block', marginTop: '4px' }}>Officer review</b>
                  <span style={{ color: '#b9b2b3', fontSize: '14px' }}>Gaps flagged early.</span>
                </li>
                <li
                  style={{
                    padding: '16px',
                    borderRadius: '16px',
                    background: 'rgba(0,0,0,0.28)',
                    borderTop: '3px solid rgba(226,67,79,0.5)',
                  }}
                >
                  <b style={{ fontFamily: 'Saira, sans-serif', color: '#ef5560' }}>STEP 3</b>
                  <b style={{ display: 'block', marginTop: '4px' }}>We apply</b>
                  <span style={{ color: '#b9b2b3', fontSize: '14px' }}>With status updates.</span>
                </li>
                <li
                  style={{
                    padding: '16px',
                    borderRadius: '16px',
                    background: 'rgba(0,0,0,0.28)',
                    borderTop: '3px solid rgba(226,67,79,0.3)',
                  }}
                >
                  <b style={{ fontFamily: 'Saira, sans-serif', color: '#ef5560' }}>STEP 4</b>
                  <b style={{ display: 'block', marginTop: '4px' }}>e-Visa issued</b>
                  <span style={{ color: '#b9b2b3', fontSize: '14px' }}>Sent to you by email.</span>
                </li>
              </ol>
            </section>
            <section id="fees" className="glass" style={{ borderRadius: '24px', padding: 'clamp(20px, 3vw, 30px)' }}>
              <h2 style={{ margin: '0 0 14px', fontFamily: 'Saira, sans-serif', fontSize: '26px' }}>Fees</h2>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '12px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <span style={{ color: '#c9c1c2' }}>Embassy / visa fee</span>
                <b>৳ [FEE]</b>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '12px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <span style={{ color: '#c9c1c2' }}>Service charge</span>
                <b>৳ [FEE]</b>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0' }}>
                <b>Total per person</b>
                <b style={{ fontFamily: 'Saira, sans-serif', fontSize: '22px', color: '#ef5560' }}>৳ [TOTAL]</b>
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
            <form
              id="apply"
              className="glass"
              style={{ borderRadius: '26px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px' }}
              onSubmit={preventSubmit}
            >
              <h2 style={{ margin: '0', fontFamily: 'Saira, sans-serif', fontSize: '24px' }}>Start your application</h2>
              <div className="field">
                <label htmlFor="a-name">Full name (as in passport)</label>
                <input id="a-name" placeholder="Your name" />
              </div>
              <div className="field">
                <label htmlFor="a-phone">Phone / WhatsApp</label>
                <input id="a-phone" placeholder="01XXXXXXXXX" />
              </div>
              <div className="field">
                <label htmlFor="a-date">Travel date</label>
                <input id="a-date" type="date" />
              </div>
              <div className="field">
                <label htmlFor="a-n">Applicants</label>
                <select id="a-n">
                  <option>1</option>
                  <option>2</option>
                  <option>3</option>
                  <option>4+</option>
                </select>
              </div>{' '}
              <button type="button" className="btn">
                Request a call back
              </button>{' '}
              <p style={{ margin: '0', fontSize: '13px', color: '#a9a2a3' }}>
                A visa officer calls to confirm documents and fees.
              </p>
            </form>{' '}
            <Link
              href="/tour"
              className="card"
              style={{
                position: 'relative',
                display: 'block',
                marginTop: '16px',
                borderRadius: '22px',
                overflow: 'hidden',
                minHeight: '160px',
                color: '#fff',
              }}
            >
              <img
                className="zoomable"
                src="/images/pattaya.jpg"
                alt="Pattaya beach"
                style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: '0',
                  background: 'linear-gradient(90deg, rgba(0,0,0,0.8), rgba(0,0,0,0.2))',
                }}
              ></div>
              <div style={{ position: 'relative', padding: '20px' }}>
                <span style={{ fontSize: '13px', color: '#ffc3c7' }}>Pair it with a tour</span>
                <b style={{ display: 'block', fontFamily: 'Saira, sans-serif', fontSize: '20px' }}>
                  Bangkok &amp; Pattaya
                </b>
              </div>
            </Link>
          </aside>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
