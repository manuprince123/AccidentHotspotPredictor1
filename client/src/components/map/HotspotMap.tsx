import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import { AccidentData } from "@/lib/dataLoader";
import { cn } from "@/lib/utils";

interface HotspotMapProps {
  accidents: AccidentData[];
  className?: string;
  center?: [number, number];
  zoom?: number;
}

export function HotspotMap({ accidents, className, center = [20.5937, 78.9629], zoom = 5 }: HotspotMapProps) {
  return (
    <div className={cn("relative w-full h-full rounded-lg overflow-hidden border shadow-sm", className)}>
      <MapContainer 
        center={center} 
        zoom={zoom} 
        scrollWheelZoom={true} 
        className="w-full h-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        />
        {accidents.map((accident) => (
          <CircleMarker
            key={accident.accident_id}
            center={[accident.latitude, accident.longitude]}
            pathOptions={{
              fillColor: accident.is_hotspot === "yes" ? "#ef4444" : "#f59e0b",
              color: accident.is_hotspot === "yes" ? "#b91c1c" : "#d97706",
              weight: 1,
              opacity: 1,
              fillOpacity: 0.6,
            }}
            radius={accident.is_hotspot === "yes" ? 8 : 5}
          >
            <Popup>
              <div className="p-2 min-w-[200px]">
                <h3 className="font-bold text-sm mb-1">Accident #{accident.accident_id}</h3>
                <div className="space-y-1 text-xs text-muted-foreground">
                  <p><span className="font-semibold text-foreground">Severity:</span> {accident.severity}</p>
                  <p><span className="font-semibold text-foreground">Type:</span> {accident.road_type}</p>
                  <p><span className="font-semibold text-foreground">Weather:</span> {accident.weather}</p>
                  <p><span className="font-semibold text-foreground">Vehicle:</span> {accident.vehicle_type}</p>
                  <div className="mt-2 pt-2 border-t flex justify-between items-center">
                    <span className={cn(
                      "px-2 py-0.5 rounded text-[10px] uppercase font-bold",
                      accident.is_hotspot === "yes" 
                        ? "bg-destructive/10 text-destructive" 
                        : "bg-yellow-500/10 text-yellow-600"
                    )}>
                      {accident.is_hotspot === "yes" ? "High Risk Zone" : "Moderate Risk"}
                    </span>
                  </div>
                </div>
              </div>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>
      
      {/* Legend Overlay */}
      <div className="absolute bottom-4 right-4 bg-card/90 backdrop-blur p-3 rounded-md shadow-md z-[1000] text-xs border">
        <h4 className="font-semibold mb-2">Risk Levels</h4>
        <div className="flex items-center gap-2 mb-1">
          <span className="w-3 h-3 rounded-full bg-destructive/80 border border-destructive"></span>
          <span>High Risk (Hotspot)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-yellow-500/80 border border-yellow-600"></span>
          <span>Moderate Risk</span>
        </div>
      </div>
    </div>
  );
}
