import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle2, XCircle, Clock, Package, User, Phone } from "lucide-react";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import type { Order } from "@shared/schema";

interface OrderItem {
  product_name: string;
  quantity: number;
  unit: string;
}

export default function Orders() {
  const { toast } = useToast();

  const { data: orders = [], isLoading } = useQuery<Order[]>({
    queryKey: ["/api/merchant/orders"],
  });

  const acceptMutation = useMutation({
    mutationFn: async (orderId: string) => {
      const res = await apiRequest("POST", `/api/merchant/orders/${orderId}/accept`);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/merchant/orders"] });
      toast({
        title: "Order Accepted",
        description: "The order has been successfully accepted.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const declineMutation = useMutation({
    mutationFn: async (orderId: string) => {
      const res = await apiRequest("POST", `/api/merchant/orders/${orderId}/decline`);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/merchant/orders"] });
      toast({
        title: "Order Declined",
        description: "The order has been declined.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return (
          <Badge variant="secondary" className="bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300">
            <Clock className="mr-1 h-3 w-3" />
            Pending
          </Badge>
        );
      case "accepted":
        return (
          <Badge variant="secondary" className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300">
            <CheckCircle2 className="mr-1 h-3 w-3" />
            Accepted
          </Badge>
        );
      case "declined":
        return (
          <Badge variant="secondary" className="bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300">
            <XCircle className="mr-1 h-3 w-3" />
            Declined
          </Badge>
        );
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const filterOrders = (status?: string) => {
    if (!status) return orders;
    return orders.filter((order) => order.status === status);
  };

  const OrderCard = ({ order }: { order: Order }) => (
    <Card key={order.id} data-testid={`card-order-${order.id}`}>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <CardTitle className="text-lg" data-testid={`text-order-id-${order.id}`}>
              Order #{order.id.slice(0, 8)}
            </CardTitle>
            <CardDescription data-testid={`text-order-date-${order.id}`}>
              {order.createdAt ? format(new Date(order.createdAt), "PPp") : "N/A"}
            </CardDescription>
          </div>
          <div data-testid={`badge-status-${order.id}`}>
            {getStatusBadge(order.status)}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium" data-testid={`text-customer-name-${order.id}`}>
                  {order.customerName}
                </p>
                <p className="text-xs text-muted-foreground">Customer</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium" data-testid={`text-customer-phone-${order.id}`}>
                  {order.customerPhone}
                </p>
                <p className="text-xs text-muted-foreground">Phone</p>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2">
              <Package className="h-4 w-4 text-muted-foreground" />
              <p className="text-sm font-medium">Order Items</p>
            </div>
            <div className="space-y-1">
              {(order.items as unknown as OrderItem[]).map((item: OrderItem, idx: number) => (
                <div
                  key={idx}
                  className="flex justify-between text-sm"
                  data-testid={`text-order-item-${order.id}-${idx}`}
                >
                  <span className="text-muted-foreground">
                    {item.product_name} ({item.quantity} {item.unit})
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t">
            <div>
              <p className="text-sm text-muted-foreground">Total Amount</p>
              <p className="text-xl font-bold" data-testid={`text-order-total-${order.id}`}>
                ₹{order.totalAmount.toFixed(2)}
              </p>
            </div>

            {order.status === "pending" && (
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => declineMutation.mutate(order.id)}
                  disabled={declineMutation.isPending}
                  data-testid={`button-decline-${order.id}`}
                >
                  <XCircle className="mr-2 h-4 w-4" />
                  Decline
                </Button>
                <Button
                  onClick={() => acceptMutation.mutate(order.id)}
                  disabled={acceptMutation.isPending}
                  data-testid={`button-accept-${order.id}`}
                >
                  <CheckCircle2 className="mr-2 h-4 w-4" />
                  Accept
                </Button>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <Card key={i}>
              <CardHeader>
                <div className="h-6 bg-muted animate-pulse rounded" />
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="h-4 bg-muted animate-pulse rounded w-3/4" />
                  <div className="h-4 bg-muted animate-pulse rounded w-1/2" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold" data-testid="heading-orders">
          Orders
        </h1>
        <p className="text-muted-foreground">
          Manage and process customer orders
        </p>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all" data-testid="tab-all-orders">
            All Orders ({orders.length})
          </TabsTrigger>
          <TabsTrigger value="pending" data-testid="tab-pending-orders">
            Pending ({filterOrders("pending").length})
          </TabsTrigger>
          <TabsTrigger value="accepted" data-testid="tab-accepted-orders">
            Accepted ({filterOrders("accepted").length})
          </TabsTrigger>
          <TabsTrigger value="declined" data-testid="tab-declined-orders">
            Declined ({filterOrders("declined").length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {orders.length === 0 ? (
            <Card>
              <CardContent className="py-10 text-center text-muted-foreground">
                No orders found
              </CardContent>
            </Card>
          ) : (
            orders.map((order) => <OrderCard key={order.id} order={order} />)
          )}
        </TabsContent>

        <TabsContent value="pending" className="space-y-4">
          {filterOrders("pending").length === 0 ? (
            <Card>
              <CardContent className="py-10 text-center text-muted-foreground">
                No pending orders
              </CardContent>
            </Card>
          ) : (
            filterOrders("pending").map((order) => <OrderCard key={order.id} order={order} />)
          )}
        </TabsContent>

        <TabsContent value="accepted" className="space-y-4">
          {filterOrders("accepted").length === 0 ? (
            <Card>
              <CardContent className="py-10 text-center text-muted-foreground">
                No accepted orders
              </CardContent>
            </Card>
          ) : (
            filterOrders("accepted").map((order) => <OrderCard key={order.id} order={order} />)
          )}
        </TabsContent>

        <TabsContent value="declined" className="space-y-4">
          {filterOrders("declined").length === 0 ? (
            <Card>
              <CardContent className="py-10 text-center text-muted-foreground">
                No declined orders
              </CardContent>
            </Card>
          ) : (
            filterOrders("declined").map((order) => <OrderCard key={order.id} order={order} />)
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
