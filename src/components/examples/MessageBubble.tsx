import MessageBubble from '../MessageBubble';

export default function MessageBubbleExample() {
  return (
    <div className="p-6 bg-background max-w-2xl mx-auto space-y-4">
      <MessageBubble
        role="user"
        content="I want to order 5kg rice and 2L oil"
        timestamp={new Date().toISOString()}
        intent="add_to_cart"
      />
      <MessageBubble
        role="assistant"
        content="I've added 5kg rice and 2L oil to your cart. Your total is ₹1,080. Would you like to confirm your order?"
        timestamp={new Date(Date.now() + 1000).toISOString()}
      />
      <MessageBubble
        role="user"
        content="Yes, confirm the order"
        timestamp={new Date(Date.now() + 2000).toISOString()}
        intent="confirm_order"
      />
    </div>
  );
}
