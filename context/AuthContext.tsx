"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"
import { User, AuthState } from "../types"

interface AuthContextType extends AuthState {
  login: (username: string, password: string) => Promise<boolean>
  logout: () => void
  showLogin: boolean
  setShowLogin: (show: boolean) => void
  showProfile: boolean
  setShowProfile: (show: boolean) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Default admin user for demo purposes
const DEFAULT_ADMIN: User = {
  id: "admin-1",
  username: "yaaricircle",
  name: "Yaaricircle",
  role: "admin",
  email: "yaaricircle@gmail.com",
  avatar: "",
  lastLogin: new Date()
}

const ADMIN_CREDENTIALS = {
  username: "yaaricircle@gmail.com",
  password: "30march@2025" // In a real app, this would be hashed and stored securely
}

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [showLogin, setShowLogin] = useState(false)
  const [showProfile, setShowProfile] = useState(false)

  useEffect(() => {
    // Check if user is already logged in (from localStorage)
    const savedUser = localStorage.getItem("sarv-pos-user")
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser)
        setUser(userData)
        setIsAuthenticated(true)
      } catch (error) {
        console.error("Error parsing saved user data:", error)
        localStorage.removeItem("sarv-pos-user")
      }
    } else {
      // If no saved user, show login screen
      setShowLogin(true)
    }
    setIsLoading(false)
  }, [])

  const login = async (username: string, password: string): Promise<boolean> => {
    setIsLoading(true)
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Check credentials
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      const userData = { ...DEFAULT_ADMIN, lastLogin: new Date() }
      setUser(userData)
      setIsAuthenticated(true)
      localStorage.setItem("sarv-pos-user", JSON.stringify(userData))
      setShowLogin(false)
      setIsLoading(false)
      return true
    }
    
    setIsLoading(false)
    return false
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem("sarv-pos-user")
    setShowProfile(false)
  }

  const value: AuthContextType = {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
    showLogin,
    setShowLogin,
    showProfile,
    setShowProfile
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
