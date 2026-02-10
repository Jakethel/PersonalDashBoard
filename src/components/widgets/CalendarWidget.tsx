'use client';

import React from 'react';

const CalendarWidget: React.FC = () => {
  const [events] = React.useState([
    { name: 'Meeting', time: '2pm' },
    { name: 'Gym', time: '6pm' },
  ]);

  return (
    <div className="widget-card">
      <h2 className="widget-title">📅 Today</h2>
      <div className="space-y-3">
        {events.map((event, idx) => (
          <div key={idx} className="widget-stat flex justify-between items-center">
            <span className="font-semibold text-blue-100">{event.name}</span>
            <span className="text-gray-400 text-sm font-medium bg-white/10 px-3 py-1 rounded-full">{event.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CalendarWidget;
