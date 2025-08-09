import { useState } from "react"
import { SidebarProvider } from "./components/ui/sidebar"
import { RestaurantSidebar } from "./components/RestaurantSidebar"
import { RestaurantHeader } from "./components/RestaurantHeader"
import { RestaurantDashboard } from "./components/RestaurantDashboard"
import { CargarPromocion } from "./components/CargarPromocion"
import { RegistrarCodigo } from "./components/RegistrarCodigo"
import { Login } from "./components/Login"
import { useAuth } from "./hooks/useAuth"

const getSectionTitle = (section: string) => {
  switch (section) {
    case 'dashboard':
      return 'Dashboard'
    case 'cargar-promocion':
      return 'Cargar Promoción'
    case 'registrar-codigo':
      return 'Registrar Código'
    default:
      return 'Dashboard'
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState('dashboard')
  const { user, login, logout, loading } = useAuth()

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <RestaurantDashboard />
      case 'cargar-promocion':
        return <CargarPromocion />
      case 'registrar-codigo':
        return <RegistrarCodigo />
      default:
        return <RestaurantDashboard />
    }
  }

  // Mostrar loading mientras se verifica la autenticación
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-white to-red-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-orange-200 border-t-orange-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando...</p>
        </div>
      </div>
    )
  }

  // Si no hay usuario logueado, mostrar pantalla de login
  if (!user) {
    return <Login onLogin={login} />
  }

  // Si hay usuario logueado, mostrar el panel administrativo
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-gradient-to-br from-orange-50 via-white to-red-50">
        <RestaurantSidebar 
          activeSection={activeSection} 
          onSectionChange={setActiveSection} 
        />
        <div className="flex-1 flex flex-col overflow-hidden">
          <RestaurantHeader 
            title={getSectionTitle(activeSection)} 
            userEmail={user.email}
            onLogout={logout}
          />
          <main className="flex-1 overflow-y-auto p-6">
            {renderContent()}
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}