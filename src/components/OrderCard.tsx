import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, X, Clock, Package } from "lucide-react";

interface OrderItem {
  product_name: string;
  quantity: number;
  unit: string;
}

interface OrderCardProps {
  orderId: string;
  customerName: string;
  customerPhone: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'accepted' | 'declined' | 'completed';
  createdAt: string;
  onAccept?: () => void;
  onDecline?: () => void;
  isActionLoading?: boolean;
}

const statusConfig = {
  pending: { label: 'Pending', color: 'bg-yellow-500', icon: Clock },
  accepted: { label: 'Accepted', color: 'bg-green-500', icon: Check },
  declined: { label: 'Declined', color: 'bg-red-500', icon: X },
  completed: { label: 'Completed', color: 'bg-blue-600', icon: Package }
};

export default function OrderCard({
  orderId,
  customerName,
  customerPhone,
  items,
  totalAmount,
  status,
  createdAt,
  onAccept,
  onDecline,
  isActionLoading = false
}: OrderCardProps) {
  const config = statusConfig[status];
  const StatusIcon = config.icon;

  return (
    <Card className="hover-elevate">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
        <div>
          <h3 className="font-mono text-sm font-semibold" data-testid={`order-id-${orderId}`}>
            #{orderId.slice(0, 8)}
          </h3>
          <p className="text-sm text-muted-foreground">{new Date(createdAt).toLocaleString()}</p>
        </div>
        <Badge variant="secondary" className={`${config.color} text-white gap-1`}>
          <StatusIcon className="h-3 w-3" />
          {config.label}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-3">
        <div>
          <p className="font-medium" data-testid="customer-name">{customerName}</p>
          <p className="text-sm font-mono text-muted-foreground">{customerPhone}</p>
        </div>
        <div className="space-y-1">
          <p className="text-sm font-medium">Items:</p>
          {items.slice(0, 3).map((item, idx) => (
            <p key={idx} className="text-sm text-muted-foreground">
              • {item.product_name} - {item.quantity} {item.unit}
            </p>
          ))}
          {items.length > 3 && (
            <p className="text-sm text-muted-foreground">... and {items.length - 3} more</p>
          )}
        </div>
        <div className="pt-2 border-t">
          <p className="flex justify-between items-center">
            <span className="text-sm font-medium">Total:</span>
            <span className="text-lg font-bold" data-testid="order-total">₹{totalAmount.toFixed(2)}</span>
          </p>
        </div>
      </CardContent>
      {status === 'pending' && (onAccept || onDecline) && (
        <CardFooter className="flex gap-2 pt-0">
          {onAccept && (
            <Button
              data-testid="button-accept-order"
              onClick={onAccept}
              disabled={isActionLoading}
              className="flex-1"
            >
              <Check className="h-4 w-4 mr-1" />
              Accept
            </Button>
          )}
          {onDecline && (
            <Button
              data-testid="button-decline-order"
              onClick={onDecline}
              disabled={isActionLoading}
              variant="outline"
              className="flex-1"
            >
              <X className="h-4 w-4 mr-1" />
              Decline
            </Button>
          )}
        </CardFooter>
      )}
    </Card>
  );
}
