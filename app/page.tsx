"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Search, Cpu, Activity, 
  ChevronDown, ArrowUpRight, Clock, Database, Server, 
  ShieldCheck, ArrowRight, Microchip, Layers, TerminalSquare, Sparkles, Package
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

// --- SAHTE VERİ SETLERİ ---

const trendingComponents = [
  { id: "NE5532", desc: "Dual Low-Noise Op-Amp • 10 MHz GBW", stock: 145000, price: "$0.45", trend: "up", supplier: "Mouser" },
  { id: "ESP32-S3-WROOM", desc: "Wi-Fi & BT MCU Module • 8MB Flash", stock: 82400, price: "$2.15", trend: "stable", supplier: "DigiKey" },
  { id: "ADS1115", desc: "16-Bit ADC with PGA • I2C", stock: 12050, price: "$3.12", trend: "down", supplier: "Farnell" },
  { id: "STM32F407VGT6", desc: "ARM Cortex-M4 • 168 MHz", stock: 4300, price: "$7.50", trend: "up", supplier: "Arrow" },
];

const blogPosts = [
  { tag: "Motor Sürücüleri", title: "Axial Flux PMSM'lerde Gerçek Zamanlı Termal Yönetim Sistemleri", readTime: "8 dk", date: "12 Mayıs" },
  { tag: "Gömülü Sistemler", title: "ARM Cortex İşlemcilerde Register Seviyesinde Bare Metal Programlama", readTime: "14 dk", date: "09 Mayıs" },
  { tag: "Kontrol Teorisi", title: "ESP32 ile Bulanık Mantık (Fuzzy Logic) ve PID Kullanarak Sıcaklık Kontrolü", readTime: "11 dk", date: "04 Mayıs" },
];

const academyCourses = [
  { level: "İleri Seviye", title: "Endüstriyel PCB Tasarımı ve Üretimi", modules: 12, rating: 4.9 },
  { level: "Orta Seviye", title: "Robotik Aktüatörlerde Gömülü Kalibrasyon Sistemleri", modules: 8, rating: 4.8 },
];

// Daktilo animasyonu kelimeleri
const searchTerms = [
  "Örn: 10k 0805 %1 Direnç...",
  "STM32F407VGT6 Mikrodenetleyici...",
  "BLDC Motor Sürücü Entegresi...",
  "NE5532 Düşük Gürültülü Op-Amp...",
  "ESP32-S3-WROOM Modülü..."
];

const LiveSyncTicker = () => (
  <div className="w-full bg-[#050505] border-b border-white/[0.05] flex items-center justify-center py-2 px-4 overflow-hidden relative z-40 mt-16">
    <div className="flex items-center gap-6 text-[10px] font-mono text-white/50 tracking-wider w-full max-w-[1600px]">
      <div className="flex items-center gap-2 text-emerald-500/80">
        <div className="relative flex h-1.5 w-1.5"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span><span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span></div>
        SİSTEM AKTİF
      </div>
      <div className="hidden md:flex items-center gap-2 border-l border-white/10 pl-6 whitespace-nowrap overflow-hidden">
        <Database size={12} /> Veritabanı: 14.8M SKU
      </div>
      <div className="hidden lg:flex items-center gap-2 border-l border-white/10 pl-6 whitespace-nowrap overflow-hidden">
        <Clock size={12} /> Son Senkronizasyon: DigiKey (2sn önce) • Mouser (14sn önce)
      </div>
    </div>
  </div>
);

export default function Home() {
  const router = useRouter();
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState(""); 
  const [session, setSession] = useState<any>(null);
  
  // 🔥 DÜZELTME: React Hooks fonksiyonun içinde olmalıdır.
  const [featuredKits, setFeaturedKits] = useState<any[]>([]);

  const [currentTermIndex, setCurrentTermIndex] = useState(0);
  const [currentPlaceholder, setCurrentPlaceholder] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setSession(session);
    };
    checkUser();

    // 🔥 YENİ: Üniversite kitlerini Supabase'den çekme
    const fetchFeaturedKits = async () => {
      const { data } = await supabase
        .from('university_kits')
        .select('*')
        .limit(3)
        .order('created_at', { ascending: false });
      if (data) setFeaturedKits(data);
    };
    
    fetchFeaturedKits();
  }, []);

  // Daktilo Animasyon Efekti
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullText = searchTerms[currentTermIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentPlaceholder(fullText.substring(0, currentPlaceholder.length - 1));
        if (currentPlaceholder === "") {
          setIsDeleting(false);
          setCurrentTermIndex((prev) => (prev + 1) % searchTerms.length);
        }
      }, 30);
    } else {
      timer = setTimeout(() => {
        setCurrentPlaceholder(fullText.substring(0, currentPlaceholder.length + 1));
        if (currentPlaceholder === fullText) {
          timer = setTimeout(() => setIsDeleting(true), 2000);
        }
      }, 60);
    }

    return () => clearTimeout(timer);
  }, [currentPlaceholder, isDeleting, currentTermIndex]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault(); 
    if (searchQuery.trim() !== "") {
      router.push(`/inceleme?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#020202] text-slate-200 font-sans selection:bg-white/90 selection:text-black overflow-x-hidden pt-4">
      
      <Navbar />

      {/* Arka Plan Efektleri */}
      <div className="fixed inset-0 z-0 pointer-events-none flex justify-center">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]"></div>
        <div className="absolute top-[-10%] w-[80vw] h-[500px] bg-blue-900/10 blur-[150px] rounded-[100%] opacity-50"></div>
        <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-purple-900/10 blur-[150px] rounded-full opacity-30"></div>
      </div>

      <LiveSyncTicker />

      <main className="relative z-10 max-w-[1600px] mx-auto px-6 lg:px-12 pt-24 pb-40">
        
        {/* 🔥 HERO BÖLÜMÜ (Arama Barı Merkeze Alındı) */}
        <div className="max-w-5xl mx-auto text-center mb-32">
          
          {/* Tepe Etiketi */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-mono text-blue-400 mb-8 whitespace-nowrap overflow-hidden">
            <TerminalSquare size={14} /> Komponent Arama Motoru v2.0
          </div>
          
          {/* Ana Başlık */}
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-[1.1] text-white">
            İhtiyacınız olan veriyi,<br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-zinc-300 to-zinc-600">tasarıma entegre edin.</span>
          </h1>
          
          <p className="text-lg text-white/40 mb-12 font-light max-w-2xl mx-auto leading-relaxed">
            Dünyanın her yerindeki distribütör stoklarını saniyeler içinde tarayın. Fiyat, paket tipi ve teknik özelliklere göre anında filtreleyin.
          </p>

          {/* 🔥 DEVASA VE KARŞI KONULAMAZ ARAMA BARI */}
          <div className="relative group text-left transition-all duration-700 max-w-4xl mx-auto z-50 mb-10">
            
            {/* Arka Plan Neon Glow (Odaklanınca ve Hover'da çok daha fazla parlar) */}
            <div className={`absolute -inset-2 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 rounded-full blur-2xl transition-all duration-700 ${searchFocused ? 'opacity-80 scale-[1.03]' : 'opacity-30 group-hover:opacity-60'}`}></div>
            
            <form onSubmit={handleSearch} className={`relative flex items-center bg-[#0a0a0a]/90 backdrop-blur-2xl border transition-all duration-300 rounded-full shadow-[0_0_40px_rgba(0,0,0,0.5)] h-20 md:h-24 px-4 md:px-6 ${searchFocused ? 'border-purple-500/50' : 'border-white/10 group-hover:border-white/20'}`}>
              
              <div className="pl-2 pr-4 shrink-0">
                <Search className={`w-8 h-8 md:w-10 md:h-10 transition-colors duration-500 ${searchFocused ? 'text-purple-400' : 'text-white/30 group-hover:text-white/60'}`} />
              </div>
              
              <div className="relative flex-1 h-full flex items-center">
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setSearchFocused(false)}
                  placeholder="" 
                  className="absolute inset-0 w-full h-full bg-transparent border-none outline-none text-white text-xl md:text-2xl font-light z-10 placeholder:text-transparent"
                />

                {/* Yapay Zeka Daktilo Placeholder'ı */}
                {searchQuery === "" && (
                  <div className="absolute inset-0 flex items-center pointer-events-none z-0">
                    <span className="text-white/30 text-xl md:text-2xl font-light">
                      {currentPlaceholder}
                    </span>
                    <span className={`w-[2px] h-8 md:h-10 ml-1 transition-colors ${searchFocused ? 'bg-purple-500 animate-pulse' : 'bg-blue-500/50'}`}></span>
                  </div>
                )}
              </div>

              <button type="submit" className="shrink-0 bg-white text-black rounded-full px-8 md:px-12 h-14 md:h-16 ml-4 font-bold text-base md:text-lg hover:scale-[0.98] transition-transform shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                Ara
              </button>
            </form>
          </div>

          {/* Sık Arananlar (Artık bağımsız, uçan kapsüller halinde) */}
          <div className="flex flex-wrap items-center justify-center gap-3 relative z-20 mb-16">
            <span className="text-xs font-mono text-white/30 uppercase tracking-widest mr-2 hidden sm:block">Popüler:</span>
            {['STM32F4', 'ESP32', 'NE5532', 'BLDC Sürücü', '10uF 0805'].map((tag, i) => (
              <button 
                key={i}
                type="button"
                onClick={() => {
                  setSearchQuery(tag);
                  router.push(`/inceleme?q=${encodeURIComponent(tag)}`);
                }}
                className="text-sm text-white/60 hover:text-white bg-white/5 hover:bg-white/10 px-5 py-2 rounded-full border border-white/5 hover:border-white/20 transition-all backdrop-blur-sm"
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Alt Butonlar (Artık ikincil roldeler) */}
          <div className="flex justify-center gap-4 relative z-20">
            {session ? (
              <Link href="/dashboard">
                <button className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white/80 hover:text-white border border-white/10 rounded-full text-sm font-medium flex items-center gap-2 transition-all">
                  Çalışma Alanıma Git <ArrowRight size={14} />
                </button>
              </Link>
            ) : (
              <Link href="/register">
                <button className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white/80 hover:text-white border border-white/10 rounded-full text-sm font-medium flex items-center gap-2 transition-all">
                  Sisteme Ücretsiz Kaydol <ArrowRight size={14} />
                </button>
              </Link>
            )}
          </div>

        </div>

        {/* 🔥 ÜNİVERSİTE KİTLERİ VİTRİNİ (Supabase Dinamik Bağlantılı) */}
        {featuredKits.length > 0 && (
          <div className="mt-32">
            <div className="flex items-center justify-between mb-10 overflow-hidden">
              <div className="flex items-center gap-2">
                <span className="text-2xl md:text-[28px] font-bold tracking-tight text-white">KOMPARENT</span>
                <span className="text-2xl md:text-[28px] font-bold tracking-tight text-blue-500">KİT</span>
              </div>
              <Link href="/universite-kitleri" className="text-sm text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1">
                Tüm Kitleri Gör <ArrowRight size={16} />
              </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {featuredKits.map((kit) => (
                <Link href={`/universite-kitleri/${kit.id}`} key={kit.id} className="group bg-[#080808] border border-white/5 hover:border-blue-500/30 rounded-[2rem] p-6 transition-all duration-300 relative overflow-hidden cursor-pointer block">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-all"></div>
                  
                  {/* LOGO VE ÜNİVERSİTE ADI YAN YANA */}
                  <div className="flex items-center gap-3 mb-4 relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 overflow-hidden p-1.5 shrink-0 group-hover:border-blue-500/30 transition-all group-hover:bg-white/10">
                      {kit.logo_url ? (
                        <img src={kit.logo_url} alt={kit.university_name} className="w-full h-full object-contain" />
                      ) : (
                        <Package size={20} className="text-white/50" />
                      )}
                    </div>
                    <div className="text-xs font-mono text-blue-400/80">{kit.university_name}</div>
                  </div>

                  <h3 className="text-lg font-bold text-white/90 mb-2 group-hover:text-white transition-colors relative z-10">{kit.title}</h3>
                  <p className="text-sm text-white/40 mb-6 relative z-10 line-clamp-2">{kit.description}</p>
                  
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 group-hover:text-blue-400 transition-colors relative z-10">
                    İncele <ArrowRight size={14} />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* --- PİYASA, BLOG VE AKADEMİ KISIMLARI (Aşağısı Aynı Kaldı) --- */}
        <div className="mt-24 mb-32">
          <div className="flex items-center justify-between mb-8 overflow-hidden">
            <h2 className="text-2xl font-medium tracking-tight flex items-center gap-3">
              <Activity className="text-emerald-500 w-6 h-6" /> 
              Canlı Komponent Piyasası
            </h2>
            <button onClick={() => router.push('/inceleme')} className="text-sm text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1 whitespace-nowrap overflow-hidden">
              Tümünü Gör <ArrowRight size={16} />
            </button>
          </div>

          <div className="border border-white/10 rounded-2xl bg-[#080808] overflow-hidden shadow-2xl relative">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent overflow-hidden"></div>
            
            <div className="grid grid-cols-12 gap-4 p-6 border-b border-white/5 bg-white/[0.02] text-xs font-mono text-white/40 uppercase tracking-wider">
              <div className="col-span-4 md:col-span-3 pl-4 whitespace-nowrap overflow-hidden">Parça No</div>
              <div className="hidden md:block col-span-4 whitespace-nowrap overflow-hidden">Açıklama & Parametreler</div>
              <div className="col-span-3 md:col-span-2 text-right whitespace-nowrap overflow-hidden">Stok</div>
              <div className="col-span-3 md:col-span-2 text-right whitespace-nowrap overflow-hidden">Fiyat (Birim)</div>
              <div className="col-span-2 md:col-span-1 text-center whitespace-nowrap overflow-hidden">Tedarikçi</div>
            </div>

            <div className="divide-y divide-white/5">
              {trendingComponents.map((item, idx) => (
                <div key={idx} onClick={() => router.push(`/inceleme?q=${item.id}`)} className="grid grid-cols-12 gap-4 p-6 items-center hover:bg-white/[0.02] transition-colors cursor-pointer group">
                  <div className="col-span-4 md:col-span-3 pl-4 flex items-center gap-3 overflow-hidden">
                    <div className="w-8 h-8 rounded bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-white/30 transition-colors whitespace-nowrap overflow-hidden">
                      <Cpu size={14} className="text-white/60" />
                    </div>
                    <div className='overflow-hidden'>
                      <div className="text-sm font-semibold text-white tracking-wide whitespace-nowrap overflow-hidden">{item.id}</div>
                      <div className="text-[10px] text-white/30 font-mono mt-0.5 whitespace-nowrap overflow-hidden">RoHS Uyumlu</div>
                    </div>
                  </div>

                  <div className="hidden md:flex col-span-4 text-sm text-white/50 items-center overflow-hidden">
                    {item.desc}
                  </div>

                  <div className="col-span-3 md:col-span-2 text-right flex flex-col items-end justify-center overflow-hidden">
                    <div className="text-sm font-medium text-white flex items-center gap-2 whitespace-nowrap overflow-hidden">
                      <div className={`w-1.5 h-1.5 rounded-full ${item.stock > 10000 ? 'bg-emerald-500' : 'bg-yellow-500'}`}></div>
                      {item.stock.toLocaleString()}
                    </div>
                    <div className="text-[10px] text-white/30 whitespace-nowrap overflow-hidden">Adet Mevcut</div>
                  </div>

                  <div className="col-span-3 md:col-span-2 text-right flex flex-col items-end justify-center overflow-hidden">
                    <div className="text-sm font-bold text-white whitespace-nowrap overflow-hidden">{item.price}</div>
                    <div className="text-[10px] flex items-center gap-1 mt-0.5 overflow-hidden">
                      {item.trend === 'up' ? <ArrowUpRight size={10} className="text-rose-400" /> : <ChevronDown size={10} className="text-emerald-400" />}
                      <span className={`${item.trend === 'up' ? "text-rose-400" : "text-emerald-400"} whitespace-nowrap overflow-hidden`}>
                        {item.trend === 'up' ? '+2.4%' : '-1.2%'}
                      </span>
                    </div>
                  </div>

                  <div className="col-span-2 md:col-span-1 flex justify-center whitespace-nowrap overflow-hidden">
                    <span className="text-[10px] font-mono font-bold px-2 py-1 rounded bg-white/10 text-white/70 border border-white/5 whitespace-nowrap overflow-hidden">
                      {item.supplier}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="bg-[#050505] p-4 text-center border-t border-white/5 overflow-hidden">
              <span className="text-xs text-white/30 font-mono flex items-center justify-center gap-2 overflow-hidden">
                <ShieldCheck size={14} /> Fiyatlar 10,000+ adet alım için tahmini değerlerdir. Kesin fiyat için distribütör sitesini kontrol edin.
              </span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          
          <div className="flex flex-col">
            <div className="flex items-center justify-between mb-8 overflow-hidden">
              <div className="flex items-center gap-2">
                <span className="text-2xl md:text-[28px] font-bold tracking-tight text-white">KOMPARENT</span>
                <span className="text-2xl md:text-[28px] font-bold tracking-tight text-emerald-500">BLOG</span>
              </div>
              <Link href="/blog" className="text-sm text-emerald-400 hover:text-emerald-300 font-medium whitespace-nowrap overflow-hidden">İncele →</Link>
            </div>
            
            <div className="flex-1 rounded-[2rem] bg-gradient-to-br from-[#0a0a0a] to-[#050505] border border-white/10 p-2 shadow-xl">
              <div className="space-y-2">
                {blogPosts.map((post, i) => (
                  <Link href="/blog" key={i} className="group block p-6 rounded-3xl hover:bg-white/[0.03] transition-all cursor-pointer border border-transparent hover:border-white/5 overflow-hidden">
                    <div className="flex items-center justify-between mb-4 overflow-hidden">
                      <span className="text-[10px] font-mono font-bold tracking-wider text-emerald-400 uppercase bg-emerald-400/10 px-2.5 py-1 rounded-full border border-emerald-400/20 whitespace-nowrap overflow-hidden">
                        {post.tag}
                      </span>
                      <span className="text-xs text-white/30 flex items-center gap-1.5 whitespace-nowrap overflow-hidden">
                        <Clock size={13}/> {post.readTime}
                      </span>
                    </div>
                    <h3 className="text-lg font-medium text-white/90 group-hover:text-white leading-snug mb-3 transition-colors overflow-hidden">
                      {post.title}
                    </h3>
                    <div className="text-xs text-white/40 whitespace-nowrap overflow-hidden">{post.date} • Endüstriyel Tasarım Serisi</div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col">
            <div className="flex items-center justify-between mb-8 overflow-hidden">
              <div className="flex items-center gap-2">
                <span className="text-2xl md:text-[28px] font-bold tracking-tight text-white">KOMPARENT</span>
                <span className="text-2xl md:text-[28px] font-bold tracking-tight text-purple-500">AKADEMİ</span>
              </div>
              <Link href="/akademi" className="text-sm text-purple-500 hover:text-purple-400 font-medium whitespace-nowrap overflow-hidden">Tüm Kurslar →</Link>
            </div>

            <div className="flex-1 rounded-[2rem] bg-gradient-to-br from-[#0a0a0a] to-[#050505] border border-white/10 p-8 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl pointer-events-none overflow-hidden"></div>
              
              <div className="grid gap-5 relative z-10">
                {academyCourses.map((course, i) => (
                  <Link href="/akademi" key={i} className="group flex flex-col md:flex-row md:items-center gap-6 p-6 rounded-2xl bg-[#0f0f0f] border border-white/5 hover:border-purple-500/30 transition-all cursor-pointer overflow-hidden">
                    <div className="w-16 h-16 shrink-0 rounded-xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20 group-hover:scale-105 transition-transform whitespace-nowrap overflow-hidden">
                      <Microchip className="text-purple-500 w-8 h-8" />
                    </div>
                    <div className="flex-1 overflow-hidden">
                      <div className="text-[10px] font-mono text-purple-500/80 mb-1 whitespace-nowrap overflow-hidden">{course.level}</div>
                      <h3 className="text-base font-semibold text-white/90 group-hover:text-white mb-2 leading-tight overflow-hidden">
                        {course.title}
                      </h3>
                      <div className="flex items-center gap-4 text-xs text-white/40 overflow-hidden">
                        <span className="flex items-center gap-1.5 whitespace-nowrap overflow-hidden"><Layers size={14}/> {course.modules} Modül</span>
                        <span className="flex items-center gap-1.5 text-yellow-500/80 whitespace-nowrap overflow-hidden">★ {course.rating} Puan</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}