"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@supabase/supabase-js';

// Supabase Telsizi (Register ile aynı mantık)
// NOT: Eğer register sayfasında URL ve Key'i tırnak içine doğrudan yazdıysan, 
// buraya da aynı şekilde doğrudan yazmalısın.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

export default function LoginPage() {
  const router = useRouter();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Giriş butonuna basıldığında çalışacak motor
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    // Supabase'e giriş isteği yolluyoruz
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setErrorMsg("Giriş başarısız: Şifre veya e-posta hatalı.");
    } else {
      // Başarılıysa doğrudan Dashboard'a uçur
      router.push('/dashboard');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#020202] text-white flex items-center justify-center p-6 relative overflow-hidden font-sans">
      
      {/* Arka Plan Işık Efektleri */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="w-full max-w-[440px] relative z-10">
        
        {/* Logo ve Başlık */}
        <div className="text-center mb-10">
          <Link href="/" className="inline-flex items-center gap-2 mb-6 group">
            <div className="w-10 h-10 rounded-xl bg-white text-black flex items-center justify-center transition-transform group-hover:scale-110 font-bold">
              K
            </div>
          </Link>
          <h1 className="text-3xl font-semibold tracking-tight mb-2">Tekrar hoş geldin.</h1>
          <p className="text-white/40 font-light">Mühendislik çalışma alanına giriş yap.</p>
        </div>

        {/* Giriş Formu */}
        <div className="bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] p-8 md:p-10 shadow-2xl backdrop-blur-3xl">
          
          {/* Hata Mesajı */}
          {errorMsg && (
            <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/50 text-rose-500 text-sm rounded-xl text-center">
              {errorMsg}
            </div>
          )}

          <form className="space-y-5" onSubmit={handleLogin}>
            
            <div className="space-y-2">
              <label className="text-xs font-mono text-white/40 uppercase tracking-widest ml-1">E-Posta</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="muhendis@komparent.com"
                className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-4 px-6 outline-none focus:border-white/30 focus:bg-white/[0.05] transition-all text-sm"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-xs font-mono text-white/40 uppercase tracking-widest">Şifre</label>
                <button type="button" className="text-[10px] text-blue-500 hover:text-blue-400 font-medium">Unuttun mu?</button>
              </div>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-4 px-6 outline-none focus:border-white/30 focus:bg-white/[0.05] transition-all text-sm"
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-white text-black font-semibold py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-zinc-200 transition-all active:scale-[0.98] mt-4 disabled:opacity-50"
            >
              {loading ? "Bağlanıyor..." : "Giriş Yap"}
            </button>
          </form>

          {/* Alternatif Girişler (Saf SVG) */}
          <div className="mt-10">
            <div className="relative flex items-center justify-center mb-8">
              <div className="absolute w-full h-px bg-white/5"></div>
              <span className="relative bg-[#0a0a0a] px-4 text-[10px] font-mono text-white/20 uppercase tracking-widest whitespace-nowrap">Veya şununla devam et</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button type="button" className="flex items-center justify-center gap-3 bg-white/5 border border-white/10 py-3 rounded-xl hover:bg-white/10 transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.28 1.15-.28 2.35 0 3.5-.73 1.02-1.08 2.25-1 3.5 0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
                <span className="text-xs font-medium">GitHub</span>
              </button>
              <button type="button" className="flex items-center justify-center gap-3 bg-white/5 border border-white/10 py-3 rounded-xl hover:bg-white/10 transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="4"></circle><line x1="21.17" y1="8" x2="12" y2="8"></line><line x1="3.95" y1="6.06" x2="8.54" y2="14"></line><line x1="10.88" y1="21.94" x2="15.46" y2="14"></line></svg>
                <span className="text-xs font-medium">Google</span>
              </button>
            </div>
          </div>
        </div>

        <p className="text-center mt-10 text-sm text-white/40">
          Hesabın yok mu? <Link href="/register" className="text-white font-medium hover:underline">Ücretsiz oluştur.</Link>
        </p>
      </div>
    </div>
  );
}