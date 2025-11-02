import { useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Edit, Trash2, Search } from "lucide-react";

interface Product {
  product_id: string;
  product_name: string;
  price: number;
  stock_qty: number;
  unit: string;
  category?: string;
  reorder_level?: number;
}

interface ProductTableProps {
  products: Product[];
  onEdit?: (product: Product) => void;
  onDelete?: (productId: string) => void;
}

export default function ProductTable({ products, onEdit, onDelete }: ProductTableProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = products.filter(p =>
    p.product_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (p.category?.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const isLowStock = (product: Product) => {
    return product.reorder_level && product.stock_qty < product.reorder_level;
  };

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          data-testid="input-search-products"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Product Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead className="text-right">Stock</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredProducts.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                  No products found
                </TableCell>
              </TableRow>
            ) : (
              filteredProducts.map((product) => (
                <TableRow key={product.product_id} className="hover:bg-blue-50 dark:hover:bg-blue-950/20">
                  <TableCell className="font-medium" data-testid={`product-name-${product.product_id}`}>
                    {product.product_name}
                  </TableCell>
                  <TableCell>{product.category || 'Uncategorized'}</TableCell>
                  <TableCell className="text-right font-mono">₹{product.price.toFixed(2)}</TableCell>
                  <TableCell className="text-right font-mono">
                    {product.stock_qty} {product.unit}
                  </TableCell>
                  <TableCell>
                    {isLowStock(product) ? (
                      <Badge variant="destructive" className="gap-1">
                        Low Stock
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="bg-green-500 text-white">
                        In Stock
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      {onEdit && (
                        <Button
                          data-testid={`button-edit-${product.product_id}`}
                          size="sm"
                          variant="ghost"
                          onClick={() => onEdit(product)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                      )}
                      {onDelete && (
                        <Button
                          data-testid={`button-delete-${product.product_id}`}
                          size="sm"
                          variant="ghost"
                          onClick={() => onDelete(product.product_id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
