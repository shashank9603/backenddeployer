import DashboardMetricCard from '../DashboardMetricCard';
import { ShoppingCart, Package, MessageSquare, Users } from 'lucide-react';

export default function DashboardMetricCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-6 bg-background">
      <DashboardMetricCard
        title="Total Orders"
        value="1,248"
        icon={ShoppingCart}
        iconColor="text-blue-600"
        trend={{ value: 12.5, isPositive: true }}
        subtitle="vs last month"
      />
      <DashboardMetricCard
        title="Products"
        value="342"
        icon={Package}
        iconColor="text-purple-600"
        trend={{ value: 4.3, isPositive: true }}
      />
      <DashboardMetricCard
        title="Messages Today"
        value="89"
        icon={MessageSquare}
        iconColor="text-green-600"
      />
      <DashboardMetricCard
        title="Active Merchants"
        value="24"
        icon={Users}
        iconColor="text-orange-600"
        trend={{ value: 2.1, isPositive: false }}
      />
    </div>
  );
}
