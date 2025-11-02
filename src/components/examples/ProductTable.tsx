import ProductTable from '../ProductTable';

export default function ProductTableExample() {
  const mockProducts = [
    { product_id: '1', product_name: 'Rice (Basmati)', price: 120, stock_qty: 50, unit: 'kg', category: 'Grains', reorder_level: 20 },
    { product_id: '2', product_name: 'Oil (Sunflower)', price: 180, stock_qty: 15, unit: 'L', category: 'Cooking Oil', reorder_level: 20 },
    { product_id: '3', product_name: 'Sugar', price: 45, stock_qty: 100, unit: 'kg', category: 'Sweeteners', reorder_level: 30 },
    { product_id: '4', product_name: 'Wheat Flour', price: 40, stock_qty: 200, unit: 'kg', category: 'Grains', reorder_level: 50 },
  ];

  return (
    <div className="p-6 bg-background">
      <ProductTable
        products={mockProducts}
        onEdit={(product) => console.log('Edit:', product)}
        onDelete={(id) => console.log('Delete:', id)}
      />
    </div>
  );
}
