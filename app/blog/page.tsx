"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Terminal } from 'lucide-react';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

export default function BlogPage() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      const { data, error } = await supabase.from('blogs').select('*').order('created_at', { ascending: false });
      if (data) setBlogs(data);
      setLoading(false);
    };
    fetchBlogs();
  }, []);

  return (
    <div className="min-h-screen bg-[#020202] text-white pt-24 px-6 lg:px-12 max-w-[1200px] mx-auto font-sans">
      
      {/* 🔥 YENİ DÜZ VE YEŞİL BAŞLIK */}
      <div className="mb-12 border-b border-white/[0.05] pb-8">
        <div className="flex items-center gap-3 mb-4">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">KOMPARENT</h1>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-emerald-500">BLOG</h1>
        </div>
        <p className="text-white/40 text-lg">Donanım, gömülü sistemler ve yazılım mimarisi üzerine teknik makaleler.</p>
      </div>

      {loading ? (
        <div className="text-white/40 flex items-center gap-2"><Terminal size={18} className="animate-pulse"/> Veritabanından çekiliyor...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {blogs.map((blog) => (
            <Link href={`/blog/${blog.slug}`} key={blog.id} className="group block p-8 rounded-[2rem] bg-[#0a0a0a] border border-white/5 hover:border-white/10 hover:shadow-[0_0_30px_rgba(16,185,129,0.05)] transition-all">
              <div className="flex gap-3 mb-6">
                <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-[10px] font-mono tracking-widest uppercase">{blog.category}</span>
                <span className="px-3 py-1 bg-white/5 text-white/40 border border-white/10 rounded-full text-[10px] font-mono tracking-widest uppercase">{blog.read_time} okuma</span>
              </div>
              <h2 className="text-2xl font-medium mb-4 group-hover:text-emerald-400 transition-colors">{blog.title}</h2>
              <p className="text-white/40 text-sm line-clamp-2 mb-8">{blog.content}</p>
              <div className="flex items-center gap-2 text-sm font-medium text-white/70 group-hover:text-white transition-colors">
                Makaleyi Oku <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}