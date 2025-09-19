"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, ShoppingCart, LogOut } from "lucide-react"
import { useAuth } from "@/hooks/use-auth"
import { motion, AnimatePresence } from "framer-motion"

export function MobileNav() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const { user, isAdmin, logout } = useAuth()

  return (
    <div className="flex md:hidden items-center gap-2">
      <Link href="/cart" className="mr-2">
        <Button variant="ghost" size="icon" className="relative">
          <ShoppingCart className="h-5 w-5" />
          <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
            0
          </span>
        </Button>
      </Link>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="bg-blue-950 border-blue-800/40">
          <div className="flex flex-col h-full">
            <Link href="/" className="flex items-center mb-8" onClick={() => setOpen(false)}>
              <span className="font-bold text-xl bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                ComboBite
              </span>
            </Link>
            <AnimatePresence>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ staggerChildren: 0.1 }}
                className="flex flex-col gap-4"
              >
                <Link
                  href="/menu"
                  onClick={() => setOpen(false)}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-primary py-2",
                    pathname === "/menu" ? "text-primary" : "text-muted-foreground",
                  )}
                >
                  Menu
                </Link>
                {user && (
                  <>
                    <Link
                      href="/orders"
                      onClick={() => setOpen(false)}
                      className={cn(
                        "text-sm font-medium transition-colors hover:text-primary py-2",
                        pathname === "/orders" ? "text-primary" : "text-muted-foreground",
                      )}
                    >
                      Orders
                    </Link>
                    <Link
                      href="/profile"
                      onClick={() => setOpen(false)}
                      className={cn(
                        "text-sm font-medium transition-colors hover:text-primary py-2",
                        pathname === "/profile" ? "text-primary" : "text-muted-foreground",
                      )}
                    >
                      Profile
                    </Link>
                  </>
                )}
                {isAdmin && (
                  <Link
                    href="/admin"
                    onClick={() => setOpen(false)}
                    className={cn(
                      "text-sm font-medium transition-colors hover:text-primary py-2",
                      pathname.startsWith("/admin") ? "text-primary" : "text-muted-foreground",
                    )}
                  >
                    Admin
                  </Link>
                )}
              </motion.div>
            </AnimatePresence>
            <div className="mt-auto pt-4 border-t border-blue-800/40">
              {user ? (
                <Button variant="ghost" className="w-full justify-start" onClick={logout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </Button>
              ) : (
                <div className="flex flex-col gap-2">
                  <Link href="/login" onClick={() => setOpen(false)}>
                    <Button variant="outline" className="w-full">
                      Login
                    </Button>
                  </Link>
                  <Link href="/register" onClick={() => setOpen(false)}>
                    <Button className="w-full">Register</Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}
