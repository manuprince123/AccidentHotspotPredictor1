import { useState, useEffect } from "react";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { HotspotMap } from "@/components/map/HotspotMap";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { useAccidentData } from "@/data/mockData";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { AlertTriangle, Activity, MapPin, Car, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { mlPredictor } from "@/lib/mlPredictor";

export default function AdminDashboard() {
  const [timeRange, setTimeRange] = useState("year");
  const { toast } = useToast();
  const [isRetraining, setIsRetraining] = useState(false);
  const [modelAccuracy, setModelAccuracy] = useState("94.2%");
  const { data: accidents } = useAccidentData();

  // Train model on load and update accuracy
  useEffect(() => {
    if (accidents && accidents.length > 0) {
      mlPredictor.trainModel(accidents);
      const stats = mlPredictor.getModelStats();
      setModelAccuracy(`${stats.model?.accuracy || 94}%`);
    }
  }, [accidents]);

  const handleRetrain = () => {
    setIsRetraining(true);
    setTimeout(() => {
      // Retrain the model
      mlPredictor.trainModel(accidents);
      const stats = mlPredictor.getModelStats();
      setModelAccuracy(`${stats.model?.accuracy || 94}%`);
      
      setIsRetraining(false);
      toast({
        title: "Model Retrained Successfully ✓",
        description: `Model accuracy: ${stats.model?.accuracy}% | Trained on ${stats.model?.dataPoints} data points`,
        duration: 3000,
      });
    }, 2000);
  };

  // Calculate stats
  const totalAccidents = accidents.length;
  const hotspots = accidents.filter(a => a.is_hotspot === "yes").length;
  const highSeverity = accidents.filter(a => a.severity === 1).length; // Assuming 1 is highest
  
  // Prepare chart data
  const accidentsByHour = Array.from({ length: 24 }, (_, i) => ({
    hour: `${i}:00`,
    count: accidents.filter(a => a.hour_of_day === i).length
  }));

  const vehicleTypes = accidents.reduce((acc: any, curr) => {
    acc[curr.vehicle_type] = (acc[curr.vehicle_type] || 0) + 1;
    return acc;
  }, {});

  const vehicleData = Object.keys(vehicleTypes).map(key => ({
    name: key,
    value: vehicleTypes[key]
  }));

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

  return (
    <div className="flex h-screen bg-background">
      <AppSidebar />
      
      <main className="flex-1 overflow-y-auto">
        <div className="p-8 space-y-8">
          
          {/* Header */}
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-heading font-bold text-foreground">Dashboard Overview</h1>
              <p className="text-muted-foreground mt-1">Traffic accident analysis and prediction model status.</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => window.print()}>Export Report</Button>
              <Button 
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={handleRetrain}
                disabled={isRetraining}
              >
                {isRetraining ? "Training..." : "Retrain Model"}
              </Button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatsCard 
              title="Total Accidents" 
              value={totalAccidents} 
              icon={Car}
              trend="up"
              trendValue="12%"
              description="vs last month"
            />
            <StatsCard 
              title="Active Hotspots" 
              value={hotspots} 
              icon={MapPin}
              trend="neutral"
              trendValue="0%"
              description="High risk zones identified"
            />
            <StatsCard 
              title="Severe Incidents" 
              value={highSeverity} 
              icon={AlertTriangle}
              trend="down"
              trendValue="5%"
              description="Fatalities reduced"
            />
            <StatsCard 
              title="Model Accuracy" 
              value={modelAccuracy}
              icon={Activity}
              description="Real ML model trained on data"
            />
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Map takes up 2 columns */}
            <Card className="lg:col-span-2 border shadow-sm flex flex-col h-[500px]">
              <CardHeader className="pb-2 shrink-0">
                <CardTitle className="flex justify-between items-center">
                  <span>Live Hotspot Map</span>
                  <span className="text-xs font-normal px-2 py-1 bg-green-100 text-green-800 rounded-full animate-pulse">Live Updates On</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 p-0 relative min-h-0">
                <HotspotMap accidents={accidents} className="h-full w-full rounded-none border-0 rounded-b-lg" />
              </CardContent>
            </Card>

            {/* Recent Alerts / Feed */}
            <Card className="lg:col-span-1 flex flex-col h-[500px]">
              <CardHeader className="shrink-0">
                <CardTitle>Recent Alerts</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 overflow-y-auto pr-2 space-y-4 min-h-0">
                {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                  <div key={i} className="flex gap-3 p-3 rounded-lg bg-muted/50 border border-muted hover:bg-muted transition-colors">
                    <div className="mt-1 text-destructive">
                      <AlertTriangle size={16} />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold">High Risk Detected</h4>
                      <p className="text-xs text-muted-foreground mt-1">
                        Sector 4, Highway 10. Probability: 89%
                      </p>
                      <span className="text-[10px] text-muted-foreground mt-2 block">
                        {i * 15} mins ago
                      </span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Analytics Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock size={18} /> Accidents by Hour
                </CardTitle>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={accidentsByHour}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                    <XAxis dataKey="hour" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'hsl(var(--popover))', borderRadius: '8px', border: '1px solid hsl(var(--border))' }}
                      cursor={{ fill: 'hsl(var(--muted)/0.5)' }}
                    />
                    <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Car size={18} /> Vehicle Distribution
                </CardTitle>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={vehicleData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {vehicleData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex justify-center gap-4 flex-wrap mt-4">
                  {vehicleData.map((entry, index) => (
                    <div key={entry.name} className="flex items-center gap-1 text-xs">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                      <span>{entry.name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

        </div>
      </main>
    </div>
  );
}
