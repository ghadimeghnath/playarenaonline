'use client';
import React, { useState, useMemo } from 'react';
import { Flame, Sparkles, Star, Crosshair, Wand2, Car, ChessKnight, Puzzle, Bot, Castle, LayoutGrid, Ghost, Trophy } from 'lucide-react';

import Header from '@/components/layout/Header';
import ControlBar from '@/components/ControlBar';
import GameGrid, { Game } from '@/components/GameGrid';
import Sidebar from '@/components/Sidebar';
import FAQSection from '@/components/FAQSection';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/layout/Footer';
import GamingBackground from '@/components/shared/GamingBackground';
import Image from 'next/image';

// Seed Catalog Dataset with unique sequence indices
const masterCatalog: (Game & { trending: boolean; arrival: boolean; popular: boolean; index: number })[] = [
  { id: 1, title: 'Cyber Strike', image: '/cyber_attack.png', genre: 'Action', icon: Crosshair, trending: true, arrival: false, popular: false, index: 1 },
  { id: 2, title: 'Realm of Magic', image: '/Realm of Magic.png', genre: 'RPG', icon: Wand2, trending: true, arrival: false, popular: false, index: 2 },
  { id: 3, title: 'Nitro Velocity', image: '/Nitro_Velocity.png', genre: 'Racing', icon: Car, trending: true, arrival: false, popular: false, index: 3 },
  { id: 4, title: 'Grand Strategy', image: '/Grand_Strategy.png', genre: 'Strategy', icon: ChessKnight, trending: true, arrival: false, popular: false, index: 4 },
  { id: 5, title: 'Cube Escape', image: '/Cube_Escape.png', genre: 'Puzzle', icon: Puzzle, trending: true, arrival: false, popular: false, index: 5 },
  { id: 6, title: 'Alpha Mech', image: '/Alpha_Mech.png', genre: 'Action', icon: Bot, trending: false, arrival: true, popular: false, index: 6 },
  { id: 7, title: 'Kingdom Rush', image: '/Kingdom_Rush.png', genre: 'Strategy', icon: Castle, trending: false, arrival: true, popular: false, index: 7 },
  { id: 8, title: 'Grid Breaker', image: '/Grid_breaker.png', genre: 'Puzzle', icon: LayoutGrid, trending: false, arrival: true, popular: false, index: 8 },
  { id: 9, title: 'Spooky Mansion', image: '/Spooky_mansion.png', genre: 'Puzzle', icon: Ghost, trending: false, arrival: false, popular: true, index: 9 },
  { id: 10, title: 'Shadow Blade', image: '/Shadow_blade.png', genre: 'Action', icon: Crosshair, trending: false, arrival: false, popular: true, index: 10 },
  { id: 11, title: 'Striker 2026', image: '/Striker_2026.png', genre: 'Racing', icon: Trophy, trending: false, arrival: false, popular: true, index: 11 }
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeGenre, setActiveGenre] = useState('All');
  const [sortType, setSortType] = useState('popular');

  // Unified Search, Filtering, and Sorting Pipeline Execution
  const processCatalog = (items: typeof masterCatalog) => {
    return items
      .filter(game => {
        const matchesGenre = activeGenre === 'All' || game.genre === activeGenre;
        const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase().trim());
        return matchesGenre && matchesSearch;
      })
      .sort((a, b) => {
        if (sortType === 'az') return a.title.localeCompare(b.title);
        if (sortType === 'za') return b.title.localeCompare(a.title);
        return a.index - b.index; // Fallback to priority layout alignment ordering
      });
  };

  const trendingGames = useMemo(() => processCatalog(masterCatalog.filter(g => g.trending)), [searchQuery, activeGenre, sortType]);
  const newArrivals = useMemo(() => processCatalog(masterCatalog.filter(g => g.arrival)), [searchQuery, activeGenre, sortType]);
  const popularChoices = useMemo(() => processCatalog(masterCatalog.filter(g => g.popular)), [searchQuery, activeGenre, sortType]);

  return (
<div className="relative min-h-screen text-white overflow-hidden">
<GamingBackground />

  {/* ================= CONTENT ================= */}

  <Header
    searchQuery={searchQuery}
    setSearchQuery={setSearchQuery}
  />

  <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8 px-4 sm:px-8 pt-28 pb-12">
    <main className="w-full min-w-0">
      <ControlBar
        activeGenre={activeGenre}
        setActiveGenre={setActiveGenre}
        sortType={sortType}
        setSortType={setSortType}
      />

      <GameGrid
        title="Trending Games"
        sectionIcon={
          <Flame className="w-4 h-4 text-[#FFCC00] fill-current" />
        }
        games={trendingGames}
      />

      <GameGrid
        title="New Arrivals"
        sectionIcon={<Sparkles className="w-4 h-4 text-[#B13BFF]" />}
        games={newArrivals}
      />

      <GameGrid
        title="Popular Choices"
        sectionIcon={<Star className="w-4 h-4 text-[#FFCC00]" />}
        games={popularChoices}
      />

      {trendingGames.length === 0 &&
        newArrivals.length === 0 &&
        popularChoices.length === 0 && (
          <div className="text-center py-12 text-[#b3b3b3] text-sm">
            No cloud games found matching your active filter criteria.
          </div>
        )}

      <FAQSection />
      <Newsletter />
    </main>

    <Sidebar />
  </div>

  <Footer />
</div>
  );
}