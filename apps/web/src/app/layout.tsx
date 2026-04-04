import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import CookieBanner from "@/components/CookieBanner";
import Footer from "@/components/Footer";
import NavBar from "@/components/NavBar";

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap'
})


export const metadata: Metadata = {
  title: "BeatWave - Descubra, Explore e Compartilhe Reviews de Álbuns",
  description: "Descubra os melhores álbuns, compartilhe suas reviews e avaliações de álbuns. Explore tracklists personalizadas.",
  keywords: "música, álbuns, reviews, avaliações musicais, tracklist, spotify, descoberta musical, BeatWave, classificação musical, comunidade musical",
  authors: [{ name: "BeatWave Team" }],
  creator: "BeatWave",
  publisher: "BeatWave",
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon.ico", sizes: "any" }
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }
    ],
    other: [
      {
        rel: "android-chrome-192x192",
        url: "/android-chrome-192x192.png",
        sizes: "192x192"
      },
      {
        rel: "android-chrome-512x512",
        url: "/android-chrome-512x512.png",
        sizes: "512x512"
      }
    ]
  },
  openGraph: {
    title: "BeatWave - Plataforma de Reviews de Álbuns",
    description: "Descubra, explore e compartilhe as melhores reviews de álbuns. Sua comunidade musical definitiva para descoberta e avaliação musical.",
    url: "https://beatwave.com",
    siteName: "BeatWave",
    images: [
      {
        url: "https://beatwave-bucket.alessandrordgs.com.br/beatWave.png",
        width: 1200,
        height: 630,
        alt: "BeatWave - Plataforma de Reviews Musicais"
      }
    ],
    locale: "pt-BR",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "BeatWave - Reviews de Álbuns",
    description: "Descubra e compartilhe reviews de álbuns na melhor plataforma musical brasileira.",
    images: ["https://beatwave-bucket.alessandrordgs.com.br/beatWave.png"],
    creator: "@beatwave"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: "music",
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className={`${bricolage.variable} antialiased`} lang="pt-BR">
      <body
        className={`${bricolage.variable} antialiased bg-[var(--bg-page)] min-h-screen`}
      >
        <Providers>
          <div className="min-h-screen relative">
            <div className="fixed top-[15%] right-[8%] w-8 h-8 border-2 border-[var(--border-strong)] opacity-[0.12] rotate-12 z-0"></div>
            <div className="fixed bottom-[20%] left-[6%] w-5 h-5 border-2 border-[var(--border-accent)] opacity-[0.10] -rotate-6 z-0"></div>

            <div className="relative z-10 flex min-h-screen flex-col md:px-24 px-6 pt-8 pb-8">
              <NavBar />
              <main className="mt-8 flex-1">
                {children}
              </main>
              <Footer />
            </div>
            <CookieBanner />
          </div>
        </Providers>
      </body>
    </html>
  );
}
