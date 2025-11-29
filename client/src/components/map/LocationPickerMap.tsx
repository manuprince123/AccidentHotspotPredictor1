import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import L from "leaflet";

// Fix for default marker icon in React Leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

interface LocationPickerMapProps {
  lat: number;
  lng: number;
  onLocationSelect: (lat: number, lng: number) => void;
  className?: string;
}

function LocationMarker({ position, onLocationSelect }: { position: [number, number], onLocationSelect: (lat: number, lng: number) => void }) {
  const map = useMapEvents({
    click(e) {
      onLocationSelect(e.latlng.lat, e.latlng.lng);
      map.flyTo(e.latlng, map.getZoom());
    },
  });

  useEffect(() => {
    map.flyTo(position, map.getZoom());
  }, [position, map]);

  return position === null ? null : (
    <Marker position={position}></Marker>
  );
}

export function LocationPickerMap({ lat, lng, onLocationSelect, className }: LocationPickerMapProps) {
  return (
    <div className={cn("relative w-full h-full rounded-lg overflow-hidden border shadow-sm z-0", className)}>
      <MapContainer 
        center={[lat, lng]} 
        zoom={13} 
        scrollWheelZoom={true} 
        className="w-full h-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        />
        <LocationMarker position={[lat, lng]} onLocationSelect={onLocationSelect} />
      </MapContainer>
      
      <div className="absolute bottom-2 left-2 bg-card/90 backdrop-blur px-2 py-1 rounded text-[10px] border shadow-sm z-[1000]">
        Click map to set location
      </div>
    </div>
  );
}
