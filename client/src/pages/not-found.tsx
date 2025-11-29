import { Link } from "wouter";
import { AlertTriangle, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-background p-4 text-center">
      <div className="h-24 w-24 bg-destructive/10 rounded-full flex items-center justify-center text-destructive mb-6 animate-bounce">
        <AlertTriangle size={48} strokeWidth={2} />
      </div>
      
      <h1 className="text-6xl font-heading font-bold text-foreground mb-2">404</h1>
      <h2 className="text-2xl font-semibold text-foreground/80 mb-4">Page Not Found</h2>
      
      <p className="text-muted-foreground max-w-md mb-8">
        The route you are trying to access does not exist or has been moved. 
        Please navigate back to the safety zone.
      </p>

      <Link href="/">
        <Button size="lg" className="gap-2">
          <Home size={18} />
          Return to Homepage
        </Button>
      </Link>
    </div>
  );
}
