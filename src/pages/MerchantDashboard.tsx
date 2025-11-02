import { useState } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "@/components/AppSidebar";
import TopBar from "@/components/TopBar";
import DashboardMetricCard from "@/components/DashboardMetricCard";
import OrderCard from "@/components/OrderCard";
import SalesChart from "@/components/SalesChart";
import AlertCard from "@/components/AlertCard";
import ProductTable from "@/components/ProductTable";
import MessageBubble from "@/components/MessageBubble";
import { ShoppingCart, Package, MessageSquare, TrendingUp } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function MerchantDashboard() {
  const [activePage, setActivePage] = useState('dashboard');
  const [activeTab, setActiveTab] = useState('overview');

  //todo: remove mock functionality
  const mockOrders = [
    {
      orderId: "ORD-2024-12345",
      customerName: "Rajesh Kumar",
      customerPhone: "+91 98765 43210",
      items: [
        { product_name: "Rice (Basmati)", quantity: 5, unit: "kg" },
        { product_name: "Oil (Sunflower)", quantity: 2, unit: "L" },
      ],
      totalAmount: 875.50,
      status: 'pending' as const,
      createdAt: new Date().toISOString()
    },
    {
      orderId: "ORD-2024-12346",
      customerName: "Priya Sharma",
      customerPhone: "+91 98765 43211",
      items: [
        { product_name: "Sugar", quantity: 2, unit: "kg" },
      ],
      totalAmount: 90.00,
      status: 'pending' as const,
      createdAt: new Date().toISOString()
    }
  ];

  const mockProducts = [
    { product_id: '1', product_name: 'Rice (Basmati)', price: 120, stock_qty: 50, unit: 'kg', category: 'Grains', reorder_level: 20 },
    { product_id: '2', product_name: 'Oil (Sunflower)', price: 180, stock_qty: 15, unit: 'L', category: 'Cooking Oil', reorder_level: 20 },
    { product_id: '3', product_name: 'Sugar', price: 45, stock_qty: 100, unit: 'kg', category: 'Sweeteners', reorder_level: 30 },
  ];

  const mockMessages = [
    { role: 'user' as const, content: 'I want to order 5kg rice', timestamp: new Date(Date.now() - 60000).toISOString(), intent: 'add_to_cart' },
    { role: 'assistant' as const, content: 'I\'ve added 5kg rice to your cart. Would you like anything else?', timestamp: new Date(Date.now() - 50000).toISOString() },
  ];

  const mockAlerts = [
    { title: 'Low Stock Alert', message: 'Oil (Sunflower) is running low. Current stock: 15L', priority: 'critical' as const, createdAt: new Date().toISOString() },
  ];

  const mockSalesData = [
    { date: 'Mon', value: 4500 },
    { date: 'Tue', value: 5200 },
    { date: 'Wed', value: 4800 },
    { date: 'Thu', value: 6100 },
    { date: 'Fri', value: 5900 },
    { date: 'Sat', value: 7200 },
    { date: 'Sun', value: 6800 },
  ];

  const renderContent = () => {
    if (activePage === 'orders') {
      return (
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Orders</h1>
            <p className="text-muted-foreground">Manage customer orders and fulfillment</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {mockOrders.map((order) => (
              <OrderCard
                key={order.orderId}
                {...order}
                onAccept={() => console.log('Accept:', order.orderId)}
                onDecline={() => console.log('Decline:', order.orderId)}
              />
            ))}
          </div>
        </div>
      );
    }

    if (activePage === 'products') {
      return (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Products</h1>
              <p className="text-muted-foreground">Manage your product catalog and inventory</p>
            </div>
            <Button data-testid="button-add-product">Add Product</Button>
          </div>
          <ProductTable
            products={mockProducts}
            onEdit={(product) => console.log('Edit:', product)}
            onDelete={(id) => console.log('Delete:', id)}
          />
        </div>
      );
    }

    if (activePage === 'messages') {
      return (
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Messages</h1>
            <p className="text-muted-foreground">WhatsApp conversation history</p>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Conversation: Rajesh Kumar</CardTitle>
              <CardDescription>+91 98765 43210</CardDescription>
            </CardHeader>
            <CardContent className="max-h-[500px] overflow-y-auto">
              {mockMessages.map((msg, idx) => (
                <MessageBubble key={idx} {...msg} />
              ))}
            </CardContent>
          </Card>
        </div>
      );
    }

    if (activePage === 'alerts') {
      return (
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Alerts</h1>
            <p className="text-muted-foreground">Important notifications and reminders</p>
          </div>
          <div className="space-y-4">
            {mockAlerts.map((alert, idx) => (
              <AlertCard key={idx} {...alert} onDismiss={() => console.log('Dismiss:', idx)} />
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, manage your business here</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
            <TabsTrigger value="analytics" data-testid="tab-analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <DashboardMetricCard
                title="Pending Orders"
                value={mockOrders.length}
                icon={ShoppingCart}
                iconColor="text-blue-600"
                trend={{ value: 12.5, isPositive: true }}
              />
              <DashboardMetricCard
                title="Total Products"
                value={mockProducts.length}
                icon={Package}
                iconColor="text-purple-600"
              />
              <DashboardMetricCard
                title="Messages Today"
                value="24"
                icon={MessageSquare}
                iconColor="text-green-600"
              />
              <DashboardMetricCard
                title="Revenue"
                value="₹42,580"
                icon={TrendingUp}
                iconColor="text-orange-600"
                trend={{ value: 8.2, isPositive: true }}
              />
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Orders</CardTitle>
                  <CardDescription>Latest customer orders requiring attention</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {mockOrders.slice(0, 2).map((order) => (
                    <OrderCard key={order.orderId} {...order} />
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Active Alerts</CardTitle>
                  <CardDescription>Important notifications</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {mockAlerts.map((alert, idx) => (
                    <AlertCard key={idx} {...alert} />
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <SalesChart
              data={mockSalesData}
              title="Weekly Sales"
              description="Revenue trend for the past week"
              type="area"
            />
          </TabsContent>
        </Tabs>
      </div>
    );
  };

  return (
    <SidebarProvider style={{ "--sidebar-width": "16rem" } as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar
          role="merchant"
          activePage={activePage}
          onNavigate={setActivePage}
          pendingOrders={mockOrders.length}
          unreadAlerts={mockAlerts.length}
        />
        <div className="flex flex-col flex-1">
          <TopBar
            username="Merchant User"
            role="merchant"
            notificationCount={mockAlerts.length}
            onNotificationsClick={() => setActivePage('alerts')}
            onLogout={() => console.log('Logout')}
          />
          <main className="flex-1 overflow-auto p-6">
            {renderContent()}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
