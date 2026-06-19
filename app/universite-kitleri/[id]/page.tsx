"use client";

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, CheckCircle2, ShieldCheck, Truck, Cpu, ShoppingCart, Loader2, AlertTriangle, Box } from 'lucide-react';
import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

export default function KitDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const router = useRouter();

  const [kit, setKit] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchKitDetail = async () => {
      if (!id) return;

      const { data, error } = await supabase
        .from('university_kits')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        setError('Kit bulunamadı veya bir hata oluştu.');
      } else {
        setKit(data);
      }
      setLoading(false);
    };

    fetchKitDetail();
  }, [id]);

  if (loading) return <div className="min-h-screen bg-[#020202] flex items-center justify-center text-blue-500"><Loader2 size={40} className="animate-spin" /></div>;

  if (error || !kit) {
    return (
      <div className="min-h-screen bg-[#020202] flex flex-col items-center justify-center text-white px-4 text-center">
        <AlertTriangle size={64} className="text-rose-500 mb-6" />
        <h2 className="text-3xl font-bold mb-4">Kit Bulunamadı</h2>
        <p className="text-white/50 mb-8">Aradığınız ürün yayından kaldırılmış veya bağlantı hatalı olabilir.</p>
        <Link href="/universite-kitleri" className="px-6 py-3 bg-white text-black font-bold rounded-xl hover:bg-zinc-200">
          Kitlere Geri Dön
        </Link>
      </div>
    );
  }

  // Sipariş verme fonksiyonu (Daha sonra gerçek bir sisteme bağlayacağız)
  const handleOrder = () => {
    alert("Sipariş sistemi hazırlanıyor! Çok yakında buraya Stripe/Iyzico ödeme altyapısı eklenecek.");
  };

  return (
    <div className="min-h-screen bg-[#020202] text-white pt-24 pb-32 px-4 md:px-12 font-sans selection:bg-blue-500/30">
      <div className="max-w-[1200px] mx-auto">
        
        <Link href="/universite-kitleri" className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-12 text-sm font-medium">
          <ArrowLeft size={16} /> Kitlere Dön
        </Link>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          
          {/* SOL: GÖRSEL VE LOGO ALANI */}
          <div className="relative group">
            {/* Arka plan parlama efekti */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-blue-600/20 to-purple-600/20 rounded-[3rem] blur-2xl opacity-50 transition-opacity duration-500"></div>
            
            <div className="relative bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] aspect-square flex flex-col items-center justify-center p-12 overflow-hidden shadow-2xl">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500"></div>
              
              {kit.logo_url ? (
                <img src={kit.logo_url} alt={kit.university_name} className="w-48 h-48 md:w-64 md:h-64 object-contain drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]" />
              ) : (
                <Box size={120} className="text-white/20" />
              )}
              
              <div className="mt-12 text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/50 text-sm font-mono">
                  <Cpu size={16} /> Resmi Onaylı Proje Kiti
                </div>
              </div>
            </div>
          </div>

          {/* SAĞ: ÜRÜN BİLGİLERİ VE SİPARİŞ */}
          <div className="flex flex-col pt-4">
            
            <div className="mb-6">
              <span className="text-sm font-mono font-bold tracking-widest text-blue-400 uppercase bg-blue-400/10 px-3 py-1.5 rounded-full border border-blue-400/20">
                {kit.university_name} • {kit.course_name}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-6 leading-[1.1]">
              {kit.title}
            </h1>
            
            <p className="text-lg text-white/50 font-light leading-relaxed mb-8">
              {kit.description}
            </p>

            <div className="flex items-end gap-4 mb-8 pb-8 border-b border-white/10">
              <span className="text-5xl font-black text-white">₺{kit.price}</span>
              <span className="text-white/40 mb-2">KDV Dahil</span>
            </div>

            <div className="mb-8">
              <h3 className="text-sm font-mono text-white/40 uppercase tracking-widest mb-4">Kutu İçeriği & Özellikler:</h3>
              <ul className="grid sm:grid-cols-2 gap-4">
                {kit.features && kit.features.map((feature: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-white/80 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* SİPARİŞ KUTUSU */}
            <div className="bg-[#050505] border border-white/10 rounded-3xl p-6 shadow-2xl">
              <div className="flex justify-between items-center mb-6">
                <span className="text-white/60 font-medium">Stok Durumu:</span>
                {kit.stock > 0 ? (
                  <span className="inline-flex items-center gap-1.5 text-emerald-400 font-mono font-bold bg-emerald-400/10 px-3 py-1 rounded-full">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                    {kit.stock} Adet Hazır
                  </span>
                ) : (
                  <span className="text-rose-400 font-mono font-bold">Tükendi</span>
                )}
              </div>

              <button 
                onClick={handleOrder}
                disabled={kit.stock <= 0}
                className="w-full py-4 bg-blue-600 hover:bg-blue-500 disabled:bg-white/5 disabled:text-white/30 disabled:cursor-not-allowed text-white font-bold rounded-2xl transition-all duration-300 flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(37,99,235,0.4)] disabled:shadow-none text-lg"
              >
                <ShoppingCart size={22} />
                {kit.stock > 0 ? 'Siparişi Tamamla' : 'Şu An Temin Edilemiyor'}
              </button>

              <div className="mt-6 flex flex-wrap gap-4 justify-center text-xs font-mono text-white/40">
                <span className="flex items-center gap-1.5"><ShieldCheck size={14}/> Güvenli Ödeme</span>
                <span className="flex items-center gap-1.5"><Truck size={14}/> Aynı Gün Kargo (14:00'e kadar)</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}