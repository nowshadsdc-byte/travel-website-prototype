'use client';

import { useState, Fragment } from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { preventSubmit } from '@/components/preventSubmit';

export default function ContactPage() {
  const [S, setS] = useState({ faq: 0 });
  const setState = (patch) => setS((prev) => ({ ...prev, ...patch }));
  const v = (() => {
    return {
      faqs: [
        [
          'Do I need an appointment?',
          'Walk-ins are welcome during office hours, but booking a time means a visa officer is free for you.',
        ],
        [
          'Can I send documents online?',
          'Yes \u2014 WhatsApp or email clear scans and we will tell you what is missing.',
        ],
        ['How fast do you reply?', '[REPLY TIME \u2014 e.g. within 1 working hour].'],
        ['Do you work with corporate clients?', 'Yes, we handle business travel and group bookings for companies.'],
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
      <SiteHeader active="Contact" />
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
          src="/images/pattaya.jpg"
          alt="Pattaya coastline"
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
            {' / Contact'}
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
            Contact us
          </h1>
          <p
            className="fu d2"
            style={{ margin: '14px 0 0', maxWidth: '620px', fontSize: 'clamp(16px, 1.6vw, 19px)', color: '#e6dcdd' }}
          >
            Call, WhatsApp, email or visit — we reply fast during office hours.
          </p>
        </div>
      </section>
      <section className="wrap" style={{ paddingTop: '48px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '16px' }}>
          <Link href="/contact" className="glass card" style={{ borderRadius: '22px', padding: '22px', color: '#fff' }}>
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ef5560"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"></path>
            </svg>
            <b style={{ display: 'block', marginTop: '10px' }}>Call us</b>
            <span style={{ color: '#b9b2b3' }}>[PHONE]</span>
          </Link>{' '}
          <Link href="/contact" className="glass card" style={{ borderRadius: '22px', padding: '22px', color: '#fff' }}>
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ef5560"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5z"></path>
            </svg>
            <b style={{ display: 'block', marginTop: '10px' }}>WhatsApp</b>
            <span style={{ color: '#b9b2b3' }}>[WHATSAPP]</span>
          </Link>{' '}
          <Link href="/contact" className="glass card" style={{ borderRadius: '22px', padding: '22px', color: '#fff' }}>
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ef5560"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <rect x="2" y="4" width="20" height="16" rx="2"></rect>
              <path d="M22 6l-10 7L2 6"></path>
            </svg>
            <b style={{ display: 'block', marginTop: '10px' }}>Email</b>
            <span style={{ color: '#b9b2b3' }}>[EMAIL]</span>
          </Link>{' '}
          <div className="glass" style={{ borderRadius: '22px', padding: '22px' }}>
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ef5560"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"></path>
              <circle cx="12" cy="9.5" r="2.5"></circle>
            </svg>
            <b style={{ display: 'block', marginTop: '10px' }}>Office</b>
            <span style={{ color: '#b9b2b3' }}>[OFFICE ADDRESS], Dhaka</span>
          </div>
        </div>
      </section>
      <section className="wrap" style={{ paddingTop: '48px' }}>
        <div className="two">
          <div className="main">
            <form
              className="glass"
              style={{
                borderRadius: '26px',
                padding: 'clamp(20px, 3vw, 32px)',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
              }}
              onSubmit={preventSubmit}
            >
              <h2 style={{ margin: '0', fontFamily: 'Saira, sans-serif', fontSize: '28px' }}>Send us a message</h2>
              <div
                style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}
              >
                <div className="field">
                  <label htmlFor="c-name">Name</label>
                  <input id="c-name" placeholder="Full name" />
                </div>
                <div className="field">
                  <label htmlFor="c-phone">Phone / WhatsApp</label>
                  <input id="c-phone" placeholder="01XXXXXXXXX" />
                </div>
                <div className="field">
                  <label htmlFor="c-email">Email</label>
                  <input id="c-email" type="email" placeholder="you@example.com" />
                </div>
                <div className="field">
                  <label htmlFor="c-sub">I need help with</label>
                  <select id="c-sub">
                    <option>Visa</option>
                    <option>Air ticket</option>
                    <option>Hotel</option>
                    <option>Tour package</option>
                    <option>Something else</option>
                  </select>
                </div>
              </div>
              <div className="field">
                <label htmlFor="c-msg">Message</label>
                <textarea id="c-msg" placeholder="Destination, dates, number of travellers…"></textarea>
              </div>{' '}
              <button type="button" className="btn" style={{ alignSelf: 'flex-start' }}>
                Send message
              </button>
            </form>
            <div>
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
                  Before you visit
                </h2>
              </div>
              <div style={{ marginTop: '18px' }}>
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
          <aside className="side" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div
              data-picture-slot="contain"
              style={{
                width: '100%',
                aspectRatio: '4 / 3',
                borderRadius: '22px',
                background: 'rgba(226,67,79,0.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#d9a4a8',
                fontSize: '13px',
              }}
            >
              Office map screenshot
            </div>
            <div className="glass" style={{ borderRadius: '22px', padding: '22px' }}>
              <b style={{ display: 'block', fontFamily: 'Saira, sans-serif', fontSize: '20px', marginBottom: '10px' }}>
                Office hours
              </b>{' '}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '8px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <span style={{ color: '#c9c1c2' }}>[WORKING DAYS]</span>
                <b>[HOURS]</b>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0' }}>
                <span style={{ color: '#c9c1c2' }}>[DAY OFF]</span>
                <b>Closed</b>
              </div>
            </div>
          </aside>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
