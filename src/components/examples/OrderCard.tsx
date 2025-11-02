import OrderCard from '../OrderCard';

export default function OrderCardExample() {
  const mockOrder = {
    orderId: "ORD-2024-12345",
    customerName: "Rajesh Kumar",
    customerPhone: "+91 98765 43210",
    items: [
      { product_name: "Rice (Basmati)", quantity: 5, unit: "kg" },
      { product_name: "Oil (Sunflower)", quantity: 2, unit: "L" },
      { product_name: "Sugar", quantity: 1, unit: "kg" }
    ],
    totalAmount: 875.50,
    status: 'pending' as const,
    createdAt: new Date().toISOString()
  };

  return (
    <div className="p-6 bg-background max-w-md">
      <OrderCard
        {...mockOrder}
        onAccept={() => console.log('Order accepted')}
        onDecline={() => console.log('Order declined')}
      />
    </div>
  );
}
