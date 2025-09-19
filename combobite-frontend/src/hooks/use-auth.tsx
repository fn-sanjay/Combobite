"use client"

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"

type Role = "user" | "admin"

type User = {
  id: string
  name: string
  email: string
  role: Role
}

type AuthContextType = {
  user: User | null
  isAdmin: boolean
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string) => Promise<void>
  logout: () => void
  loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser)
        setUser(parsed)
      } catch {
        localStorage.removeItem("user")
      }
    }
    setLoading(false)
  }, [])

  const fakeUsers: User[] = [
    {
      id: "1",
      name: "Admin User",
      email: "admin@example.com",
      role: "admin",
    },
    {
      id: "2",
      name: "Normal User",
      email: "user@example.com",
      role: "user",
    },
  ]

  const login = async (email: string, password: string) => {
    setLoading(true)
    await new Promise((res) => setTimeout(res, 500)) // simulate delay

    const found = fakeUsers.find((u) => u.email === email)
    if (found) {
      setUser(found)
      localStorage.setItem("user", JSON.stringify(found))
      toast({ title: "Login successful", description: `Welcome ${found.name}` })
      router.push("/")
    } else {
      toast({
        title: "Login failed",
        description: "Invalid email or password",
        variant: "destructive",
      })
    }

    setLoading(false)
  }

  const register = async (name: string, email: string, password: string) => {
    setLoading(true)
    await new Promise((res) => setTimeout(res, 500)) // simulate delay

    const newUser: User = {
      id: Math.random().toString(36).substring(2),
      name,
      email,
      role: "user",
    }

    setUser(newUser)
    localStorage.setItem("user", JSON.stringify(newUser))
    toast({ title: "Registered", description: "Fake account created" })
    router.push("/")
    setLoading(false)
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("user")
    toast({ title: "Logged out", description: "You have been logged out." })
    router.push("/login")
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAdmin: user?.role === "admin",
        login,
        register,
        logout,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
