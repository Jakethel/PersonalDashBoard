export interface Settings {
    binSchedule: {
        type: string;
        day: string;
    };
    ingredients: string[];
    location: {
        name: string;
        lat: number;
        lon: number;
    };
}

const DEFAULT_SETTINGS: Settings = {
    binSchedule: {
        type: 'General Waste',
        day: 'Monday',
    },
    ingredients: ['Chicken', 'Rice', 'Broccoli', 'Pasta', 'Tomatoes'],
    location: {
        name: 'Wirral, UK',
        lat: 53.3757,
        lon: -3.0557,
    },
};

export function getSettings(): Settings {
    if (typeof window === 'undefined') return DEFAULT_SETTINGS;

    try {
        const stored = localStorage.getItem('dashboardSettings');
        return stored ? JSON.parse(stored) : DEFAULT_SETTINGS;
    } catch {
        return DEFAULT_SETTINGS;
    }
}

export function saveSettings(settings: Settings): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem('dashboardSettings', JSON.stringify(settings));
}

export function resetSettings(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem('dashboardSettings');
}
