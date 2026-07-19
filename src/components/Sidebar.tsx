'use client';
import React, { useEffect, useRef } from 'react';
import { Heart, Server, Share2, Headset, ShieldCheck, Smartphone } from 'lucide-react';
import LatestNews from './LatestNews';

export default function Sidebar() {
  const sidebarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let lastScrollTop = window.scrollY;
    const headerOffset = 96; 

    const handleScroll = () => {
      if (!sidebarRef.current) return;
      const scrollTop = window.scrollY;
      const windowHeight = window.innerHeight;
      const sidebarHeight = sidebarRef.current.offsetHeight;

      // Dynamic position tuning based on active directional viewport threshold bounds
      if (sidebarHeight > (windowHeight - headerOffset)) {
        if (scrollTop > lastScrollTop) {
          sidebarRef.current.style.top = `${windowHeight - sidebarHeight - 20}px`;
        } else {
          sidebarRef.current.style.top = `${headerOffset}px`;
        }
      } else {
        sidebarRef.current.style.top = `${headerOffset}px`;
      }
      lastScrollTop = scrollTop;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <aside 
      ref={sidebarRef}
      className="sidebar space-y-6 sticky top-24 self-start will-change-[top] transition-[top] duration-200"
    >
      <button className="bg-[#FFCC00] text-[#090040] font-bold w-full py-3 rounded-xl flex items-center justify-center gap-2 shadow-[0_4px_15px_rgba(255,204,0,0.3)] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(255,204,0,0.5)] transition-all cursor-pointer text-sm">
        <Heart className="w-4 h-4 fill-current" /> Support This Platform
      </button>

      <div className="bg-[#471396]/15 border border-[#B13BFF]/15 rounded-xl p-5">
        <h3 className="text-sm font-semibold mb-4 flex items-center gap-2 text-white">
          <Share2 className="w-4 h-4 text-[#B13BFF]" /> Featured Deals
        </h3>
        <div className="space-y-3">
          <a href="#" target="_blank" className="flex items-center gap-3 p-3 bg-[#090040]/40 border border-[#471396]/30 rounded-lg hover:border-[#B13BFF] hover:bg-[#471396]/30 hover:translate-x-1 transition-all group">
            <div className="bg-[#471396] w-10 h-10 rounded-md flex items-center justify-center text-[#FFCC00]">
              <Headset className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-semibold text-white group-hover:text-[#B13BFF] transition-colors">Pro Gaming Headset</h4>
              <p className="text-[11px] text-[#b3b3b3] mt-0.5">Get 20% off high-tier audio.</p>
            </div>
          </a>
          <a href="#" target="_blank" className="flex items-center gap-3 p-3 bg-[#090040]/40 border border-[#471396]/30 rounded-lg hover:border-[#B13BFF] hover:bg-[#471396]/30 hover:translate-x-1 transition-all group">
            <div className="bg-[#471396] w-10 h-10 rounded-md flex items-center justify-center text-[#FFCC00]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-semibold text-white group-hover:text-[#B13BFF] transition-colors">Top Gaming VPN</h4>
              <p className="text-[11px] text-[#b3b3b3] mt-0.5">Secure your path, drop ping.</p>
            </div>
          </a>
        </div>
      </div>
      <LatestNews />
    </aside>
  );
}