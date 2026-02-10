'use client';

import React, { useEffect, useState } from 'react';
import { fetchUKNews, formatTime, NewsArticle } from '@/lib/news';

const NewsWidget: React.FC = () => {
    const [news, setNews] = useState<NewsArticle[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadNews = async () => {
            setLoading(true);
            const data = await fetchUKNews();
            setNews(data.slice(0, 3));
            setLoading(false);
        };

        loadNews();

        // Refresh every 30 minutes
        const interval = setInterval(loadNews, 1800000);
        return () => clearInterval(interval);
    }, []);

    if (loading) {
        return (
            <div className="widget-card animate-pulse">
                <div className="h-8 bg-white/10 rounded w-3/4 mb-4"></div>
                <div className="space-y-4">
                    <div className="h-20 bg-white/10 rounded"></div>
                    <div className="h-20 bg-white/10 rounded"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="widget-card">
            <h2 className="widget-title">📰 UK News</h2>
            <div className="space-y-4">
                {news.map((article, idx) => (
                    <a
                        key={idx}
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="widget-stat group cursor-pointer"
                    >
                        <div className="flex justify-between items-start gap-4 mb-2">
                            <h3 className="font-semibold text-sm leading-tight flex-1 text-blue-100 group-hover:text-blue-200 transition-colors">{article.title}</h3>
                            <span className="text-xs text-gray-500 whitespace-nowrap">{formatTime(article.publishedAt)}</span>
                        </div>
                        <p className="text-gray-400 text-xs mb-2 line-clamp-2">{article.description}</p>
                        <p className="text-purple-400 text-xs font-medium">{article.source}</p>
                    </a>
                ))}
            </div>
        </div>
    );
};

export default NewsWidget;