import type { Metadata } from 'next';
import { Pixelify_Sans, Geist, Geist_Mono } from 'next/font/google';
import Header from '@/components/shared/Header';
import Footer from '@/components/shared/Footer';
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
  title: 'LAJE',
  description: 'Liga Acadêmica de Jogos Eletrônicos',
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
        <Header />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
