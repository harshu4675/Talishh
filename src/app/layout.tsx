import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://talishh.com'),
  title: {
    default: 'Talishh - Digital Product Studio',
    template: '%s | Talishh',
  },
  description: 'We build exceptional digital products that delight users and drive business results. From concept to launch, we craft experiences that matter.',
  keywords: ['digital product studio', 'product design', 'web development', 'mobile apps', 'user experience', 'UI/UX'],
  authors: [{ name: 'Talishh' }],
  creator: 'Talishh',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://talishh.com',
    siteName: 'Talishh',
    title: 'Talishh - Digital Product Studio',
    description: 'We build exceptional digital products that delight users and drive business results.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Talishh - Digital Product Studio',
    description: 'We build exceptional digital products that delight users and drive business results.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#fafafa',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          rel="icon" 
          type="image/svg+xml" 
          href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='6' fill='%232563eb'/><text x='50%25' y='50%25' dominant-baseline='central' text-anchor='middle' fill='white' font-family='system-ui' font-weight='600' font-size='16'>T</text></svg>"
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
