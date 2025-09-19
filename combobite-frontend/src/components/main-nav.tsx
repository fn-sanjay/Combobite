"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ShoppingCart, User, LogOut } from "lucide-react"
import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { useAuth } from "@/hooks/use-auth"

export function MainNav() {
  const pathname = usePathname()
  const { user, isAdmin, logout } = useAuth()
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="flex gap-6 md:gap-10 items-center">
      <Link href="/" className="hidden md:block">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-center space-x-2"
        >
          <span className="font-bold text-xl bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
            ComboBite
          </span>
        </motion.div>
      </Link>
      <nav className="hidden md:flex gap-6">
        <Link
          href="/menu"
          className={cn(
            "text-sm font-medium transition-colors hover:text-primary",
            pathname === "/menu" ? "text-primary" : "text-muted-foreground",
          )}
        >
          Menu
        </Link>
        {user && (
          <Link
            href="/orders"
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              pathname === "/orders" ? "text-primary" : "text-muted-foreground",
            )}
          >
            Orders
          </Link>
        )}
        {isAdmin && (
          <Link
            href="/admin"
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              pathname.startsWith("/admin") ? "text-primary" : "text-muted-foreground",
            )}
          >
            Admin
          </Link>
        )}
      </nav>
      <div className="flex items-center ml-auto gap-2">
        {user ? (
          <>
            <Link href="/cart">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  0
                </span>
              </Button>
            </Link>
            <Link href="/profile">
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
              </Button>
            </Link>
            <Button variant="ghost" size="icon" onClick={logout}>
              <LogOut className="h-5 w-5" />
            </Button>
          </>
        ) : (
          <div className="flex gap-2">
            <Link href="/login">
              <Button variant="ghost" className="text-sm">
                Login
              </Button>
            </Link>
            <Link href="/register">
              <Button className="text-sm">Register</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
