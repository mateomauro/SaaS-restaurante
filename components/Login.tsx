import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { Alert, AlertDescription } from "./ui/alert"
import { UtensilsCrossed, Mail, Lock, Eye, EyeOff } from "lucide-react"

interface LoginProps {
  onLogin: (email: string) => void
}

export function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  // Credenciales de ejemplo
  const validCredentials = {
    "demo@restaurante.com": "123456",
    "gerente@restaurante.com": "password",
    "admin@restaurante.com": "admin123"
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    // Validaciones básicas
    if (!email || !password) {
      setError("Por favor completa todos los campos")
      setLoading(false)
      return
    }

    if (!email.includes("@")) {
      setError("Por favor ingresa un email válido")
      setLoading(false)
      return
    }

    // Simular validación de credenciales
    setTimeout(() => {
      if (validCredentials[email as keyof typeof validCredentials] === password) {
        // Login exitoso
        localStorage.setItem("restaurant_user", JSON.stringify({
          email,
          loginTime: new Date().toISOString()
        }))
        onLogin(email)
      } else {
        setError("Email o contraseña incorrectos")
      }
      setLoading(false)
    }, 1000)
  }

  const fillDemoCredentials = () => {
    setEmail("demo@restaurante.com")
    setPassword("123456")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-red-50 to-orange-100 p-4">
      <div className="w-full max-w-md">
        {/* Logo y título */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center">
              <UtensilsCrossed className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Marketing Restaurante</h1>
          <p className="text-gray-600">Inicia sesión para acceder a tu panel</p>
        </div>

        {/* Formulario de login */}
        <Card className="shadow-lg border-0">
          <CardHeader className="space-y-1">
            <CardTitle className="text-xl text-center">Iniciar Sesión</CardTitle>
            <CardDescription className="text-center">
              Ingresa tus credenciales para continuar
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="tu@restaurante.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  className="h-11"
                />
              </div>

              {/* Contraseña */}
              <div className="space-y-2">
                <Label htmlFor="password" className="flex items-center gap-2">
                  <Lock className="h-4 w-4" />
                  Contraseña
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Tu contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={loading}
                    className="h-11 pr-10"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-0 top-0 h-11 w-10"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>

              {/* Error */}
              {error && (
                <Alert className="border-red-200 bg-red-50">
                  <AlertDescription className="text-red-800">
                    {error}
                  </AlertDescription>
                </Alert>
              )}

              {/* Botón de login */}
              <Button 
                type="submit" 
                className="w-full h-11 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
                disabled={loading}
              >
                {loading ? "Iniciando sesión..." : "Iniciar Sesión"}
              </Button>
            </form>

            {/* Demo credentials */}
            <div className="mt-6 pt-4 border-t">
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-3">Credenciales de demostración:</p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={fillDemoCredentials}
                  className="text-xs"
                >
                  Usar credenciales demo
                </Button>
              </div>
              <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                <div className="text-xs text-gray-600 space-y-1">
                  <div><strong>Email:</strong> demo@restaurante.com</div>
                  <div><strong>Contraseña:</strong> 123456</div>
                </div>
              </div>
            </div>

            {/* Enlaces adicionales */}
            <div className="mt-6 text-center space-y-2">
              <a href="#" className="text-sm text-orange-600 hover:text-orange-700">
                ¿Olvidaste tu contraseña?
              </a>
              <div className="text-xs text-gray-500">
                ¿No tienes cuenta? <a href="#" className="text-orange-600 hover:text-orange-700">Contáctanos</a>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="mt-8 text-center text-xs text-gray-500">
          <p>© 2024 Marketing Restaurante. Todos los derechos reservados.</p>
        </div>
      </div>
    </div>
  )
}