import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { ThemeToggle } from "@/components/theme-toggle"

export const metadata: Metadata = {
  title: "RizzLang",
  description:
    "Where loops slay and vibes declare. A Gen Z themed toy language made with JavaScript.",
  generator: "Ayush Kumar",
  icons: {
    icon: "/logo.png", // 👈 your image in the public folder
    shortcut: "/logo.png",
    apple: "/logo.png", // optional for Apple devices
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Comic+Neue:wght@400;700&family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />

        {/* 👇 Optional extra tag for browsers that don’t use Metadata icons */}
        <link rel="icon" href="/logo.png" sizes="any" type="image/png" />
      </head>

      <body className="font-sans antialiased">
        <ThemeProvider>
          {children}
          {/* ✅ Keep outside scrollable content */}
          <ThemeToggle />
        </ThemeProvider>
      </body>
    </html>
  )
}
