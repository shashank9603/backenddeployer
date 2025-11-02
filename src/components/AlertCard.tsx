import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertTriangle, AlertCircle, Info, X } from "lucide-react";

interface AlertCardProps {
  title: string;
  message: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  createdAt: string;
  onDismiss?: () => void;
}

const priorityConfig = {
  low: { icon: Info, color: 'text-gray-600 bg-gray-100 dark:bg-gray-800', borderColor: 'border-l-gray-500' },
  medium: { icon: Info, color: 'text-yellow-700 bg-yellow-100 dark:bg-yellow-900/20', borderColor: 'border-l-yellow-500' },
  high: { icon: AlertCircle, color: 'text-orange-700 bg-orange-100 dark:bg-orange-900/20', borderColor: 'border-l-orange-500' },
  critical: { icon: AlertTriangle, color: 'text-red-700 bg-red-100 dark:bg-red-900/20', borderColor: 'border-l-red-500' }
};

export default function AlertCard({ title, message, priority, createdAt, onDismiss }: AlertCardProps) {
  const config = priorityConfig[priority];
  const Icon = config.icon;

  return (
    <Card className={`border-l-4 ${config.borderColor} ${config.color}`}>
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
        <div className="flex items-start gap-3 flex-1">
          <Icon className="h-5 w-5 mt-0.5" />
          <div className="flex-1">
            <h4 className="font-semibold" data-testid="alert-title">{title}</h4>
            <Badge variant="outline" className="mt-1">
              {priority.toUpperCase()}
            </Badge>
          </div>
        </div>
        {onDismiss && (
          <Button
            data-testid="button-dismiss-alert"
            variant="ghost"
            size="sm"
            onClick={onDismiss}
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </CardHeader>
      <CardContent className="pl-11">
        <p className="text-sm" data-testid="alert-message">{message}</p>
        <p className="text-xs text-muted-foreground mt-2">
          {new Date(createdAt).toLocaleString()}
        </p>
      </CardContent>
    </Card>
  );
}
