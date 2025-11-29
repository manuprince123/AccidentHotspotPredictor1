import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/public/Home";
import Login from "@/pages/auth/Login";
import AdminDashboard from "@/pages/admin/Dashboard";
import AddRisk from "@/pages/admin/AddRisk";
import Reports from "@/pages/admin/Reports";
import UserManagement from "@/pages/admin/UserManagement";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/login" component={Login} />
      <Route path="/admin/dashboard" component={AdminDashboard} />
      <Route path="/admin/add-risk" component={AddRisk} />
      <Route path="/admin/reports" component={Reports} />
      <Route path="/admin/users" component={UserManagement} />
      <Route path="/admin/map" component={AdminDashboard} /> {/* Reuse dashboard for demo map link */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
