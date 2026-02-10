'use client';

import React, { useState, useEffect } from 'react';
import { getRandomQuote, MotivationalQuote } from '@/lib/motivation';

const MotivationWidget: React.FC = () => {
    const [quote, setQuote] = useState<MotivationalQuote | null>(null);

    useEffect(() => {
        setQuote(getRandomQuote());
    }, []);

    const handleNewQuote = () => {
        setQuote(getRandomQuote());
    };

    if (!quote) return null;

    return (
        <div className="widget-card cursor-pointer hover:border-white/40 transition-all group" onClick={handleNewQuote}>
            <h2 className="widget-title mb-8">✨ Daily Inspiration</h2>
            <div className="space-y-6">
                <p className="text-xl md:text-2xl font-light text-blue-100 italic leading-relaxed group-hover:text-blue-50 transition-colors">
                    "{quote.text}"
                </p>
                <div className="flex items-center justify-between">
                    <div className="flex-1 h-px bg-gradient-to-r from-purple-400/20 to-transparent"></div>
                    <p className="text-purple-400 font-semibold mx-4 text-sm">— {quote.author}</p>
                    <div className="flex-1 h-px bg-gradient-to-l from-purple-400/20 to-transparent"></div>
                </div>
                <p className="text-center text-xs text-gray-500 font-medium">Click for fresh motivation</p>
            </div>
        </div>
    );
};

export default MotivationWidget;