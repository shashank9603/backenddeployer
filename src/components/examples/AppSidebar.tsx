import { SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from '../AppSidebar';

export default function AppSidebarExample() {
  return (
    <SidebarProvider style={{ "--sidebar-width": "16rem" } as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar
          role="merchant"
          activePage="orders"
          onNavigate={(page) => console.log('Navigate to:', page)}
          pendingOrders={5}
          unreadAlerts={3}
        />
        <main className="flex-1 overflow-auto p-6 bg-background">
          <div className="max-w-4xl">
            <h1 className="text-3xl font-bold mb-4">Merchant Dashboard</h1>
            <p className="text-muted-foreground">
              Sidebar example with merchant navigation
            </p>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
