"use client"

import React, { createContext, useState, useCallback, useEffect } from "react"
import AsyncStorage from "@react-native-async-storage/async-storage"
import type { User } from "@/types"

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (username: string, password: string) => Promise<void>
  logout: () => Promise<void>
  isSignedIn: boolean
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    bootstrapAsync()
  }, [])

  const bootstrapAsync = async () => {
    try {
      const savedUser = await AsyncStorage.getItem("user")
      if (savedUser) {
        setUser(JSON.parse(savedUser))
      }
    } catch (e) {
      console.error("Failed to restore user:", e)
    } finally {
      setIsLoading(false)
    }
  }

  const login = useCallback(async (username: string, password: string) => {
    try {
      // Validação simples para demo
      if (username && password) {
        const mockUser: User = {
          id: "1",
          name: username === "admin" ? "Administrador" : "Gerente",
          email: `${username}@fazendaparaiso.com`,
          role: username === "admin" ? "admin" : "manager",
        }
        setUser(mockUser)
        await AsyncStorage.setItem("user", JSON.stringify(mockUser))
      }
    } catch (error) {
      console.error("Login error:", error)
      throw error
    }
  }, [])

  const logout = useCallback(async () => {
    try {
      setUser(null)
      await AsyncStorage.removeItem("user")
    } catch (error) {
      console.error("Logout error:", error)
    }
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        logout,
        isSignedIn: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = React.useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
