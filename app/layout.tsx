import './globals.css';
import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ContactDrawer } from '@/components/contact/ContactDrawer';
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

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-jakarta',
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
    <html
      lang="en"
      className={`dark ${inter.variable} ${jakarta.variable}`}
    >
      <body className="bg-[#0B0F14] font-sans text-[#F5F7FA]">
        <JsonLd id="schema-organization" data={organizationSchema()} />
        <JsonLd id="schema-localbusiness" data={localBusinessSchema()} />
        <JsonLd id="schema-website" data={websiteSchema()} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-md focus:bg-[#F28C28] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#0B0F14]"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        {/* Fixed right-side CONTACT US vertical tab + slide-in drawer */}
        <ContactDrawer />
      </body>
    </html>
  );
}
