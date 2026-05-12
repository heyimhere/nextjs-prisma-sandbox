import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import SidebarNav from '@/components/sidebar-nav';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Practice Sandbox',
  description: 'Next.js · React · TypeScript · Tailwind · Prisma practice exercises',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <body className="flex h-full bg-[#12121e] text-[#d4d4e8] antialiased">
        {/* Sidebar */}
        <aside className="w-52 shrink-0 bg-[#0e0e1a] border-r border-white/[0.06] flex flex-col h-full">
          <SidebarNav />
        </aside>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </body>
    </html>
  );
}
