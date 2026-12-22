import './globals.css';

export const metadata = {
  title: { default: 'Air Confidence BD', template: 'Air Confidence BD — %s' },
  description: 'Visas, flights, hotels and tours from Dhaka — handled by one team.',
  icons: { icon: '/images/logo-mark.png' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Saira:ital,wght@0,500;0,600;0,700;0,800;1,700;1,800&family=Inter:wght@400;500;600;700&family=Hind+Siliguri:wght@500;600;700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
