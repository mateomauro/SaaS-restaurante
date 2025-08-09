import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { Textarea } from "./ui/textarea"
import { Alert, AlertDescription } from "./ui/alert"
import { ImageWithFallback } from "./figma/ImageWithFallback"
import { Plus, Upload, Calendar, Tag, FileText, CheckCircle } from "lucide-react"

interface NuevaPromocion {
  texto: string
  codigo: string
  imagen: File | null
  fechaInicio: string
  fechaFin: string
}

export function CargarPromocion() {
  const [promocion, setPromocion] = useState<NuevaPromocion>({
    texto: "",
    codigo: "",
    imagen: null,
    fechaInicio: "",
    fechaFin: ""
  })
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setPromocion({ ...promocion, imagen: file })
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess(false)

    // Validación
    if (!promocion.codigo.trim()) {
      setError("El código de la promoción es obligatorio")
      return
    }

    if (!promocion.texto.trim()) {
      setError("El texto de la promoción es obligatorio")
      return
    }

    if (!promocion.fechaInicio || !promocion.fechaFin) {
      setError("Las fechas de inicio y fin son obligatorias")
      return
    }

    if (new Date(promocion.fechaInicio) >= new Date(promocion.fechaFin)) {
      setError("La fecha de fin debe ser posterior a la fecha de inicio")
      return
    }

    setLoading(true)

    // Simular guardado
    setTimeout(() => {
      setSuccess(true)
      setLoading(false)
      
      // Resetear formulario
      setTimeout(() => {
        setPromocion({
          texto: "",
          codigo: "",
          imagen: null,
          fechaInicio: "",
          fechaFin: ""
        })
        setImagePreview(null)
        setSuccess(false)
      }, 2000)
    }, 1000)
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5 text-orange-600" />
            Nueva Promoción
          </CardTitle>
          <CardDescription>
            Crea una nueva promoción para atraer más clientes a tu restaurante
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Texto de la promoción */}
            <div className="space-y-2">
              <Label htmlFor="texto" className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Descripción de la Promoción
              </Label>
              <Textarea
                id="texto"
                placeholder="Ej: 20% de descuento en todos los platos principales"
                value={promocion.texto}
                onChange={(e) => setPromocion({ ...promocion, texto: e.target.value })}
                className="min-h-20"
                required
              />
            </div>

            {/* Código */}
            <div className="space-y-2">
              <Label htmlFor="codigo" className="flex items-center gap-2">
                <Tag className="h-4 w-4" />
                Código de la Promoción
              </Label>
              <Input
                id="codigo"
                placeholder="Ej: DESC20, HAPPY2X1, POSTRE15"
                value={promocion.codigo}
                onChange={(e) => setPromocion({ ...promocion, codigo: e.target.value.toUpperCase() })}
                className="font-mono"
                required
              />
              <p className="text-xs text-muted-foreground">
                Los clientes usarán este código para canjear la promoción
              </p>
            </div>

            {/* Imagen opcional */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Upload className="h-4 w-4" />
                Imagen de la Promoción (Opcional)
              </Label>
              <div className="flex items-center gap-4">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-orange-50 file:text-orange-700 hover:file:bg-orange-100"
                />
              </div>
              {imagePreview && (
                <div className="mt-2">
                  <ImageWithFallback
                    src={imagePreview}
                    alt="Vista previa"
                    className="w-32 h-32 object-cover rounded-lg border"
                  />
                </div>
              )}
            </div>

            {/* Fechas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fechaInicio" className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Fecha de Inicio
                </Label>
                <Input
                  id="fechaInicio"
                  type="date"
                  value={promocion.fechaInicio}
                  onChange={(e) => setPromocion({ ...promocion, fechaInicio: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fechaFin" className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Fecha de Fin
                </Label>
                <Input
                  id="fechaFin"
                  type="date"
                  value={promocion.fechaFin}
                  onChange={(e) => setPromocion({ ...promocion, fechaFin: e.target.value })}
                  required
                />
              </div>
            </div>

            {/* Errores y éxito */}
            {error && (
              <Alert className="border-red-200 bg-red-50">
                <AlertDescription className="text-red-800">
                  {error}
                </AlertDescription>
              </Alert>
            )}

            {success && (
              <Alert className="border-green-200 bg-green-50">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800">
                  ¡Promoción creada exitosamente! Ya está disponible para que tus clientes la canjeen.
                </AlertDescription>
              </Alert>
            )}

            {/* Vista previa del código */}
            {promocion.codigo && (
              <Card className="bg-gradient-to-r from-orange-50 to-red-50 border-orange-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">Vista Previa</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center space-y-2">
                    <div className="text-2xl font-mono font-bold text-orange-800">
                      {promocion.codigo}
                    </div>
                    {promocion.texto && (
                      <p className="text-sm text-orange-700">{promocion.texto}</p>
                    )}
                    {promocion.fechaInicio && promocion.fechaFin && (
                      <p className="text-xs text-orange-600">
                        Válido del {promocion.fechaInicio} al {promocion.fechaFin}
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Botón */}
            <Button 
              type="submit" 
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
              disabled={loading}
            >
              {loading ? "Guardando..." : "Crear Promoción"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}