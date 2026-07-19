import React from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  number: string;
  question: string;
  answer: React.ReactNode;
}

const faqs: FAQItem[] = [
  {
    number: '01.',
    question: 'Which multiplayer games can I play with friends here?',
    answer: <>We add fresh, multiplayer-compatible titles frequently to now.clone, including high-performance hits like <a href="#" className="text-[#c982ff] underline underline-offset-4 font-medium hover:text-[#FFCC00] transition-colors">Cyber Strike</a>, <a href="#" className="text-[#c982ff] underline underline-offset-4 font-medium hover:text-[#FFCC00] transition-colors">Realm of Magic</a>, and <a href="#" className="text-[#c982ff] underline underline-offset-4 font-medium hover:text-[#FFCC00] transition-colors">Shadow Blade</a>. Form lasting alliances or go head-to-head with rivals across both competitive tactical arenas and casual cooperative spaces instantly.</>
  },
  {
    number: '02.',
    question: 'Is an installation, upload, or download required to play?',
    answer: <>Not at all. Our entire system operates on advanced remote cloud computing infrastructure. Every title executes seamlessly on our external servers and streams live video feed directly onto your screen, completely bypassing the need for heavy local file installations, patch updates, or device storage uploads.</>
  },
  {
    number: '03.',
    question: 'Where can I find free online games accessible without downloads?',
    answer: <>Right here on now.clone! You can instantly pull up our full catalog of free titles through any modern, HTML5-compliant web browser. Whether you are launching games on a smartphone, tablet, laptop, or desktop rig, you experience standard console and mobile setups within seconds.</>
  }
];

export default function FAQSection() {
  return (
    <section className="mt-12 mb-8">
      <h2 className="text-xl font-bold text-white mb-6 tracking-wide">Frequently asked questions</h2>
      <div className="flex flex-col gap-3">
        {faqs.map((faq, idx) => (
          <details key={idx} className="group bg-[#471396]/12 border border-[#B13BFF]/15 rounded-xl overflow-hidden open:border-[#B13BFF] open:bg-[#471396]/22 transition-all duration-250">
            <summary className="flex justify-between items-center p-5 cursor-pointer list-none select-none [&::-webkit-details-marker]:hidden">
              <span className="text-sm font-semibold text-white flex items-center gap-2">
                <span className="text-[#b3b3b3]">{faq.number}</span> {faq.question}
              </span>
              <ChevronDown className="w-4 h-4 text-[#b3b3b3] group-open:rotate-180 group-open:text-[#FFCC00] transition-transform duration-250" />
            </summary>
            <div className="px-5 pb-5 pt-0 border-t border-[#B13BFF]/10 text-xs text-[#b3b3b3] leading-relaxed animate-slide-down">
              <p>{faq.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}