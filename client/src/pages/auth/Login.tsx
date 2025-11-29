import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertTriangle, Lock } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

export default function Login() {
  const [_, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLocation("/admin/dashboard");
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden">
      {/* Abstract Background Pattern */}
      <div className="absolute inset-0 bg-grid-black/[0.02] -z-10" />
      <div className="absolute h-full w-full bg-gradient-to-tr from-primary/5 via-background to-background -z-10" />

      <Card className="w-full max-w-md border shadow-xl bg-card/80 backdrop-blur">
        <CardHeader className="space-y-3 text-center pb-8">
          <div className="mx-auto h-12 w-12 bg-primary rounded-xl flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/20 mb-2">
            <AlertTriangle size={28} strokeWidth={2.5} />
          </div>
          <CardTitle className="text-2xl font-heading tracking-tight">Admin Access</CardTitle>
          <CardDescription>
            Authorized personnel only. Log in to access the Traffic Accident Prediction System.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Official Email</Label>
              <Input id="email" type="email" placeholder="admin@traffic.gov.in" required className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <a href="#" className="text-xs text-primary hover:underline">Forgot password?</a>
              </div>
              <div className="relative">
                <Input id="password" type="password" required className="bg-background/50 pl-10" />
                <Lock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              </div>
            </div>
            <Button type="submit" className="w-full mt-4" size="lg" disabled={isLoading}>
              {isLoading ? "Authenticating..." : "Secure Login"}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="justify-center border-t pt-6 pb-6">
          <p className="text-xs text-muted-foreground text-center max-w-xs">
            Restricted System. All activities are monitored and logged for security purposes.
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
