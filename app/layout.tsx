import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#080C14",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://arvinthsrinivas.me"),
  title: {
    default: "Arvinth Srinivasasekar — ML Engineer & Data Scientist | London",
    template: "%s | Arvinth Srinivasasekar",
  },
  description:
    "ML engineer specialising in transformer fine-tuning, production ML systems, and explainable AI. MSc Data Science, King's College London. UK-based, no sponsorship required from September 2026.",
  keywords: [
    "ML engineer London",
    "data scientist London",
    "transformer fine-tuning",
    "production ML",
    "explainable AI",
    "SHAP",
    "PyTorch",
    "HuggingFace",
    "XGBoost",
    "FastAPI",
    "NLP engineer",
    "AI engineer",
    "King's College London",
  ],
  authors: [{ name: "Arvinth Srinivasasekar", url: "https://arvinthsrinivas.me" }],
  creator: "Arvinth Srinivasasekar",
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://arvinthsrinivas.me",
    siteName: "Arvinth Srinivasasekar",
    title: "Arvinth Srinivasasekar — ML Engineer | London",
    description:
      "ML engineer: transformer fine-tuning, production ML, explainable AI. Built and shipped 3 ML systems while completing MSc at King's College London.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Arvinth Srinivasasekar — ML Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arvinth Srinivasasekar — ML Engineer | London",
    description:
      "ML engineer: transformer fine-tuning, production ML, explainable AI. MSc Data Science, King's College London.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://arvinthsrinivas.me",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Arvinth Srinivasasekar",
              url: "https://arvinthsrinivas.me",
              jobTitle: "ML Engineer & Data Scientist",
              alumniOf: [
                {
                  "@type": "CollegeOrUniversity",
                  name: "King's College London",
                  description: "MSc Data Science, 2025-2026",
                },
                {
                  "@type": "CollegeOrUniversity",
                  name: "VIT Vellore",
                  description: "B.Tech CSE (IoT), 2021-2025",
                },
              ],
              knowsAbout: [
                "Machine Learning",
                "NLP",
                "Transformer Models",
                "Explainable AI",
                "Production ML Systems",
                "Python",
                "PyTorch",
                "HuggingFace",
                "XGBoost",
                "FastAPI",
              ],
              sameAs: [
                "https://www.linkedin.com/in/arvinthsrinivas",
                "https://github.com/Arvinth16",
              ],
              address: {
                "@type": "PostalAddress",
                addressLocality: "London",
                addressCountry: "GB",
              },
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
