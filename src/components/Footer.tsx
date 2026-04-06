"use client";

import { useLanguage } from "@/context/LanguageContext";
import { MessageCircle as WhatsappIcon } from "lucide-react";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#1C1C1A] text-white py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          
          <div className="mb-6 md:mb-0 text-center md:text-left">
            <a href="#" className="font-serif text-3xl font-bold tracking-tight text-white inline-block mb-2">
              ai<span className="text-[#BA7517]">novas</span>
            </a>
            <p className="text-gray-400 text-sm">
              {t.footer.tagline}
            </p>
          </div>

          <div className="flex space-x-6 text-sm font-medium text-gray-300">
            <a href="#hizmetler" className="hover:text-[#BA7517] transition-colors">{t.footer.services}</a>
            <a href="#portfolyo" className="hover:text-[#BA7517] transition-colors">{t.footer.portfolio}</a>
            <a href="#" className="hover:text-[#BA7517] transition-colors">{t.footer.privacy}</a>
          </div>
          
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col-reverse md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mt-6 md:mt-0">
            {t.footer.copyright}
          </p>
          
          <div className="flex space-x-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#BA7517] transition-all" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="https://wa.me/905000000000" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#008069] transition-all">
              <WhatsappIcon className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
