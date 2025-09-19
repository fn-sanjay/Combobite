import type React from "react"
import { Inter } from "next/font/google"
import { Toaster } from "@/components/ui/toaster"
import { MobileNav } from "@/components/mobile-nav"
import { MainNav } from "@/components/main-nav"
import { cn } from "@/lib/utils"
import "./globals.css"
import { Providers } from "@/components/providers"


const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "ComboBite - Premium Food Delivery",
  description: "Order delicious food from the comfort of your home",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn("min-h-screen bg-gradient-to-b from-slate-950 to-blue-950 text-slate-50", inter.className)}>
        
        <Providers>
          <div className="flex min-h-screen flex-col">
            <header className="sticky top-0 z-50 w-full border-b border-blue-800/40 bg-blue-950/80 backdrop-blur-sm">
              <div className="container flex h-16 items-center justify-between py-4">
                <MainNav />
                <MobileNav />
              </div>
            </header>
            <main className="flex-1 container py-6 md:py-10">{children}</main>
            <footer className="border-t border-blue-800/40 bg-blue-950/80 py-6 md:py-0">
              <div className="container flex flex-col items-center justify-between gap-4 md:h-16 md:flex-row">
                <p className="text-center text-sm text-slate-400 md:text-left">
                  &copy; {new Date().getFullYear()} ComboBite. All rights reserved.
                </p>
                <p className="text-center text-sm text-slate-400 md:text-left">Premium Food Delivery</p>
              </div>
            </footer>
          </div>
          <Toaster />
        </Providers>
      </body>
    </html>
  )
}
