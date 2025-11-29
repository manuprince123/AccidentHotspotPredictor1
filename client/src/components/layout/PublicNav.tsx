import { Link } from "wouter";
import { AlertTriangle, LogIn } from "lucide-react";

export function PublicNav() {
  return (
    <nav className="h-16 border-b bg-card flex items-center justify-between px-6 lg:px-12">
      <div className="flex items-center gap-3">
        <div className="h-8 w-8 bg-primary rounded-md flex items-center justify-center text-primary-foreground">
          <AlertTriangle size={20} strokeWidth={2.5} />
        </div>
        <span className="font-heading text-xl font-bold tracking-tight">
          TRAFFIC<span className="text-primary">GUARD</span> Public Portal
        </span>
      </div>

      <div className="flex items-center gap-6">
        <Link href="/">
          <a className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
            Live Map
          </a>
        </Link>
        <Link href="/report">
          <a className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
            Report Incident
          </a>
        </Link>
        <Link href="/login">
          <a className="flex items-center gap-2 text-sm font-medium bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors">
            <LogIn size={16} />
            Authority Login
          </a>
        </Link>
      </div>
    </nav>
  );
}
