'use client';

import { Fragment } from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export default function AboutPage() {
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
      <SiteHeader active="About" />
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
          src="/images/singapore-gardens.jpg"
          alt="Singapore skyline at sunset"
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
            {' / About'}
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
            About us
          </h1>
          <p
            className="fu d2"
            style={{ margin: '14px 0 0', maxWidth: '620px', fontSize: 'clamp(16px, 1.6vw, 19px)', color: '#e6dcdd' }}
          >
            A Dhaka travel team for visas, air tickets, hotels and tours — so your whole trip runs through one desk.
          </p>
        </div>
      </section>
      <section className="wrap" style={{ paddingTop: '56px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', alignItems: 'center' }}>
          <div style={{ flex: '1 1 420px', minWidth: '0' }}>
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
                Our story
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
                Travel with confidence
              </h2>
            </div>
            <p style={{ margin: '16px 0 0', color: '#cfc8c9', fontSize: '17px' }}>
              [COMPANY STORY — when Air Confidence BD started, who founded it and why.]
            </p>
            <p style={{ margin: '14px 0 0', color: '#cfc8c9', fontSize: '17px' }}>
              Planning a trip abroad from Bangladesh usually means a visa agent, a ticketing agent and a hotel site —
              three sets of documents and three sets of fees. We put all of it at one desk, with one person who knows
              your file from start to finish.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '24px' }}>
              <Link href="/teams" className="btn">
                {'Meet the team '}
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
              <Link href="/contact" className="btn-ghost">
                Visit our office
              </Link>
            </div>
          </div>
          <div
            style={{
              flex: '1 1 420px',
              minWidth: '0',
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '12px',
            }}
          >
            <img
              src="/images/maldives-aerial.jpg"
              alt="Maldives resort from above"
              style={{
                gridRow: 'span 2',
                width: '100%',
                height: '100%',
                minHeight: '340px',
                objectFit: 'cover',
                borderRadius: '22px',
              }}
            />{' '}
            <img
              src="/images/bangkok-wat-arun.jpg"
              alt="Wat Arun, Bangkok"
              style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', borderRadius: '22px' }}
            />{' '}
            <img
              src="/images/nepal.jpg"
              alt="Himalayan stupa, Nepal"
              style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', borderRadius: '22px' }}
            />
          </div>
        </div>
      </section>
      <section className="wrap" style={{ paddingTop: '80px' }}>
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
            Services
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
            What we do
          </h2>
          <p style={{ margin: '8px 0 0', color: '#b9b2b3' }}>Four services, one team.</p>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '18px',
            marginTop: '26px',
          }}
        >
          <Link href="/visas" className="glass card" style={{ borderRadius: '22px', padding: '26px', color: '#fff' }}>
            <b style={{ fontFamily: 'Saira, sans-serif', fontSize: '40px', color: '#ef5560' }}>01</b>
            <h3 style={{ margin: '6px 0', fontFamily: 'Saira, sans-serif', fontSize: '22px' }}>Visa processing</h3>
            <p style={{ margin: '0', color: '#b9b2b3', fontSize: '15px' }}>
              Files prepared and checked by a visa officer before submission.
            </p>
          </Link>{' '}
          <Link href="/flights" className="glass card" style={{ borderRadius: '22px', padding: '26px', color: '#fff' }}>
            <b style={{ fontFamily: 'Saira, sans-serif', fontSize: '40px', color: '#ef5560' }}>02</b>
            <h3 style={{ margin: '6px 0', fontFamily: 'Saira, sans-serif', fontSize: '22px' }}>Air tickets</h3>
            <p style={{ margin: '0', color: '#b9b2b3', fontSize: '15px' }}>
              Fares compared across airlines, with date changes handled for you.
            </p>
          </Link>{' '}
          <Link href="/hotels" className="glass card" style={{ borderRadius: '22px', padding: '26px', color: '#fff' }}>
            <b style={{ fontFamily: 'Saira, sans-serif', fontSize: '40px', color: '#ef5560' }}>03</b>
            <h3 style={{ margin: '6px 0', fontFamily: 'Saira, sans-serif', fontSize: '22px' }}>Hotels &amp; resorts</h3>
            <p style={{ margin: '0', color: '#b9b2b3', fontSize: '15px' }}>
              From city hotels to island villas, booked with confirmed vouchers.
            </p>
          </Link>{' '}
          <Link href="/tours" className="glass card" style={{ borderRadius: '22px', padding: '26px', color: '#fff' }}>
            <b style={{ fontFamily: 'Saira, sans-serif', fontSize: '40px', color: '#ef5560' }}>04</b>
            <h3 style={{ margin: '6px 0', fontFamily: 'Saira, sans-serif', fontSize: '22px' }}>Tours &amp; packages</h3>
            <p style={{ margin: '0', color: '#b9b2b3', fontSize: '15px' }}>
              Ready-made and custom itineraries for families, couples and groups.
            </p>
          </Link>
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
            gap: '32px',
          }}
        >
          <div style={{ flex: '1 1 300px' }}>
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
                Values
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
                What we stand for
              </h2>
            </div>
          </div>
          <div
            style={{
              flex: '2 1 480px',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '14px',
            }}
          >
            <div className="glass" style={{ borderRadius: '16px', padding: '18px' }}>
              <b style={{ display: 'block', fontSize: '17px' }}>Clear pricing</b>
              <span style={{ color: '#d9cfd0', fontSize: '15px' }}>Every fee shown before you pay.</span>
            </div>
            <div className="glass" style={{ borderRadius: '16px', padding: '18px' }}>
              <b style={{ display: 'block', fontSize: '17px' }}>Checked files</b>
              <span style={{ color: '#d9cfd0', fontSize: '15px' }}>No document goes in unreviewed.</span>
            </div>
            <div className="glass" style={{ borderRadius: '16px', padding: '18px' }}>
              <b style={{ display: 'block', fontSize: '17px' }}>One contact</b>
              <span style={{ color: '#d9cfd0', fontSize: '15px' }}>The same agent from quote to return.</span>
            </div>
            <div className="glass" style={{ borderRadius: '16px', padding: '18px' }}>
              <b style={{ display: 'block', fontSize: '17px' }}>Honest advice</b>
              <span style={{ color: '#d9cfd0', fontSize: '15px' }}>We tell you if a plan won't work.</span>
            </div>
          </div>
        </div>
      </section>
      <section className="wrap" style={{ paddingTop: '80px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
          <div className="glass" style={{ borderRadius: '20px', padding: '24px', textAlign: 'center' }}>
            <b style={{ display: 'block', fontFamily: 'Saira, sans-serif', fontSize: '40px' }}>[X]+</b>
            <span style={{ color: '#b9b2b3' }}>Years in travel</span>
          </div>
          <div className="glass" style={{ borderRadius: '20px', padding: '24px', textAlign: 'center' }}>
            <b style={{ display: 'block', fontFamily: 'Saira, sans-serif', fontSize: '40px' }}>[X]+</b>
            <span style={{ color: '#b9b2b3' }}>Visas processed</span>
          </div>
          <div className="glass" style={{ borderRadius: '20px', padding: '24px', textAlign: 'center' }}>
            <b style={{ display: 'block', fontFamily: 'Saira, sans-serif', fontSize: '40px' }}>[X]+</b>
            <span style={{ color: '#b9b2b3' }}>Destinations</span>
          </div>
          <div className="glass" style={{ borderRadius: '20px', padding: '24px', textAlign: 'center' }}>
            <b style={{ display: 'block', fontFamily: 'Saira, sans-serif', fontSize: '40px' }}>[X]+</b>
            <span style={{ color: '#b9b2b3' }}>Happy travellers</span>
          </div>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
