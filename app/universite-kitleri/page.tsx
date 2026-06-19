"use client";

import React, { useEffect, useState } from 'react';
import { Package, GraduationCap, ShoppingCart, Loader2, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

export default function UniversityKitsPage() {
  const [kits, setKits] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchKits = async () => {
      const { data } = await supabase
        .from('university_kits')
        .select('*')
        .order('created_at', { ascending: false });

      if (data) setKits(data);
      setLoading(false);
    };

    fetchKits();
  }, []);

  if (loading) return <div className="min-h-screen bg-[#020202] flex items-center justify-center text-blue-500"><Loader2 size={40} className="animate-spin" /></div>;

  return (
    <div className="min-h-screen bg-[#020202] text-white pt-28 pb-32 px-4 md:px-12 font-sans selection:bg-blue-500/30">
      <div className="max-w-[1400px] mx-auto">
        
        {/* ÜST BAŞLIK */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-semibold tracking-wide uppercase mb-2">
            <GraduationCap size={16} /> Laboratuvar Donanımları
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white pb-2">
            Üniversite Proje Kitleri
          </h1>
          <p className="text-lg text-white/50 font-medium">
            Ders müfredatlarına tam uyumlu, eksiksiz laboratuvar ve proje setleri. Tasarıma hemen başla.
          </p>
        </div>

        {/* KİT VİTRİNİ */}
        {kits.length === 0 ? (
          <div className="text-center text-white/40 p-12 bg-white/[0.01] rounded-[2rem] border border-white/5">
            Şu an aktif bir kit bulunmuyor.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {kits.map((kit) => (
              /* 🔥 YENİ: div yerine Link kullandık. Artık karta tıklayınca detay sayfasına gidecek */
              <Link href={`/universite-kitleri/${kit.id}`} key={kit.id} className="group relative bg-[#0a0a0a] border border-white/[0.06] hover:border-blue-500/40 rounded-[2.5rem] p-8 flex flex-col justify-between transition-all duration-500 shadow-xl overflow-hidden cursor-pointer block">
                <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/5 blur-[60px] rounded-full group-hover:bg-blue-500/10 transition-all duration-500" />
                
                <div>
                  <div className="flex items-start justify-between mb-6 relative z-10">
                    <div className="w-16 h-16 shrink-0 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-blue-500/10 group-hover:border-blue-500/20 transition-all duration-500 overflow-hidden p-1.5">
                      {kit.logo_url ? (
                        <img src={kit.logo_url} alt={kit.university_name} className="w-full h-full object-contain" />
                      ) : (
                        <Package size={28} className="text-white/70 group-hover:text-blue-400 transition-colors" />
                      )}
                    </div>
                    
                    <div className="text-right">
                      <div className="text-2xl font-black text-white">₺{kit.price}</div>
                      <div className={`text-xs font-mono font-medium mt-1 ${kit.stock > 10 ? 'text-emerald-400' : 'text-orange-400'}`}>
                        {kit.stock > 0 ? `${kit.stock} Stokta` : 'Tükendi'}
                      </div>
                    </div>
                  </div>

                  <div className="mb-4 relative z-10">
                    <span className="text-[10px] font-mono font-bold tracking-wider text-blue-400 uppercase bg-blue-400/10 px-2.5 py-1 rounded-full border border-blue-400/20">
                      {kit.university_name}
                    </span>
                  </div>

                  <h2 className="text-2xl font-bold tracking-tight mb-2 group-hover:text-blue-300 transition-colors relative z-10 text-white/90">
                    {kit.title}
                  </h2>
                  <p className="text-sm text-white/40 mb-6 relative z-10 line-clamp-2">
                    {kit.description}
                  </p>
                </div>

                <div className="w-full py-4 bg-white hover:bg-zinc-200 text-black font-bold rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] relative z-10 mt-4">
                  <ShoppingCart size={18} /> İncele & Sipariş Ver
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}