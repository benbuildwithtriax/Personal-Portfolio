import type { Metadata, Viewport } from "next";
import { Fraunces, Geist, JetBrains_Mono } from "next/font/google";

import { SiteNav } from "@/components/nav/SiteNav";
import { SiteFooter } from "@/components/nav/SiteFooter";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { SmoothAnchors } from "@/components/ui/SmoothAnchors";
import { Cursor } from "@/components/ui/Cursor";
import { Providers } from "@/components/ui/Providers";
import { contact, site } from "@/content/site";
import { projects } from "@/content/projects";
import { themeInitScript } from "@/lib/theme";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["opsz"],
  style: ["normal", "italic"],
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.fullName, url: site.url }],
  creator: site.fullName,
  keywords: [
    "Ben Okwulu",
    "Benjamin Okwulu",
    "software developer",
    "Nigeria",
    "retrieval-augmented generation",
    "AI agent",
    "Next.js",
    "Go",
    "Python",
    "backend engineering",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: { index: true, follow: true },
  verification: { google: "L7bu0v41SUH1umxdFQ5i8J2zNVdN5AvbpWKsXohaC3w" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0d0e10",
  colorScheme: "dark light",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      alternateName: site.fullName,
      jobTitle: "Software developer",
      url: site.url,
      email: `mailto:${contact.emails[0].address}`,
      worksFor: {
        "@type": "Organization",
        name: "Triax Technologies",
        url: "https://triax.com.ng/",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "University of Jos",
      },
      knowsAbout: [
        "Software engineering",
        "Retrieval-augmented generation",
        "Large language models",
        "Backend systems",
        "Frontend engineering",
        "API design",
      ],
      sameAs: contact.profiles.map((p) => p.href),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      author: { "@id": `${site.url}/#person` },
      inLanguage: "en",
    },
    {
      "@type": "ItemList",
      name: "Selected projects",
      itemListElement: projects.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${site.url}/work/${p.slug}`,
        name: p.title,
      })),
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${geist.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Before first paint: mark JS as available (so reveal styles never
            hide content without it) and apply a remembered light theme. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-lime focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <Providers>
          <SiteNav />
          {children}
          <SiteFooter />
          <RevealObserver />
          <SmoothAnchors />
          <Cursor />
        </Providers>
      </body>
    </html>
  );
}
