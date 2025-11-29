import { useState } from "react";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { AlertTriangle, FilePlus, MapPin, Save, Upload } from "lucide-react";

import { LocationPickerMap } from "@/components/map/LocationPickerMap";

export default function AddRisk() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [coords, setCoords] = useState({ lat: "28.7041", lng: "77.1025" });

  const handleLocationSelect = (lat: number, lng: number) => {
    setCoords({ lat: lat.toFixed(6), lng: lng.toFixed(6) });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Get form data
    const formData = new FormData(e.target as HTMLFormElement);
    const severity = formData.get('severity') || '2';
    const roadType = formData.get('roadType') || 'Highway';
    const weather = formData.get('weather') || 'Clear';
    const vehicleType = formData.get('vehicleType') || 'Car';
    
    // Create new risk record
    const newRisk = {
      accident_id: Date.now(),
      latitude: parseFloat(coords.lat),
      longitude: parseFloat(coords.lng),
      weather: weather as string,
      road_type: roadType as string,
      severity: parseInt(severity as string),
      hour_of_day: new Date().getHours(),
      vehicle_type: vehicleType as string,
      driver_age: 35,
      drunk_driver: "no",
      traffic_density: 3,
      road_condition: "Moderate",
      is_hotspot: "yes"
    };
    
    // Save to localStorage
    const existingRisks = JSON.parse(localStorage.getItem('addedRisks') || '[]');
    existingRisks.push(newRisk);
    localStorage.setItem('addedRisks', JSON.stringify(existingRisks));
    
    // Simulate AI training / Database update
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Data Uploaded Successfully ✓",
        description: `Risk added at (${coords.lat}, ${coords.lng}). Model training scheduled for 02:00 AM. Check main map to see the new hotspot!`,
        duration: 5000,
      });
      // Reset form
      (e.target as HTMLFormElement).reset?.();
      setCoords({ lat: "28.7041", lng: "77.1025" });
    }, 1500);
  };

  return (
    <div className="flex h-screen bg-background">
      <AppSidebar />
      
      <main className="flex-1 overflow-y-auto">
        <div className="p-8 max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-heading font-bold text-foreground flex items-center gap-3">
                <FilePlus className="text-primary" size={32} />
                Add Risk Data
              </h1>
              <p className="text-muted-foreground mt-1">
                Upload new accident reports to train the prediction model.
              </p>
            </div>
            <Button variant="outline" className="gap-2">
              <Upload size={16} />
              Bulk Upload CSV
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Form */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Accident Details</CardTitle>
                  <CardDescription>Enter specific parameters of the incident.</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label>Location Selection</Label>
                        <div className="h-[300px] w-full rounded-md overflow-hidden border">
                          <LocationPickerMap 
                            lat={parseFloat(coords.lat) || 28.7041} 
                            lng={parseFloat(coords.lng) || 77.1025} 
                            onLocationSelect={handleLocationSelect}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="space-y-2">
                          <Label>Latitude</Label>
                          <div className="relative">
                            <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input 
                              value={coords.lat} 
                              onChange={(e) => setCoords({...coords, lat: e.target.value})}
                              className="pl-9" 
                            />
                          </div>
                        </div>
                        <div className="space-y-2 mt-4">
                          <Label>Longitude</Label>
                          <div className="relative">
                            <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input 
                              value={coords.lng} 
                              onChange={(e) => setCoords({...coords, lng: e.target.value})}
                              className="pl-9" 
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label>Severity Level</Label>
                        <Select defaultValue="2" name="severity">
                          <SelectTrigger>
                            <SelectValue placeholder="Select severity" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">Fatal (Level 1)</SelectItem>
                            <SelectItem value="2">Severe Injury (Level 2)</SelectItem>
                            <SelectItem value="3">Minor Injury (Level 3)</SelectItem>
                            <SelectItem value="4">Property Damage Only</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Road Type</Label>
                        <Select defaultValue="city" name="roadType">
                          <SelectTrigger>
                            <SelectValue placeholder="Select road type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="highway">National Highway</SelectItem>
                            <SelectItem value="city">City Road</SelectItem>
                            <SelectItem value="rural">Rural Road</SelectItem>
                            <SelectItem value="expressway">Expressway</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Traffic Density (at time of accident)</Label>
                      <div className="pt-2">
                        <Slider defaultValue={[40]} max={100} step={1} className="py-4" />
                      </div>
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Low</span>
                        <span>Moderate</span>
                        <span>High</span>
                        <span>Congested</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label>Weather Condition</Label>
                        <Select defaultValue="clear" name="weather">
                          <SelectTrigger>
                            <SelectValue placeholder="Select weather" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="clear">Clear</SelectItem>
                            <SelectItem value="rainy">Rainy</SelectItem>
                            <SelectItem value="foggy">Foggy</SelectItem>
                            <SelectItem value="stormy">Stormy</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Road Condition</Label>
                        <Select defaultValue="good" name="roadCondition">
                          <SelectTrigger>
                            <SelectValue placeholder="Select condition" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="good">Good</SelectItem>
                            <SelectItem value="moderate">Moderate / Potholes</SelectItem>
                            <SelectItem value="bad">Bad / Under Construction</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Additional Notes</Label>
                      <Textarea placeholder="Describe the incident, cause, or specific hazards..." className="min-h-[100px]" />
                    </div>

                    <Button type="submit" size="lg" className="w-full" disabled={loading}>
                      {loading ? (
                        "Processing..."
                      ) : (
                        <>
                          <Save size={18} className="mr-2" />
                          Save & Update Model
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar Info */}
            <div className="space-y-6">
              <Card className="bg-sidebar text-sidebar-foreground border-sidebar-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle size={18} className="text-primary" />
                    Risk Factors
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <p className="opacity-80">
                    Adding accurate data helps the ML model identify new hotspots.
                  </p>
                  <ul className="space-y-2 list-disc list-inside opacity-80">
                    <li>Verify coordinates via GPS</li>
                    <li>Categorize severity strictly</li>
                    <li>Note weather conditions accurately</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Entries</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-start gap-3 pb-3 border-b last:border-0">
                      <div className="h-8 w-8 bg-muted rounded flex items-center justify-center shrink-0 text-xs font-mono">
                        #{1020 + i}
                      </div>
                      <div>
                        <p className="text-sm font-medium">Highway 42 Collision</p>
                        <p className="text-xs text-muted-foreground">2 hours ago • Severe</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
