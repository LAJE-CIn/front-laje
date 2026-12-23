import type { Metadata } from 'next';
import Script from 'next/script';
import { Pixelify_Sans, Geist, Geist_Mono } from 'next/font/google';
import Header from '@/components/shared/Header';
import Footer from '@/components/shared/Footer';
import { pageMetadata, siteDescription, siteUrl } from '@/lib/seo';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin']
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin']
});

const pixelify = Pixelify_Sans({
  subsets: ['latin'],
  variable: '--font-pixelify'
});

export const metadata: Metadata = {
  ...pageMetadata('/', 'LAJE', siteDescription),
  metadataBase: new URL(siteUrl),
  title: { default: 'LAJE', template: '%s | LAJE' },
  verification: { google: 'v74ApVupnPXFQzxB3tr6KWRO4p4QRx2Oq6eYpI_lYG8' },
  icons: { icon: { url: '/icon.png', sizes: '400x375', type: 'image/png' } }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt"
      className={`${geistSans.variable} ${geistMono.variable} ${pixelify.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col">
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-WNG9ZQQ9');`}
        </Script>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WNG9ZQQ9"
            title="Google Tag Manager"
            hidden
          />
        </noscript>
        <Header />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
