export interface NewsArticle {
    title: string;
    description: string;
    source: string;
    url: string;
    publishedAt: string;
}

export async function fetchUKNews(): Promise<NewsArticle[]> {
    try {
        // Mock data for MVP - replace with real API when you have a key
        const mockNews: NewsArticle[] = [
            {
                title: 'UK Economy Shows Growth',
                description: 'Latest economic data reveals positive trends across major sectors',
                source: 'BBC News',
                url: '#',
                publishedAt: new Date().toISOString(),
            },
            {
                title: 'Technology Sector Booming in UK',
                description: 'Tech startups receive record investment funding this quarter',
                source: 'Sky News',
                url: '#',
                publishedAt: new Date(Date.now() - 3600000).toISOString(),
            },
            {
                title: 'Weather Alert: Rain Expected',
                description: 'Met Office issues weather warning for the coming week',
                source: 'The Guardian',
                url: '#',
                publishedAt: new Date(Date.now() - 7200000).toISOString(),
            },
        ];
        return mockNews;
    } catch (error) {
        console.error('News fetch error:', error);
        return [];
    }
}

export function formatTime(isoString: string): string {
    const date = new Date(isoString);
    const hours = Math.floor((Date.now() - date.getTime()) / 3600000);
    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    return date.toLocaleDateString('en-GB', { month: 'short', day: 'numeric' });
}