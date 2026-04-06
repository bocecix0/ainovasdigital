"use client";

import { useLanguage } from "@/context/LanguageContext";
import { ArrowRight, ChevronRight, MessageCircle, PlayCircle, Sparkles } from "lucide-react";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white">
      {/* Background Glowing Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] rounded-full bg-amber-500/10 blur-[120px] pointer-events-none opacity-60"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-[35rem] h-[35rem] rounded-full bg-amber-300/20 blur-[120px] pointer-events-none opacity-50"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-6 text-center lg:text-left mb-16 lg:mb-0 relative">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-amber-50/80 backdrop-blur-sm text-[#BA7517] text-sm font-semibold mb-8 border border-amber-200/50 uppercase tracking-widest shadow-sm">
              <Sparkles className="w-4 h-4 mr-2" />
              {t.hero.label}
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif text-gray-900 leading-[1.1] mb-8 tracking-tight">
              {t.hero.titleStart}
              <span className="text-[#BA7517] font-bold text-6xl sm:text-7xl lg:text-8xl block mt-2 mb-2 drop-shadow-sm">{t.hero.titleItalic}</span>
              {t.hero.titleEnd}
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-600 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
              {t.hero.subtext}
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-5 mb-14">
              <a 
                href="#iletisim" 
                className="group w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-[#BA7517] text-white font-medium rounded-full hover:bg-amber-600 transition-all duration-300 shadow-xl shadow-amber-900/20 hover:shadow-amber-900/40 hover:-translate-y-0.5"
              >
                {t.hero.primaryCta}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#nasil-calisir" 
                className="group w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-white/50 backdrop-blur-sm text-gray-900 font-medium rounded-full border border-gray-200 hover:border-amber-300 hover:bg-amber-50/50 transition-all duration-300 shadow-sm hover:-translate-y-0.5"
              >
                <PlayCircle className="mr-2 w-5 h-5 text-gray-500 group-hover:text-amber-600 transition-colors" />
                {t.hero.secondaryCta}
              </a>
            </div>

            <div className="flex flex-wrap justify-center lg:justify-start gap-2.5">
              {t.hero.badges.map((badge, idx) => (
                <span key={idx} className="px-4 py-1.5 bg-white/80 backdrop-blur-md text-gray-600 text-xs sm:text-sm font-medium rounded-full border border-gray-100 shadow-sm hover:border-[#BA7517]/30 transition-colors cursor-default">
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* WhatsApp UI Mockup */}
          <div className="lg:col-span-6 relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-amber-200/50 via-amber-100/20 to-transparent rounded-[3rem] -rotate-6 scale-105 z-0 blur-xl animate-pulse" style={{ animationDuration: '4s' }} />
            <div className="relative z-10 w-full max-w-sm mx-auto bg-[#efeae2] rounded-[2.5rem] shadow-2xl shadow-gray-900/20 border-8 border-white overflow-hidden aspect-[9/19] ring-1 ring-black/5">
              {/* Fake Phone Header */}
              <div className="bg-[#008069] px-4 py-4 sm:py-5 flex items-center shadow-md relative z-20 text-white">
                <ChevronRight className="w-6 h-6 rotate-180 mr-2 opacity-80" />
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mr-3 backdrop-blur-md border border-white/10">
                  <div className="font-serif font-bold text-lg leading-none tracking-tighter">ai</div>
                </div>
                <div>
                  <div className="font-semibold text-sm sm:text-base tracking-wide">Ainovas Asistan</div>
                  <div className="text-xs text-white/80 shrink-0 font-medium">çevrimiçi</div>
                </div>
              </div>

              {/* Chat Area */}
              <div className="p-4 sm:p-5 flex flex-col space-y-4 h-full relative z-10" style={{ backgroundImage: "url('https://i.pinimg.com/736x/8c/98/99/8c98994518b575bfd8c949e91d20548b.jpg')", backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.95 }}>
                
                <div className="bg-white p-3.5 rounded-2xl rounded-tl-none shadow-sm max-w-[85%] self-start animate-fade-in-up origin-bottom-left text-sm text-gray-800 leading-relaxed border border-gray-50/50">
                  Merhaba! Ainovas'a hoş geldiniz. Size nasıl yardımcı olabilirim? 🤖
                  <div className="text-[10px] text-gray-400 text-right mt-1.5 font-medium">10:00</div>
                </div>

                <div className="bg-[#D9FDD3] p-3.5 rounded-2xl rounded-tr-none shadow-sm max-w-[85%] self-end animate-fade-in-up origin-bottom-right border border-[#D9FDD3]/50" style={{ animationDelay: '1s', animationFillMode: 'both' }}>
                  <p className="text-sm text-gray-800 leading-relaxed">İşletmem için yapay zeka çözümlerinizi öğrenmek istiyorum.</p>
                  <div className="text-[10px] text-[#55A46A] text-right mt-1.5 font-medium">10:01 ✓✓</div>
                </div>

                <div className="bg-white p-3.5 rounded-2xl rounded-tl-none shadow-sm max-w-[85%] self-start animate-fade-in-up origin-bottom-left border border-gray-50/50" style={{ animationDelay: '2s', animationFillMode: 'both' }}>
                  <p className="text-sm text-gray-800 leading-relaxed">Harika! Sektörünüze özel tamamen ücretsiz bir demo hazırlayabiliriz. İlgilendiğiniz veya bulunduğunuz sektörü yazabilir misiniz?</p>
                  <div className="text-[10px] text-gray-400 text-right mt-1.5 font-medium">10:01</div>
                </div>

                <div className="bg-[#D9FDD3] p-3.5 rounded-2xl rounded-tr-none shadow-sm max-w-[85%] self-end animate-fade-in-up origin-bottom-right border border-[#D9FDD3]/50" style={{ animationDelay: '3s', animationFillMode: 'both' }}>
                  <p className="text-sm text-gray-800 leading-relaxed">Gayrimenkul & Emlak 🏘️</p>
                  <div className="text-[10px] text-[#55A46A] text-right mt-1.5 font-medium">10:02 ✓✓</div>
                </div>
                
                {/* Typing Indicator */}
                <div className="bg-white p-3 sm:p-4 rounded-2xl rounded-tl-none shadow-sm max-w-fit self-start animate-fade-in-up origin-bottom-left" style={{ animationDelay: '4s', animationFillMode: 'both' }}>
                  <div className="flex space-x-1.5 items-center justify-center h-4">
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>

              </div>
            </div>

            {/* Floating Decoration */}
            <div className="absolute -right-12 top-20 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl hidden md:flex items-center space-x-3 border border-white/20 z-30 animate-float">
              <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-green-600 shadow-inner">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <div className="text-sm font-bold text-gray-900 tracking-tight">7/24 Aktif</div>
                <div className="text-xs text-gray-500 font-medium">Müşteri Kaçırmayın</div>
              </div>
            </div>
            
          </div>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(15px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-12px) rotate(1deg); }
        }
        .animate-float {
          animation: float 5s ease-in-out infinite;
        }
      `}} />
    </section>
  );
}
