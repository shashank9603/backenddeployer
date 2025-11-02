import { SidebarProvider } from "@/components/ui/sidebar";
import TopBar from '../TopBar';

export default function TopBarExample() {
  return (
    <SidebarProvider>
      <div className="flex h-screen w-full flex-col">
        <TopBar
          username="Rajesh Kumar"
          role="merchant"
          notificationCount={5}
          onNotificationsClick={() => console.log('Notifications clicked')}
          onLogout={() => console.log('Logout clicked')}
        />
        <main className="flex-1 p-6 bg-background">
          <h1 className="text-2xl font-bold">Dashboard Content</h1>
          <p className="text-muted-foreground mt-2">Top bar example with user menu and notifications</p>
        </main>
      </div>
    </SidebarProvider>
  );
}
