import { useState } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "@/components/AppSidebar";
import TopBar from "@/components/TopBar";
import DashboardMetricCard from "@/components/DashboardMetricCard";
import SalesChart from "@/components/SalesChart";
import { Store, Users, Activity, TrendingUp } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function AdminDashboard() {
  const [activePage, setActivePage] = useState('overview');

  //todo: remove mock functionality
  const mockMerchants = [
    { id: '1', name: 'Kumar Store', phone: '+91 98765 43210', status: 'active', orders: 248, revenue: 42580 },
    { id: '2', name: 'Sharma Grocers', phone: '+91 98765 43211', status: 'active', orders: 189, revenue: 35200 },
    { id: '3', name: 'Patel Mart', phone: '+91 98765 43212', status: 'inactive', orders: 0, revenue: 0 },
  ];

  const mockSystemHealth = [
    { service: 'API Server', status: 'healthy', latency: '45ms' },
    { service: 'Database', status: 'healthy', latency: '12ms' },
    { service: 'WhatsApp Integration', status: 'healthy', latency: '230ms' },
    { service: 'AI Pipeline', status: 'warning', latency: '850ms' },
  ];

  const mockAnalyticsData = [
    { date: 'Mon', value: 12400 },
    { date: 'Tue', value: 14200 },
    { date: 'Wed', value: 13800 },
    { date: 'Thu', value: 16100 },
    { date: 'Fri', value: 15900 },
    { date: 'Sat', value: 18200 },
    { date: 'Sun', value: 17800 },
  ];

  const renderContent = () => {
    if (activePage === 'merchants') {
      return (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Merchants</h1>
              <p className="text-muted-foreground">Manage merchant accounts and access</p>
            </div>
            <Button data-testid="button-add-merchant">Add Merchant</Button>
          </div>
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Merchant Name</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Orders</TableHead>
                    <TableHead className="text-right">Revenue</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockMerchants.map((merchant) => (
                    <TableRow key={merchant.id}>
                      <TableCell className="font-medium">{merchant.name}</TableCell>
                      <TableCell className="font-mono text-sm">{merchant.phone}</TableCell>
                      <TableCell>
                        <Badge variant={merchant.status === 'active' ? 'default' : 'secondary'}>
                          {merchant.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right font-mono">{merchant.orders}</TableCell>
                      <TableCell className="text-right font-mono">₹{merchant.revenue.toLocaleString()}</TableCell>
                      <TableCell className="text-right">
                        <Button size="sm" variant="ghost" data-testid={`button-view-${merchant.id}`}>
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      );
    }

    if (activePage === 'health') {
      return (
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">System Health</h1>
            <p className="text-muted-foreground">Monitor system services and performance</p>
          </div>
          <div className="grid gap-4">
            {mockSystemHealth.map((service, idx) => (
              <Card key={idx}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-base font-medium">{service.service}</CardTitle>
                  <Badge variant={service.status === 'healthy' ? 'default' : 'destructive'}>
                    {service.status}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Latency: <span className="font-mono font-medium">{service.latency}</span>
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">System Overview</h1>
          <p className="text-muted-foreground">Monitor system-wide metrics and performance</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <DashboardMetricCard
            title="Active Merchants"
            value={mockMerchants.filter(m => m.status === 'active').length}
            icon={Store}
            iconColor="text-blue-600"
          />
          <DashboardMetricCard
            title="Total Users"
            value="1,248"
            icon={Users}
            iconColor="text-purple-600"
            trend={{ value: 12.5, isPositive: true }}
          />
          <DashboardMetricCard
            title="System Uptime"
            value="99.8%"
            icon={Activity}
            iconColor="text-green-600"
          />
          <DashboardMetricCard
            title="Total Revenue"
            value="₹77,780"
            icon={TrendingUp}
            iconColor="text-orange-600"
            trend={{ value: 15.3, isPositive: true }}
          />
        </div>

        <SalesChart
          data={mockAnalyticsData}
          title="System-Wide Revenue"
          description="Aggregate revenue across all merchants"
          type="area"
        />

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Recent Merchants</CardTitle>
              <CardDescription>Newly registered merchants</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockMerchants.slice(0, 3).map((merchant) => (
                  <div key={merchant.id} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{merchant.name}</p>
                      <p className="text-sm text-muted-foreground">{merchant.phone}</p>
                    </div>
                    <Badge variant={merchant.status === 'active' ? 'default' : 'secondary'}>
                      {merchant.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>System Health</CardTitle>
              <CardDescription>Service status overview</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockSystemHealth.map((service, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <span className="text-sm">{service.service}</span>
                    <Badge variant={service.status === 'healthy' ? 'default' : 'destructive'}>
                      {service.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  };

  return (
    <SidebarProvider style={{ "--sidebar-width": "16rem" } as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar
          role="admin"
          activePage={activePage}
          onNavigate={setActivePage}
        />
        <div className="flex flex-col flex-1">
          <TopBar
            username="Admin User"
            role="admin"
            notificationCount={0}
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
