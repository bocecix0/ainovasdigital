"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Menu, X, Globe } from "lucide-react";

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const toggleLang = () => {
    setLang(lang === "tr" ? "en" : "tr");
  };

  const navLinks = [
    { name: t.nav.services, href: "#hizmetler" },
    { name: t.nav.portfolio, href: "#portfolyo" },
    { name: t.nav.howItWorks, href: "#nasil-calisir" },
    { name: t.nav.contact, href: "#iletisim" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/70 border-b border-gray-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <a href="#" className="font-serif text-3xl font-bold tracking-tight text-gray-900 group">
              ai<span className="text-[#BA7517] group-hover:text-amber-600 transition-colors">novas</span>
            </a>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            <div className="flex items-baseline space-x-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-600 hover:text-[#BA7517] font-medium transition-colors text-sm"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="flex items-center space-x-4 border-l border-gray-200 pl-6 px-2">
              <button
                onClick={toggleLang}
                className="flex items-center space-x-1 text-sm font-semibold text-gray-600 hover:text-gray-900 transition-colors"
                aria-label="Toggle language"
              >
                <Globe className="w-4 h-4" />
                <span>{lang.toUpperCase()}</span>
              </button>
              
              <a
                href="#iletisim"
                className="inline-flex items-center justify-center px-6 py-2.5 bg-[#BA7517] text-white font-medium rounded-full hover:bg-[#a06212] transition-colors"
              >
                {t.nav.demo}
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={toggleLang}
              className="mr-4 flex items-center space-x-1 text-sm font-semibold text-gray-600 focus:outline-none"
            >
              <span>{lang.toUpperCase()}</span>
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#BA7517]"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile nav drawer */}
      <div className={`md:hidden ${isOpen ? "block" : "hidden"} bg-white border-b border-gray-100 shadow-lg absolute w-full`}>
        <div className="px-2 pt-2 pb-5 space-y-1 sm:px-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-[#BA7517] hover:bg-amber-50"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 px-3">
            <a
              href="#iletisim"
              onClick={() => setIsOpen(false)}
              className="w-full flex items-center justify-center px-8 py-3 text-base font-medium rounded-md text-white bg-[#BA7517] hover:bg-[#a06212] transition-colors"
            >
              {t.nav.demo}
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
