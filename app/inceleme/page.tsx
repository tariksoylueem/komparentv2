"use client";

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Search, Cpu, Loader2, Store } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

function IncelemeContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const urlQuery = searchParams.get('q') || '';

  const [query, setQuery] = useState(urlQuery);
  const [components, setComponents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchComponents = async () => {
      let req = supabase.from('components').select('*');
      if (urlQuery) req = req.ilike('part_number', `%${urlQuery}%`);
      const { data } = await req.order('part_number', { ascending: true });
      if (data) setComponents(data);
      setLoading(false);
    };
    fetchComponents();
  }, [urlQuery]);

  return (
    <div className="min-h-screen bg-[#020202] text-white pt-24 px-6 lg:px-12 max-w-[1200px] mx-auto font-sans">
      <div className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-white/5 pb-8">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Komponent İnceleme</h1>
          <p className="text-white/40 text-sm mt-1">Onlarca distribütör arasında en uygun fiyatı bulun.</p>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); router.push(`/inceleme?q=${encodeURIComponent(query)}`); }} className="w-full md:w-[400px] bg-[#0a0a0a] border border-white/10 rounded-xl p-1 flex items-center">
          <div className="pl-4 text-white/30"><Search size={18} /></div>
          <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Örn: STM32..." className="w-full bg-transparent border-none outline-none text-white px-3 py-2.5 text-sm"/>
          <button type="submit" className="bg-white text-black text-xs font-semibold px-4 py-2.5 rounded-lg hover:bg-zinc-200 transition-colors">Ara</button>
        </form>
      </div>

      {loading ? (
        <div className="flex justify-center py-32"><Loader2 className="animate-spin text-blue-500" size={28} /></div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {components.map((comp) => (
            <Link href={`/inceleme/${comp.slug}`} key={comp.id} className="group flex flex-col sm:flex-row justify-between items-start sm:items-center p-6 bg-[#0a0a0a] border border-white/10 rounded-2xl hover:border-blue-500/50 transition-all cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white/60 group-hover:text-blue-400 group-hover:bg-blue-500/10 transition-colors"><Cpu size={20} /></div>
                <div>
                  <h2 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">{comp.part_number}</h2>
                  <p className="text-xs text-white/40 font-mono mt-1">{comp.manufacturer} • {comp.category}</p>
                </div>
              </div>
              <div className="mt-4 sm:mt-0 flex items-center gap-8 text-right w-full sm:w-auto justify-between sm:justify-end">
                <div className="flex flex-col items-start sm:items-end">
                  <span className="text-[10px] text-white/40 uppercase tracking-widest mb-1 flex items-center gap-1"><Store size={12}/> Teklif Sayısı</span>
                  <span className="font-mono text-white/80 bg-white/5 px-2 py-0.5 rounded">{comp.vendors.length} Mağaza</span>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-[10px] text-white/40 uppercase tracking-widest mb-1">Başlayan Fiyatlar</span>
                  <span className="text-xl font-bold text-emerald-400">${comp.lowest_price}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function IncelemePage() {
  return <div className="min-h-screen bg-[#020202]"><Navbar /><Suspense fallback={<div className="min-h-screen bg-[#020202]"></div>}><IncelemeContent /></Suspense></div>;
}