import { Home, BarChart2, Map, FileText, Users, Settings, LogOut, AlertTriangle, FilePlus } from "lucide-react";
import { Link, useLocation, useRoute } from "wouter";
import { cn } from "@/lib/utils";

export function AppSidebar() {
  const [location] = useLocation();
  const [, navigate] = useRoute("/");

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/");
  };

  const navItems = [
    { icon: BarChart2, label: "Dashboard", href: "/admin/dashboard" },
    { icon: Map, label: "Hotspot Map", href: "/admin/map" },
    { icon: FilePlus, label: "Add Risk Data", href: "/admin/add-risk" },
    { icon: FileText, label: "Reports", href: "/admin/reports" },
    { icon: Users, label: "User Management", href: "/admin/users" },
    { icon: Settings, label: "Settings", href: "/admin/settings" },
  ];

  return (
    <div className="h-screen w-64 bg-sidebar text-sidebar-foreground flex flex-col border-r border-sidebar-border">
      <div className="p-6 flex items-center gap-3">
        <div className="h-8 w-8 bg-primary rounded-md flex items-center justify-center text-primary-foreground">
          <AlertTriangle size={20} strokeWidth={2.5} />
        </div>
        <h1 className="font-heading text-xl tracking-wide font-semibold">
          TRAFFIC<span className="text-primary">GUARD</span>
        </h1>
      </div>

      <div className="flex-1 px-4 py-4 space-y-1">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>
            <a
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium transition-colors",
                location === item.href
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
              )}
            >
              <item.icon size={18} />
              {item.label}
            </a>
          </Link>
        ))}
      </div>

      <div className="p-4 border-t border-sidebar-border">
        <button
          onClick={handleLogout}
          data-testid="button-logout"
          className="w-full flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
        >
          <LogOut size={18} />
          Sign Out
        </button>
      </div>
    </div>
  );
}
