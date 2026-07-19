import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#050026] text-center p-8 mt-16 border-t border-[#471396]/50 text-xs text-[#b3b3b3]">
      <p>&copy; 2026 now.clone. Inspired by now.gg. Powered by Cloud Technology.</p>
      <p className="mt-2 space-x-2">
        <a href="#" className="text-[#B13BFF] hover:text-[#FFCC00] transition-colors">Terms of Service</a>
        <span>|</span>
        <a href="#" className="text-[#B13BFF] hover:text-[#FFCC00] transition-colors">Privacy Policy</a>
      </p>
    </footer>
  );
}