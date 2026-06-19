"use client";

import React, { useEffect, useState, useRef } from 'react';
import { useParams } from 'next/navigation';
import { PlayCircle, ArrowLeft, Loader2, AlertTriangle, ChevronRight, Check } from 'lucide-react';
import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

export default function CourseWatchPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const [lessons, setLessons] = useState<any[]>([]);
  const [activeVideo, setActiveVideo] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [debugError, setDebugError] = useState<string | null>(null);
  
  const [playedPercentage, setPlayedPercentage] = useState(0);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]); 
  
  const videoRef = useRef<HTMLVideoElement>(null);

  // LocalStorage'dan tamamlanan dersleri oku
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('komparent_completed_lessons');
      if (saved) {
        setCompletedLessons(JSON.parse(saved));
      }
    }
  }, []);

  useEffect(() => {
    const fetchCourseData = async () => {
      if (!slug) {
        setDebugError("URL'den kurs adı (slug) alınamadı.");
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from('lessons')
        .select('*')
        .eq('course_slug', slug)
        .order('lesson_title', { ascending: true }); 

      if (error) {
        setDebugError(`Supabase Hatası: ${error.message}`);
      } else if (data && data.length > 0) {
        setLessons(data);
        setActiveVideo(data[0]);
      } else {
        setDebugError(`"${slug}" adına sahip bir kurs veritabanında bulunamadı.`);
      }
      setLoading(false);
    };

    fetchCourseData();
  }, [slug]);

  useEffect(() => {
    if (videoRef.current && activeVideo?.video_url) {
      videoRef.current.load();
      setPlayedPercentage(0);
    }
  }, [activeVideo]);

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const current = videoRef.current.currentTime;
      const duration = videoRef.current.duration;
      if (duration > 0) {
        const percentage = Math.round((current / duration) * 100);
        setPlayedPercentage(percentage);

        // %90 izlenince hem state'e hem localStorage'a kaydet
        if (percentage > 90 && !completedLessons.includes(activeVideo.id)) {
          const updated = [...completedLessons, activeVideo.id];
          setCompletedLessons(updated);
          localStorage.setItem('komparent_completed_lessons', JSON.stringify(updated));
        }
      }
    }
  };

  const handleNextLesson = () => {
    const currentIndex = lessons.findIndex(l => l.id === activeVideo.id);
    if (currentIndex < lessons.length - 1) {
      setActiveVideo(lessons[currentIndex + 1]);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#020202] flex items-center justify-center text-purple-500">
        <Loader2 size={40} className="animate-spin" />
      </div>
    );
  }

  if (debugError || lessons.length === 0) {
    return (
      <div className="min-h-screen bg-[#020202] text-white flex flex-col items-center justify-center px-6 text-center">
        <AlertTriangle size={64} className="text-rose-500 mb-6" />
        <h2 className="text-3xl font-bold mb-4">Bir Şeyler Ters Gitti!</h2>
        <div className="bg-rose-500/10 border border-rose-500/30 text-rose-400 p-6 rounded-2xl max-w-xl mb-8 font-mono text-sm">
          {debugError || "Bu eğitime ait modül bulunamadı."}
        </div>
        <Link href="/akademi" className="bg-white text-black px-6 py-3 rounded-xl font-bold hover:bg-zinc-200 transition-colors">
          Akademi'ye Geri Dön
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020202] text-white pt-24 pb-20 px-4 lg:px-12 font-sans">
      <div className="max-w-[1600px] mx-auto">
        
        <div className="mb-8">
          <Link href="/akademi" className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-4 text-sm font-medium">
            <ArrowLeft size={16} /> Akademiye Dön
          </Link>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight">{lessons[0]?.course_title}</h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          
          <div className="lg:col-span-2 space-y-6">
            <div className="w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] bg-black rounded-[2rem] border border-white/10 overflow-hidden shadow-2xl relative">
              {activeVideo?.video_url ? (
                <video
                  ref={videoRef}
                  src={activeVideo.video_url}
                  className="w-full h-full object-contain"
                  controls
                  onTimeUpdate={handleTimeUpdate}
                  onEnded={handleNextLesson}
                  preload="auto"
                  controlsList="nodownload"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-white/50">Video Linki Yok</div>
              )}
            </div>

            <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden mt-2">
              <div 
                className="bg-purple-500 h-full transition-all duration-300"
                style={{ width: `${playedPercentage}%` }}
              ></div>
            </div>

            <div className="flex flex-wrap items-center justify-between p-6 rounded-3xl bg-white/[0.02] border border-white/[0.05] gap-4">
              <div>
                <h2 className="text-2xl font-bold mb-1">{activeVideo?.lesson_title}</h2>
                <p className="text-sm text-white/50">İlerleme: %{playedPercentage}</p>
              </div>
              
              <button 
                onClick={handleNextLesson}
                disabled={lessons.findIndex(l => l.id === activeVideo.id) === lessons.length - 1}
                className="px-6 py-3 bg-white text-black font-bold rounded-xl hover:bg-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center gap-2"
              >
                Sonraki Modül <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-[#0a0a0a] border border-white/[0.05] rounded-[2rem] overflow-hidden h-[700px] flex flex-col">
              <div className="p-6 border-b border-white/10 bg-white/[0.02]">
                <h3 className="text-lg font-bold mb-1">Kurs Müfredatı</h3>
                
                <div className="flex items-center gap-3 mt-4">
                  <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-emerald-500 h-full transition-all duration-300"
                      style={{ width: `${(completedLessons.filter(id => lessons.some(l => l.id === id)).length / lessons.length) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-xs font-mono text-white/50 shrink-0">
                    {completedLessons.filter(id => lessons.some(l => l.id === id)).length} / {lessons.length}
                  </span>
                </div>
              </div>
              
              <div className="overflow-y-auto flex-1 p-3 space-y-1">
                {lessons.map((lesson, idx) => {
                  const isActive = activeVideo?.id === lesson.id;
                  const isCompleted = completedLessons.includes(lesson.id);
                  
                  return (
                    <button 
                      key={lesson.id}
                      onClick={() => setActiveVideo(lesson)}
                      className={`w-full text-left p-4 rounded-xl flex items-start gap-4 transition-all ${
                        isActive ? 'bg-white/10' : 'hover:bg-white/5'
                      }`}
                    >
                      <div className="mt-0.5 shrink-0">
                        {isCompleted ? (
                          <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                            <Check size={14} strokeWidth={3} />
                          </div>
                        ) : isActive ? (
                          <PlayCircle size={24} className="text-purple-500" />
                        ) : (
                          <div className="w-6 h-6 rounded-full border-2 border-white/20"></div>
                        )}
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-white/30 uppercase tracking-wider block mb-0.5">Modül {idx + 1}</span>
                        <p className={`text-sm font-medium leading-snug ${isActive || isCompleted ? 'text-white' : 'text-white/60'}`}>
                          {lesson.lesson_title}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}