import SalesChart from '../SalesChart';

export default function SalesChartExample() {
  const mockData = [
    { date: 'Jan 1', value: 4500 },
    { date: 'Jan 2', value: 5200 },
    { date: 'Jan 3', value: 4800 },
    { date: 'Jan 4', value: 6100 },
    { date: 'Jan 5', value: 5900 },
    { date: 'Jan 6', value: 7200 },
    { date: 'Jan 7', value: 6800 },
  ];

  return (
    <div className="p-6 bg-background space-y-6">
      <SalesChart
        data={mockData}
        title="Sales Trend"
        description="Last 7 days revenue"
        type="area"
      />
      <SalesChart
        data={mockData}
        title="Order Volume"
        description="Daily order count"
        type="line"
        color="#8b5cf6"
      />
    </div>
  );
}
