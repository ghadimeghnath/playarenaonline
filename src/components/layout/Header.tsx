import { Gamepad2, Search } from 'lucide-react';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function Header({ searchQuery, setSearchQuery }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 w-full bg-[#090040]/95 backdrop-blur-md z-50 border-b border-[#B13BFF]/20">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-8 py-4">
        <a href="#" className="text-xl font-bold text-white flex items-center gap-2 tracking-tight">
          <Gamepad2 className="w-6 h-6 text-white" />
          now.<span className="text-[#FFCC00]">clone</span>
        </a>
        
        <div className="hidden sm:block flex-1 max-w-md mx-4 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#b3b3b3]" />
          <input 
            type="text" 
            placeholder="Search for your favorite games..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm rounded-full border border-[#471396] bg-white/10 text-white outline-none focus:border-[#B13BFF] focus:bg-white/15 transition-all"
          />
        </div>

        <button className="text-sm font-semibold border-2 border-[#B13BFF] px-5 py-1.5 rounded-full hover:bg-[#B13BFF] hover:shadow-[0_0_15px_#B13BFF] transition-all cursor-pointer">
          Sign In
        </button>
      </div>
    </header>
  );
}