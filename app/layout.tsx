import { Nunito, Geist_Mono } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
import { Header } from "../components/layout/header"

const nunito = Nunito({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        nunito.variable
      )}
    >
      <body>
        <ThemeProvider>
          <Header />
          <main className="container mx-auto px-4 py-10">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  )
}
