import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { Alert, AlertDescription } from "./ui/alert"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table"
import { Badge } from "./ui/badge"
import { Ticket, Search, CheckCircle, XCircle, Clock } from "lucide-react"

interface RegistroCodigo {
  id: number
  codigo: string
  fecha: string
  hora: string
  cliente?: string
  estado: "exitoso" | "invalido" | "expirado"
}

const mockRegistros: RegistroCodigo[] = [
  {
    id: 1,
    codigo: "DESC20",
    fecha: "2024-08-09",
    hora: "14:30",
    cliente: "Cliente Mesa 5",
    estado: "exitoso"
  },
  {
    id: 2,
    codigo: "HAPPY2X1",
    fecha: "2024-08-09",
    hora: "13:15",
    cliente: "Cliente Mesa 2",
    estado: "exitoso"
  },
  {
    id: 3,
    codigo: "INVALIDO",
    fecha: "2024-08-09",
    hora: "12:45",
    estado: "invalido"
  },
  {
    id: 4,
    codigo: "POSTRE15",
    fecha: "2024-08-09",
    hora: "11:20",
    cliente: "Cliente Mesa 8",
    estado: "expirado"
  },
  {
    id: 5,
    codigo: "ALMUERZO",
    fecha: "2024-08-08",
    hora: "12:30",
    cliente: "Cliente Mesa 3",
    estado: "exitoso"
  },
]

// Simular conteo de códigos
const codigoStats = {
  "DESC20": 45,
  "HAPPY2X1": 32,
  "POSTRE15": 18,
  "ALMUERZO": 67
}

export function RegistrarCodigo() {
  const [codigo, setCodigo] = useState("")
  const [registros, setRegistros] = useState<RegistroCodigo[]>(mockRegistros)
  const [mensaje, setMensaje] = useState<{ tipo: "success" | "error" | "warning", texto: string } | null>(null)
  const [loading, setLoading] = useState(false)

  const handleRegistrarCodigo = async (e: React.FormEvent) => {
    e.preventDefault()
    setMensaje(null)

    if (!codigo.trim()) {
      setMensaje({ tipo: "error", texto: "Por favor ingresa un código" })
      return
    }

    setLoading(true)

    // Simular validación del código
    setTimeout(() => {
      let estado: "exitoso" | "invalido" | "expirado"
      let mensajeTexto: string

      // Simular diferentes resultados
      const codigoUpper = codigo.toUpperCase()
      
      if (["DESC20", "HAPPY2X1", "ALMUERZO"].includes(codigoUpper)) {
        estado = "exitoso"
        mensajeTexto = `✅ Código ${codigoUpper} canjeado exitosamente`
      } else if (codigoUpper === "POSTRE15") {
        estado = "expirado"
        mensajeTexto = `⏰ El código ${codigoUpper} ha expirado`
      } else {
        estado = "invalido"
        mensajeTexto = `❌ El código ${codigoUpper} no es válido`
      }

      // Agregar nuevo registro
      const nuevoRegistro: RegistroCodigo = {
        id: registros.length + 1,
        codigo: codigoUpper,
        fecha: new Date().toISOString().split('T')[0],
        hora: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
        cliente: estado === "exitoso" ? "Cliente Mesa 1" : undefined,
        estado
      }

      setRegistros([nuevoRegistro, ...registros])
      
      setMensaje({ 
        tipo: estado === "exitoso" ? "success" : estado === "expirado" ? "warning" : "error", 
        texto: mensajeTexto 
      })
      
      setCodigo("")
      setLoading(false)

      // Limpiar mensaje después de 3 segundos
      setTimeout(() => setMensaje(null), 3000)
    }, 800)
  }

  const getEstadoBadge = (estado: string) => {
    switch (estado) {
      case "exitoso":
        return <Badge className="bg-green-100 text-green-800 border-green-200">✅ Exitoso</Badge>
      case "expirado":
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">⏰ Expirado</Badge>
      case "invalido":
        return <Badge className="bg-red-100 text-red-800 border-red-200">❌ Inválido</Badge>
      default:
        return <Badge variant="outline">{estado}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      {/* Formulario para registrar código */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Ticket className="h-5 w-5 text-orange-600" />
            Registrar Código Promocional
          </CardTitle>
          <CardDescription>
            Ingresa el código que el cliente quiere canjear
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleRegistrarCodigo} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="codigo">Código del Cliente</Label>
              <div className="flex gap-2">
                <Input
                  id="codigo"
                  placeholder="Ej: DESC20, HAPPY2X1"
                  value={codigo}
                  onChange={(e) => setCodigo(e.target.value.toUpperCase())}
                  className="font-mono text-lg"
                  disabled={loading}
                />
                <Button 
                  type="submit" 
                  disabled={loading}
                  className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
                >
                  {loading ? "Verificando..." : "Registrar"}
                </Button>
              </div>
            </div>

            {mensaje && (
              <Alert className={
                mensaje.tipo === "success" ? "border-green-200 bg-green-50" :
                mensaje.tipo === "warning" ? "border-yellow-200 bg-yellow-50" :
                "border-red-200 bg-red-50"
              }>
                <AlertDescription className={
                  mensaje.tipo === "success" ? "text-green-800" :
                  mensaje.tipo === "warning" ? "text-yellow-800" :
                  "text-red-800"
                }>
                  {mensaje.texto}
                </AlertDescription>
              </Alert>
            )}
          </form>
        </CardContent>
      </Card>

      {/* Estadísticas de códigos */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Object.entries(codigoStats).map(([codigo, count]) => (
          <Card key={codigo} className="text-center">
            <CardContent className="pt-4">
              <div className="font-mono text-sm font-medium text-muted-foreground">{codigo}</div>
              <div className="text-2xl font-bold text-orange-600">{count}</div>
              <div className="text-xs text-muted-foreground">canjes</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Historial de registros */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5 text-orange-600" />
            Historial de Registros
          </CardTitle>
          <CardDescription>
            Últimos códigos procesados en tu restaurante
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Código</TableHead>
                  <TableHead>Fecha y Hora</TableHead>
                  <TableHead>Cliente</TableHead>
                  <TableHead className="text-center">Estado</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {registros.map((registro) => (
                  <TableRow key={registro.id}>
                    <TableCell className="font-medium">
                      <code className="bg-gray-100 px-2 py-1 rounded text-sm font-mono">
                        {registro.codigo}
                      </code>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div>{registro.fecha}</div>
                        <div className="text-xs text-muted-foreground">{registro.hora}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      {registro.cliente ? (
                        <span className="text-sm">{registro.cliente}</span>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </TableCell>
                    <TableCell className="text-center">
                      {getEstadoBadge(registro.estado)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}