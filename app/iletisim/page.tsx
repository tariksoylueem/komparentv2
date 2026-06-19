"use client";

import React, { useState } from 'react';
import { Mail, MapPin, Send, MessageSquare, CheckCircle, Loader2, AlertCircle } from 'lucide-react';

export default function IletisimPage() {
  // Form durumunu takip etmek için state'ler
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      // BURAYA KENDİ FORMSPREE LİNKİNİ YAPIŞTIRACAKSIN (Örn: https://formspree.io/f/xabcdefg)
      const response = await fetch('https://formspree.io/f/xjgzwkld', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setStatus('success');
        form.reset(); // Başarılıysa formu temizle
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-[#020202] text-white pt-32 pb-24 px-6 lg:px-12 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* ÜST BAŞLIK ALANI */}
        <div className="mb-16 md:mb-24">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-blue-400 font-mono tracking-wide mb-6">
            <MessageSquare size={14} /> 7/24 Destek
          </div>
          <h1 className="text-5xl md:text-6xl font-black tracking-tight leading-tight mb-6">
            Bize <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">Ulaşın</span>
          </h1>
          <p className="text-lg md:text-xl text-white/50 max-w-2xl leading-relaxed">
            Sorularınız, iş birliği teklifleriniz veya teknik destek talepleriniz için ekibimizle iletişime geçin. Size en kısa sürede dönüş yapacağız.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* SOL TARAF: İLETİŞİM KARTLARI */}
          <div className="lg:col-span-5 space-y-6">
            <a 
              href="mailto:info@komparent.com" 
              className="group flex items-start gap-6 p-8 bg-white/[0.02] border border-white/[0.05] rounded-[2rem] hover:bg-white/[0.04] hover:border-blue-500/30 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-14 h-14 shrink-0 rounded-2xl bg-blue-500/10 text-blue-400 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">E-posta</h3>
                <p className="text-white/50 text-sm mb-3">Tüm sorularınız için bize yazın.</p>
                <span className="text-white/80 font-medium font-mono text-sm group-hover:text-white transition-colors">info@komparent.com</span>
              </div>
            </a>

            <div className="group flex items-start gap-6 p-8 bg-white/[0.02] border border-white/[0.05] rounded-[2rem] hover:bg-white/[0.04] hover:border-purple-500/30 transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 shrink-0 rounded-2xl bg-purple-500/10 text-purple-400 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">Merkez Ofis</h3>
                <p className="text-white/50 text-sm mb-3">Bizi ofisimizde ziyaret edin.</p>
                <span className="text-white/80 font-medium text-sm group-hover:text-white transition-colors">Ankara, Türkiye</span>
              </div>
            </div>
          </div>

          {/* SAĞ TARAF: ÇALIŞAN FORM */}
          <div className="lg:col-span-7 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-blue-500/10 blur-[100px] rounded-full pointer-events-none" />
            
            <form 
              onSubmit={handleSubmit} 
              className="relative z-10 bg-[#070707] border border-white/[0.08] p-8 md:p-12 rounded-[2.5rem] shadow-2xl space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-white/50 uppercase tracking-wider ml-1">Adınız Soyadınız</label>
                  <input 
                    type="text" 
                    name="isim" // name attribute'u eklendi (Mailde bu başlıkla gelir)
                    required
                    placeholder="Örn: Tarık Soylu" 
                    className="w-full bg-[#0a0a0a] border border-white/10 p-4 rounded-2xl text-white placeholder:text-white/20 outline-none focus:border-blue-500/50 focus:bg-white/[0.02] transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-white/50 uppercase tracking-wider ml-1">E-Posta Adresiniz</label>
                  <input 
                    type="email" 
                    name="email" // name attribute'u eklendi
                    required
                    placeholder="Örn: merhaba@sirket.com" 
                    className="w-full bg-[#0a0a0a] border border-white/10 p-4 rounded-2xl text-white placeholder:text-white/20 outline-none focus:border-blue-500/50 focus:bg-white/[0.02] transition-all"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-semibold text-white/50 uppercase tracking-wider ml-1">Mesajınız</label>
                <textarea 
                  name="mesaj" // name attribute'u eklendi
                  required
                  placeholder="Size nasıl yardımcı olabiliriz?" 
                  rows={5} 
                  className="w-full bg-[#0a0a0a] border border-white/10 p-4 rounded-2xl text-white placeholder:text-white/20 outline-none focus:border-blue-500/50 focus:bg-white/[0.02] transition-all resize-none"
                ></textarea>
              </div>

              {/* DURUMA GÖRE DEĞİŞEN BUTON */}
              <button 
                type="submit" 
                disabled={status === 'loading' || status === 'success'}
                className={`w-full font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all mt-4
                  ${status === 'idle' ? 'bg-white text-black hover:bg-zinc-200 hover:scale-[1.02] active:scale-[0.98]' : ''}
                  ${status === 'loading' ? 'bg-white/20 text-white cursor-not-allowed' : ''}
                  ${status === 'success' ? 'bg-emerald-500 text-white cursor-default' : ''}
                  ${status === 'error' ? 'bg-rose-500 text-white hover:bg-rose-600' : ''}
                `}
              >
                {status === 'idle' && <><Send size={18} /> Mesajı Gönder</>}
                {status === 'loading' && <><Loader2 size={18} className="animate-spin" /> Gönderiliyor...</>}
                {status === 'success' && <><CheckCircle size={18} /> Mesaj İletildi!</>}
                {status === 'error' && <><AlertCircle size={18} /> Hata Oluştu, Tekrar Dene</>}
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}