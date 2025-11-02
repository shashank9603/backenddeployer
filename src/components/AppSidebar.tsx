import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  MessageSquare, 
  Users, 
  BarChart3, 
  Bell, 
  Settings,
  Store,
  Activity
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";

interface AppSidebarProps {
  role: 'admin' | 'merchant';
  activePage?: string;
  onNavigate?: (page: string) => void;
  pendingOrders?: number;
  unreadAlerts?: number;
}

const merchantItems = [
  { title: "Dashboard", url: "dashboard", icon: LayoutDashboard },
  { title: "Orders", url: "orders", icon: ShoppingCart, badge: true },
  { title: "Products", url: "products", icon: Package },
  { title: "Messages", url: "messages", icon: MessageSquare },
  { title: "Analytics", url: "analytics", icon: BarChart3 },
  { title: "Alerts", url: "alerts", icon: Bell, badge: true },
  { title: "Settings", url: "settings", icon: Settings },
];

const adminItems = [
  { title: "Overview", url: "overview", icon: LayoutDashboard },
  { title: "Merchants", url: "merchants", icon: Store },
  { title: "Analytics", url: "analytics", icon: BarChart3 },
  { title: "System Health", url: "health", icon: Activity },
  { title: "All Messages", url: "messages", icon: MessageSquare },
  { title: "Settings", url: "settings", icon: Settings },
];

export default function AppSidebar({ 
  role, 
  activePage = 'dashboard',
  onNavigate,
  pendingOrders = 0,
  unreadAlerts = 0
}: AppSidebarProps) {
  const items = role === 'admin' ? adminItems : merchantItems;
  const accentColor = role === 'admin' ? 'bg-blue-600' : 'bg-blue-500';

  const getBadgeCount = (url: string) => {
    if (url === 'orders' && role === 'merchant') return pendingOrders;
    if (url === 'alerts' && role === 'merchant') return unreadAlerts;
    return 0;
  };

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-sidebar-border p-4">
        <div className="flex items-center gap-2">
          <div className={`h-8 w-8 rounded-md ${accentColor} flex items-center justify-center text-white font-bold`}>
            V
          </div>
          <div>
            <h2 className="font-bold text-sidebar-foreground">VyaapaarAI</h2>
            <p className="text-xs text-muted-foreground capitalize">{role} Portal</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => {
                const badgeCount = getBadgeCount(item.url);
                const isActive = activePage === item.url;
                
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      data-testid={`nav-${item.url}`}
                      onClick={() => onNavigate?.(item.url)}
                      isActive={isActive}
                      className="w-full"
                    >
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                      {badgeCount > 0 && (
                        <Badge variant="secondary" className="ml-auto bg-red-500 text-white">
                          {badgeCount}
                        </Badge>
                      )}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
