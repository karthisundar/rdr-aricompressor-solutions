import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppFloat } from '@/components/common/WhatsAppButton';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import { ThemeToggle } from '@/components/theme/ThemeToggle';
import { JsonLd } from '@/components/common/JsonLd';
import { buildMetadata } from '@/lib/metadata';
import {
  organizationSchema,
  localBusinessSchema,
  websiteSchema,
} from '@/lib/structured-data';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://rdrairsolutions.com'),
  ...buildMetadata({ path: '/' }),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="font-sans">
        <ThemeProvider>
          <JsonLd id="schema-organization" data={organizationSchema()} />
          <JsonLd id="schema-localbusiness" data={localBusinessSchema()} />
          <JsonLd id="schema-website" data={websiteSchema()} />
          <Header />
          <ThemeToggle />
          <main id="main-content">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </ThemeProvider>
      </body>
    </html>
  );
}
