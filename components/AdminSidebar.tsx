import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "./ui/sidebar"
import {
  BarChart3,
  Users,
  Package,
  ShoppingCart,
  Settings,
  Home,
  TrendingUp,
  FileText,
} from "lucide-react"

const menuItems = [
  {
    title: "Dashboard",
    icon: Home,
    url: "#dashboard",
  },
  {
    title: "Analíticas",
    icon: BarChart3,
    url: "#analytics",
  },
]

const dataItems = [
  {
    title: "Usuarios",
    icon: Users,
    url: "#users",
  },
  {
    title: "Productos",
    icon: Package,
    url: "#products",
  },
  {
    title: "Pedidos",
    icon: ShoppingCart,
    url: "#orders",
  },
  {
    title: "Reportes",
    icon: FileText,
    url: "#reports",
  },
]

const systemItems = [
  {
    title: "Configuración",
    icon: Settings,
    url: "#settings",
  },
]

interface AdminSidebarProps {
  activeSection: string
  onSectionChange: (section: string) => void
}

export function AdminSidebar({ activeSection, onSectionChange }: AdminSidebarProps) {
  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Panel Principal</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={activeSection === item.url.replace('#', '')}
                  >
                    <button
                      onClick={() => onSectionChange(item.url.replace('#', ''))}
                      className="flex items-center gap-2 w-full"
                    >
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </button>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Gestión de Datos</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {dataItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={activeSection === item.url.replace('#', '')}
                  >
                    <button
                      onClick={() => onSectionChange(item.url.replace('#', ''))}
                      className="flex items-center gap-2 w-full"
                    >
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </button>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Sistema</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {systemItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={activeSection === item.url.replace('#', '')}
                  >
                    <button
                      onClick={() => onSectionChange(item.url.replace('#', ''))}
                      className="flex items-center gap-2 w-full"
                    >
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </button>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}