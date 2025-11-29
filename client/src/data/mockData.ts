import { useQuery } from "@tanstack/react-query";
import { loadAccidentData, AccidentData } from "@/lib/dataLoader";

// Fallback mock data in case CSV fails to load or for initial render if needed
export const FALLBACK_ACCIDENTS: AccidentData[] = [
  { accident_id: 1, latitude: 28.7095, longitude: 77.0963, weather: "Clear", road_type: "Highway", severity: 1, hour_of_day: 1, vehicle_type: "Bus", driver_age: 53, drunk_driver: "no", traffic_density: 2, road_condition: "Moderate", is_hotspot: "yes" },
  { accident_id: 2, latitude: 19.0787, longitude: 72.8878, weather: "Clear", road_type: "Rural Road", severity: 3, hour_of_day: 10, vehicle_type: "Bus", driver_age: 42, drunk_driver: "no", traffic_density: 4, road_condition: "Bad", is_hotspot: "yes" },
];

export function useAccidentData() {
  return useQuery({
    queryKey: ['accidents'],
    queryFn: loadAccidentData,
    initialData: FALLBACK_ACCIDENTS,
    staleTime: 1000 * 60 * 60, // Data is static for 1 hour
  });
}

// Keep the named export for backward compatibility with existing code, 
// but it will now point to an empty array initially or we should refactor usage.
// For now, let's export the fallback as MOCK_ACCIDENTS so the app doesn't break immediately
// while we refactor components to use the hook.
export const MOCK_ACCIDENTS = FALLBACK_ACCIDENTS;
