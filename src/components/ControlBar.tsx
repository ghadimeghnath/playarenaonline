import React from 'react';
import { SlidersHorizontal } from 'lucide-react';

interface ControlBarProps {
  activeGenre: string;
  setActiveGenre: (genre: string) => void;
  sortType: string;
  setSortType: (sort: string) => void;
}

const genres = ['All', 'Action', 'RPG', 'Racing', 'Strategy', 'Puzzle'];

export default function ControlBar({ activeGenre, setActiveGenre, sortType, setSortType }: ControlBarProps) {
  return (
    <div className="bg-[#471396]/15 border border-[#B13BFF]/15 rounded-xl p-3 mb-8 flex flex-wrap justify-between items-center gap-4">
      <div className="flex gap-2 overflow-x-auto pb-1 max-w-full no-scrollbar">
        {genres.map((genre) => (
          <button
            key={genre}
            onClick={() => setActiveGenre(genre)}
            className={`text-xs px-4 py-1.5 rounded-full border border-[#B13BFF]/30 whitespace-nowrap cursor-pointer transition-all ${
              activeGenre === genre 
                ? 'bg-[#B13BFF] border-[#B13BFF] font-semibold text-white' 
                : 'bg-[#090040]/60 text-white hover:bg-[#B13BFF]/20'
            }`}
          >
            {genre} {genre === 'All' ? 'Genres' : ''}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2 bg-[#090040]/60 border border-[#B13BFF]/30 px-3 py-1.5 rounded-full">
        <SlidersHorizontal className="w-3.5 h-3.5 text-[#b3b3b3]" />
        <label htmlFor="sort" className="text-xs text-[#b3b3b3]">Sort By:</label>
        <select 
          id="sort"
          value={sortType}
          onChange={(e) => setSortType(e.target.value)}
          className="bg-transparent text-xs font-semibold text-white outline-none cursor-pointer"
        >
          <option value="popular" className="bg-[#090040]">Popularity</option>
          <option value="az" className="bg-[#090040]">Name (A-Z)</option>
          <option value="za" className="bg-[#090040]">Name (Z-A)</option>
        </select>
      </div>
    </div>
  );
}