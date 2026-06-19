"use client";

import React, { useEffect, useState, use } from 'react'; // 'use' hook'unu buraya ekledik
import Link from 'next/link';
import { ChevronLeft, Calendar, Clock, User, Terminal } from 'lucide-react';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

export default function BlogPostPage({ params }: { params: any }) {
  // NEXT.JS 15/16 PROMISE PARAMS FIX: 
  // Gelen asenkron params nesnesini 'use' ile çözüp içindeki slug'ı çıkartıyoruz.
  const resolvedParams = params instanceof Promise ? use(params) : params;
  const slug = resolvedParams?.slug;

  const [blog, setBlog] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;

    const fetchPost = async () => {
      // Artık 'slug' temiz bir metin (string) olarak gidiyor
      const { data, error } = await supabase
        .from('blogs')
        .select('*')
        .eq('slug', slug)
        .single();
      
      if (data) setBlog(data);
      setLoading(false);
    };
    fetchPost();
  }, [slug]);

  if (loading) return <div className="min-h-screen bg-[#020202] text-white pt-32 flex justify-center items-center"><Terminal className="animate-pulse text-blue-500 mr-2"/> Veri çekiliyor...</div>;
  
  if (!blog) return <div className="min-h-screen bg-[#020202] text-white pt-32 text-center text-xl">Makale bulunamadı (404).</div>;

  return (
    <div className="min-h-screen bg-[#020202] text-white pt-24 pb-20 font-sans">
      <div className="max-w-[800px] mx-auto px-6 mb-10">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors">
          <ChevronLeft size={16} /> Blog'a Dön
        </Link>
      </div>

      <article className="max-w-[800px] mx-auto px-6">
        <header className="mb-12">
          <div className="flex gap-3 mb-6">
            <span className="px-3 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full text-[10px] font-mono tracking-widest uppercase">{blog.category}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight leading-tight mb-8">
            {blog.title}
          </h1>
          <div className="flex flex-wrap items-center gap-6 py-6 border-y border-white/10 text-sm text-white/50">
            <div className="flex items-center gap-2"><User size={16} /><span className="text-white/85 font-medium">{blog.author}</span></div>
            <div className="flex items-center gap-2"><Clock size={16} /><span>{blog.read_time} okuma</span></div>
          </div>
        </header>

        {/* Veritabanından gelen dinamik içerik */}
        <div className="text-lg text-white/70 leading-relaxed space-y-8 font-light white-space-pre-line">
          <p>{blog.content}</p>
        </div>
      </article>
    </div>
  );
}