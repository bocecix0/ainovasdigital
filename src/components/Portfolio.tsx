"use client";

import { useState, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ArrowRight, PlayCircle, X, Loader2, Smartphone, Monitor } from "lucide-react";

export function Portfolio() {
  const { t } = useLanguage();
  const [activeDemo, setActiveDemo] = useState<number | null>(null);
  const [demoLoading, setDemoLoading] = useState(true);

  const images = [
    "https://images.unsplash.com/photo-1549187774-b4e9b0445b41?q=80&w=1000&auto=format&fit=crop", // Vip transfer, luxury car
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1000&auto=format&fit=crop", // Villa construction
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000&auto=format&fit=crop", // Arsa Render
    "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=1000&auto=format&fit=crop", // Driving
  ];

  useEffect(() => {
    if (activeDemo !== null) {
      document.body.style.overflow = "hidden";
      setDemoLoading(true);
      const timer = setTimeout(() => setDemoLoading(false), 1500);
      return () => { clearTimeout(timer); document.body.style.overflow = "auto"; }
    } else {
      document.body.style.overflow = "auto";
    }
  }, [activeDemo]);

  return (
    <section id="portfolyo" className="py-20 lg:py-32 bg-[#F9F8F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 lg:mb-16 gap-6 md:gap-0">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
              {t.portfolio.title}
            </h2>
            <div className="w-16 h-1.5 bg-[#BA7517] rounded-full shadow-sm"></div>
          </div>
          <a href="#" className="hidden md:inline-flex items-center font-medium text-[#BA7517] hover:text-amber-800 group">
            {t.portfolio.seeAll} <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {t.portfolio.projects.map((project, idx) => (
            <div 
              key={idx} 
              onClick={() => setActiveDemo(idx)}
              className="group relative h-80 sm:h-96 rounded-[2rem] overflow-hidden bg-gray-900 shadow-xl cursor-pointer ring-1 ring-black/5"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105 opacity-60 group-hover:opacity-40"
                style={{ backgroundImage: `url('${images[idx]}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/95 via-gray-900/30 to-transparent" />
              
              {/* Center Demo Play Button */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30 transform scale-75 group-hover:scale-100 transition-all duration-300 ease-out">
                  <PlayCircle className="w-10 h-10" strokeWidth={1.5} />
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-3 group-hover:translate-y-0 transition-transform duration-500 ease-out z-10">
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-block px-3 py-1 bg-[#BA7517] text-white text-[10px] sm:text-xs font-semibold uppercase tracking-wider rounded-full shadow-sm">
                    {project.badge}
                  </span>
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 text-white text-xs font-medium uppercase tracking-widest flex items-center">
                    Demo <ArrowRight className="w-3 h-3 ml-1" />
                  </span>
                </div>
                
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-3">
                  {project.title}
                </h3>
                
                <div className="w-0 h-0.5 bg-white/80 group-hover:w-full transition-all duration-700 ease-out"></div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center md:hidden">
          <a href="#" className="inline-flex items-center justify-center px-8 py-4 w-full bg-white text-gray-900 font-medium rounded-full border border-gray-200 hover:bg-gray-50 transition-colors shadow-sm">
            {t.portfolio.seeAll}
          </a>
        </div>
      </div>

      {/* Demo Modal Overlay */}
      {activeDemo !== null && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-12 animate-fade-in-up" style={{ animationDuration: '0.2s' }}>
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/80 backdrop-blur-lg" onClick={() => setActiveDemo(null)} />
          
          {/* Modal Content */}
          <div className="relative w-full max-w-5xl h-full max-h-[85vh] bg-[#F9F8F6] rounded-3xl overflow-hidden shadow-2xl flex flex-col border border-white/10">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-100 shrink-0">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
                <span className="ml-4 font-serif font-bold text-gray-800 hidden sm:inline-block">
                  {t.portfolio.projects[activeDemo].title} - Interactive Demo
                </span>
              </div>
              <button onClick={() => setActiveDemo(null)} className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-hidden relative bg-gray-100 flex items-center justify-center" style={{ backgroundImage: `url('${images[activeDemo]}')`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
              <div className="absolute inset-0 bg-black/50 backdrop-blur-md"></div>
              
              {demoLoading ? (
                <div className="relative z-10 flex flex-col items-center justify-center text-white space-y-4">
                  <Loader2 className="w-12 h-12 animate-spin text-[#BA7517]" />
                  <p className="font-medium animate-pulse">Loading AI Demo Environment...</p>
                </div>
              ) : (
                <div className="relative z-10 w-full h-full flex flex-col items-center justify-center p-4">
                  {activeDemo === 0 || activeDemo === 3 ? (
                    // Phone Mockup (WhatsApp)
                    <div className="w-full max-w-sm h-full max-h-[700px] bg-white rounded-[3rem] border-[12px] border-black shadow-2xl overflow-hidden relative flex flex-col animate-fade-in-up">
                      <div className="absolute top-0 inset-x-0 h-7 bg-black rounded-b-3xl w-40 mx-auto z-50"></div>
                      <div className="bg-[#008069] text-white p-4 pt-10 font-bold flex items-center shadow-md">
                        <Smartphone className="w-5 h-5 mr-3" />
                        AI Chatbot Demo
                      </div>
                      <div className="flex-1 bg-[#efeae2] p-4 flex flex-col justify-end space-y-4 pb-20">
                        <div className="bg-white p-3 rounded-xl rounded-tl-none text-sm max-w-[80%] self-start shadow-sm border border-gray-100">
                          Merhaba! {t.portfolio.projects[activeDemo].title} demo ortamına hoş geldiniz. Sormak istediğiniz bir şey var mı?
                        </div>
                        <div className="bg-[#D9FDD3] p-3 rounded-xl rounded-tr-none text-sm max-w-[80%] self-end shadow-sm">
                          Hizmetleriniz hakkında bilgi alabilir miyim?
                        </div>
                      </div>
                      <div className="absolute bottom-0 inset-x-0 h-16 bg-[#f0f2f5] border-t border-gray-200 flex items-center px-4">
                        <div className="flex-1 h-10 bg-white rounded-full px-4 flex items-center text-gray-400 text-sm">
                          Type a message...
                        </div>
                      </div>
                    </div>
                  ) : (
                    // Laptop/Desktop Mockup (Video / Render)
                    <div className="w-full max-w-4xl aspect-video bg-black rounded-lg border-[8px] sm:border-[16px] border-gray-900 shadow-2xl relative overflow-hidden flex items-center justify-center animate-fade-in-up">
                      <div className="absolute bottom-0 inset-x-0 h-12 bg-gradient-to-t from-black/80 to-transparent flex items-end px-4 pb-3">
                        <div className="w-full flex items-center text-white space-x-4">
                          <PlayCircle className="w-6 h-6 hover:text-[#BA7517] cursor-pointer" />
                          <div className="flex-1 h-1 bg-gray-600 rounded-full overflow-hidden">
                            <div className="w-1/3 h-full bg-[#BA7517]"></div>
                          </div>
                          <Monitor className="w-5 h-5 cursor-pointer" />
                        </div>
                      </div>
                      <img src={images[activeDemo]} alt="Demo Video" className="w-full h-full object-cover opacity-80" />
                      <div className="absolute inset-0 flex items-center justify-center mix-blend-overlay">
                        <PlayCircle className="w-20 h-20 text-white opacity-50" />
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
            
            {/* Footer Bar */}
            <div className="px-6 py-4 bg-white border-t border-gray-100 flex items-center justify-between">
              <span className="text-gray-500 text-sm">Simulated Demo Environment</span>
              <button onClick={() => setActiveDemo(null)} className="px-6 py-2 bg-[#BA7517] text-white rounded-full font-medium hover:bg-amber-700 transition-colors text-sm">
                Close Demo
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
