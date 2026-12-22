'use client';

import { Fragment } from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export default function OffersPage() {
  const v = {};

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
          src="/images/maldives-aerial.jpg"
          alt="Maldives overwater villas from above"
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
            {' / Offers'}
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
            Offers
          </h1>
          <p
            className="fu d2"
            style={{ margin: '14px 0 0', maxWidth: '620px', fontSize: 'clamp(16px, 1.6vw, 19px)', color: '#e6dcdd' }}
          >
            Seasonal deals on honeymoons, combo visas and group fares.
          </p>
        </div>
      </section>
      <section className="wrap" style={{ paddingTop: '48px' }}>
        <Link
          href="/offer"
          className="card"
          style={{
            position: 'relative',
            display: 'block',
            borderRadius: '30px',
            overflow: 'hidden',
            minHeight: '440px',
            color: '#fff',
          }}
        >
          <img
            className="zoomable"
            src="/images/maldives.jpg"
            alt="Maldives villas at sunset"
            style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', objectFit: 'cover' }}
          />{' '}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: '0',
              background:
                'linear-gradient(90deg, rgba(11,11,13,0.92) 0%, rgba(11,11,13,0.55) 50%, rgba(11,11,13,0.1) 100%)',
            }}
          ></div>
          <div style={{ position: 'relative', padding: 'clamp(24px, 5vw, 56px)', maxWidth: '620px' }}>
            <span
              className="glass-red pulse"
              style={{
                display: 'inline-block',
                padding: '7px 14px',
                borderRadius: '999px',
                fontSize: '12px',
                fontWeight: '700',
                letterSpacing: '.08em',
                textTransform: 'uppercase',
              }}
            >
              Featured · Book 1, get 1
            </span>{' '}
            <h2
              style={{
                margin: '16px 0 10px',
                fontFamily: 'Saira, sans-serif',
                fontStyle: 'italic',
                fontWeight: '800',
                fontSize: 'clamp(34px, 4.6vw, 56px)',
                lineHeight: '1.02',
                textTransform: 'uppercase',
              }}
            >
              Maldives double honeymoon
            </h2>
            <p style={{ margin: '0 0 22px', color: '#e6dcdd', fontSize: '18px' }}>
              Book a Maldives resort honeymoon and get a free night at a Bangladesh hill or lake resort.
            </p>{' '}
            <span className="btn">
              {'See the offer '}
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
      <section className="wrap" style={{ paddingTop: '40px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          <Link
            href="/visas"
            className="glass card"
            style={{ borderRadius: '24px', overflow: 'hidden', color: '#fff' }}
          >
            <div style={{ overflow: 'hidden', aspectRatio: '16 / 10' }}>
              <img
                className="zoomable"
                src="/images/wat-arun-portrait.jpg"
                alt="Wat Arun"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
            <div style={{ padding: '20px' }}>
              <span
                style={{
                  fontSize: '12px',
                  fontWeight: '700',
                  color: '#f2a3a8',
                  textTransform: 'uppercase',
                  letterSpacing: '.08em',
                }}
              >
                Combo visa
              </span>
              <h3 style={{ margin: '4px 0', fontFamily: 'Saira, sans-serif', fontSize: '22px' }}>
                Thailand · Singapore · Malaysia
              </h3>
              <p style={{ margin: '0 0 12px', color: '#b9b2b3' }}>Three tourist visas, one application.</p>
              <b style={{ fontFamily: 'Saira, sans-serif', fontSize: '20px' }}>৳ [PRICE]</b>
            </div>
          </Link>{' '}
          <Link
            href="/flights"
            className="glass card"
            style={{ borderRadius: '24px', overflow: 'hidden', color: '#fff' }}
          >
            <div style={{ overflow: 'hidden', aspectRatio: '16 / 10' }}>
              <img
                className="zoomable"
                src="/images/singapore-marina-bay.jpg"
                alt="Singapore at night"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
            <div style={{ padding: '20px' }}>
              <span
                style={{
                  fontSize: '12px',
                  fontWeight: '700',
                  color: '#f2a3a8',
                  textTransform: 'uppercase',
                  letterSpacing: '.08em',
                }}
              >
                Air tickets
              </span>
              <h3 style={{ margin: '4px 0', fontFamily: 'Saira, sans-serif', fontSize: '22px' }}>
                Group &amp; family fares
              </h3>
              <p style={{ margin: '0 0 12px', color: '#b9b2b3' }}>Compared across airlines for 6+ travellers.</p>
              <b style={{ fontFamily: 'Saira, sans-serif', fontSize: '20px' }}>Ask for a quote</b>
            </div>
          </Link>{' '}
          <Link
            href="/tours"
            className="glass card"
            style={{ borderRadius: '24px', overflow: 'hidden', color: '#fff' }}
          >
            <div style={{ overflow: 'hidden', aspectRatio: '16 / 10' }}>
              <img
                className="zoomable"
                src="/images/nepal.jpg"
                alt="Nepal Himalaya"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
            <div style={{ padding: '20px' }}>
              <span
                style={{
                  fontSize: '12px',
                  fontWeight: '700',
                  color: '#f2a3a8',
                  textTransform: 'uppercase',
                  letterSpacing: '.08em',
                }}
              >
                Early bird
              </span>
              <h3 style={{ margin: '4px 0', fontFamily: 'Saira, sans-serif', fontSize: '22px' }}>
                Nepal spring departures
              </h3>
              <p style={{ margin: '0 0 12px', color: '#b9b2b3' }}>[OFFER DETAIL]</p>
              <b style={{ fontFamily: 'Saira, sans-serif', fontSize: '20px' }}>৳ [PRICE]</b>
            </div>
          </Link>
        </div>
        <p style={{ margin: '18px 0 0', color: '#a9a2a3', fontSize: '14px' }}>
          Offers are valid until [END DATE] or while seats and rooms last.
        </p>
      </section>
      <SiteFooter />
    </div>
  );
}
