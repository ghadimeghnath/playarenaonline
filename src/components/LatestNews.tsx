import React from 'react';
import { Newspaper } from 'lucide-react';

interface NewsItem {
  id: number;
  tag: 'Update' | 'News' | 'Events';
  title: string;
  date: string;
  readTime: string;
  href: string;
}

const newsData: NewsItem[] = [
  {
    id: 1,
    tag: 'Update',
    title: 'Patch 2.4: Lower Latency & Dynamic Graphics Scaling',
    date: 'July 19, 2026',
    readTime: '2 min read',
    href: '#',
  },
  {
    id: 2,
    tag: 'News',
    title: 'Top 5 Cloud Games You Must Stream This Weekend',
    date: 'July 16, 2026',
    readTime: '4 min read',
    href: '#',
  },
  {
    id: 3,
    tag: 'Events',
    title: 'Join the Cyber Strike Speedrun Challenge for Prizes',
    date: 'July 12, 2026',
    readTime: '3 min read',
    href: '#',
  },
];

// Inline dynamic style mapping for conditional tag badges
const tagStyles: Record<NewsItem['tag'], string> = {
  Update: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
  News: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  Events: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
};

export default function LatestNews() {
  return (
    <div className="bg-[#471396]/15 border border-[#B13BFF]/15 rounded-xl p-5">
      <h3 className="text-sm font-semibold mb-4 flex items-center gap-2 text-white">
        <Newspaper className="w-4 h-4 text-[#FFCC00]" /> Latest News
      </h3>
      
      <div className="space-y-3">
        {newsData.map((item) => (
          <a
            key={item.id}
            href={item.href}
            className="flex flex-col items-start gap-2 p-3 bg-[#090040]/40 border border-[#471396]/30 rounded-lg hover:border-[#B13BFF] hover:bg-[#471396]/30 transition-all group block"
          >
            <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded border ${tagStyles[item.tag]}`}>
              {item.tag}
            </span>
            
            <h4 className="text-xs font-semibold text-white group-hover:text-[#B13BFF] transition-colors leading-snug">
              {item.title}
            </h4>
            
            <div className="text-[11px] text-[#b3b3b3] mt-0.5">
              {item.date} • {item.readTime}
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}