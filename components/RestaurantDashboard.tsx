import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Badge } from "./ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table"
import { Users, UserCheck, Gift, TrendingUp, TrendingDown, Eye } from "lucide-react"

interface Promocion {
  id: number
  codigo: string
  texto: string
  canjes: number
  fechaInicio: string
  fechaFin: string
  estado: "activa" | "vencida"
}

const mockPromociones: Promocion[] = [
  {
    id: 1,
    codigo: "DESC20",
    texto: "20% de descuento en platos principales",
    canjes: 45,
    fechaInicio: "2024-08-01",
    fechaFin: "2024-08-31",
    estado: "activa"
  },
  {
    id: 2,
    codigo: "HAPPY2X1",
    texto: "2x1 en bebidas de 5pm a 7pm",
    canjes: 32,
    fechaInicio: "2024-08-05",
    fechaFin: "2024-08-25",
    estado: "activa"
  },
  {
    id: 3,
    codigo: "POSTRE15",
    texto: "15% de descuento en postres",
    canjes: 18,
    fechaInicio: "2024-07-15",
    fechaFin: "2024-08-15",
    estado: "vencida"
  },
  {
    id: 4,
    codigo: "ALMUERZO",
    texto: "Menú ejecutivo $12.000",
    canjes: 67,
    fechaInicio: "2024-08-10",
    fechaFin: "2024-09-10",
    estado: "activa"
  },
]

export function RestaurantDashboard() {
  const promocionesActivas = mockPromociones.filter(p => p.estado === "activa").length
  const totalCanjes = mockPromociones.reduce((sum, p) => sum + p.canjes, 0)

  return (
    <div className="space-y-6">
      {/* Métricas principales */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-orange-200 bg-gradient-to-br from-orange-50 to-orange-100">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-orange-800">Clientes Captados</CardTitle>
            <Users className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-900">1,247</div>
            <div className="flex items-center text-xs text-orange-700">
              <TrendingUp className="h-3 w-3 text-green-600 mr-1" />
              +12.5% este mes
            </div>
          </CardContent>
        </Card>

        <Card className="border-green-200 bg-gradient-to-br from-green-50 to-green-100">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-green-800">Clientes que Regresaron</CardTitle>
            <UserCheck className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-900">892</div>
            <div className="flex items-center text-xs text-green-700">
              <TrendingUp className="h-3 w-3 text-green-600 mr-1" />
              +8.3% este mes
            </div>
          </CardContent>
        </Card>

        <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-purple-100">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-purple-800">Promociones Activas</CardTitle>
            <Gift className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-900">{promocionesActivas}</div>
            <div className="flex items-center text-xs text-purple-700">
              <Eye className="h-3 w-3 text-purple-600 mr-1" />
              {totalCanjes} canjes totales
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabla de promociones */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Gift className="h-5 w-5 text-orange-600" />
            Últimas Promociones
          </CardTitle>
          <CardDescription>
            Historial de tus promociones y su rendimiento
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Código</TableHead>
                  <TableHead>Descripción</TableHead>
                  <TableHead className="text-center">Canjes</TableHead>
                  <TableHead className="text-center">Vigencia</TableHead>
                  <TableHead className="text-center">Estado</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockPromociones.map((promocion) => (
                  <TableRow key={promocion.id}>
                    <TableCell className="font-medium">
                      <code className="bg-gray-100 px-2 py-1 rounded text-sm font-mono">
                        {promocion.codigo}
                      </code>
                    </TableCell>
                    <TableCell>
                      <div className="max-w-xs">
                        <p className="text-sm">{promocion.texto}</p>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="flex items-center justify-center">
                        <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                          {promocion.canjes}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="text-xs text-muted-foreground">
                        <div>{promocion.fechaInicio}</div>
                        <div>a {promocion.fechaFin}</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge 
                        variant={promocion.estado === "activa" ? "default" : "secondary"}
                        className={promocion.estado === "activa" 
                          ? "bg-green-100 text-green-800 border-green-200" 
                          : "bg-gray-100 text-gray-600 border-gray-200"
                        }
                      >
                        {promocion.estado === "activa" ? "Activa" : "Vencida"}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Resumen de actividad */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Rendimiento Semanal</CardTitle>
            <CardDescription>Comparación con la semana anterior</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm">Códigos canjeados</span>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">23</span>
                <TrendingUp className="h-3 w-3 text-green-500" />
                <span className="text-xs text-green-600">+15%</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Nuevos clientes</span>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">18</span>
                <TrendingUp className="h-3 w-3 text-green-500" />
                <span className="text-xs text-green-600">+22%</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Clientes recurrentes</span>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">31</span>
                <TrendingDown className="h-3 w-3 text-red-500" />
                <span className="text-xs text-red-600">-5%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Próximas Acciones</CardTitle>
            <CardDescription>Recomendaciones para mejorar tu marketing</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm">La promoción "DESC20" vence pronto</p>
                  <p className="text-xs text-muted-foreground">Considera renovarla o crear una nueva</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm">Crea promociones para el fin de semana</p>
                  <p className="text-xs text-muted-foreground">Históricamente funcionan muy bien</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm">Revisa el rendimiento de "HAPPY2X1"</p>
                  <p className="text-xs text-muted-foreground">Está funcionando mejor de lo esperado</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}