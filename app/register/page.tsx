"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@supabase/supabase-js';

// Supabase Ana Motorunu doğrudan .env dosyasındaki şifrelerle başlatıyoruz
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

export default function RegisterPage() {
  const router = useRouter();
  

  // Form verilerini aklında tutacak State'ler
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Arayüz bildirimleri
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Kayıt Ol butonuna basıldığında çalışacak ana motor
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    // Supabase'e verileri gönderiyoruz
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName, // İsim bilgisini de ekliyoruz
        },
      },
    });

    if (error) {
      setErrorMsg("Kayıt başarısız: " + error.message);
    } else {
      setSuccessMsg("Kayıt başarılı! Giriş sayfasına yönlendiriliyorsunuz...");
      // 2 saniye sonra login sayfasına at
      setTimeout(() => {
        router.push('/login');
      }, 2000);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#020202] text-white flex items-center justify-center p-6 relative overflow-hidden font-sans">
      
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="w-full max-w-[480px] relative z-10">
        
        <div className="text-center mb-10">
          <Link href="/" className="inline-flex items-center gap-2 mb-6 group">
            <div className="w-10 h-10 rounded-xl bg-white text-black flex items-center justify-center transition-transform group-hover:scale-110 font-bold">
              K
            </div>
          </Link>
          <h1 className="text-3xl font-semibold tracking-tight mb-2">Yeni bir hesap oluştur.</h1>
          <p className="text-white/40 font-light">Komparent ekosistemine katıl ve veriyi yönet.</p>
        </div>

        <div className="bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] p-8 md:p-10 shadow-2xl backdrop-blur-3xl">
          
          {/* Hata veya Başarı Mesajı Gösterimi */}
          {errorMsg && <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/50 text-rose-500 text-sm rounded-xl">{errorMsg}</div>}
          {successMsg && <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/50 text-emerald-500 text-sm rounded-xl">{successMsg}</div>}

          {/* Form'a onSubmit ekledik */}
          <form className="space-y-4" onSubmit={handleRegister}>
            
            <div className="space-y-2">
              <label className="text-[10px] font-mono text-white/40 uppercase tracking-[0.2em] ml-1">Tam İsim</label>
              <input 
                type="text" 
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                placeholder="Örn: Tarık Soylu"
                className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-4 px-6 outline-none focus:border-white/30 focus:bg-white/[0.05] transition-all text-sm"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-mono text-white/40 uppercase tracking-[0.2em] ml-1">Kurumsal E-Posta</label>
              <input 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="muhendis@sirket.com"
                className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-4 px-6 outline-none focus:border-white/30 focus:bg-white/[0.05] transition-all text-sm"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-mono text-white/40 uppercase tracking-[0.2em] ml-1">Şifre</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                placeholder="En az 6 karakter"
                className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-4 px-6 outline-none focus:border-white/30 focus:bg-white/[0.05] transition-all text-sm"
              />
            </div>

            <div className="pt-4">
              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-white text-black font-semibold py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-zinc-200 transition-all active:scale-[0.98] disabled:opacity-50"
              >
                {loading ? "Kaydediliyor..." : "Hesabımı Oluştur"}
              </button>
            </div>
          </form>

        </div>

        <p className="text-center mt-10 text-sm text-white/40">
          Zaten hesabın var mı? <Link href="/login" className="text-white font-medium hover:underline">Giriş yap.</Link>
        </p>
      </div>
    </div>
  );
}