import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Personal Dashboard',
  description: 'Your personal dashboard MVP',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="relative min-h-screen w-full overflow-x-hidden">
        {/* Nature background image, unsplash, fixed, covers whole screen */}
        <div
          aria-hidden="true"
          className="fixed inset-0 z-0 w-screen h-screen min-h-screen min-w-full bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80')",
            filter: 'brightness(0.5) blur(2px)',
            transition: 'background-image 0.5s',
          }}
        />
        {/* Overlay for extra contrast */}
        <div className="fixed inset-0 z-10 w-screen h-screen min-h-screen min-w-full bg-gradient-to-br from-black/60 via-black/40 to-purple-900/40 pointer-events-none" />
        {/* Main content */}
        <div className="relative z-20">
          {children}
        </div>
      </body>
    </html>
  );
}