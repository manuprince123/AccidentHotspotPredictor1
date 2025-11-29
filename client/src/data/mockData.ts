
export interface AccidentData {
  accident_id: number;
  latitude: number;
  longitude: number;
  weather: string;
  road_type: string;
  severity: number;
  hour_of_day: number;
  vehicle_type: string;
  driver_age: number;
  drunk_driver: string;
  traffic_density: number;
  road_condition: string;
  is_hotspot: string;
}

// Sample data based on the user's CSV
export const MOCK_ACCIDENTS: AccidentData[] = [
  { accident_id: 1, latitude: 28.7095, longitude: 77.0963, weather: "Clear", road_type: "Highway", severity: 1, hour_of_day: 1, vehicle_type: "Bus", driver_age: 53, drunk_driver: "no", traffic_density: 2, road_condition: "Moderate", is_hotspot: "yes" },
  { accident_id: 2, latitude: 19.0787, longitude: 72.8878, weather: "Clear", road_type: "Rural Road", severity: 3, hour_of_day: 10, vehicle_type: "Bus", driver_age: 42, drunk_driver: "no", traffic_density: 4, road_condition: "Bad", is_hotspot: "yes" },
  { accident_id: 3, latitude: 13.0850, longitude: 80.2659, weather: "Fog", road_type: "Highway", severity: 1, hour_of_day: 10, vehicle_type: "Bike", driver_age: 47, drunk_driver: "no", traffic_density: 2, road_condition: "Bad", is_hotspot: "no" },
  { accident_id: 4, latitude: 13.0687, longitude: 80.2567, weather: "Clear", road_type: "Rural Road", severity: 2, hour_of_day: 5, vehicle_type: "Car", driver_age: 35, drunk_driver: "no", traffic_density: 3, road_condition: "Good", is_hotspot: "no" },
  { accident_id: 5, latitude: 19.0516, longitude: 72.8837, weather: "Clear", road_type: "City Road", severity: 2, hour_of_day: 2, vehicle_type: "Bike", driver_age: 24, drunk_driver: "no", traffic_density: 1, road_condition: "Good", is_hotspot: "yes" },
  { accident_id: 6, latitude: 19.0689, longitude: 72.8563, weather: "Rainy", road_type: "Rural Road", severity: 1, hour_of_day: 22, vehicle_type: "Bus", driver_age: 44, drunk_driver: "no", traffic_density: 4, road_condition: "Good", is_hotspot: "yes" },
  { accident_id: 8, latitude: 28.6925, longitude: 77.1062, weather: "Clear", road_type: "Highway", severity: 3, hour_of_day: 2, vehicle_type: "Bike", driver_age: 54, drunk_driver: "no", traffic_density: 1, road_condition: "Bad", is_hotspot: "yes" },
  { accident_id: 9, latitude: 19.0769, longitude: 72.8843, weather: "Cloudy", road_type: "City Road", severity: 2, hour_of_day: 0, vehicle_type: "Truck", driver_age: 25, drunk_driver: "no", traffic_density: 4, road_condition: "Good", is_hotspot: "yes" },
  { accident_id: 10, latitude: 19.0789, longitude: 72.8713, weather: "Fog", road_type: "Rural Road", severity: 2, hour_of_day: 1, vehicle_type: "Bus", driver_age: 28, drunk_driver: "no", traffic_density: 4, road_condition: "Moderate", is_hotspot: "yes" },
  { accident_id: 11, latitude: 28.7154, longitude: 77.1062, weather: "Cloudy", road_type: "Rural Road", severity: 1, hour_of_day: 14, vehicle_type: "Bus", driver_age: 41, drunk_driver: "no", traffic_density: 2, road_condition: "Moderate", is_hotspot: "yes" },
  { accident_id: 13, latitude: 19.0792, longitude: 72.8637, weather: "Clear", road_type: "City Road", severity: 1, hour_of_day: 7, vehicle_type: "Auto", driver_age: 47, drunk_driver: "yes", traffic_density: 2, road_condition: "Bad", is_hotspot: "yes" },
  { accident_id: 14, latitude: 19.0781, longitude: 72.8865, weather: "Cloudy", road_type: "City Road", severity: 1, hour_of_day: 15, vehicle_type: "Bike", driver_age: 69, drunk_driver: "no", traffic_density: 2, road_condition: "Good", is_hotspot: "yes" },
  { accident_id: 18, latitude: 28.7099, longitude: 77.1113, weather: "Cloudy", road_type: "City Road", severity: 1, hour_of_day: 7, vehicle_type: "Car", driver_age: 56, drunk_driver: "no", traffic_density: 1, road_condition: "Bad", is_hotspot: "yes" },
  { accident_id: 21, latitude: 19.0906, longitude: 72.8664, weather: "Rainy", road_type: "Highway", severity: 1, hour_of_day: 2, vehicle_type: "Car", driver_age: 60, drunk_driver: "no", traffic_density: 1, road_condition: "Bad", is_hotspot: "yes" },
  { accident_id: 23, latitude: 28.6947, longitude: 77.1103, weather: "Cloudy", road_type: "Highway", severity: 3, hour_of_day: 4, vehicle_type: "Truck", driver_age: 37, drunk_driver: "no", traffic_density: 3, road_condition: "Good", is_hotspot: "yes" },
  { accident_id: 24, latitude: 28.6779, longitude: 77.1107, weather: "Cloudy", road_type: "City Road", severity: 2, hour_of_day: 0, vehicle_type: "Car", driver_age: 58, drunk_driver: "yes", traffic_density: 1, road_condition: "Moderate", is_hotspot: "yes" },
  { accident_id: 25, latitude: 28.7056, longitude: 77.1013, weather: "Fog", road_type: "Highway", severity: 3, hour_of_day: 4, vehicle_type: "Auto", driver_age: 64, drunk_driver: "no", traffic_density: 2, road_condition: "Good", is_hotspot: "yes" },
  { accident_id: 26, latitude: 28.7131, longitude: 77.1026, weather: "Fog", road_type: "Rural Road", severity: 3, hour_of_day: 2, vehicle_type: "Truck", driver_age: 43, drunk_driver: "no", traffic_density: 3, road_condition: "Moderate", is_hotspot: "yes" },
  { accident_id: 27, latitude: 28.6899, longitude: 77.1044, weather: "Clear", road_type: "Highway", severity: 2, hour_of_day: 17, vehicle_type: "Auto", driver_age: 69, drunk_driver: "no", traffic_density: 4, road_condition: "Good", is_hotspot: "yes" },
  { accident_id: 30, latitude: 19.0897, longitude: 72.8794, weather: "Clear", road_type: "City Road", severity: 1, hour_of_day: 3, vehicle_type: "Auto", driver_age: 22, drunk_driver: "no", traffic_density: 2, road_condition: "Moderate", is_hotspot: "yes" },
  { accident_id: 33, latitude: 19.0629, longitude: 72.9071, weather: "Clear", road_type: "City Road", severity: 1, hour_of_day: 3, vehicle_type: "Bike", driver_age: 54, drunk_driver: "no", traffic_density: 2, road_condition: "Moderate", is_hotspot: "yes" },
  { accident_id: 35, latitude: 19.0550, longitude: 72.8903, weather: "Fog", road_type: "Rural Road", severity: 3, hour_of_day: 16, vehicle_type: "Bike", driver_age: 32, drunk_driver: "no", traffic_density: 3, road_condition: "Bad", is_hotspot: "yes" },
  { accident_id: 36, latitude: 19.0568, longitude: 72.8774, weather: "Rainy", road_type: "Rural Road", severity: 3, hour_of_day: 10, vehicle_type: "Bus", driver_age: 44, drunk_driver: "no", traffic_density: 3, road_condition: "Bad", is_hotspot: "yes" },
  { accident_id: 37, latitude: 28.6996, longitude: 77.1016, weather: "Clear", road_type: "Rural Road", severity: 3, hour_of_day: 6, vehicle_type: "Bike", driver_age: 66, drunk_driver: "no", traffic_density: 1, road_condition: "Bad", is_hotspot: "yes" },
  { accident_id: 38, latitude: 28.6983, longitude: 77.0982, weather: "Rainy", road_type: "City Road", severity: 3, hour_of_day: 23, vehicle_type: "Bike", driver_age: 25, drunk_driver: "no", traffic_density: 1, road_condition: "Bad", is_hotspot: "yes" },
  { accident_id: 39, latitude: 19.0975, longitude: 72.8900, weather: "Fog", road_type: "Rural Road", severity: 2, hour_of_day: 6, vehicle_type: "Car", driver_age: 46, drunk_driver: "no", traffic_density: 2, road_condition: "Bad", is_hotspot: "yes" },
  { accident_id: 40, latitude: 19.0839, longitude: 72.8686, weather: "Cloudy", road_type: "Highway", severity: 1, hour_of_day: 12, vehicle_type: "Bike", driver_age: 36, drunk_driver: "no", traffic_density: 3, road_condition: "Bad", is_hotspot: "yes" },
  { accident_id: 41, latitude: 19.0755, longitude: 72.8798, weather: "Fog", road_type: "Rural Road", severity: 3, hour_of_day: 18, vehicle_type: "Auto", driver_age: 48, drunk_driver: "no", traffic_density: 2, road_condition: "Bad", is_hotspot: "yes" },
  { accident_id: 43, latitude: 28.6999, longitude: 77.1110, weather: "Rainy", road_type: "City Road", severity: 2, hour_of_day: 17, vehicle_type: "Bike", driver_age: 27, drunk_driver: "no", traffic_density: 4, road_condition: "Bad", is_hotspot: "yes" },
  { accident_id: 44, latitude: 19.0604, longitude: 72.8783, weather: "Rainy", road_type: "Highway", severity: 3, hour_of_day: 12, vehicle_type: "Auto", driver_age: 54, drunk_driver: "no", traffic_density: 2, road_condition: "Bad", is_hotspot: "yes" }
];
