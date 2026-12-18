import type { Metadata } from "next";
import { Geist_Mono, Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://anton-kravchenko.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Hire a Software Engineer | Anton Kravchenko",
  description:
    "Hire Anton Kravchenko (Антон Кравченко) — Software Engineer & Computer Science student at Adam Mickiewicz University in Poznań. Creator of Booknext on the Apple App Store, AMPPZ 2025 #1 UAM / Top 2 Poznań finalist, and NASA Space Apps 5th Place winner.",
  keywords: [
    "Anton Kravchenko",
    "Антон Кравченко",
    "Hire Software Engineer Poland",
    "Software Engineer Poznań",
    "Adam Mickiewicz University Computer Science",
    "Booknext Apple App Store",
    "booknext.anton-kravchenko.com",
    "AMPPZ 2025",
    "NASA Space Apps NASA-ACEs",
  ],
  authors: [{ name: "Anton Kravchenko", url: siteUrl }],
  creator: "Anton Kravchenko",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Anton Kravchenko",
    title: "Hire a Software Engineer | Anton Kravchenko",
    description:
      "Stack-agnostic Software Engineer shipping products end to end. Creator of Booknext (Apple App Store), AMPPZ 2025 #1 UAM / Top 2 Poznań, NASA Space Apps 5th Place.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Anton Kravchenko — Software Engineer, Creator of Booknext",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hire a Software Engineer | Anton Kravchenko",
    description:
      "Software Engineer & Computer Science student at Adam Mickiewicz University. Creator of Booknext (Apple App Store).",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Anton Kravchenko",
      alternateName: "Антон Кравченко",
      jobTitle: "Software Engineer",
      url: siteUrl,
      email: "mailto:antkra3@st.amu.edu.pl",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Poznań",
        addressCountry: "PL",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Adam Mickiewicz University, Poznań",
        url: "https://amu.edu.pl/en",
      },
      knowsLanguage: ["English", "Polish", "Russian", "Ukrainian"],
      sameAs: [
        siteUrl,
        "https://github.com/kravchenko-anton",
        "https://www.linkedin.com/in/anton-kravchenko-/",
        "https://t.me/AntonKravchenko10",
        "https://booknext.anton-kravchenko.com/",
        "https://apps.apple.com/us/app/booknext-book-reader-more/id6837672126",
      ],
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://booknext.anton-kravchenko.com/#app",
      name: "Booknext: Book Reader & More",
      applicationCategory: "BookApplication",
      operatingSystem: "iOS",
      url: "https://booknext.anton-kravchenko.com/",
      downloadUrl:
        "https://apps.apple.com/us/app/booknext-book-reader-more/id6837672126",
      author: { "@id": `${siteUrl}/#person` },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
