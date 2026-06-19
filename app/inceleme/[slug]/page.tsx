"use client";

import React, { useEffect, useState, use } from 'react';
import Link from 'next/link';
import { ChevronLeft, Cpu, ShieldCheck, ExternalLink, Activity, AlertTriangle, FileText, Settings2, Plus, Zap, Store } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

export default function ProductComparePage({ params }: { params: any }) {
  // TypeScript hatasını as any ile eziyoruz
  const resolvedParams = use(params) as any;
  const slug = resolvedParams.slug;

  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  // BOM İşlemleri İçin State'ler
  const [addingToBom, setAddingToBom] = useState(false);
  const [bomMessage, setBomMessage] = useState('');

  useEffect(() => {
    if (!slug) return;
    const fetchProduct = async () => {
      const { data } = await supabase.from('components').select('*').eq('slug', slug).single();
      if (data) {
        data.vendors.sort((a: any, b: any) => a.price - b.price);
        setProduct(data);
      }
      setLoading(false);
    };
    fetchProduct();
  }, [slug]);

  // BOM Listesine Kayıt Fonksiyonu
  const handleAddToBom = async () => {
    setAddingToBom(true);
    setBomMessage('');
    
    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        setBomMessage('Lütfen önce giriş yapın.');
        setAddingToBom(false);
        return;
      }

      const { error } = await supabase.from('bom_items').insert({
        user_id: session.user.id,
        component_id: product.id,
        quantity: 1
      });

      if (error) {
        if (error.code === '23505') { 
          setBomMessage('Bu ürün zaten listenizde.');
        } else {
          setBomMessage('Hata: ' + error.message);
        }
      } else {
        setBomMessage('BOM listesine eklendi!');
        setTimeout(() => setBomMessage(''), 3000);
      }
    } catch (err: any) {
      setBomMessage('Sistem hatası.');
    } finally {
      setAddingToBom(false);
    }
  };

  if (loading) return <div className="min-h-screen bg-[#020202]"><Navbar/></div>;
  if (!product) return <div className="min-h-screen bg-[#020202] pt-32 text-center text-white">Ürün bulunamadı.</div>;

  return (
    <div className="min-h-screen bg-[#020202] text-white font-sans pb-20">
      <Navbar />
      
      {/* YENİLENMİŞ HERO KISMI (Grid Mimarisi ile Toparlandı) */}
      <div className="pt-32 pb-12 px-6 lg:px-12 max-w-[1400px] mx-auto border-b border-white/5">
        <Link href="/inceleme" className="inline-flex items-center gap-2 text-sm text-white/40 hover:text-white transition-colors mb-8">
          <ChevronLeft size={16} /> Aramaya Dön
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          
          {/* Sol Taraf: Ürün Kimliği */}
          <div className="lg:col-span-2 flex flex-col sm:flex-row gap-6 items-start">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-[#0a0a0a] border border-white/10 flex items-center justify-center text-white/40 shrink-0 shadow-xl">
              <Cpu size={40} strokeWidth={1} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="px-3 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-md text-[10px] font-mono uppercase tracking-widest">{product.category}</span>
                <span className="text-xs font-mono text-white/50">{product.manufacturer}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4 text-white leading-none">{product.part_number}</h1>
              <p className="text-base sm:text-lg text-white/50 max-w-2xl leading-relaxed font-light">{product.description}</p>
            </div>
          </div>
          
          {/* Sağ Taraf: Aksiyon Kartı */}
          <div className="lg:col-span-1 bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 shadow-2xl flex flex-col gap-5 w-full">
            <div className="flex justify-between items-end border-b border-white/5 pb-5">
              <div>
                <div className="text-[10px] text-white/40 uppercase tracking-widest mb-1">En Düşük Fiyat</div>
                <div className="text-3xl font-bold text-emerald-400">${product.lowest_price}</div>
              </div>
              <div className="text-right">
                <div className="text-[10px] text-white/40 uppercase tracking-widest mb-1">Tarama</div>
                <div className="text-sm font-mono text-white/80 flex items-center justify-end gap-1"><Store size={14}/> {product.vendors.length} Mağaza</div>
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-2">
              {bomMessage && (
                <div className="text-xs font-mono text-center p-2 rounded bg-white/5 border border-white/10 text-blue-400">
                  {bomMessage}
                </div>
              )}

              <button 
                onClick={handleAddToBom}
                disabled={addingToBom}
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-medium transition-all shadow-[0_0_20px_rgba(37,99,235,0.15)] disabled:opacity-50"
              >
                {addingToBom ? 'Ekleniyor...' : <><Plus size={18} /> BOM Listesine Ekle</>}
              </button>

              {product.datasheet_url && (
                <a href={product.datasheet_url} target="_blank" rel="noopener noreferrer" className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 rounded-xl text-sm font-medium transition-all text-white/80 hover:text-white">
                  <FileText size={18} className="text-white/40" /> Datasheet (PDF)
                </a>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* ALT KISIM: PARAMETRELER VE TABLO */}
      <div className="px-6 lg:px-12 max-w-[1400px] mx-auto py-12 grid grid-cols-1 xl:grid-cols-3 gap-10">
        
        {/* Sol Kolon: Teknik Parametreler */}
        <div className="xl:col-span-1 space-y-8">
          <div>
            <h2 className="text-xl font-medium flex items-center gap-2 mb-6">
              <Settings2 className="text-white/40" /> Teknik Parametreler
            </h2>
            <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden shadow-xl">
              {product.specs ? (
                <div className="divide-y divide-white/5">
                  {Object.entries(product.specs).map(([key, value]) => (
                    <div key={key} className="flex justify-between items-center p-4 hover:bg-white/[0.02] transition-colors">
                      <span className="text-sm text-white/40 font-mono">{key}</span>
                      <span className="text-sm font-medium text-white/90 text-right">{value as string}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center text-white/30 text-sm font-mono">
                  Parametrik veri henüz indekslenmedi.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sağ Kolon: Mağaza Teklifleri Tablosu */}
        <div className="xl:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-medium flex items-center gap-2">
              <Activity className="text-emerald-500" /> Distribütör Teklifleri
            </h2>
          </div>

          <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-white/[0.02] border-b border-white/5 text-[11px] font-mono text-white/40 uppercase tracking-wider">
                    <th className="p-5 pl-8">Mağaza</th>
                    <th className="p-5 text-right">Stok Durumu</th>
                    <th className="p-5 text-right">Birim Fiyat</th>
                    <th className="p-5 text-center">İşlem</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-sm">
                  {product.vendors.map((vendor: any, idx: number) => {
                    const isCheapest = idx === 0;
                    
                    return (
                      <tr key={idx} className={`transition-colors hover:bg-white/[0.02] ${isCheapest ? 'bg-emerald-500/[0.02]' : ''}`}>
                        <td className="p-5 pl-8 font-medium">
                          <div className="flex items-center gap-3">
                            <span className="text-base text-white/90">{vendor.store}</span>
                            {isCheapest && (
                              <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded text-[10px] uppercase tracking-wider font-bold">En Uygun</span>
                            )}
                          </div>
                        </td>
                        <td className="p-5 text-right font-medium">
                          {vendor.stock > 0 ? (
                            <span className="text-white/70 font-mono">{vendor.stock.toLocaleString()} Adet</span>
                          ) : (
                            <span className="text-rose-400 flex items-center justify-end gap-1"><AlertTriangle size={14}/> Stok Yok</span>
                          )}
                        </td>
                        <td className="p-5 text-right">
                          <span className={`text-xl font-bold ${isCheapest ? 'text-emerald-400' : 'text-white'}`}>
                            ${vendor.price.toFixed(2)}
                          </span>
                        </td>
                        <td className="p-5 text-center">
                          <a href={vendor.link} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-medium text-xs transition-all ${isCheapest ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.3)]' : 'bg-white/10 hover:bg-white/20 text-white'}`}>
                            Satın Al <ExternalLink size={14} />
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="bg-[#050505] p-4 text-center border-t border-white/5">
              <span className="text-xs text-white/30 font-mono flex items-center justify-center gap-2">
                <ShieldCheck size={14} /> Fiyatlar API üzerinden anlık çekilmiştir.
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}