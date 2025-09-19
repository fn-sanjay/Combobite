// lib/api.ts
import axios from "axios"

export const api = axios.create({
  baseURL: "http://localhost:3000/api", // Add /api if that's your NestJS base path
  headers: {
    "Content-Type": "application/json",
  },
})

// Add request interceptor to include the token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token")
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Add response interceptor to handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config
    if (error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true
      try {
        const refreshToken = localStorage.getItem("refresh_token")
        const response = await axios.post(`${originalRequest.baseURL}/auth/refresh`, {
          refreshToken,
        })
        localStorage.setItem("access_token", response.data.access_token)
        localStorage.setItem("refresh_token", response.data.refresh_token)
        return api(originalRequest)
      } catch (err) {
        // If refresh fails, logout the user
        localStorage.removeItem("access_token")
        localStorage.removeItem("refresh_token")
        localStorage.removeItem("user")
        window.location.href = "/login"
        return Promise.reject(err)
      }
    }
    return Promise.reject(error)
  }
)