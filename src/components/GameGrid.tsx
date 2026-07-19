import React from 'react';
import Image from 'next/image'; // Imported Next.js Image
import { Play } from 'lucide-react';

export interface Game {
  id: number;
  title: string;
  genre: string;
  icon?: React.ComponentType<{ className?: string }>;
  image?: string;
}

interface GameGridProps {
  title: string;
  sectionIcon: React.ReactNode;
  games: Game[];
}

export default function GameGrid({ title, sectionIcon, games }: GameGridProps) {
  if (games.length === 0) return null;

  return (
    <div className="mb-12">
      <h2 className="text-normal font-bold mb-5 flex items-center gap-2 border-l-4 border-[#B13BFF] pl-3 tracking-wide">
        {sectionIcon} {title}
      </h2>
      
      <div className="grid grid-cols-[repeat(auto-fill,minmax(135px,1fr))] gap-4">
        {games.map((game) => {
          const GameIcon = game.icon;
          return (
            <div key={game.id} className="group bg-[#471396]/20 border border-[#471396]/40 rounded-xl overflow-hidden cursor-pointer relative transition-all duration-250 hover:-translate-y-1 hover:border-[#B13BFF] hover:shadow-[0_5px_15px_rgba(177,59,255,0.2)]">
              {/* Image / Icon Container */}
              <div className="w-full h-[155px] bg-[#471396] flex items-center justify-center relative overflow-hidden">
                {game.image ? (
                  <Image 
                    src={game.image} 
                    alt={game.title} 
                    priority={true}
                    fill
                    sizes="(max-width: 640px) 150px, 250px" // Tells Next.js what size to generate for optimization
                    className="object-cover group-hover:scale-105 transition-transform duration-300" 
                  />
                ) : (
                  GameIcon && (
                    <GameIcon className="w-9 h-9 text-white/25 group-hover:scale-110 transition-transform duration-300" />
                  )
                )}
                
                {/* Play Hover Overlay (Added z-10 to stay above the absolute Next.js Image) */}
                <div className="absolute inset-0 bg-[#09003c]/85 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-250 z-10">
                  <div className="bg-[#FFCC00] text-[#090040] w-10 h-10 rounded-full flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-transform duration-250">
                    <Play className="w-4 h-4 fill-current" />
                  </div>
                </div>
              </div>
              
              {/* Card Meta Text */}
              <div className="p-3">
                <div className="font-semibold text-xs truncate text-white">{game.title}</div>
                <div className="text-[11px] text-[#b3b3b3] mt-0.5">{game.genre}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}