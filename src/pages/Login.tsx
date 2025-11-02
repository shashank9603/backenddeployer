import { useState } from "react";
import LoginForm from "@/components/LoginForm";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/lib/auth";

export default function Login() {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const { login } = useAuth();

  const handleLogin = async (username: string, password: string) => {
    setIsLoading(true);
    
    try {
      await login(username, password);
      toast({
        title: "Login Successful",
        description: `Welcome back, ${username}!`,
      });
    } catch (error) {
      toast({
        title: "Login Failed",
        description: error instanceof Error ? error.message : "Invalid credentials",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-white text-2xl font-bold mb-4">
            V
          </div>
          <h1 className="text-4xl font-bold tracking-tight">VyaapaarAI</h1>
          <p className="text-muted-foreground">WhatsApp Business Assistant</p>
        </div>
        
        <LoginForm onLogin={handleLogin} isLoading={isLoading} />
        
        <div className="text-center text-sm text-muted-foreground">
          <p>Demo Credentials:</p>
          <p className="font-mono">admin / admin (Admin Portal)</p>
          <p className="font-mono">merchant / merchant (Merchant Portal)</p>
        </div>
      </div>
    </div>
  );
}
