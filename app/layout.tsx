import type React from "react"
import "./globals.css"
import { Inter_Tight, DM_Serif_Display, JetBrains_Mono } from "next/font/google"
import { cn } from "@/lib/utils"
import { ThemeProvider } from "@/components/theme-provider"
import Navbar from "@/components/navbar"
import ScrollReveal from "@/components/scroll-reveal"
import CoffeeCupProgress from "@/components/coffee-cup-progress"
import SocialDock from "@/components/social-dock"
import DevBadge, { IS_DEV_SITE } from "@/components/dev-badge"
import ChessboardBackdrop from "@/components/chessboard-backdrop"
import { ReadingModeProvider } from "@/components/reading-mode"
import { GameProvider } from "@/components/game-context"
import CommandPalette from "@/components/command-palette"

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-sans",
})

const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic", "normal"],
  variable: "--font-serif",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
})

export const metadata = {
  title: {
    default: "Swetha Reddy Ganta | AI Engineer",
    template: "%s | Swetha Reddy Ganta",
  },
  description:
    "Portfolio of Swetha Reddy Ganta, an AI Engineer building machine learning, agentic AI, and enterprise software products that turn research into real-world impact.",
  metadataBase: new URL("https://swethareddyganta.com"),
  openGraph: {
    title: "Swetha Reddy Ganta | AI Engineer",
    description:
      "AI Engineer building agentic AI systems, NLP products, and enterprise software with measurable business impact.",
    url: "/",
    siteName: "Swetha Reddy Ganta",
    images: [
      { url: "/images/og.jpg", width: 1200, height: 630, alt: "Swetha Reddy Ganta in Times Square, New York" },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Swetha Reddy Ganta | AI Engineer",
    description:
      "AI Engineer building agentic AI systems, NLP products, and enterprise software with measurable business impact.",
    images: ["/images/og.jpg"],
  },
  alternates: {
    canonical: "/",
  },
  // The dev deployment must never be indexed; production keeps the defaults.
  ...(IS_DEV_SITE ? { robots: { index: false, follow: false } } : {}),
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="roast" suppressHydrationWarning>
      <body className={cn("min-h-screen font-sans antialiased", interTight.variable, dmSerifDisplay.variable, jetbrainsMono.variable)}>
        <ThemeProvider
          attribute="class"
          defaultTheme="roast"
          themes={["roast", "latte"]}
          enableSystem={false}
          enableColorScheme={false}
          disableTransitionOnChange
        >
          <ReadingModeProvider>
            <GameProvider>
              {/* Page backdrop: theme background + faint chessboard with drifting pieces */}
              <ChessboardBackdrop />
              <CoffeeCupProgress />
              <ScrollReveal />
              <Navbar />
              <SocialDock />
              <DevBadge />
              <CommandPalette />
              {children}
            </GameProvider>
          </ReadingModeProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}

