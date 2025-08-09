import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "./ui/sidebar"
import {
  BarChart3,
  Plus,
  Ticket,
  UtensilsCrossed,
} from "lucide-react"

const menuItems = [
  {
    title: "Dashboard",
    icon: BarChart3,
    url: "#dashboard",
  },
  {
    title: "Cargar Promoción",
    icon: Plus,
    url: "#cargar-promocion",
  },
  {
    title: "Registrar Código",
    icon: Ticket,
    url: "#registrar-codigo",
  },
]

interface RestaurantSidebarProps {
  activeSection: string
  onSectionChange: (section: string) => void
}

export function RestaurantSidebar({ activeSection, onSectionChange }: RestaurantSidebarProps) {
  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center gap-2">
            <UtensilsCrossed className="h-4 w-4" />
            Marketing Restaurante
          </SidebarGroupLabel>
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
      </SidebarContent>
    </Sidebar>
  )
}