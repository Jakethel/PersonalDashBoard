'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getSettings, updateBinSchedule, updateIngredients, updateWeatherLocation } from '@/lib/settings';
import type { Settings } from '@/lib/settings';

export default function SettingsPage() {
    const [isMounted, setIsMounted] = useState(false);
    const [settings, setSettings] = useState<Settings | null>(null);
    const [saved, setSaved] = useState(false);
    const [newBinType, setNewBinType] = useState('');
    const [newBinDay, setNewBinDay] = useState('');
    const [newIngredient, setNewIngredient] = useState('');

    useEffect(() => {
        setIsMounted(true);
        setSettings(getSettings());
    }, []);

    const handleSaveSettings = () => {
        if (!settings) return;
        updateBinSchedule(settings.binSchedule);
        updateIngredients(settings.ingredients);
        updateWeatherLocation(settings.weatherLocation);
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    const handleAddBin = () => {
        if (!settings || !newBinType || !newBinDay) return;
        const updated = {
            ...settings,
            binSchedule: [...settings.binSchedule, { type: newBinType, day: newBinDay }],
        };
        setSettings(updated);
        setNewBinType('');
        setNewBinDay('');
    };

    const handleRemoveBin = (index: number) => {
        if (!settings) return;
        const updated = {
            ...settings,
            binSchedule: settings.binSchedule.filter((_, i) => i !== index),
        };
        setSettings(updated);
    };

    const handleAddIngredient = () => {
        if (!settings || !newIngredient) return;
        const updated = {
            ...settings,
            ingredients: [...settings.ingredients, newIngredient],
        };
        setSettings(updated);
        setNewIngredient('');
    };

    const handleRemoveIngredient = (index: number) => {
        if (!settings) return;
        const updated = {
            ...settings,
            ingredients: settings.ingredients.filter((_, i) => i !== index),
        };
        setSettings(updated);
    };

    if (!isMounted || !settings) {
        return <div className="min-h-screen p-8 text-center text-gray-400">Loading...</div>;
    }

    return (
        <main className="min-h-screen p-4 md:p-8">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="flex justify-between items-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                        Settings
                    </h1>
                    <Link href="/" className="btn-primary">
                        ← Back to Dashboard
                    </Link>
                </div>

                {/* Save notification */}
                {saved && (
                    <div className="mb-6 p-4 bg-green-500/20 border border-green-500/50 rounded-lg text-green-300">
                        ✓ Settings saved successfully!
                    </div>
                )}

                {/* Bin Schedule Section */}
                <div className="widget-card mb-8">
                    <h2 className="widget-title">🗑️ Bin Schedule</h2>
                    <div className="space-y-6">
                        {/* Current bins */}
                        <div>
                            <p className="text-gray-300 font-semibold mb-4">Current Schedule</p>
                            <div className="space-y-3">
                                {settings.binSchedule.map((bin, idx) => (
                                    <div key={idx} className="widget-stat flex justify-between items-center p-4">
                                        <div>
                                            <p className="font-semibold text-blue-200">{bin.type}</p>
                                            <p className="text-sm text-gray-400">{bin.day}</p>
                                        </div>
                                        <button
                                            onClick={() => handleRemoveBin(idx)}
                                            className="text-red-400 hover:text-red-300 text-sm font-semibold"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Add new bin */}
                        <div className="border-t border-white/10 pt-6">
                            <p className="text-gray-300 font-semibold mb-4">Add New Bin</p>
                            <div className="space-y-3">
                                <input
                                    type="text"
                                    placeholder="Bin type (e.g., Garden Waste)"
                                    value={newBinType}
                                    onChange={(e) => setNewBinType(e.target.value)}
                                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:border-purple-400 focus:outline-none transition"
                                />
                                <select
                                    value={newBinDay}
                                    onChange={(e) => setNewBinDay(e.target.value)}
                                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white focus:border-purple-400 focus:outline-none transition"
                                >
                                    <option value="">Select a day</option>
                                    {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => (
                                        <option key={day} value={day}>
                                            {day}
                                        </option>
                                    ))}
                                </select>
                                <button
                                    onClick={handleAddBin}
                                    disabled={!newBinType || !newBinDay}
                                    className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Add Bin Schedule
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Ingredients Section */}
                <div className="widget-card mb-8">
                    <h2 className="widget-title">🥘 Ingredients & Dietary Preferences</h2>
                    <div className="space-y-6">
                        {/* Current ingredients */}
                        <div>
                            <p className="text-gray-300 font-semibold mb-4">Your Ingredients</p>
                            <div className="flex flex-wrap gap-2">
                                {settings.ingredients.map((ingredient, idx) => (
                                    <div
                                        key={idx}
                                        className="bg-purple-500/30 border border-purple-400/50 rounded-full px-4 py-2 flex items-center gap-2"
                                    >
                                        <span className="text-sm font-semibold text-purple-200">{ingredient}</span>
                                        <button
                                            onClick={() => handleRemoveIngredient(idx)}
                                            className="text-purple-300 hover:text-purple-100 text-lg"
                                        >
                                            ×
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Add new ingredient */}
                        <div className="border-t border-white/10 pt-6">
                            <p className="text-gray-300 font-semibold mb-4">Add Ingredient</p>
                            <div className="flex gap-3">
                                <input
                                    type="text"
                                    placeholder="e.g., salmon, pasta, tomatoes"
                                    value={newIngredient}
                                    onChange={(e) => setNewIngredient(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleAddIngredient()}
                                    className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:border-purple-400 focus:outline-none transition"
                                />
                                <button
                                    onClick={handleAddIngredient}
                                    disabled={!newIngredient}
                                    className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Add
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Location Section */}
                <div className="widget-card mb-8">
                    <h2 className="widget-title">📍 Weather Location</h2>
                    <div className="widget-stat p-6">
                        <p className="text-gray-300 font-semibold mb-4">Current Location: {settings.weatherLocation.name}</p>
                        <p className="text-sm text-gray-400 mb-4">
                            Coordinates: {settings.weatherLocation.lat}, {settings.weatherLocation.lon}
                        </p>
                        <p className="text-sm text-gray-500">
                            Note: To change location, update the coordinates in settings. Visit openweathermap.org to find coordinates.
                        </p>
                    </div>
                </div>

                {/* Save Button */}
                <button onClick={handleSaveSettings} className="btn-primary w-full py-3 text-lg font-semibold">
                    💾 Save All Settings
                </button>
            </div>
        </main>
    );
}
