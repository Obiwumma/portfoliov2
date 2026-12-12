import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { MotionProvider } from "./components/ui/MotionProvider";
import { SITE_URL } from "./data/content";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const title = "Pascal Obiwumma — Full-Stack Developer";
const description =
  "Pascal Obiwumma is a full-stack developer in Abuja, Nigeria, building software that solves real problems with Next.js, TypeScript, Node.js and PostgreSQL.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  applicationName: "Pascal Obiwumma",
  authors: [{ name: "Pascal Obiwumma", url: SITE_URL }],
  keywords: [
    "Pascal Obiwumma",
    "full-stack developer",
    "web developer Nigeria",
    "Next.js developer",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Abuja",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Pascal Obiwumma",
    title,
    description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@Pascal_FTM",
  },
  verification: {
    google: "lpOBuY2bxTZWrg5xWRmy9bBLXEZ6X0MD_HP6RZ32UM8",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0C10",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${geist.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-background text-on-surface antialiased min-h-screen flex flex-col relative overflow-x-hidden">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-100 font-label-caps text-label-caps bg-primary-fixed-dim text-on-primary px-4 py-3 rounded"
        >
          Skip to content
        </a>
        {/* Background grid, isolated to its own layer */}
        <div className="fixed inset-0 z-0 bg-cyber-grid pointer-events-none" aria-hidden />

        <MotionProvider>
          <Header />
          <main id="main" className="grow relative z-10">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
