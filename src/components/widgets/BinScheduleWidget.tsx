'use client';

import React, { useEffect, useState } from 'react';
import { getSettings } from '@/lib/settings';

interface BinInfo {
  type: string;
  day: string;
  daysUntil: number;
}

const BinScheduleWidget: React.FC = () => {
  const [nextBin, setNextBin] = useState<BinInfo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const settings = getSettings();
    if (settings.binSchedule.length === 0) {
      setLoading(false);
      return;
    }

    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const today = new Date();
    const todayIndex = today.getDay();

    let closestBin: BinInfo | null = null;
    let minDaysUntil = 7;

    settings.binSchedule.forEach((bin) => {
      const binDayIndex = days.indexOf(bin.day);
      let daysUntil = (binDayIndex - todayIndex + 7) % 7;
      if (daysUntil === 0) daysUntil = 7;

      if (daysUntil < minDaysUntil) {
        minDaysUntil = daysUntil;
        closestBin = { type: bin.type, day: bin.day, daysUntil };
      }
    });

    setNextBin(closestBin);
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="widget-card animate-pulse">
        <div className="h-8 bg-white/10 rounded w-3/4 mb-4"></div>
        <div className="h-24 bg-white/10 rounded"></div>
      </div>
    );
  }

  if (!nextBin) {
    return (
      <div className="widget-card">
        <h2 className="widget-title">🗑️ Bin Day</h2>
        <p className="text-gray-400">No bins configured. Visit settings to add bins.</p>
      </div>
    );
  }

  return (
    <div className="widget-card">
      <h2 className="widget-title">🗑️ Bin Day</h2>
      <div className="widget-stat group">
        <p className="text-gray-300 text-sm font-medium mb-3">Next Collection</p>
        <p className="text-3xl font-bold text-blue-200 mb-2">{nextBin.type}</p>
        <p className="text-purple-300 text-sm font-semibold">
          {nextBin.day} ({nextBin.daysUntil === 1 ? 'Tomorrow' : `in ${nextBin.daysUntil} days`})
        </p>
      </div>
    </div>
  );
};

export default BinScheduleWidget;
