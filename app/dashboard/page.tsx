"use client";

import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Cpu, Bookmark, Trash2, TrendingUp, LogOut, Terminal, Plus, Minus, Download } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

export default function DashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('Genel Bakış');
  
  const [fullName, setFullName] = useState('');
  const [bomItems, setBomItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalCost, setTotalCost] = useState(0);

  // Veritabanından verileri çeken ana fonksiyon
  const fetchDashboardData = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      router.push('/login');
      return;
    }

    setFullName(session.user.user_metadata?.full_name || 'Mühendis');

    // BOM elemanlarını ve bağlı oldukları komponent detaylarını çekiyoruz
    const { data } = await supabase
      .from('bom_items')
      .select(`
        id,
        quantity,
        components (
          id,
          part_number,
          manufacturer,
          lowest_price,
          slug
        )
      `);

    if (data) {
      // Gelen verileri ID'ye göre sıralı tutalım ki adet değiştirince liste zıplamasın
      const sortedData = data.sort((a: any, b: any) => a.id - b.id);
      setBomItems(sortedData);
      calculateTotalCost(sortedData);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchDashboardData();
  }, [router]);

  // Toplam Maliyeti Hesaplama Fonksiyonu
  const calculateTotalCost = (items: any[]) => {
    const cost = items.reduce((acc: number, item: any) => {
      return acc + (item.components.lowest_price * item.quantity);
    }, 0);
    setTotalCost(cost);
  };

  // 🔥 ADET GÜNCELLEME MOTORU (Veritabanına anlık yazar)
  const handleUpdateQuantity = async (itemId: bigint, currentQty: number, change: number) => {
    const newQty = currentQty + change;
    
    // Adet 1'in altına düşerse işlem yapma (Silme butonu kullanılmalı)
    if (newQty < 1) return;

    // Supabase'de ilgili satırın adet bilgisini update ediyoruz
    const { error } = await supabase
      .from('bom_items')
      .update({ quantity: newQty })
      .eq('id', itemId);

    if (!error) {
      // Ekranda yerel state'i güncelle ve maliyeti yeniden hesapla
      const updatedItems = bomItems.map(item => {
        if (item.id === itemId) {
          return { ...item, quantity: newQty };
        }
        return item;
      });
      setBomItems(updatedItems);
      calculateTotalCost(updatedItems);
    }
  };

  // BOM Listesinden Parça Silme Fonksiyonu
  const handleDeleteItem = async (itemId: bigint) => {
    const { error } = await supabase.from('bom_items').delete().eq('id', itemId);
    if (!error) {
      const updated = bomItems.filter(item => item.id !== itemId);
      setBomItems(updated);
      calculateTotalCost(updated);
    }
  };

  // 🔥 CSV / EXCEL DIŞA AKTARIM MOTORU
  const handleExportToCSV = () => {
    if (bomItems.length === 0) return;

    // CSV Standart Başlıkları (Distribütörlerin BOM Manager yapılarıyla uyumlu)
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Parca Kodu,Uretici,Adet,Birim Fiyat,Toplam Fiyat\n";

    // Her bir ürünü satır satır ekliyoruz
    bomItems.forEach((item) => {
      const comp = item.components;
      const row = `"${comp.part_number}","${comp.manufacturer}",${item.quantity},${comp.lowest_price},${(comp.lowest_price * item.quantity).toFixed(2)}`;
      csvContent += row + "\n";
    });

    // Tarayıcı üzerinden sanal indirme tetikleme
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Komparent_BOM_Listesi_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/login');
  };

  if (loading) return <div className="min-h-screen bg-[#020202] text-white pt-32 flex justify-center items-center"><Terminal className="animate-pulse text-blue-500 mr-2"/> Yükleniyor...</div>;

  return (
    <div className="min-h-screen bg-[#020202] text-white pt-24 pb-12 px-6 lg:px-12 font-sans">
      <Navbar />
      
      <div className="max-w-[1400px] mx-auto mb-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Çalışma Alanı</h1>
          <p className="text-white/40 text-sm mt-1">Sistem aktif. Hoş geldin, {fullName}.</p>
        </div>
        
        {/* LİSTEYİ BİLGİSAYARA İNDİRME BUTONU */}
        {bomItems.length > 0 && activeTab === 'Genel Bakış' && (
          <button 
            onClick={handleExportToCSV}
            className="inline-flex items-center gap-2 px-5 py-3 bg-white/5 border border-white/10 hover:bg-white hover:text-black rounded-xl text-xs font-semibold font-mono tracking-wider transition-all uppercase"
          >
            <Download size={14} /> Listeyi CSV Olarak İndir
          </button>
        )}
      </div>

      <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-8">
        
        {/* ANA İÇERİK ALANI */}
        <div className="flex-1 min-w-0 space-y-8">
          {activeTab === 'Genel Bakış' && (
            <>
              {/* GERÇEK İSTATİSTİKLER */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="p-6 rounded-3xl bg-[#0a0a0a] border border-white/5">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4 text-blue-400"><Bookmark size={20} /></div>
                  <div className="text-2xl font-semibold">{bomItems.length}</div>
                  <div className="text-xs text-white/40 uppercase tracking-widest mt-1">BOM Listesindeki Ürün</div>
                </div>
                <div className="p-6 rounded-3xl bg-[#0a0a0a] border border-white/5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-4 text-emerald-400"><TrendingUp size={20} /></div>
                  <div className="text-2xl font-semibold text-emerald-400">${totalCost.toFixed(2)}</div>
                  <div className="text-xs text-white/40 uppercase tracking-widest mt-1">Tahmini Proje BOM Maliyeti</div>
                </div>
              </div>

              {/* CANLI MALZEME LİSTESİ TABLOSU */}
              <div className="bg-[#0a0a0a] border border-white/5 rounded-[2.5rem] p-6 md:p-8">
                <h2 className="text-xl font-medium mb-8 flex items-center gap-3">
                  <Cpu size={22} className="text-blue-500" /> Aktif Malzeme Listem (BOM)
                </h2>
                
                {bomItems.length === 0 ? (
                  <p className="text-white/30 text-sm font-mono">Henüz listenize komponent eklemediniz.</p>
                ) : (
                  <div className="space-y-3">
                    {bomItems.map((item) => (
                      <div key={item.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] transition-all group gap-4 sm:shadow-2xl">
                        
                        {/* Sol Kısım: Ürün Linki ve Tanımı */}
                        <div className="flex items-center gap-4 cursor-pointer" onClick={() => router.push(`/inceleme/${item.components.slug}`)}>
                          <div className="w-12 h-12 shrink-0 rounded-xl bg-white/5 flex items-center justify-center text-white/40 group-hover:text-blue-400 transition-colors">
                            <Cpu size={20} />
                          </div>
                          <div>
                            <div className="font-medium text-base group-hover:text-blue-400 transition-colors">{item.components.part_number}</div>
                            <div className="text-xs text-white/40 mt-0.5">{item.components.manufacturer}</div>
                          </div>
                        </div>

                        {/* Sağ Kısım: Adet Kontrolü, Fiyat ve Silme */}
                        <div className="flex items-center justify-between sm:justify-end gap-6 sm:gap-12 pl-16 sm:pl-0">
                          
                          {/* ➕ ➖ DİNAMİK ADET AYARI */}
                          <div className="flex items-center gap-3 bg-white/[0.02] border border-white/5 p-1 rounded-xl">
                            <button 
                              onClick={() => handleUpdateQuantity(item.id, item.quantity, -1)}
                              className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/5 text-white/60 hover:text-white transition-colors"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="text-sm font-mono font-bold w-6 text-center">{item.quantity}</span>
                            <button 
                              onClick={() => handleUpdateQuantity(item.id, item.quantity, 1)}
                              className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/5 text-white/60 hover:text-white transition-colors"
                            >
                              <Plus size={14} />
                            </button>
                          </div>

                          {/* DİNAMİK MALİYET HESAPLAMAALANI */}
                          <div className="text-right min-w-[80px]">
                            <div className="text-sm font-bold text-emerald-400">${(item.components.lowest_price * item.quantity).toFixed(2)}</div>
                            <div className="text-[10px] text-white/30 uppercase tracking-wider mt-0.5">${item.components.lowest_price} / adet</div>
                          </div>

                          {/* SİLME BUTONU */}
                          <button 
                            onClick={() => handleDeleteItem(item.id)}
                            className="p-2 text-white/20 hover:text-rose-500 transition-colors shrink-0"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>

                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* SAĞ MENÜ SÜTUNU */}
        <div className="w-full lg:w-[280px] shrink-0">
          <div className="bg-[#0a0a0a] border border-white/5 rounded-[2.5rem] p-4">
            <div className="space-y-1.5">
              <button onClick={() => setActiveTab('Genel Bakış')} className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-sm font-medium transition-all ${activeTab === 'Genel Bakış' ? 'bg-white/[0.08] text-white border border-white/[0.05]' : 'text-white/40 hover:text-white hover:bg-white/[0.03]'}`}>
                <LayoutDashboard size={18}/> Genel Bakış
              </button>
              <button onClick={handleLogout} className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-sm font-medium text-rose-500 hover:bg-rose-500/10 transition-all mt-4">
                <LogOut size={18}/> Oturumu Kapat
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}