import { useState, useEffect } from "react"

interface User {
  email: string
  loginTime: string
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Verificar si hay un usuario logueado al cargar la aplicación
    const checkAuth = () => {
      try {
        const savedUser = localStorage.getItem("restaurant_user")
        if (savedUser) {
          const userData = JSON.parse(savedUser)
          
          // Verificar si la sesión no ha expirado (24 horas)
          const loginTime = new Date(userData.loginTime)
          const now = new Date()
          const timeDiff = now.getTime() - loginTime.getTime()
          const hoursDiff = timeDiff / (1000 * 3600)
          
          if (hoursDiff < 24) {
            setUser(userData)
          } else {
            // Sesión expirada, limpiar localStorage
            localStorage.removeItem("restaurant_user")
          }
        }
      } catch (error) {
        console.error("Error checking auth:", error)
        localStorage.removeItem("restaurant_user")
      }
      setLoading(false)
    }

    checkAuth()
  }, [])

  const login = (email: string) => {
    const userData: User = {
      email,
      loginTime: new Date().toISOString()
    }
    setUser(userData)
    localStorage.setItem("restaurant_user", JSON.stringify(userData))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("restaurant_user")
  }

  return {
    user,
    login,
    logout,
    loading
  }
}