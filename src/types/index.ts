export interface BinSchedule {
  nextBinType: string;
  nextBinDate: string;
}

export interface WeatherData {
  location: string;
  currentTemperature: number;
  currentCondition: string;
  forecast: Array<{
    day: string;
    temperature: number;
    condition: string;
  }>;
}

export interface MealIdea {
  title: string;
  ingredients: string[];
  instructions: string;
}

export interface UserSettings {
  location: string;
  preferredIngredients: string[];
}