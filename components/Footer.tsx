"use client";

import React from 'react';
import { Layers, Server } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.05] bg-[#020202] pt-24 pb-12 relative z-10 mt-32">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 mb-20">
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Layers className="w-6 h-6 text-white" />
              <span className="text-xl font-bold tracking-tight text-white">KOMPARENT</span>
            </div>
            <p className="text-sm text-white/40 leading-relaxed max-w-sm mb-6">
              Dünyanın önde gelen komponent arama, teknik karşılaştırma ve mühendislik eğitimi platformu.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-white/30">
              <Server size={14} /> Sistem Durumu: <span className="text-emerald-500">Operasyonel</span>
            </div>
          </div>

          <div>
            <h4 className="text-white font-medium mb-6 text-sm">Ürünler</h4>
            <ul className="space-y-3.5 text-sm text-white/40">
              <li><a href="/inceleme" className="hover:text-white transition-colors">Arama Motoru</a></li>
              <li><a href="#" className="hover:text-white transition-colors">API Erişimi</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-6 text-sm">Ekosistem</h4>
            <ul className="space-y-3.5 text-sm text-white/40">
              <li><a href="/blog" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="/akademi" className="hover:text-white transition-colors">Akademi</a></li>
            </ul>
          </div>

          <div className="col-span-2">
            <h4 className="text-white font-medium mb-6 text-sm">Geliştirici Bülteni</h4>
            <div className="flex gap-2.5">
              <input type="email" placeholder="muhendis@sirket.com" className="bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white outline-none w-full" />
              <button className="bg-white text-black px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-zinc-200 transition-colors">Abone Ol</button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/[0.05] pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-white/30">
          <div>© 2026 Komparent Technologies. Tüm hakları saklıdır. Made by Soylu. Engine by Şahin.</div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Gizlilik</a>
            <a href="#" className="hover:text-white transition-colors">Koşullar</a>
          </div>
        </div>
      </div>
    </footer>
  );
}