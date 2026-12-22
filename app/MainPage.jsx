'use client';

import { useState, Fragment } from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export default function MainPage() {
  const [S, setS] = useState({ tab: 'flights' });
  const setState = (patch) => setS((prev) => ({ ...prev, ...patch }));
  const v = (() => {
    const tab = S.tab;
    const defs = [
      ['flights', 'Flights'],
      ['hotels', 'Hotels'],
      ['visa', 'Visa'],
      ['tours', 'Tours'],
    ];
    const tabs = defs.map(([id, label]) => {
      const on = tab === id;
      return { label, on, off: !on, pick: () => setState({ tab: id }) };
    });
    return {
      tabs,
      isFlights: tab === 'flights',
      isHotels: tab === 'hotels',
      isVisa: tab === 'visa',
      isTours: tab === 'tours',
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
      <img
        aria-hidden="true"
        alt=""
        src="/images/maldives.jpg"
        style={{
          position: 'absolute',
          top: '0',
          left: '0',
          width: '100%',
          height: '980px',
          objectFit: 'cover',
          opacity: '0.42',
        }}
      />{' '}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '0',
          left: '0',
          width: '100%',
          height: '980px',
          background: 'linear-gradient(180deg, rgba(11,11,13,0.55) 0%, rgba(11,11,13,0.35) 45%, #0b0b0d 100%)',
        }}
      ></div>
      <div
        className="drift"
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-220px',
          right: '-160px',
          width: '760px',
          height: '760px',
          borderRadius: '50%',
          background: 'rgba(226,62,74,0.32)',
          filter: 'blur(140px)',
        }}
      ></div>
      <div
        className="drift"
        aria-hidden="true"
        style={{
          animationDelay: '-6s',
          position: 'absolute',
          top: '1500px',
          left: '-260px',
          width: '620px',
          height: '620px',
          borderRadius: '50%',
          background: 'rgba(226,62,74,0.2)',
          filter: 'blur(140px)',
        }}
      ></div>
      <div
        className="drift"
        aria-hidden="true"
        style={{
          animationDelay: '-12s',
          position: 'absolute',
          top: '3100px',
          right: '-200px',
          width: '560px',
          height: '560px',
          borderRadius: '50%',
          background: 'rgba(226,62,74,0.18)',
          filter: 'blur(140px)',
        }}
      ></div>
      <SiteHeader active="Home" />
      <section
        id="top"
        style={{ position: 'relative', maxWidth: '1200px', margin: '0 auto', padding: '56px 24px 40px' }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '40px' }}>
          <div style={{ flex: '999 1 560px', minWidth: '0' }}>
            <p
              className="glass-red fu"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                margin: '0 0 22px',
                padding: '7px 14px',
                borderRadius: '999px',
                fontSize: '13px',
                fontWeight: '600',
                color: '#ffd9dc',
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M2 16l20-8-6 12-3-5-5-2z"></path>
              </svg>
              {'\nVisas · Flights · Hotels · Tours — from Dhaka'}
            </p>
            <h1
              className="fu d1"
              style={{
                margin: '0',
                fontFamily: 'Saira, sans-serif',
                fontStyle: 'italic',
                fontWeight: '800',
                fontSize: 'clamp(44px, 6vw, 80px)',
                lineHeight: '1.02',
                letterSpacing: '-0.01em',
                textTransform: 'uppercase',
              }}
            >
              {'Travel with '}
              <span style={{ color: '#ef5560' }}>confidence.</span>
            </h1>
            <p className="fu d2" style={{ margin: '22px 0 0', maxWidth: '540px', fontSize: '19px', color: '#cfc8c9' }}>
              One team for your whole trip — visa files checked before submission, fares compared across airlines, and
              hotels and tours booked together.
            </p>
            <div className="fu d3" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '30px' }}>
              <a
                href="#search"
                style={{
                  padding: '15px 24px',
                  borderRadius: '14px',
                  background: '#e2434f',
                  color: '#fff',
                  fontWeight: '600',
                  boxShadow: '0 8px 30px rgba(226,67,79,0.45)',
                }}
              >
                Plan my trip
              </a>{' '}
              <Link
                href="/visas"
                className="glass"
                style={{ padding: '15px 24px', borderRadius: '14px', color: '#fff', fontWeight: '600' }}
              >
                Check visa requirements
              </Link>
            </div>
          </div>
          <div
            className="fu d2"
            style={{ flex: '1 1 380px', minWidth: '0', display: 'flex', justifyContent: 'center' }}
          >
            <div
              className="glass"
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: '420px',
                aspectRatio: '1 / 1',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: '18%',
                  borderRadius: '50%',
                  background: 'rgba(226,62,74,0.35)',
                  filter: 'blur(60px)',
                }}
              ></div>
              <div
                className="orbit"
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: '-16px',
                  borderRadius: '50%',
                  border: '1px dashed rgba(239,85,96,0.5)',
                }}
              >
                <span
                  style={{
                    position: 'absolute',
                    top: '-6px',
                    left: 'calc(50% - 6px)',
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    background: '#ef5560',
                    boxShadow: '0 0 18px #ef5560',
                  }}
                ></span>
              </div>{' '}
              <img
                className="float"
                src="/images/logo-mark.png"
                alt=""
                style={{ position: 'relative', width: '72%', height: 'auto' }}
              />
            </div>
          </div>
        </div>
        <div id="search" className="glass fu d4" style={{ marginTop: '48px', borderRadius: '24px', padding: '22px' }}>
          <div
            role="tablist"
            aria-label="What are you booking?"
            style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}
          >
            {v.tabs.map((t, tIndex) => (
              <Fragment key={tIndex}>
                {t.on && (
                  <>
                    <button
                      role="tab"
                      aria-selected="true"
                      onClick={t.pick}
                      style={{
                        padding: '11px 20px',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        font: '600 15px Inter, sans-serif',
                        color: '#fff',
                        background: '#e2434f',
                        border: '1px solid #e2434f',
                        boxShadow: '0 6px 20px rgba(226,67,79,0.4)',
                      }}
                    >
                      {t.label}
                    </button>
                  </>
                )}
                {t.off && (
                  <>
                    <button
                      role="tab"
                      aria-selected="false"
                      onClick={t.pick}
                      style={{
                        padding: '11px 20px',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        font: '600 15px Inter, sans-serif',
                        color: '#fff',
                        background: 'rgba(255,255,255,0.06)',
                        border: '1px solid rgba(255,255,255,0.14)',
                      }}
                    >
                      {t.label}
                    </button>
                  </>
                )}
              </Fragment>
            ))}
          </div>
          {v.isFlights && (
            <>
              <div className="frow" style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'flex-end' }}>
                <div className="field">
                  <label htmlFor="f-from">From</label>
                  <input id="f-from" defaultValue="Dhaka (DAC)" />
                </div>
                <div className="field">
                  <label htmlFor="f-to">To</label>
                  <input id="f-to" placeholder="City or airport" />
                </div>
                <div className="field">
                  <label htmlFor="f-dep">Depart</label>
                  <input id="f-dep" type="date" />
                </div>
                <div className="field">
                  <label htmlFor="f-ret">Return</label>
                  <input id="f-ret" type="date" />
                </div>
                <div className="field" style={{ flex: '0 1 200px' }}>
                  <label htmlFor="f-pax">Travellers</label>
                  <select id="f-pax">
                    <option>1 Adult, Economy</option>
                    <option>2 Adults, Economy</option>
                    <option>1 Adult, Business</option>
                  </select>
                </div>{' '}
                <button
                  style={{
                    height: '48px',
                    padding: '0 26px',
                    border: '0',
                    borderRadius: '12px',
                    background: '#e2434f',
                    color: '#fff',
                    font: '600 15px Inter, sans-serif',
                    cursor: 'pointer',
                  }}
                >
                  Search flights
                </button>
              </div>
            </>
          )}
          {v.isHotels && (
            <>
              <div className="frow" style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'flex-end' }}>
                <div className="field" style={{ flex: '2 1 240px' }}>
                  <label htmlFor="h-city">City or hotel</label>
                  <input id="h-city" placeholder="e.g. Bangkok, Kuala Lumpur" />
                </div>
                <div className="field">
                  <label htmlFor="h-in">Check-in</label>
                  <input id="h-in" type="date" />
                </div>
                <div className="field">
                  <label htmlFor="h-out">Check-out</label>
                  <input id="h-out" type="date" />
                </div>
                <div className="field" style={{ flex: '0 1 160px' }}>
                  <label htmlFor="h-rooms">Rooms &amp; guests</label>
                  <select id="h-rooms">
                    <option>1 room, 2 guests</option>
                    <option>1 room, 1 guest</option>
                    <option>2 rooms, 4 guests</option>
                  </select>
                </div>{' '}
                <button
                  style={{
                    height: '48px',
                    padding: '0 26px',
                    border: '0',
                    borderRadius: '12px',
                    background: '#e2434f',
                    color: '#fff',
                    font: '600 15px Inter, sans-serif',
                    cursor: 'pointer',
                  }}
                >
                  Search hotels
                </button>
              </div>
            </>
          )}
          {v.isVisa && (
            <>
              <div className="frow" style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'flex-end' }}>
                <div className="field">
                  <label htmlFor="v-country">Destination country</label>
                  <select id="v-country">
                    <option>Thailand</option>
                    <option>Malaysia</option>
                    <option>Singapore</option>
                    <option>United Kingdom</option>
                    <option>USA</option>
                    <option>Australia</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="v-type">Visa type</label>
                  <select id="v-type">
                    <option>Tourist</option>
                    <option>Business</option>
                    <option>Medical</option>
                    <option>Student</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="v-pass">Passport</label>
                  <select id="v-pass">
                    <option>Bangladesh</option>
                    <option>Other</option>
                  </select>
                </div>{' '}
                <button
                  style={{
                    height: '48px',
                    padding: '0 26px',
                    border: '0',
                    borderRadius: '12px',
                    background: '#e2434f',
                    color: '#fff',
                    font: '600 15px Inter, sans-serif',
                    cursor: 'pointer',
                  }}
                >
                  See requirements
                </button>
              </div>
            </>
          )}
          {v.isTours && (
            <>
              <div className="frow" style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'flex-end' }}>
                <div className="field" style={{ flex: '2 1 240px' }}>
                  <label htmlFor="t-where">Where to?</label>
                  <input id="t-where" placeholder="Country, city or region" />
                </div>
                <div className="field">
                  <label htmlFor="t-month">Travel month</label>
                  <input id="t-month" type="month" />
                </div>
                <div className="field">
                  <label htmlFor="t-len">Length</label>
                  <select id="t-len">
                    <option>Any length</option>
                    <option>3–4 days</option>
                    <option>5–6 days</option>
                    <option>7+ days</option>
                  </select>
                </div>{' '}
                <button
                  style={{
                    height: '48px',
                    padding: '0 26px',
                    border: '0',
                    borderRadius: '12px',
                    background: '#e2434f',
                    color: '#fff',
                    font: '600 15px Inter, sans-serif',
                    cursor: 'pointer',
                  }}
                >
                  Find tours
                </button>
              </div>
            </>
          )}
          <p style={{ margin: '16px 0 0', fontSize: '13px', color: '#a9a2a3' }}>
            Popular: Bangkok · Kuala Lumpur · Singapore · Maldives · Kathmandu · Dubai
          </p>
        </div>
      </section>
      <div
        aria-hidden="true"
        style={{
          position: 'relative',
          overflow: 'hidden',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          background: 'rgba(255,255,255,0.03)',
          padding: '16px 0',
          marginTop: '8px',
        }}
      >
        <div
          className="marquee"
          style={{
            display: 'flex',
            width: 'max-content',
            whiteSpace: 'nowrap',
            fontFamily: 'Saira, sans-serif',
            fontStyle: 'italic',
            fontWeight: '700',
            fontSize: '22px',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.75)',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '28px', paddingRight: '28px' }}>
            Bangkok
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ef5560"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M2 16l20-8-6 12-3-5-5-2z"></path>
            </svg>
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '28px', paddingRight: '28px' }}>
            Kuala Lumpur
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ef5560"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M2 16l20-8-6 12-3-5-5-2z"></path>
            </svg>
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '28px', paddingRight: '28px' }}>
            Singapore
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ef5560"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M2 16l20-8-6 12-3-5-5-2z"></path>
            </svg>
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '28px', paddingRight: '28px' }}>
            Malé
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ef5560"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M2 16l20-8-6 12-3-5-5-2z"></path>
            </svg>
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '28px', paddingRight: '28px' }}>
            Kathmandu
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ef5560"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M2 16l20-8-6 12-3-5-5-2z"></path>
            </svg>
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '28px', paddingRight: '28px' }}>
            Dubai
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ef5560"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M2 16l20-8-6 12-3-5-5-2z"></path>
            </svg>
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '28px', paddingRight: '28px' }}>
            Istanbul
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ef5560"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M2 16l20-8-6 12-3-5-5-2z"></path>
            </svg>
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '28px', paddingRight: '28px' }}>
            Colombo
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ef5560"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M2 16l20-8-6 12-3-5-5-2z"></path>
            </svg>
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '28px', paddingRight: '28px' }}>
            Bali
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ef5560"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M2 16l20-8-6 12-3-5-5-2z"></path>
            </svg>
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '28px', paddingRight: '28px' }}>
            London
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ef5560"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M2 16l20-8-6 12-3-5-5-2z"></path>
            </svg>
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '28px', paddingRight: '28px' }}>
            Bangkok
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ef5560"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M2 16l20-8-6 12-3-5-5-2z"></path>
            </svg>
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '28px', paddingRight: '28px' }}>
            Kuala Lumpur
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ef5560"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M2 16l20-8-6 12-3-5-5-2z"></path>
            </svg>
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '28px', paddingRight: '28px' }}>
            Singapore
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ef5560"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M2 16l20-8-6 12-3-5-5-2z"></path>
            </svg>
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '28px', paddingRight: '28px' }}>
            Malé
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ef5560"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M2 16l20-8-6 12-3-5-5-2z"></path>
            </svg>
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '28px', paddingRight: '28px' }}>
            Kathmandu
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ef5560"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M2 16l20-8-6 12-3-5-5-2z"></path>
            </svg>
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '28px', paddingRight: '28px' }}>
            Dubai
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ef5560"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M2 16l20-8-6 12-3-5-5-2z"></path>
            </svg>
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '28px', paddingRight: '28px' }}>
            Istanbul
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ef5560"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M2 16l20-8-6 12-3-5-5-2z"></path>
            </svg>
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '28px', paddingRight: '28px' }}>
            Colombo
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ef5560"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M2 16l20-8-6 12-3-5-5-2z"></path>
            </svg>
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '28px', paddingRight: '28px' }}>
            Bali
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ef5560"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M2 16l20-8-6 12-3-5-5-2z"></path>
            </svg>
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '28px', paddingRight: '28px' }}>
            London
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ef5560"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M2 16l20-8-6 12-3-5-5-2z"></path>
            </svg>
          </span>
        </div>
      </div>
      <section
        id="offers"
        style={{ position: 'relative', maxWidth: '1200px', margin: '0 auto', padding: '56px 24px 0' }}
      >
        <h2
          style={{
            margin: '0',
            fontFamily: 'Saira, sans-serif',
            fontWeight: '700',
            fontSize: '36px',
            lineHeight: '1.1',
          }}
        >
          Current offers
        </h2>
        <p style={{ margin: '8px 0 26px', color: '#b9b2b3' }}>Combo visas, resort stays and group departures.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          <Link
            href="/visa"
            className="glass-red card"
            style={{
              position: 'relative',
              overflow: 'hidden',
              isolation: 'isolate',
              borderRadius: '22px',
              padding: '26px',
              color: '#fff',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              minHeight: '200px',
            }}
          >
            <img
              aria-hidden="true"
              alt=""
              src="/images/wat-arun-portrait.jpg"
              style={{
                position: 'absolute',
                inset: '0',
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                zIndex: '-2',
                opacity: '0.5',
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: '0',
                zIndex: '-1',
                background: 'linear-gradient(180deg, rgba(11,11,13,0.35), rgba(11,11,13,0.85))',
              }}
            ></span>{' '}
            <span
              style={{
                fontSize: '12px',
                fontWeight: '600',
                letterSpacing: '.08em',
                textTransform: 'uppercase',
                color: '#ffc3c7',
              }}
            >
              Combo visa
            </span>{' '}
            <span style={{ fontFamily: 'Saira, sans-serif', fontSize: '26px', fontWeight: '700', lineHeight: '1.15' }}>
              Thailand · Singapore · Malaysia
            </span>{' '}
            <span style={{ color: '#e6dcdd' }}>Three tourist visas, one application.</span>{' '}
            <span style={{ marginTop: 'auto', fontFamily: 'Saira, sans-serif', fontSize: '22px', fontWeight: '700' }}>
              ৳ [PRICE]
            </span>
          </Link>{' '}
          <Link
            href="/offer"
            className="glass card"
            style={{
              position: 'relative',
              overflow: 'hidden',
              isolation: 'isolate',
              borderRadius: '22px',
              padding: '26px',
              color: '#fff',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              minHeight: '200px',
            }}
          >
            <img
              aria-hidden="true"
              alt=""
              src="/images/maldives-aerial.jpg"
              style={{
                position: 'absolute',
                inset: '0',
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                zIndex: '-2',
                opacity: '0.5',
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: '0',
                zIndex: '-1',
                background: 'linear-gradient(180deg, rgba(11,11,13,0.35), rgba(11,11,13,0.85))',
              }}
            ></span>{' '}
            <span
              style={{
                fontSize: '12px',
                fontWeight: '600',
                letterSpacing: '.08em',
                textTransform: 'uppercase',
                color: '#f2a3a8',
              }}
            >
              Honeymoon · Book 1, get 1
            </span>{' '}
            <span style={{ fontFamily: 'Saira, sans-serif', fontSize: '26px', fontWeight: '700', lineHeight: '1.15' }}>
              Maldives double honeymoon
            </span>{' '}
            <span style={{ color: '#cfc8c9' }}>
              Book a Maldives resort honeymoon, get a free night at a Bangladesh resort.
            </span>{' '}
            <span style={{ marginTop: 'auto', fontWeight: '600', color: '#ef5560' }}>View offer →</span>
          </Link>{' '}
          <Link
            href="/flights"
            className="glass card"
            style={{
              position: 'relative',
              overflow: 'hidden',
              isolation: 'isolate',
              borderRadius: '22px',
              padding: '26px',
              color: '#fff',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              minHeight: '200px',
            }}
          >
            <img
              aria-hidden="true"
              alt=""
              src="/images/singapore-marina-bay.jpg"
              style={{
                position: 'absolute',
                inset: '0',
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                zIndex: '-2',
                opacity: '0.5',
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: '0',
                zIndex: '-1',
                background: 'linear-gradient(180deg, rgba(11,11,13,0.35), rgba(11,11,13,0.85))',
              }}
            ></span>{' '}
            <span
              style={{
                fontSize: '12px',
                fontWeight: '600',
                letterSpacing: '.08em',
                textTransform: 'uppercase',
                color: '#f2a3a8',
              }}
            >
              Air tickets
            </span>{' '}
            <span style={{ fontFamily: 'Saira, sans-serif', fontSize: '26px', fontWeight: '700', lineHeight: '1.15' }}>
              Group &amp; family fares
            </span>{' '}
            <span style={{ color: '#cfc8c9' }}>Fares compared across airlines for groups of 6 or more.</span>{' '}
            <span style={{ marginTop: 'auto', fontWeight: '600', color: '#ef5560' }}>Request a quote →</span>
          </Link>
        </div>
      </section>
      <section
        id="tours"
        style={{ position: 'relative', maxWidth: '1200px', margin: '0 auto', padding: '80px 24px 0' }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '12px',
            marginBottom: '26px',
          }}
        >
          <div>
            <h2
              style={{
                margin: '0',
                fontFamily: 'Saira, sans-serif',
                fontWeight: '700',
                fontSize: '36px',
                lineHeight: '1.1',
              }}
            >
              Featured tour packages
            </h2>
            <p style={{ margin: '8px 0 0', color: '#b9b2b3' }}>
              Departures from Dhaka. Prices per person; airfare quoted separately.
            </p>
          </div>{' '}
          <Link href="/tours" style={{ fontWeight: '600' }}>
            See all tours →
          </Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '20px' }}>
          <article className="glass card" style={{ borderRadius: '22px', overflow: 'hidden' }}>
            <img
              src="/images/bangkok-wat-arun.jpg"
              alt="Wat Arun temple at sunset, Bangkok"
              style={{
                width: '100%',
                aspectRatio: '4 / 3',
                display: 'block',
                objectFit: 'cover',
                background: '#241316',
              }}
            />{' '}
            <div style={{ padding: '18px 20px 22px' }}>
              <span style={{ fontSize: '12px', fontWeight: '600', color: '#f2a3a8' }}>4N / 5D · Bangkok · Pattaya</span>{' '}
              <h3
                style={{
                  margin: '6px 0 14px',
                  fontFamily: 'Saira, sans-serif',
                  fontSize: '21px',
                  fontWeight: '700',
                  lineHeight: '1.2',
                }}
              >
                Bangkok &amp; Pattaya getaway
              </h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: 'Saira, sans-serif', fontSize: '20px', fontWeight: '700' }}>৳ [PRICE]</span>
                <Link
                  href="/tour"
                  style={{
                    padding: '9px 16px',
                    borderRadius: '10px',
                    background: 'rgba(226,67,79,0.9)',
                    color: '#fff',
                    fontSize: '14px',
                    fontWeight: '600',
                  }}
                >
                  Details
                </Link>
              </div>
            </div>
          </article>
          <article className="glass card" style={{ borderRadius: '22px', overflow: 'hidden' }}>
            <img
              src="/images/bali.jpg"
              alt="Kelingking Beach, Nusa Penida, Bali"
              style={{
                width: '100%',
                aspectRatio: '4 / 3',
                display: 'block',
                objectFit: 'cover',
                background: '#241316',
              }}
            />{' '}
            <div style={{ padding: '18px 20px 22px' }}>
              <span style={{ fontSize: '12px', fontWeight: '600', color: '#f2a3a8' }}>
                5N / 6D · Bali · Nusa Penida
              </span>{' '}
              <h3
                style={{
                  margin: '6px 0 14px',
                  fontFamily: 'Saira, sans-serif',
                  fontSize: '21px',
                  fontWeight: '700',
                  lineHeight: '1.2',
                }}
              >
                Bali island escape
              </h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: 'Saira, sans-serif', fontSize: '20px', fontWeight: '700' }}>৳ [PRICE]</span>
                <Link
                  href="/tour"
                  style={{
                    padding: '9px 16px',
                    borderRadius: '10px',
                    background: 'rgba(226,67,79,0.9)',
                    color: '#fff',
                    fontSize: '14px',
                    fontWeight: '600',
                  }}
                >
                  Details
                </Link>
              </div>
            </div>
          </article>
          <article className="glass card" style={{ borderRadius: '22px', overflow: 'hidden' }}>
            <img
              src="/images/sri-lanka-sigiriya.jpg"
              alt="Sigiriya rock fortress, Sri Lanka"
              style={{
                width: '100%',
                aspectRatio: '4 / 3',
                display: 'block',
                objectFit: 'cover',
                background: '#241316',
              }}
            />{' '}
            <div style={{ padding: '18px 20px 22px' }}>
              <span style={{ fontSize: '12px', fontWeight: '600', color: '#f2a3a8' }}>
                4N / 5D · Colombo · Kandy · Bentota
              </span>{' '}
              <h3
                style={{
                  margin: '6px 0 14px',
                  fontFamily: 'Saira, sans-serif',
                  fontSize: '21px',
                  fontWeight: '700',
                  lineHeight: '1.2',
                }}
              >
                Sri Lanka highlights
              </h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: 'Saira, sans-serif', fontSize: '20px', fontWeight: '700' }}>৳ [PRICE]</span>
                <Link
                  href="/tour"
                  style={{
                    padding: '9px 16px',
                    borderRadius: '10px',
                    background: 'rgba(226,67,79,0.9)',
                    color: '#fff',
                    fontSize: '14px',
                    fontWeight: '600',
                  }}
                >
                  Details
                </Link>
              </div>
            </div>
          </article>
          <article className="glass card" style={{ borderRadius: '22px', overflow: 'hidden' }}>
            <img
              src="/images/maldives.jpg"
              alt="Overwater villas in the Maldives"
              style={{
                width: '100%',
                aspectRatio: '4 / 3',
                display: 'block',
                objectFit: 'cover',
                background: '#241316',
              }}
            />{' '}
            <div style={{ padding: '18px 20px 22px' }}>
              <span style={{ fontSize: '12px', fontWeight: '600', color: '#f2a3a8' }}>
                2N / 3D · Maldives · Full board
              </span>{' '}
              <h3
                style={{
                  margin: '6px 0 14px',
                  fontFamily: 'Saira, sans-serif',
                  fontSize: '21px',
                  fontWeight: '700',
                  lineHeight: '1.2',
                }}
              >
                Maldives resort stay
              </h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: 'Saira, sans-serif', fontSize: '20px', fontWeight: '700' }}>৳ [PRICE]</span>
                <Link
                  href="/offer"
                  style={{
                    padding: '9px 16px',
                    borderRadius: '10px',
                    background: 'rgba(226,67,79,0.9)',
                    color: '#fff',
                    fontSize: '14px',
                    fontWeight: '600',
                  }}
                >
                  Details
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>
      <section
        id="visas"
        style={{ position: 'relative', maxWidth: '1200px', margin: '0 auto', padding: '80px 24px 0' }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '32px' }}>
          <div style={{ flex: '1 1 300px', minWidth: '0' }}>
            <h2
              style={{
                margin: '0',
                fontFamily: 'Saira, sans-serif',
                fontWeight: '700',
                fontSize: '36px',
                lineHeight: '1.1',
              }}
            >
              Trending visas
            </h2>
            <p style={{ margin: '10px 0 22px', color: '#b9b2b3' }}>
              Transparent fees, documents checked by a visa officer before submission, and tracked processing.
            </p>
            <div className="glass-red" style={{ borderRadius: '20px', padding: '22px' }}>
              <p style={{ margin: '0 0 6px', fontFamily: 'Saira, sans-serif', fontSize: '20px', fontWeight: '700' }}>
                Not sure what you need?
              </p>
              <p style={{ margin: '0 0 16px', color: '#e6dcdd', fontSize: '15px' }}>
                Send your destination and dates — we reply with the document checklist.
              </p>{' '}
              <Link
                href="/contact"
                style={{
                  display: 'inline-block',
                  padding: '12px 18px',
                  borderRadius: '12px',
                  background: '#fff',
                  color: '#1a1112',
                  fontWeight: '600',
                }}
              >
                Ask a visa officer
              </Link>
            </div>
          </div>
          <div className="glass" style={{ flex: '2 1 560px', minWidth: '0', borderRadius: '22px', padding: '8px 8px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0' }}>
              <Link
                href="/visa"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  padding: '16px',
                  borderRadius: '14px',
                  color: '#fff',
                  borderBottom: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <span
                  style={{
                    width: '44px',
                    height: '44px',
                    flex: 'none',
                    borderRadius: '12px',
                    background: 'rgba(226,67,79,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'Saira, sans-serif',
                    fontWeight: '700',
                  }}
                >
                  TH
                </span>
                <span style={{ flex: '1' }}>
                  <b style={{ display: 'block', fontWeight: '600' }}>Thailand</b>
                  <span style={{ fontSize: '13px', color: '#b9b2b3' }}>Tourist · E-Visa</span>
                </span>
                <span style={{ fontWeight: '600' }}>৳ [FEE]</span>
              </Link>{' '}
              <Link
                href="/visa"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  padding: '16px',
                  borderRadius: '14px',
                  color: '#fff',
                  borderBottom: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <span
                  style={{
                    width: '44px',
                    height: '44px',
                    flex: 'none',
                    borderRadius: '12px',
                    background: 'rgba(226,67,79,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'Saira, sans-serif',
                    fontWeight: '700',
                  }}
                >
                  MY
                </span>
                <span style={{ flex: '1' }}>
                  <b style={{ display: 'block', fontWeight: '600' }}>Malaysia</b>
                  <span style={{ fontSize: '13px', color: '#b9b2b3' }}>Tourist · E-Visa</span>
                </span>
                <span style={{ fontWeight: '600' }}>৳ [FEE]</span>
              </Link>{' '}
              <Link
                href="/visa"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  padding: '16px',
                  borderRadius: '14px',
                  color: '#fff',
                  borderBottom: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <span
                  style={{
                    width: '44px',
                    height: '44px',
                    flex: 'none',
                    borderRadius: '12px',
                    background: 'rgba(226,67,79,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'Saira, sans-serif',
                    fontWeight: '700',
                  }}
                >
                  SG
                </span>
                <span style={{ flex: '1' }}>
                  <b style={{ display: 'block', fontWeight: '600' }}>Singapore</b>
                  <span style={{ fontSize: '13px', color: '#b9b2b3' }}>Tourist · E-Visa</span>
                </span>
                <span style={{ fontWeight: '600' }}>৳ [FEE]</span>
              </Link>{' '}
              <Link
                href="/visa"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  padding: '16px',
                  borderRadius: '14px',
                  color: '#fff',
                  borderBottom: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <span
                  style={{
                    width: '44px',
                    height: '44px',
                    flex: 'none',
                    borderRadius: '12px',
                    background: 'rgba(226,67,79,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'Saira, sans-serif',
                    fontWeight: '700',
                  }}
                >
                  UK
                </span>
                <span style={{ flex: '1' }}>
                  <b style={{ display: 'block', fontWeight: '600' }}>United Kingdom</b>
                  <span style={{ fontSize: '13px', color: '#b9b2b3' }}>Standard Visitor · Sticker</span>
                </span>
                <span style={{ fontWeight: '600' }}>৳ [FEE]</span>
              </Link>{' '}
              <Link
                href="/visa"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  padding: '16px',
                  borderRadius: '14px',
                  color: '#fff',
                }}
              >
                <span
                  style={{
                    width: '44px',
                    height: '44px',
                    flex: 'none',
                    borderRadius: '12px',
                    background: 'rgba(226,67,79,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'Saira, sans-serif',
                    fontWeight: '700',
                  }}
                >
                  US
                </span>
                <span style={{ flex: '1' }}>
                  <b style={{ display: 'block', fontWeight: '600' }}>United States</b>
                  <span style={{ fontSize: '13px', color: '#b9b2b3' }}>Tourist B1/B2 · Sticker</span>
                </span>
                <span style={{ fontWeight: '600' }}>৳ [FEE]</span>
              </Link>{' '}
              <Link
                href="/visa"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  padding: '16px',
                  borderRadius: '14px',
                  color: '#fff',
                }}
              >
                <span
                  style={{
                    width: '44px',
                    height: '44px',
                    flex: 'none',
                    borderRadius: '12px',
                    background: 'rgba(226,67,79,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'Saira, sans-serif',
                    fontWeight: '700',
                  }}
                >
                  AU
                </span>
                <span style={{ flex: '1' }}>
                  <b style={{ display: 'block', fontWeight: '600' }}>Australia</b>
                  <span style={{ fontSize: '13px', color: '#b9b2b3' }}>Visitor · Subclass 600</span>
                </span>
                <span style={{ fontWeight: '600' }}>৳ [FEE]</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section style={{ position: 'relative', maxWidth: '1200px', margin: '0 auto', padding: '80px 24px 0' }}>
        <h2
          style={{
            margin: '0',
            fontFamily: 'Saira, sans-serif',
            fontWeight: '700',
            fontSize: '36px',
            lineHeight: '1.1',
          }}
        >
          Popular destinations
        </h2>
        <p style={{ margin: '8px 0 26px', color: '#b9b2b3' }}>Where Bangladeshi travellers are heading this season.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '16px' }}>
          <Link
            href="/destination"
            className="card"
            style={{
              position: 'relative',
              display: 'block',
              aspectRatio: '3 / 4',
              borderRadius: '20px',
              overflow: 'hidden',
              color: '#fff',
            }}
          >
            <img
              src="/images/nepal.jpg"
              alt="Stupa with Himalayan peaks, Nepal"
              style={{
                position: 'absolute',
                inset: '0',
                width: '100%',
                height: '100%',
                display: 'block',
                objectFit: 'cover',
                background: '#241316',
              }}
            />
            <span
              className="glass"
              style={{
                position: 'absolute',
                left: '10px',
                right: '10px',
                bottom: '10px',
                borderRadius: '12px',
                padding: '10px 12px',
                fontFamily: 'Saira, sans-serif',
                fontWeight: '700',
                fontSize: '18px',
              }}
            >
              Nepal
            </span>
          </Link>{' '}
          <Link
            href="/destination"
            className="card"
            style={{
              position: 'relative',
              display: 'block',
              aspectRatio: '3 / 4',
              borderRadius: '20px',
              overflow: 'hidden',
              color: '#fff',
            }}
          >
            <img
              src="/images/kuala-lumpur.jpg"
              alt="Petronas Towers, Kuala Lumpur"
              style={{
                position: 'absolute',
                inset: '0',
                width: '100%',
                height: '100%',
                display: 'block',
                objectFit: 'cover',
                background: '#241316',
              }}
            />
            <span
              className="glass"
              style={{
                position: 'absolute',
                left: '10px',
                right: '10px',
                bottom: '10px',
                borderRadius: '12px',
                padding: '10px 12px',
                fontFamily: 'Saira, sans-serif',
                fontWeight: '700',
                fontSize: '18px',
              }}
            >
              Malaysia
            </span>
          </Link>{' '}
          <Link
            href="/destination"
            className="card"
            style={{
              position: 'relative',
              display: 'block',
              aspectRatio: '3 / 4',
              borderRadius: '20px',
              overflow: 'hidden',
              color: '#fff',
            }}
          >
            <img
              src="/images/wat-arun-portrait.jpg"
              alt="Wat Arun, Bangkok"
              style={{
                position: 'absolute',
                inset: '0',
                width: '100%',
                height: '100%',
                display: 'block',
                objectFit: 'cover',
                background: '#241316',
              }}
            />
            <span
              className="glass"
              style={{
                position: 'absolute',
                left: '10px',
                right: '10px',
                bottom: '10px',
                borderRadius: '12px',
                padding: '10px 12px',
                fontFamily: 'Saira, sans-serif',
                fontWeight: '700',
                fontSize: '18px',
              }}
            >
              Thailand
            </span>
          </Link>{' '}
          <Link
            href="/destination"
            className="card"
            style={{
              position: 'relative',
              display: 'block',
              aspectRatio: '3 / 4',
              borderRadius: '20px',
              overflow: 'hidden',
              color: '#fff',
            }}
          >
            <img
              src="/images/singapore-gardens.jpg"
              alt="Marina Bay Sands, Singapore"
              style={{
                position: 'absolute',
                inset: '0',
                width: '100%',
                height: '100%',
                display: 'block',
                objectFit: 'cover',
                background: '#241316',
              }}
            />
            <span
              className="glass"
              style={{
                position: 'absolute',
                left: '10px',
                right: '10px',
                bottom: '10px',
                borderRadius: '12px',
                padding: '10px 12px',
                fontFamily: 'Saira, sans-serif',
                fontWeight: '700',
                fontSize: '18px',
              }}
            >
              Singapore
            </span>
          </Link>{' '}
          <Link
            href="/destination"
            className="card"
            style={{
              position: 'relative',
              display: 'block',
              aspectRatio: '3 / 4',
              borderRadius: '20px',
              overflow: 'hidden',
              color: '#fff',
            }}
          >
            <img
              src="/images/india-taj-mahal.jpg"
              alt="Taj Mahal, India"
              style={{
                position: 'absolute',
                inset: '0',
                width: '100%',
                height: '100%',
                display: 'block',
                objectFit: 'cover',
                background: '#241316',
              }}
            />
            <span
              className="glass"
              style={{
                position: 'absolute',
                left: '10px',
                right: '10px',
                bottom: '10px',
                borderRadius: '12px',
                padding: '10px 12px',
                fontFamily: 'Saira, sans-serif',
                fontWeight: '700',
                fontSize: '18px',
              }}
            >
              India
            </span>
          </Link>{' '}
          <Link
            href="/destination"
            className="card"
            style={{
              position: 'relative',
              display: 'block',
              aspectRatio: '3 / 4',
              borderRadius: '20px',
              overflow: 'hidden',
              color: '#fff',
            }}
          >
            <img
              src="/images/sri-lanka-elephants.jpg"
              alt="Elephants at sunrise, Sri Lanka"
              style={{
                position: 'absolute',
                inset: '0',
                width: '100%',
                height: '100%',
                display: 'block',
                objectFit: 'cover',
                background: '#241316',
              }}
            />
            <span
              className="glass"
              style={{
                position: 'absolute',
                left: '10px',
                right: '10px',
                bottom: '10px',
                borderRadius: '12px',
                padding: '10px 12px',
                fontFamily: 'Saira, sans-serif',
                fontWeight: '700',
                fontSize: '18px',
              }}
            >
              Sri Lanka
            </span>
          </Link>
        </div>
      </section>
      <section style={{ position: 'relative', maxWidth: '1200px', margin: '0 auto', padding: '80px 24px 0' }}>
        <h2
          style={{
            margin: '0 0 26px',
            fontFamily: 'Saira, sans-serif',
            fontWeight: '700',
            fontSize: '36px',
            lineHeight: '1.1',
          }}
        >
          Why Air Confidence
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
          <div className="glass" style={{ borderRadius: '20px', padding: '24px' }}>
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ef5560"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
            </svg>
            <h3 style={{ margin: '14px 0 6px', fontFamily: 'Saira, sans-serif', fontSize: '20px', fontWeight: '700' }}>
              Clear pricing
            </h3>
            <p style={{ margin: '0', color: '#c2bbbc', fontSize: '15px' }}>
              Embassy and service fees shown up front — the quote you get is the price you pay.
            </p>
          </div>
          <div className="glass" style={{ borderRadius: '20px', padding: '24px' }}>
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ef5560"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <path d="M14 2v6h6M9 15l2 2 4-4"></path>
            </svg>
            <h3 style={{ margin: '14px 0 6px', fontFamily: 'Saira, sans-serif', fontSize: '20px', fontWeight: '700' }}>
              Files checked first
            </h3>
            <p style={{ margin: '0', color: '#c2bbbc', fontSize: '15px' }}>
              A visa officer reviews every document before it reaches the embassy.
            </p>
          </div>
          <div className="glass" style={{ borderRadius: '20px', padding: '24px' }}>
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ef5560"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="2" y="5" width="20" height="14" rx="2"></rect>
              <path d="M2 10h20"></path>
            </svg>
            <h3 style={{ margin: '14px 0 6px', fontFamily: 'Saira, sans-serif', fontSize: '20px', fontWeight: '700' }}>
              Pay in parts
            </h3>
            <p style={{ margin: '0', color: '#c2bbbc', fontSize: '15px' }}>
              Hold your seat with a deposit and settle the balance before departure.
            </p>
          </div>
          <div className="glass" style={{ borderRadius: '20px', padding: '24px' }}>
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ef5560"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"></path>
            </svg>
            <h3 style={{ margin: '14px 0 6px', fontFamily: 'Saira, sans-serif', fontSize: '20px', fontWeight: '700' }}>
              Real people
            </h3>
            <p style={{ margin: '0', color: '#c2bbbc', fontSize: '15px' }}>
              An agent confirms by phone or WhatsApp before anything is booked.
            </p>
          </div>
        </div>
      </section>
      <section style={{ position: 'relative', maxWidth: '1200px', margin: '0 auto', padding: '80px 24px 0' }}>
        <div
          className="glass-red"
          style={{
            borderRadius: '28px',
            padding: '40px',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '36px',
            alignItems: 'center',
          }}
        >
          <div style={{ flex: '1 1 340px', minWidth: '0' }}>
            <span
              style={{
                fontSize: '12px',
                fontWeight: '600',
                letterSpacing: '.08em',
                textTransform: 'uppercase',
                color: '#ffc3c7',
              }}
            >
              Custom tour
            </span>{' '}
            <h2
              style={{
                margin: '8px 0 10px',
                fontFamily: 'Saira, sans-serif',
                fontWeight: '800',
                fontStyle: 'italic',
                fontSize: '38px',
                lineHeight: '1.08',
                textTransform: 'uppercase',
              }}
            >
              Can't find your trip?
            </h2>
            <p style={{ margin: '0 0 22px', color: '#eadfe0' }}>
              Tell us where you want to go and we'll build it with you.
            </p>{' '}
            <Link
              href="/contact"
              style={{
                display: 'inline-block',
                padding: '14px 22px',
                borderRadius: '14px',
                background: '#fff',
                color: '#1a1112',
                fontWeight: '600',
              }}
            >
              Request a custom tour
            </Link>
          </div>
          <ol
            style={{
              flex: '1 1 440px',
              minWidth: '0',
              margin: '0',
              padding: '0',
              listStyle: 'none',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            <li
              className="glass"
              style={{
                borderRadius: '16px',
                padding: '16px 18px',
                display: 'flex',
                gap: '16px',
                alignItems: 'flex-start',
              }}
            >
              <span
                style={{
                  fontFamily: 'Saira, sans-serif',
                  fontWeight: '800',
                  fontSize: '24px',
                  color: '#ef5560',
                  lineHeight: '1',
                }}
              >
                01
              </span>
              <span>
                <b style={{ display: 'block' }}>Tell us where</b>
                <span style={{ color: '#c9c1c2', fontSize: '15px' }}>
                  One country or several, with dates and budget.
                </span>
              </span>
            </li>
            <li
              className="glass"
              style={{
                borderRadius: '16px',
                padding: '16px 18px',
                display: 'flex',
                gap: '16px',
                alignItems: 'flex-start',
              }}
            >
              <span
                style={{
                  fontFamily: 'Saira, sans-serif',
                  fontWeight: '800',
                  fontSize: '24px',
                  color: '#ef5560',
                  lineHeight: '1',
                }}
              >
                02
              </span>
              <span>
                <b style={{ display: 'block' }}>An agent calls you</b>
                <span style={{ color: '#c9c1c2', fontSize: '15px' }}>
                  We shape the itinerary, flights and hotels together.
                </span>
              </span>
            </li>
            <li
              className="glass"
              style={{
                borderRadius: '16px',
                padding: '16px 18px',
                display: 'flex',
                gap: '16px',
                alignItems: 'flex-start',
              }}
            >
              <span
                style={{
                  fontFamily: 'Saira, sans-serif',
                  fontWeight: '800',
                  fontSize: '24px',
                  color: '#ef5560',
                  lineHeight: '1',
                }}
              >
                03
              </span>
              <span>
                <b style={{ display: 'block' }}>Approve your quote</b>
                <span style={{ color: '#c9c1c2', fontSize: '15px' }}>
                  Nothing is booked or charged until you say yes.
                </span>
              </span>
            </li>
          </ol>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
