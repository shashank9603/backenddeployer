import { Badge } from "@/components/ui/badge";

interface MessageBubbleProps {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  intent?: string;
}

export default function MessageBubble({ role, content, timestamp, intent }: MessageBubbleProps) {
  const isCustomer = role === 'user';
  
  return (
    <div className={`flex ${isCustomer ? 'justify-start' : 'justify-end'} mb-4`}>
      <div className={`max-w-[70%] space-y-1`}>
        {intent && isCustomer && (
          <Badge variant="outline" className="text-xs mb-1">
            {intent}
          </Badge>
        )}
        <div
          className={`rounded-lg px-4 py-2 ${
            isCustomer
              ? 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100'
              : 'bg-blue-600 text-white'
          }`}
          data-testid={`message-${role}`}
        >
          <p className="text-sm whitespace-pre-wrap">{content}</p>
        </div>
        <p className="text-xs text-muted-foreground px-1">
          {new Date(timestamp).toLocaleTimeString()}
        </p>
      </div>
    </div>
  );
}
