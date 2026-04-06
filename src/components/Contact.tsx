"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { supabase } from "@/lib/supabase";
import { CheckCircle2, Loader2, ArrowRight } from "lucide-react";

export function Contact() {
  const { t, lang } = useLanguage();
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const data = {
      full_name: formData.get("fullName") as string,
      business_name: formData.get("businessName") as string,
      sector: formData.get("sector") as string,
      whatsapp: formData.get("whatsapp") as string,
      service: formData.get("serviceInterest") as string,
      lang: lang
    };

    try {
      const { error } = await supabase.from("leads").insert([data]);
      if (error) {
        console.error("Supabase insert error:", error);
        // Fallback gracefully but logging is enough for now
      }
      setIsSuccess(true);
    } catch (err) {
      console.error("Unexpected error:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="iletisim" className="py-20 lg:py-32 bg-[#1C1C1A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Text */}
          <div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
              {t.contact.title}
            </h2>
            <div className="w-16 h-1 bg-[#BA7517] rounded-full mb-8"></div>
            <p className="text-gray-400 text-xl lg:text-2xl mb-12 max-w-lg leading-relaxed">
              {t.contact.subtitle}
            </p>

            <div className="flex flex-col space-y-6">
              <a 
                href="https://wa.me/905000000000" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center space-x-3 text-lg font-medium text-white hover:text-[#BA7517] transition-colors group"
              >
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-[#BA7517]/20 transition-colors">
                  <ArrowRight className="w-5 h-5" />
                </div>
                <span>{t.contact.whatsappDirect}</span>
              </a>
            </div>
          </div>

          {/* Right Form */}
          <div className="bg-[#262624] p-8 md:p-10 rounded-3xl border border-white/5 shadow-2xl">
            {isSuccess ? (
              <div className="flex flex-col items-center justify-center py-16 text-center animate-fade-in-up">
                <div className="w-20 h-20 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-white mb-3">
                  {t.contact.successMsg}
                </h3>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-gray-300 mb-2">
                    {t.contact.fields.fullName} <span className="text-amber-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    required
                    className="w-full px-5 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#BA7517] focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="businessName" className="block text-sm font-medium text-gray-300 mb-2">
                    {t.contact.fields.businessName}
                  </label>
                  <input
                    type="text"
                    id="businessName"
                    name="businessName"
                    className="w-full px-5 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#BA7517] focus:border-transparent transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="sector" className="block text-sm font-medium text-gray-300 mb-2">
                      {t.contact.fields.sector}
                    </label>
                    <select
                      id="sector"
                      name="sector"
                      className="w-full px-5 py-3.5 bg-[#2A2A28] border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-[#BA7517] focus:border-transparent transition-all appearance-none"
                    >
                      {t.contact.sectors.map(sec => <option key={sec} value={sec}>{sec}</option>)}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="whatsapp" className="block text-sm font-medium text-gray-300 mb-2">
                      {t.contact.fields.whatsapp} <span className="text-amber-500">*</span>
                    </label>
                    <input
                      type="tel"
                      id="whatsapp"
                      name="whatsapp"
                      required
                      placeholder="+90 ..."
                      className="w-full px-5 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#BA7517] focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="serviceInterest" className="block text-sm font-medium text-gray-300 mb-2">
                    {t.contact.fields.serviceInterest}
                  </label>
                  <select
                    id="serviceInterest"
                    name="serviceInterest"
                    className="w-full px-5 py-3.5 bg-[#2A2A28] border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-[#BA7517] focus:border-transparent transition-all appearance-none"
                  >
                    {t.contact.services.map(svc => <option key={svc} value={svc}>{svc}</option>)}
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex justify-center items-center py-4 px-8 border border-transparent rounded-xl shadow-sm text-base font-medium text-white bg-[#BA7517] hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#1C1C1A] focus:ring-[#BA7517] transition-all"
                >
                  {isSubmitting ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    t.contact.submit
                  )}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
