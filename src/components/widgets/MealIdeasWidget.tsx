'use client';

import React, { useState, useEffect } from 'react';
import { getSettings } from '@/lib/settings';

interface Meal {
  name: string;
  time: string;
}

const MealIdeasWidget: React.FC = () => {
  const [meals, setMeals] = useState<Meal[]>([]);

  useEffect(() => {
    const settings = getSettings();
    const ingredientText = settings.ingredients.join(', ');

    // Generate meal ideas based on ingredients
    const mealIdeas: Meal[] = [
      { name: `${settings.ingredients[0] || 'Dish'} Stir Fry`, time: '25 mins' },
      { name: `${settings.ingredients[1] || 'Ingredient'} Pasta`, time: '20 mins' },
      { name: `${settings.ingredients[2] || 'Item'} Salad`, time: '15 mins' },
    ];

    setMeals(mealIdeas);
  }, []);

  return (
    <div className="widget-card">
      <h2 className="widget-title">🍽️ Meal Ideas</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {meals.map((meal, idx) => (
          <div key={idx} className="widget-stat group hover:from-white/15 hover:to-white/10">
            <p className="font-bold text-lg text-blue-200 mb-2">{meal.name}</p>
            <p className="text-gray-400 text-sm">⏱️ {meal.time}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MealIdeasWidget;
