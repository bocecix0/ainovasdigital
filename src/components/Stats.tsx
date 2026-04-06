"use client";

import { useLanguage } from "@/context/LanguageContext";

export function Stats() {
  const { t } = useLanguage();

  const stats = [
    t.stats.stat1,
    t.stats.stat2,
    t.stats.stat3,
  ];

  return (
    <section className="w-full bg-[#f2f0eb] border-y border-gray-200 py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-gray-300">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col pt-8 md:pt-0 pb-8 md:pb-0 first:pt-0 last:pb-0 px-4 transition-transform hover:scale-105 duration-300">
              <div className="text-4xl md:text-5xl font-serif font-bold text-[#BA7517] mb-2 drop-shadow-sm">
                {stat.value}
              </div>
              <div className="text-sm md:text-base text-gray-600 font-medium uppercase tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
