"use client"

import { useState, useEffect } from "react"
import axios from "axios"

export type User = {
  id: string
  name: string
  email: string
  role: "user" | "admin"
}

export const useAllUsers = () => {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchUsers = async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem("access_token")
      if (!token) throw new Error("Missing token")

      const response = await axios.get("http://localhost:3000/users", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      setUsers(response.data)
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to fetch users")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  return { users, loading, error }
}
