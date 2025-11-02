import AlertCard from '../AlertCard';

export default function AlertCardExample() {
  return (
    <div className="p-6 bg-background max-w-2xl space-y-4">
      <AlertCard
        title="Low Stock Alert"
        message="Oil (Sunflower) is running low. Current stock: 15L (Threshold: 20L)"
        priority="critical"
        createdAt={new Date().toISOString()}
        onDismiss={() => console.log('Alert dismissed')}
      />
      <AlertCard
        title="New Order Received"
        message="Order #ORD-12345 from Rajesh Kumar requires review"
        priority="high"
        createdAt={new Date().toISOString()}
      />
      <AlertCard
        title="Monthly Report Ready"
        message="Your comprehensive monthly report for December is now available"
        priority="low"
        createdAt={new Date().toISOString()}
        onDismiss={() => console.log('Alert dismissed')}
      />
    </div>
  );
}
