export interface Settings {
    binSchedule: {
        type: string;
        day: string;
    }[];
    ingredients: string[];
    weatherLocation: {
        lat: number;
        lon: number;
        name: string;
    };
}

const DEFAULT_SETTINGS: Settings = {
    binSchedule: [
        { type: 'General Waste', day: 'Monday' },
        { type: 'Recycling', day: 'Thursday' },
    ],
    ingredients: ['chicken', 'rice', 'vegetables'],
    weatherLocation: {
        lat: 53.3757,
        lon: -3.0557,
        name: 'Wirral, UK',
    },
};

export function getSettings(): Settings {
    if (typeof window === 'undefined') return DEFAULT_SETTINGS;

    try {
        const saved = localStorage.getItem('dashboard-settings');
        return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
    } catch {
        return DEFAULT_SETTINGS;
    }
}

export function saveSettings(settings: Settings): void {
    if (typeof window === 'undefined') return;

    try {
        localStorage.setItem('dashboard-settings', JSON.stringify(settings));
    } catch (error) {
        console.error('Failed to save settings:', error);
    }
}

export function updateBinSchedule(schedule: Settings['binSchedule']): void {
    const settings = getSettings();
    settings.binSchedule = schedule;
    saveSettings(settings);
}

export function updateIngredients(ingredients: string[]): void {
    const settings = getSettings();
    settings.ingredients = ingredients;
    saveSettings(settings);
}

export function updateWeatherLocation(location: Settings['weatherLocation']): void {
    const settings = getSettings();
    settings.weatherLocation = location;
    saveSettings(settings);
}

export function parseBinCSV(csv: string): { type: string; date: string }[] {
    // Accepts CSV with columns: type,date
    const lines = csv.trim().split('\n');
    const bins: { type: string; date: string }[] = [];
    for (const line of lines) {
        const [type, date] = line.split(',').map(s => s.trim());
        if (type && date) {
            bins.push({ type, date });
        }
    }
    return bins;
}
