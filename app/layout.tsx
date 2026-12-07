import { pageAlternates } from "@/lib/page-alternates";
import type { Metadata } from "next";

import { Analytics } from "@vercel/analytics/react";
import { ThemeProvider } from "@/components/site/theme-provider";
import { CursorPattern } from "@/components/site/cursor-pattern";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { Toaster } from "@/components/ui/sonner";
import { siteData } from "@/lib/data";
import "./globals.css";

export const metadata: Metadata = {
  alternates: pageAlternates("/"),
  metadataBase: new URL(siteData.siteMeta.domain),
  title: {
    default: siteData.siteMeta.title,
    template: `%s | ${siteData.name}`,
  },
  description: siteData.siteMeta.description,
  robots: { index: true, follow: true },
  verification: {
    google: siteData.siteMeta.googleVerifications,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteData.siteMeta.domain,
    siteName: siteData.name,
    title: siteData.siteMeta.title,
    description: siteData.siteMeta.description,
  },
  twitter: {
    card: "summary_large_image",
    site: siteData.siteMeta.twitterHandle,
    title: siteData.siteMeta.title,
    description: siteData.siteMeta.description,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteData.name,
  url: siteData.siteMeta.domain,
  email: `mailto:${siteData.email}`,
  jobTitle: "Senior Frontend and Product Engineer",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kathmandu",
    addressCountry: "NP",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Tribhuvan University, Institute of Engineering",
  },
  knowsAbout: siteData.capabilityGroups.flatMap((group) => group.skills),
  sameAs: siteData.socials.map((social) => social.href),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning

    >
      <body className="min-h-screen antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <CursorPattern />
          <div className="personal-shell">
            <Navbar resumeUrl={siteData.resumeUrl} />
            <div className="reading-column">
              <main id="content">{children}</main>
              <Footer />
            </div>
          </div>
          <Toaster />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
