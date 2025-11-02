import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/lib/auth";
import Login from "@/pages/Login";
import MerchantDashboard from "@/pages/MerchantDashboard";
import AdminDashboard from "@/pages/AdminDashboard";
import OrdersPage from "@/pages/OrdersPage";
import NotFound from "@/pages/not-found";

function AppRouter() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <Switch>
      <Route path="/">
        {user ? (
          user.role === 'admin' ? <AdminDashboard /> : <MerchantDashboard />
        ) : (
          <Login />
        )}
      </Route>
      
      <Route path="/merchant">
        {user?.role === 'merchant' ? (
          <MerchantDashboard />
        ) : (
          <Login />
        )}
      </Route>
      
      <Route path="/merchant/orders">
        {user?.role === 'merchant' ? (
          <OrdersPage />
        ) : (
          <Login />
        )}
      </Route>
      
      <Route path="/admin">
        {user?.role === 'admin' ? (
          <AdminDashboard />
        ) : (
          <Login />
        )}
      </Route>
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <AppRouter />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
