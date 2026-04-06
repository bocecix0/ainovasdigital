"use client";

import { useLanguage } from "@/context/LanguageContext";

export function Services() {
  const { t } = useLanguage();

  return (
    <section id="hizmetler" className="relative py-20 lg:py-32 bg-white overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-[50rem] h-[50rem] bg-gray-50/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-gray-900 mb-6 tracking-tight">
            {t.services.title}
          </h2>
          <div className="w-20 h-1.5 bg-[#BA7517] mx-auto rounded-full shadow-sm"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Card 1 - Featured */}
          <div className="bg-white rounded-3xl p-8 border-2 border-[#BA7517] shadow-xl shadow-amber-900/5 relative hover:-translate-y-2 transition-transform duration-300 group">
            <div className="absolute top-0 right-0 -mt-3 -mr-3 bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full border border-amber-200">
              POPÜLER
            </div>
            <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-sm border border-amber-100 group-hover:scale-110 transition-transform">
              💬
            </div>
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-3">
              {t.services.card1.title}
            </h3>
            <p className="text-gray-600 mb-6 flex-grow leading-relaxed">
              {t.services.card1.desc}
            </p>
            <div className="flex items-center justify-between mt-auto">
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-700 bg-amber-50 px-3 py-1 rounded-full text-center leading-tight max-w-[50%]">
                {t.services.card1.badge}
              </span>
              <a href="#iletisim" className="text-[#BA7517] font-semibold hover:text-amber-800 transition-colors whitespace-nowrap">
                {t.services.card1.link}
              </a>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-lg hover:shadow-xl relative hover:-translate-y-2 transition-all duration-300 group flex flex-col">
            <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-sm border border-gray-100 group-hover:scale-110 transition-transform">
              🎬
            </div>
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-3">
              {t.services.card2.title}
            </h3>
            <p className="text-gray-600 mb-6 flex-grow leading-relaxed">
              {t.services.card2.desc}
            </p>
            <div className="flex items-center justify-between mt-auto pt-6 border-t border-gray-50">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 bg-gray-50 px-3 py-1 rounded-full text-center leading-tight max-w-[50%]">
                {t.services.card2.badge}
              </span>
              <a href="#portfolyo" className="text-gray-600 font-semibold hover:text-gray-900 transition-colors whitespace-nowrap">
                {t.services.card2.link}
              </a>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-lg hover:shadow-xl relative hover:-translate-y-2 transition-all duration-300 group flex flex-col">
            <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-sm border border-gray-100 group-hover:scale-110 transition-transform">
              🏗️
            </div>
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-3">
              {t.services.card3.title}
            </h3>
            <p className="text-gray-600 mb-6 flex-grow leading-relaxed">
              {t.services.card3.desc}
            </p>
            <div className="flex items-center justify-between mt-auto pt-6 border-t border-gray-50">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 bg-gray-50 px-3 py-1 rounded-full text-center leading-tight max-w-[50%]">
                {t.services.card3.badge}
              </span>
              <a href="#nasil-calisir" className="text-gray-600 font-semibold hover:text-gray-900 transition-colors whitespace-nowrap">
                {t.services.card3.link}
              </a>
            </div>
          </div>

          {/* Card 4 */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-lg hover:shadow-xl relative hover:-translate-y-2 transition-all duration-300 group flex flex-col">
            <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-sm border border-gray-100 group-hover:scale-110 transition-transform">
              🤖
            </div>
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-3">
              {t.services.card4.title}
            </h3>
            <p className="text-gray-600 mb-6 flex-grow leading-relaxed">
              {t.services.card4.desc}
            </p>
            <div className="flex items-center justify-between mt-auto pt-6 border-t border-gray-50">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 bg-gray-50 px-3 py-1 rounded-full text-center leading-tight max-w-[50%]">
                {t.services.card4.badge}
              </span>
              <a href="#nasil-calisir" className="text-gray-600 font-semibold hover:text-gray-900 transition-colors whitespace-nowrap">
                {t.services.card4.link}
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
