'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import BinScheduleWidget from '@/components/widgets/BinScheduleWidget';
import WeatherWidget from '@/components/widgets/WeatherWidget';
import MealIdeasWidget from '@/components/widgets/MealIdeasWidget';
import CalendarWidget from '@/components/widgets/CalendarWidget';
import NewsWidget from '@/components/widgets/NewsWidget';
import MotivationWidget from '@/components/widgets/MotivationWidget';

export default function Dashboard() {
  const [isMounted, setIsMounted] = useState(false);
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    setIsMounted(true);

    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!isMounted) return null;

  return (
    <main className="min-h-screen p-8 md:p-16 xl:p-24">
      <div className="max-w-screen-2xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center justify-center text-center mb-16 xl:mb-24">
          <div className="mb-12 xl:mb-16">
            <h1 className="text-6xl md:text-7xl xl:text-8xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4 xl:mb-6">
              Dashboard
            </h1>
            <p className="text-gray-300 text-2xl xl:text-3xl mb-6">Welcome back! Here's your daily overview.</p>
            <p className="text-purple-300 text-4xl xl:text-5xl font-semibold tracking-wider">🕐 {time}</p>
          </div>
          <Link
            href="/settings"
            className="btn-primary text-xl px-8 py-4 xl:text-2xl xl:px-12 xl:py-6"
          >
            ⚙️ Settings
          </Link>
        </div>

        {/* Motivation Widget */}
        <div className="mb-10 xl:mb-16">
          <MotivationWidget />
        </div>

        {/* Widgets Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 xl:gap-12 mb-10 xl:mb-16">
          {/* Bin Widget */}
          <div className="xl:col-span-1">
            <BinScheduleWidget />
          </div>

          {/* Weather Widget */}
          <div className="lg:col-span-2">
            <WeatherWidget />
          </div>

          {/* Calendar Widget */}
          <div className="lg:col-span-1">
            <CalendarWidget />
          </div>
        </div>

        {/* News Widget - Full Width */}
        <div className="mb-6">
          <NewsWidget />
        </div>

        {/* Meal Ideas Widget - Full Width */}
        <div>
          <MealIdeasWidget />
        </div>
      </div>
    </main>
  );
}