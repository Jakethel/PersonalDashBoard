export interface MotivationalQuote {
    text: string;
    author: string;
}

export const quotes: MotivationalQuote[] = [
    {
        text: 'The only way to do great work is to love what you do.',
        author: 'Steve Jobs',
    },
    {
        text: 'Success is not final, failure is not fatal: it is the courage to continue that counts.',
        author: 'Winston Churchill',
    },
    {
        text: 'Believe you can and you\'re halfway there.',
        author: 'Theodore Roosevelt',
    },
    {
        text: 'The future belongs to those who believe in the beauty of their dreams.',
        author: 'Eleanor Roosevelt',
    },
    {
        text: 'It is during our darkest moments that we must focus to see the light.',
        author: 'Aristotle',
    },
    {
        text: 'The best time to plant a tree was 20 years ago. The second best time is now.',
        author: 'Chinese Proverb',
    },
    {
        text: 'Don\'t watch the clock; do what it does. Keep going.',
        author: 'Sam Levenson',
    },
    {
        text: 'Your limitation—it\'s only your imagination.',
        author: 'Unknown',
    },
    {
        text: 'Great things never come from comfort zones.',
        author: 'Unknown',
    },
    {
        text: 'Dream bigger. Do bigger.',
        author: 'Unknown',
    },
];

export function getRandomQuote(): MotivationalQuote {
    return quotes[Math.floor(Math.random() * quotes.length)];
}