import { useState, useEffect } from "react";
import { PublicNav } from "@/components/layout/PublicNav";
import { HotspotMap } from "@/components/map/HotspotMap";
import { useAccidentData } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { AlertTriangle, CheckCircle, MapPin, Navigation, Cloud, ThermometerSun, Activity } from "lucide-react";
import { cn } from "@/lib/utils";
import { queryClient } from "@/lib/queryClient";
import { mlPredictor } from "@/lib/mlPredictor";

export default function Home() {
  const { data: accidents, refetch } = useAccidentData();
  const [riskResult, setRiskResult] = useState<null | { level: 'low' | 'medium' | 'high', probability: number }>(null);
  const [loading, setLoading] = useState(false);
  const [selectedRoadType, setSelectedRoadType] = useState("highway");
  const [selectedWeather, setSelectedWeather] = useState("clear");
  const [trafficDensity, setTrafficDensity] = useState([50]);

  // Refetch accidents data when home page loads to pick up any new added risks
  useEffect(() => {
    queryClient.invalidateQueries({ queryKey: ['accidents'] });
    refetch();
  }, [refetch]);

  // Train ML model when accidents data loads
  useEffect(() => {
    if (accidents && accidents.length > 0) {
      mlPredictor.trainModel(accidents);
    }
  }, [accidents]);

  const handlePredict = () => {
    setLoading(true);
    // Use real ML model prediction
    setTimeout(() => {
      const currentHour = new Date().getHours();
      const prediction = mlPredictor.predict({
        roadType: selectedRoadType,
        weather: selectedWeather,
        trafficDensity: trafficDensity[0],
        hour: currentHour
      });

      setRiskResult(prediction);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      <PublicNav />
      
      <div className="flex-1 relative overflow-hidden">
        {/* Background Map */}
        <div className="absolute inset-0 z-0">
          <HotspotMap accidents={accidents} />
        </div>

        {/* Floating Prediction Panel */}
        <div className="absolute top-6 left-6 z-10 w-full max-w-sm animate-in slide-in-from-left-10 duration-500">
          <Card className="border-none shadow-2xl bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Navigation size={20} className="text-primary" />
                Check Route Safety
              </CardTitle>
              <CardDescription>
                Enter road conditions to predict accident risk using our ML model.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Road Type</Label>
                <Select value={selectedRoadType} onValueChange={setSelectedRoadType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select road type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Highway">Highway</SelectItem>
                    <SelectItem value="City Road">City Road</SelectItem>
                    <SelectItem value="Rural Road">Rural Road</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Weather Condition</Label>
                <Select value={selectedWeather} onValueChange={setSelectedWeather}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select weather" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Clear">Clear Sky</SelectItem>
                    <SelectItem value="Rainy">Rainy / Wet</SelectItem>
                    <SelectItem value="Foggy">Fog / Mist</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex justify-between">
                  <Label>Traffic Density</Label>
                  <span className="text-xs text-muted-foreground">{trafficDensity[0]}%</span>
                </div>
                <Slider value={trafficDensity} onValueChange={setTrafficDensity} max={100} step={1} />
              </div>
            </CardContent>
            
            <CardFooter className="flex flex-col gap-4">
              <Button 
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all" 
                size="lg"
                onClick={handlePredict}
                disabled={loading}
              >
                {loading ? "Calculating Risk..." : "Analyze Risk"}
              </Button>

              {riskResult && (
                <div className={cn(
                  "w-full p-4 rounded-lg border flex items-center gap-4 animate-in fade-in zoom-in duration-300",
                  riskResult.level === 'high' 
                    ? "bg-destructive/10 border-destructive/30 text-destructive" 
                    : "bg-yellow-500/10 border-yellow-500/30 text-yellow-700"
                )}>
                  <div className={cn(
                    "h-10 w-10 rounded-full flex items-center justify-center shrink-0",
                    riskResult.level === 'high' ? "bg-destructive text-destructive-foreground" : "bg-yellow-500 text-white"
                  )}>
                    {riskResult.level === 'high' ? <AlertTriangle size={20} /> : <CheckCircle size={20} />}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm uppercase tracking-wider">
                      {riskResult.level === 'high' ? "High Risk Detected" : "Moderate Caution"}
                    </h4>
                    <p className="text-xs opacity-80">
                      Confidence Score: <span className="font-mono font-bold">{riskResult.probability.toFixed(1)}%</span>
                    </p>
                  </div>
                </div>
              )}
            </CardFooter>
          </Card>
        </div>

        {/* Bottom Status Bar */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 bg-black/80 text-white px-6 py-2 rounded-full shadow-lg backdrop-blur-sm text-sm font-medium flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Cloud size={14} />
            <span>New Delhi: 28°C Clear</span>
          </div>
          <div className="h-4 w-px bg-white/20" />
          <div className="flex items-center gap-2">
            <Activity size={14} className="text-green-400" />
            <span>System Active</span>
          </div>
        </div>

      </div>
    </div>
  );
}
