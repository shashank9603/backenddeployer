import { SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "@/components/AppSidebar";
import TopBar from "@/components/TopBar";
import Orders from "@/pages/Orders";
import { useAuth } from "@/lib/auth";
import { useLocation } from "wouter";

export default function OrdersPage() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  
  const sidebarStyle = {
    "--sidebar-width": "16rem",
  } as React.CSSProperties;

  const handleNavigate = (page: string) => {
    if (page === 'orders') {
      setLocation('/merchant/orders');
    } else if (page === 'dashboard') {
      setLocation('/merchant');
    } else {
      setLocation(`/merchant/${page}`);
    }
  };

  return (
    <SidebarProvider style={sidebarStyle}>
      <div className="flex h-screen w-full">
        <AppSidebar 
          role={user?.role as 'admin' | 'merchant'} 
          activePage="orders"
          onNavigate={handleNavigate}
        />
        <div className="flex flex-col flex-1">
          <TopBar />
          <main className="flex-1 overflow-auto">
            <Orders />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
