'use client';

import { Fragment } from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export default function TeamsPage() {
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
      <SiteHeader active="Teams" />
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
          src="/images/kuala-lumpur.jpg"
          alt="Kuala Lumpur skyline"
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
            {' / Teams'}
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
            Our team
          </h1>
          <p
            className="fu d2"
            style={{ margin: '14px 0 0', maxWidth: '620px', fontSize: 'clamp(16px, 1.6vw, 19px)', color: '#e6dcdd' }}
          >
            The people who prepare your files, book your seats and answer your calls.
          </p>
        </div>
      </section>
      <section className="wrap" style={{ paddingTop: '56px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
          <article
            className="glass card"
            style={{ borderRadius: '24px', padding: '26px', display: 'flex', flexDirection: 'column', gap: '12px' }}
          >
            <div
              data-picture-slot=""
              style={{
                width: '96px',
                height: '96px',
                borderRadius: '50%',
                background: 'rgba(226,67,79,0.22)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'Saira, sans-serif',
                fontWeight: '800',
                fontSize: '28px',
                color: '#ffd9dc',
              }}
            >
              MD
            </div>
            <div>
              <b style={{ display: 'block', fontSize: '19px' }}>[NAME]</b>
              <span style={{ color: '#f2a3a8', fontWeight: '600', fontSize: '14px' }}>Managing Director</span>
            </div>
            <p style={{ margin: '0', color: '#b9b2b3', fontSize: '15px' }}>
              Leads partnerships and the overall travel desk.
            </p>
            <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
              <Link
                href="/contact"
                className="btn-ghost"
                style={{ minHeight: '40px', padding: '0 14px', fontSize: '14px' }}
              >
                Contact
              </Link>
            </div>
          </article>
          <article
            className="glass card"
            style={{ borderRadius: '24px', padding: '26px', display: 'flex', flexDirection: 'column', gap: '12px' }}
          >
            <div
              data-picture-slot=""
              style={{
                width: '96px',
                height: '96px',
                borderRadius: '50%',
                background: 'rgba(226,67,79,0.22)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'Saira, sans-serif',
                fontWeight: '800',
                fontSize: '28px',
                color: '#ffd9dc',
              }}
            >
              VO
            </div>
            <div>
              <b style={{ display: 'block', fontSize: '19px' }}>[NAME]</b>
              <span style={{ color: '#f2a3a8', fontWeight: '600', fontSize: '14px' }}>Head of Visa Processing</span>
            </div>
            <p style={{ margin: '0', color: '#b9b2b3', fontSize: '15px' }}>
              Reviews every visa file before submission.
            </p>
            <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
              <Link
                href="/contact"
                className="btn-ghost"
                style={{ minHeight: '40px', padding: '0 14px', fontSize: '14px' }}
              >
                Contact
              </Link>
            </div>
          </article>
          <article
            className="glass card"
            style={{ borderRadius: '24px', padding: '26px', display: 'flex', flexDirection: 'column', gap: '12px' }}
          >
            <div
              data-picture-slot=""
              style={{
                width: '96px',
                height: '96px',
                borderRadius: '50%',
                background: 'rgba(226,67,79,0.22)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'Saira, sans-serif',
                fontWeight: '800',
                fontSize: '28px',
                color: '#ffd9dc',
              }}
            >
              TL
            </div>
            <div>
              <b style={{ display: 'block', fontSize: '19px' }}>[NAME]</b>
              <span style={{ color: '#f2a3a8', fontWeight: '600', fontSize: '14px' }}>Ticketing Lead</span>
            </div>
            <p style={{ margin: '0', color: '#b9b2b3', fontSize: '15px' }}>
              Compares fares and handles changes and refunds.
            </p>
            <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
              <Link
                href="/contact"
                className="btn-ghost"
                style={{ minHeight: '40px', padding: '0 14px', fontSize: '14px' }}
              >
                Contact
              </Link>
            </div>
          </article>
          <article
            className="glass card"
            style={{ borderRadius: '24px', padding: '26px', display: 'flex', flexDirection: 'column', gap: '12px' }}
          >
            <div
              data-picture-slot=""
              style={{
                width: '96px',
                height: '96px',
                borderRadius: '50%',
                background: 'rgba(226,67,79,0.22)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'Saira, sans-serif',
                fontWeight: '800',
                fontSize: '28px',
                color: '#ffd9dc',
              }}
            >
              TC
            </div>
            <div>
              <b style={{ display: 'block', fontSize: '19px' }}>[NAME]</b>
              <span style={{ color: '#f2a3a8', fontWeight: '600', fontSize: '14px' }}>Tour Consultant</span>
            </div>
            <p style={{ margin: '0', color: '#b9b2b3', fontSize: '15px' }}>
              Builds itineraries for families, couples and groups.
            </p>
            <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
              <Link
                href="/contact"
                className="btn-ghost"
                style={{ minHeight: '40px', padding: '0 14px', fontSize: '14px' }}
              >
                Contact
              </Link>
            </div>
          </article>
          <article
            className="glass card"
            style={{ borderRadius: '24px', padding: '26px', display: 'flex', flexDirection: 'column', gap: '12px' }}
          >
            <div
              data-picture-slot=""
              style={{
                width: '96px',
                height: '96px',
                borderRadius: '50%',
                background: 'rgba(226,67,79,0.22)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'Saira, sans-serif',
                fontWeight: '800',
                fontSize: '28px',
                color: '#ffd9dc',
              }}
            >
              HR
            </div>
            <div>
              <b style={{ display: 'block', fontSize: '19px' }}>[NAME]</b>
              <span style={{ color: '#f2a3a8', fontWeight: '600', fontSize: '14px' }}>Hotel &amp; Resort Desk</span>
            </div>
            <p style={{ margin: '0', color: '#b9b2b3', fontSize: '15px' }}>
              Secures rooms, upgrades and confirmed vouchers.
            </p>
            <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
              <Link
                href="/contact"
                className="btn-ghost"
                style={{ minHeight: '40px', padding: '0 14px', fontSize: '14px' }}
              >
                Contact
              </Link>
            </div>
          </article>
          <article
            className="glass card"
            style={{ borderRadius: '24px', padding: '26px', display: 'flex', flexDirection: 'column', gap: '12px' }}
          >
            <div
              data-picture-slot=""
              style={{
                width: '96px',
                height: '96px',
                borderRadius: '50%',
                background: 'rgba(226,67,79,0.22)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'Saira, sans-serif',
                fontWeight: '800',
                fontSize: '28px',
                color: '#ffd9dc',
              }}
            >
              CC
            </div>
            <div>
              <b style={{ display: 'block', fontSize: '19px' }}>[NAME]</b>
              <span style={{ color: '#f2a3a8', fontWeight: '600', fontSize: '14px' }}>Customer Care</span>
            </div>
            <p style={{ margin: '0', color: '#b9b2b3', fontSize: '15px' }}>Your first contact on phone and WhatsApp.</p>
            <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
              <Link
                href="/contact"
                className="btn-ghost"
                style={{ minHeight: '40px', padding: '0 14px', fontSize: '14px' }}
              >
                Contact
              </Link>
            </div>
          </article>
        </div>
        <p style={{ margin: '18px 0 0', color: '#a9a2a3', fontSize: '14px' }}>
          Drop a photo on each circle to add team portraits.
        </p>
      </section>
      <section className="wrap" style={{ paddingTop: '72px' }}>
        <div
          className="glass-red"
          style={{
            borderRadius: '28px',
            padding: 'clamp(24px, 4vw, 44px)',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '20px',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ flex: '1 1 380px' }}>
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
                Join the team
              </h2>
              <p style={{ margin: '8px 0 0', color: '#b9b2b3' }}>
                We are always glad to hear from visa officers, ticketing agents and tour planners.
              </p>
            </div>
          </div>{' '}
          <Link href="/contact" className="btn" style={{ background: '#fff', color: '#1a1112' }}>
            Send your CV
          </Link>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
