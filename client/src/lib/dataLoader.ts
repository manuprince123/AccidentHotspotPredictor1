import Papa from "papaparse";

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

export async function loadAccidentData(): Promise<AccidentData[]> {
  return new Promise((resolve, reject) => {
    Papa.parse("/data/dataset.csv", {
      download: true,
      header: true,
      dynamicTyping: true,
      complete: (results) => {
        // Filter out any rows that might be empty or malformed
        let validData = (results.data as AccidentData[]).filter(
          (item) => item.accident_id && item.latitude && item.longitude
        );
        
        // Load newly added risks from localStorage
        try {
          const addedRisks = JSON.parse(localStorage.getItem('addedRisks') || '[]');
          validData = [...validData, ...addedRisks];
        } catch (e) {
          console.warn("Could not load added risks from localStorage");
        }
        
        resolve(validData);
      },
      error: (error) => {
        console.error("Error parsing CSV:", error);
        reject(error);
      }
    });
  });
}
