'use client';
import React from 'react';
import { MailOpen, Mail, Send, ShieldAlert } from 'lucide-react';

export default function Newsletter() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Awesome! You've been added to our streaming updates alpha list.");
  };

  return (
    <section className="bg-[#FFCC00] border border-[#090040]/10 rounded-xl p-8 mt-12 mb-8 relative overflow-hidden text-[#090040]">
      {/* Decorative Radial Backdrop Glow */}
      <div className="absolute -top-1/2 -right-10 w-[280px] h-[280px] bg-gradient-to-c from-[#471396]/12 to-transparent pointer-events-none rounded-full" />
      
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 relative z-10">
        <div className="max-w-md">
          <h2 className="text-lg font-bold flex items-center gap-2 text-[#090040]">
            <MailOpen className="w-5 h-5 text-[#090040]" /> Stay Ahead of the Game
          </h2>
          <p className="text-xs text-[#090040]/85 mt-1.5 leading-relaxed">
            Subscribe to get instant drops on new cloud releases, exclusive partner hardware deals, and network routing upgrades.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="w-full lg:max-w-md flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60" />
            <input 
              type="email" 
              placeholder="Enter your email address" 
              required
              className="w-full pl-10 pr-4 py-3 text-sm rounded-lg border border-[#090040]/20 bg-[#090040] text-white placeholder-white/60 outline-none focus:border-[#471396] transition-all"
            />
          </div>
          <button type="submit" className="bg-[#090040] text-[#FFCC00] hover:bg-[#471396] hover:text-white font-semibold text-sm px-6 py-3 rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap">
            Subscribe <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>

      <div className="text-[11px] text-[#090040]/75 mt-6 flex items-center gap-1.5 border-t border-[#090040]/15 pt-3">
        <ShieldAlert className="w-3.5 h-3.5" /> We respect your privacy. Zero spam. Opt-out anytime with a single click.
      </div>
    </section>
  );
}