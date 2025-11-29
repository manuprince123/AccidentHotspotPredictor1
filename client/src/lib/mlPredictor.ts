import { AccidentData } from "./dataLoader";

export interface PredictionInput {
  roadType: string;
  weather: string;
  trafficDensity: number;
  hour: number;
}

export interface PredictionResult {
  level: 'low' | 'medium' | 'high';
  probability: number;
}

class MLPredictor {
  private model: any = null;
  private trainingData: AccidentData[] = [];
  private isTraining: boolean = false;

  async trainModel(data: AccidentData[]): Promise<void> {
    this.isTraining = true;
    this.trainingData = data;

    // Create risk profiles from historical data
    const riskProfiles = this.analyzeAccidents(data);
    
    // Build simple decision tree model
    this.model = {
      riskProfiles,
      accuracy: this.calculateAccuracy(data),
      trainedAt: new Date().toISOString(),
      dataPoints: data.length
    };

    this.isTraining = false;
    console.log("ML Model trained successfully:", this.model);
  }

  private analyzeAccidents(data: AccidentData[]): any {
    const profiles: any = {};

    // Analyze each combination
    data.forEach((accident) => {
      const key = `${accident.road_type}|${accident.weather}|${Math.floor(accident.traffic_density / 20)}|${Math.floor(accident.hour_of_day / 6)}`;
      
      if (!profiles[key]) {
        profiles[key] = {
          total: 0,
          hotspots: 0,
          highSeverity: 0,
        };
      }

      profiles[key].total++;
      if (accident.is_hotspot === "yes") profiles[key].hotspots++;
      if (accident.severity === 1) profiles[key].highSeverity++;
    });

    return profiles;
  }

  private calculateAccuracy(data: AccidentData[]): number {
    let correct = 0;
    const sampleSize = Math.min(100, data.length);

    for (let i = 0; i < sampleSize; i++) {
      const accident = data[i];
      const prediction = this.predictInternal(
        accident.road_type,
        accident.weather,
        accident.traffic_density,
        accident.hour_of_day
      );

      const predicted = prediction.level === 'high';
      const actual = accident.is_hotspot === "yes";

      if (predicted === actual) correct++;
    }

    return Math.round((correct / sampleSize) * 100);
  }

  private predictInternal(
    roadType: string,
    weather: string,
    trafficDensity: number,
    hour: number
  ): PredictionResult {
    if (!this.model) {
      return { level: 'medium', probability: 50 };
    }

    const key = `${roadType}|${weather}|${Math.floor(trafficDensity / 20)}|${Math.floor(hour / 6)}`;
    const profile = this.model.riskProfiles[key];

    if (!profile) {
      // Default prediction if pattern not found
      return { level: 'medium', probability: 45 };
    }

    const hotspotsRatio = profile.hotspots / profile.total;
    const severity = profile.highSeverity / profile.total;
    
    // Calculate risk score (0-100)
    const riskScore = Math.round((hotspotsRatio * 70 + severity * 30) * 100);

    // Determine risk level
    let level: 'low' | 'medium' | 'high';
    if (riskScore >= 70) {
      level = 'high';
    } else if (riskScore >= 40) {
      level = 'medium';
    } else {
      level = 'low';
    }

    return {
      level,
      probability: Math.max(30, Math.min(99, riskScore))
    };
  }

  predict(input: PredictionInput): PredictionResult {
    if (!this.model) {
      return { level: 'medium', probability: 50 };
    }

    return this.predictInternal(
      input.roadType,
      input.weather,
      input.trafficDensity,
      input.hour
    );
  }

  getModelStats(): any {
    return {
      model: this.model,
      isTraining: this.isTraining,
      status: this.model ? 'Trained' : 'Not Trained'
    };
  }
}

// Export singleton instance
export const mlPredictor = new MLPredictor();
