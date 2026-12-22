'use client';

import { useState, Fragment } from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { preventSubmit } from '@/components/preventSubmit';

export default function FeedbackPage() {
  const [S, setS] = useState({ stars: 0 });
  const setState = (patch) => setS((prev) => ({ ...prev, ...patch }));
  const v = (() => {
    const words = ['Tap a star', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent'];
    return {
      ratingLabel: words[S.stars],
      stars: [1, 2, 3, 4, 5].map((n) => ({
        label: n + ' star' + (n > 1 ? 's' : ''),
        checked: S.stars === n ? 'true' : 'false',
        color: n <= S.stars ? '#ffb020' : 'rgba(255,255,255,0.35)',
        pick: () => setState({ stars: n }),
      })),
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
      <SiteHeader active="Feedback" />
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
          src="/images/sri-lanka-elephants.jpg"
          alt="Elephants at sunrise, Sri Lanka"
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
            {' / Feedback'}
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
            Feedback
          </h1>
          <p
            className="fu d2"
            style={{ margin: '14px 0 0', maxWidth: '620px', fontSize: 'clamp(16px, 1.6vw, 19px)', color: '#e6dcdd' }}
          >
            Tell us how your trip went — every message is read by our team.
          </p>
        </div>
      </section>
      <section className="wrap" style={{ paddingTop: '56px' }}>
        <div className="two">
          <div className="main">
            <form
              className="glass fu"
              style={{
                borderRadius: '26px',
                padding: 'clamp(20px, 3vw, 32px)',
                display: 'flex',
                flexDirection: 'column',
                gap: '18px',
              }}
              onSubmit={preventSubmit}
            >
              <h2 style={{ margin: '0', fontFamily: 'Saira, sans-serif', fontSize: '28px' }}>Rate your experience</h2>
              <div>
                <span
                  style={{ fontSize: '12px', color: '#c9c3c4', letterSpacing: '.04em', textTransform: 'uppercase' }}
                >
                  Overall rating
                </span>{' '}
                <div
                  role="radiogroup"
                  aria-label="Rating"
                  style={{ display: 'flex', gap: '6px', marginTop: '8px', alignItems: 'center' }}
                >
                  {v.stars.map((s, sIndex) => (
                    <Fragment key={sIndex}>
                      <button
                        type="button"
                        role="radio"
                        aria-checked={s.checked}
                        aria-label={s.label}
                        onClick={s.pick}
                        style={{
                          width: '48px',
                          height: '48px',
                          borderRadius: '12px',
                          border: '1px solid rgba(255,255,255,0.14)',
                          background: 'rgba(255,255,255,0.05)',
                          cursor: 'pointer',
                          fontSize: '26px',
                          lineHeight: '1',
                          color: s.color,
                        }}
                      >
                        ★
                      </button>
                    </Fragment>
                  ))}{' '}
                  <span style={{ marginLeft: '10px', fontWeight: '600' }}>{v.ratingLabel}</span>
                </div>
              </div>
              <div
                style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}
              >
                <div className="field">
                  <label htmlFor="fb-name">Your name</label>
                  <input id="fb-name" placeholder="Full name" />
                </div>
                <div className="field">
                  <label htmlFor="fb-phone">Phone or email</label>
                  <input id="fb-phone" placeholder="So we can reply" />
                </div>
                <div className="field">
                  <label htmlFor="fb-svc">Service used</label>
                  <select id="fb-svc">
                    <option>Visa processing</option>
                    <option>Air ticket</option>
                    <option>Hotel</option>
                    <option>Tour package</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="fb-dest">Destination</label>
                  <input id="fb-dest" placeholder="e.g. Bangkok" />
                </div>
              </div>
              <div className="field">
                <label htmlFor="fb-msg">Your feedback</label>
                <textarea id="fb-msg" placeholder="What went well, and what could we do better?"></textarea>
              </div>{' '}
              <label style={{ display: 'flex', gap: '10px', alignItems: 'center', color: '#c9c1c2', fontSize: '15px' }}>
                <input type="checkbox" style={{ width: '20px', height: '20px', accentColor: '#e2434f' }} />
                {' You may show my feedback on the website'}
              </label>{' '}
              <button type="button" className="btn" style={{ alignSelf: 'flex-start' }}>
                Send feedback
              </button>
            </form>
          </div>
          <aside className="side" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="glass-red" style={{ borderRadius: '22px', padding: '24px' }}>
              <b style={{ display: 'block', fontFamily: 'Saira, sans-serif', fontSize: '44px', lineHeight: '1' }}>
                [X.X] ★
              </b>
              <span style={{ color: '#eadfe0' }}>Average rating from [N] reviews</span>
            </div>
            <div className="glass" style={{ borderRadius: '22px', padding: '22px' }}>
              <p style={{ margin: '0 0 8px', color: '#d6cfd0' }}>“[CUSTOMER REVIEW]”</p>
              <b>[NAME]</b>
              <span style={{ display: 'block', color: '#a9a2a3', fontSize: '14px' }}>[TRIP]</span>
            </div>
            <div className="glass" style={{ borderRadius: '22px', padding: '22px' }}>
              <p style={{ margin: '0 0 8px', color: '#d6cfd0' }}>“[CUSTOMER REVIEW]”</p>
              <b>[NAME]</b>
              <span style={{ display: 'block', color: '#a9a2a3', fontSize: '14px' }}>[TRIP]</span>
            </div>
            <p style={{ margin: '0', color: '#a9a2a3', fontSize: '13px' }}>
              Replace with real reviews, or embed your Google reviews here.
            </p>
          </aside>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
