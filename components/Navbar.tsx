"use client";

import React, { useState, useEffect } from 'react';
import { LogOut, LayoutDashboard, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [session, setSession] = useState<any>(null);

  const getLogo = () => {
    if (pathname.startsWith('/blog')) return '/komparentbloglogo.png';
    if (pathname.startsWith('/akademi')) return '/komparentakademilogo.png';
    return '/komparentlogo.png';
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setSession(session);
    };
    checkUser();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/login');
  };

  return (
    <nav className={`fixed top-0 w-full z-[100] transition-all duration-300 border-b ${isScrolled ? 'bg-[#020202]/80 backdrop-blur-2xl border-white/[0.08] py-3' : 'bg-[#020202] border-white/[0.05] py-4'}`}>
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 flex items-center justify-between">
        
        {/* 🔥 LOGO BÜYÜTÜLDÜ (h-10 -> h-12/14 civarı) */}
        <Link href="/" className="flex items-center gap-3 group relative z-[110]">
          <img src={getLogo()} alt="Logo" className="h-12 md:h-14 w-auto transition-all duration-500 hover:scale-105" />
        </Link>

        <div className="hidden md:flex items-center gap-1 bg-white/[0.02] border border-white/[0.05] rounded-full p-1 relative z-[110]">
          <Link href="/inceleme" className="px-4 py-2 rounded-full text-xs font-medium text-white/50 hover:text-white hover:bg-white/5 transition-all">Karşılaştır</Link>
          <Link href="/blog" className="px-4 py-2 rounded-full text-xs font-medium text-white/50 hover:text-white hover:bg-white/5 transition-all">Blog</Link>
          <Link href="/akademi" className="px-4 py-2 rounded-full text-xs font-medium text-white/50 hover:text-white hover:bg-white/5 transition-all">Akademi</Link>
          
          <Link 
            href="/universite-kitleri" 
            className="relative ml-1 mr-1 px-4 py-2 rounded-full text-xs font-bold text-blue-200 bg-blue-500/10 border border-blue-500/30 hover:bg-blue-500/20 hover:border-blue-400 transition-all duration-300 shadow-[0_0_15px_rgba(59,130,246,0.2)] hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]"
          >
            Üniversite Kitleri
            <span className="absolute -top-2 -right-2 bg-gradient-to-r from-rose-500 to-orange-500 text-white text-[8px] font-black px-1.5 py-0.5 rounded-full border border-white/20 shadow-[0_0_10px_rgba(244,63,94,0.8)] animate-pulse">
              YENİ
            </span>
          </Link>

          <Link href="/hakkinda" className="px-4 py-2 rounded-full text-xs font-medium text-white/50 hover:text-white hover:bg-white/5 transition-all">Hakkında</Link>
          <Link href="/iletisim" className="px-4 py-2 rounded-full text-xs font-medium text-white/50 hover:text-white hover:bg-white/5 transition-all">İletişim</Link>
        </div>

        <div className="flex items-center gap-3 relative z-[110]">
          {session ? (
            <>
              <Link href="/dashboard" className="flex items-center gap-2 text-xs font-medium bg-white/5 text-white px-4 py-2.5 rounded-lg hover:bg-white/10 transition-all">
                <LayoutDashboard size={14} /> Profilim
              </Link>
              <button onClick={handleLogout} className="text-rose-500 hover:text-rose-400 p-2 transition-colors">
                <LogOut size={18} />
              </button>
            </>
          ) : (
            /* 🔥 YENİ: KAYIT OL BUTONU (Neon Glow Efektli) */
            <Link href="/register" className="group relative inline-flex items-center justify-center gap-2 text-sm font-bold text-white px-6 py-2.5 rounded-lg bg-[#0a0a0a] border border-white/10 overflow-hidden transition-all hover:scale-105 hover:border-blue-500/50">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-500/20 to-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity blur-md"></div>
              <Sparkles size={16} className="text-blue-400" />
              <span className="relative z-10">Sisteme Ücretsiz Kaydol</span>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}