import { useState } from "react";
import { PublicNav } from "@/components/layout/PublicNav";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { AlertTriangle, Camera, MapPin, Send } from "lucide-react";
import { LocationPickerMap } from "@/components/map/LocationPickerMap";

export default function ReportIncident() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [coords, setCoords] = useState({ lat: 28.7041, lng: 77.1025 });

  const handleLocationSelect = (lat: number, lng: number) => {
    setCoords({ lat, lng });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Incident Reported",
        description: "Thank you. The traffic authority has been notified.",
        duration: 5000,
      });
    }, 1500);
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      <PublicNav />
      
      <div className="flex-1 overflow-y-auto bg-muted/20 p-4 md:p-8">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-heading font-bold text-foreground mb-2">Report Traffic Incident</h1>
            <p className="text-muted-foreground">Help improve road safety by reporting accidents or hazards.</p>
          </div>

          <Card className="border-t-4 border-t-primary">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="text-primary" size={24} />
                Incident Details
              </CardTitle>
              <CardDescription>Please provide accurate information to help emergency responders.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="space-y-2">
                  <Label>Location</Label>
                  <div className="h-[250px] w-full rounded-md overflow-hidden border">
                    <LocationPickerMap 
                      lat={coords.lat} 
                      lng={coords.lng} 
                      onLocationSelect={handleLocationSelect}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                    <MapPin size={12} /> 
                    Selected: {coords.lat.toFixed(6)}, {coords.lng.toFixed(6)}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Incident Type</Label>
                    <Select required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="accident">Accident / Collision</SelectItem>
                        <SelectItem value="hazard">Road Hazard / Pothole</SelectItem>
                        <SelectItem value="traffic">Heavy Traffic / Blockage</SelectItem>
                        <SelectItem value="breakdown">Vehicle Breakdown</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Severity</Label>
                    <Select required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select severity" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="minor">Minor (No Injuries)</SelectItem>
                        <SelectItem value="major">Major (Injuries/Blocked Road)</SelectItem>
                        <SelectItem value="critical">Critical (Emergency Needed)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea placeholder="Describe what happened..." className="min-h-[100px]" required />
                </div>

                <div className="space-y-2">
                  <Label>Photo Evidence (Optional)</Label>
                  <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center hover:bg-muted/50 transition-colors cursor-pointer">
                    <Camera className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
                    <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Your Name (Optional)</Label>
                    <Input placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <Label>Contact Number</Label>
                    <Input placeholder="+91 98765 43210" required />
                  </div>
                </div>

                <Button type="submit" size="lg" className="w-full" disabled={loading}>
                  {loading ? "Submitting..." : (
                    <>
                      <Send size={18} className="mr-2" />
                      Submit Report
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
