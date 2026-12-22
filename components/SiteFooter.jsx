import Link from 'next/link';

export default function SiteFooter() {
  return (
    <footer
      style={{
        position: 'relative',
        marginTop: '96px',
        borderTop: '1px solid rgba(255,255,255,0.1)',
        background: 'rgba(0,0,0,0.45)',
      }}
    >
      <div
        className="wrap"
        style={{ paddingTop: '56px', paddingBottom: '28px', display: 'flex', flexWrap: 'wrap', gap: '40px' }}
      >
        <div style={{ flex: '2 1 280px', minWidth: '0' }}>
          <img
            src="/images/logo-full.png"
            alt="Air Confidence BD — Visas, Flights, Hotels, Tours"
            style={{ width: '240px', maxWidth: '100%', height: 'auto' }}
          />{' '}
          <p style={{ margin: '16px 0 0', maxWidth: '320px', color: '#b9b2b3', fontSize: '14px' }}>
            Visas, air tickets, hotels and tours from Dhaka — handled by one team.
          </p>
        </div>
        <div style={{ flex: '1 1 150px' }}>
          <h2
            style={{
              margin: '0 0 12px',
              fontSize: '13px',
              letterSpacing: '.08em',
              textTransform: 'uppercase',
              color: '#a9a2a3',
            }}
          >
            Services
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '15px' }}>
            <Link href="/flights">Flights</Link>
            <Link href="/hotels">Hotels</Link>
            <Link href="/visas">Visas</Link>
            <Link href="/tours">Tours</Link>
            <Link href="/packages">Packages</Link>
            <Link href="/offers">Offers</Link>
          </div>
        </div>
        <div style={{ flex: '1 1 150px' }}>
          <h2
            style={{
              margin: '0 0 12px',
              fontSize: '13px',
              letterSpacing: '.08em',
              textTransform: 'uppercase',
              color: '#a9a2a3',
            }}
          >
            Company
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '15px' }}>
            <Link href="/about">About us</Link>
            <Link href="/teams">Our team</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/feedback">Feedback</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
        <div style={{ flex: '1 1 220px' }}>
          <h2
            style={{
              margin: '0 0 12px',
              fontSize: '13px',
              letterSpacing: '.08em',
              textTransform: 'uppercase',
              color: '#a9a2a3',
            }}
          >
            Get in touch
          </h2>
          <p style={{ margin: '0', fontSize: '15px', color: '#d6cfd0', whiteSpace: 'pre-line' }}>
            {'[OFFICE ADDRESS], Dhaka\n[PHONE] · [WHATSAPP]\n[EMAIL]'}
          </p>
        </div>
      </div>
      <div
        className="wrap"
        style={{
          paddingTop: '18px',
          paddingBottom: '30px',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: '12px',
          fontSize: '13px',
          color: '#9d9697',
        }}
      >
        <span>© 2026 Air Confidence BD. Travel with confidence.</span>
        <span>Terms · Privacy · Refund policy</span>
      </div>
    </footer>
  );
}
