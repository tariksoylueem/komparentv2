"use client";

import React from 'react';
import { Target, Rocket, Cpu, Database, Users, Zap } from 'lucide-react';

export default function HakkindaPage() {
  return (
    <div className="min-h-screen bg-[#020202] text-white pt-32 pb-24 px-6 lg:px-12 font-sans">
      <div className="max-w-[1200px] mx-auto">
        
        {/* HERO (TEPE) BÖLÜMÜ - Kesin Margin Bottom (mb-24) ile devasa bir nefes alanı bırakıldı */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-24">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-blue-400 font-mono tracking-wide mb-8">
            <Zap size={14} /> Yeni Nesil Ekosistem
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-tight mb-8">
            Mühendisliğin <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">Dijital Merkezi</span>
          </h1>
          <p className="text-lg md:text-xl text-white/50 leading-relaxed max-w-2xl">
            Komparent, elektronik tasarımcıları ve teknoloji üreticileri için parça 
            karşılaştırmasından ileri seviye donanım akademisine kadar uzanan uçtan uca bir platformdur.
          </p>
        </div>

        {/* MİSYON & VİZYON KARTLARI - mb-8 ile alt ızgaradan da ayrıldı */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          
          {/* Vizyon Kartı */}
          <div className="group relative p-10 md:p-12 bg-white/[0.02] border border-white/[0.05] rounded-[2.5rem] hover:bg-white/[0.04] hover:border-blue-500/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-20px_rgba(59,130,246,0.15)] cursor-default overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="w-14 h-14 rounded-2xl bg-blue-500/10 text-blue-400 flex items-center justify-center mb-8 relative z-10 transition-transform duration-500 group-hover:scale-110">
              <Target size={28} />
            </div>
            <h3 className="text-3xl font-bold mb-5 text-white relative z-10 group-hover:text-blue-400 transition-colors duration-300">Vizyonumuz</h3>
            <p className="text-white/50 leading-relaxed text-lg relative z-10 group-hover:text-white/70 transition-colors duration-300">
              Dünyanın en kapsamlı ve teknik odaklı bileşen karşılaştırma veritabanını oluşturarak, mühendislerin Ar-Ge ve karar verme süreçlerini sıfır hataya indirmek.
            </p>
          </div>

          {/* Misyon Kartı */}
          <div className="group relative p-10 md:p-12 bg-white/[0.02] border border-white/[0.05] rounded-[2.5rem] hover:bg-white/[0.04] hover:border-purple-500/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-20px_rgba(168,85,247,0.15)] cursor-default overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="w-14 h-14 rounded-2xl bg-purple-500/10 text-purple-400 flex items-center justify-center mb-8 relative z-10 transition-transform duration-500 group-hover:scale-110">
              <Rocket size={28} />
            </div>
            <h3 className="text-3xl font-bold mb-5 text-white relative z-10 group-hover:text-purple-400 transition-colors duration-300">Misyonumuz</h3>
            <p className="text-white/50 leading-relaxed text-lg relative z-10 group-hover:text-white/70 transition-colors duration-300">
              Elektronik tasarımcılarını; doğru parça seçimi, maliyet optimizasyonu ve ileri seviye eğitimlerle güçlendirerek inovasyonu herkes için erişilebilir kılmak.
            </p>
          </div>
        </div>

        {/* DEĞERLERİMİZ - 3'LÜ GRID */}
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: 'Veri Odaklı Kararlar', desc: 'Milyonlarca komponent verisini analiz edip doğru BOM listesini çıkarın.', icon: <Database size={24} />, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'hover:border-emerald-500/30' },
            { title: 'Teknik Derinlik', desc: 'Yüzeysel etiketler değil, datasheet derinliğinde filtreleme sunuyoruz.', icon: <Cpu size={24} />, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'hover:border-blue-500/30' },
            { title: 'Mühendislik Ağı', desc: 'Sadece bir araç değil; öğrenen ve üreten bir donanım topluluğuyuz.', icon: <Users size={24} />, color: 'text-orange-400', bg: 'bg-orange-500/10', border: 'hover:border-orange-500/30' }
          ].map((item, idx) => (
            <div key={idx} className={`group p-8 md:p-10 bg-white/[0.02] rounded-[2rem] border border-white/[0.05] transition-all duration-300 hover:-translate-y-1 ${item.border} cursor-default`}>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 ${item.bg} ${item.color}`}>
                {item.icon}
              </div>
              <h4 className="text-xl font-bold mb-4 text-white group-hover:text-white transition-colors">{item.title}</h4>
              <p className="text-white/40 text-sm leading-relaxed group-hover:text-white/60 transition-colors">{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}