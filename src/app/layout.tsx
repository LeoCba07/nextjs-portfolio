import type { Metadata } from "next";
import localFont from "next/font/local";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, LOCATION, SITE_URL } from "@/lib/constants";

const geistSans = localFont({
  src: "../../public/escenas/a/font.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "../../public/escenas/a/mono.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const title = "Leandro Trabucco | Full-stack Developer & QA Specialist";
const description = `I’m Leo, a full-stack developer and QA specialist at Communities.Tech. I co-founded JLRT Software in ${LOCATION.country}, where we build tools for local repair shops and stores.`;
const shareImage = {
  url: "/images/og-image.png?v=office-1",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "Leandro Trabucco’s portfolio with a miniature of his office, desk and bookcase.",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  keywords: [
    "QA Specialist",
    "Full Stack Developer",
    "JLRT Software",
    "Playwright",
    "Argentina",
    "React",
    "Next.js",
    "TypeScript",
    "Rails",
    "React Native",
    "Leandro Trabucco",
  ],
  authors: [{ name: "Leandro Trabucco", url: SITE_URL }],
  creator: "Leandro Trabucco",
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/",
      "es-AR": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["es_AR"],
    url: SITE_URL,
    siteName: "Leandro Trabucco",
    title,
    description,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [{ url: shareImage.url, alt: shareImage.alt }],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Leandro Trabucco",
  url: SITE_URL,
  image: `${SITE_URL}/images/profile.jpeg`,
  jobTitle: "Full-stack Developer & QA Specialist",
  worksFor: [
    { "@type": "Organization", name: "Communities.Tech" },
    { "@type": "Organization", name: "JLRT Software", url: "https://jlrt-software.com.ar" },
  ],
  email: `mailto:${EMAIL}`,
  sameAs: [GITHUB_URL, LINKEDIN_URL],
  address: {
    "@type": "PostalAddress",
    addressLocality: LOCATION.city,
    addressRegion: LOCATION.region,
    addressCountry: LOCATION.countryCode,
  },
  knowsLanguage: ["en", "es", "ja", "pt"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
      <GoogleAnalytics gaId="G-NE9NYJDJWZ" />
    </html>
  );
}
