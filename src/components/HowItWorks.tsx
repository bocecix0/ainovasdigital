"use client";

import { useLanguage } from "@/context/LanguageContext";

export function HowItWorks() {
  const { t } = useLanguage();

  const steps = [
    { num: "1", ...t.howItWorks.step1 },
    { num: "2", ...t.howItWorks.step2 },
    { num: "3", ...t.howItWorks.step3 },
  ];

  return (
    <section id="nasil-calisir" className="py-20 lg:py-32 bg-[#F9F8F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 lg:mb-24">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
            {t.howItWorks.title}
          </h2>
          <div className="w-16 h-1 bg-[#BA7517] mx-auto rounded-full"></div>
        </div>

        <div className="relative">
          {/* Connector line for desktop */}
          <div className="hidden md:block absolute top-[3.5rem] left-0 right-0 h-0.5 bg-amber-200/50 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 relative z-10">
            {steps.map((step, idx) => (
              <div key={idx} className="flex flex-col items-center text-center">
                <div className="w-28 h-28 bg-white rounded-full flex items-center justify-center text-4xl font-serif font-bold text-[#BA7517] shadow-xl shadow-amber-900/10 mb-8 border-[6px] border-[#F9F8F6]">
                  {step.num}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 max-w-xs">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
