"use client";

import React, { useEffect, useState } from 'react';
import { BookOpen, Award, ArrowRight, Loader2, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

// 🔥 YENİ: Kategori başına özel FULL Tema Paleti (Gölge, İkon, Yazı, Bar)
const categoryThemes = [
  {
    titleText: "text-purple-400",
    titleLine: "bg-purple-500 shadow-purple-500",
    cardBorderHover: "hover:border-purple-500/40 hover:shadow-purple-500/5",
    glow: "bg-purple-500/5 group-hover:bg-purple-500/10",
    iconContainerHover: "group-hover:bg-purple-500/10 group-hover:border-purple-500/20",
    iconHover: "group-hover:text-purple-400",
    cardTitleHover: "group-hover:text-purple-300",
    progressText: "text-purple-400",
    progressBar: "bg-gradient-to-r from-purple-600 to-fuchsia-500"
  },
  {
    titleText: "text-blue-400",
    titleLine: "bg-blue-500 shadow-blue-500",
    cardBorderHover: "hover:border-blue-500/40 hover:shadow-blue-500/5",
    glow: "bg-blue-500/5 group-hover:bg-blue-500/10",
    iconContainerHover: "group-hover:bg-blue-500/10 group-hover:border-blue-500/20",
    iconHover: "group-hover:text-blue-400",
    cardTitleHover: "group-hover:text-blue-300",
    progressText: "text-blue-400",
    progressBar: "bg-gradient-to-r from-blue-600 to-cyan-500"
  },
  {
    titleText: "text-emerald-400",
    titleLine: "bg-emerald-500 shadow-emerald-500",
    cardBorderHover: "hover:border-emerald-500/40 hover:shadow-emerald-500/5",
    glow: "bg-emerald-500/5 group-hover:bg-emerald-500/10",
    iconContainerHover: "group-hover:bg-emerald-500/10 group-hover:border-emerald-500/20",
    iconHover: "group-hover:text-emerald-400",
    cardTitleHover: "group-hover:text-emerald-300",
    progressText: "text-emerald-400",
    progressBar: "bg-gradient-to-r from-emerald-600 to-teal-500"
  },
  {
    titleText: "text-orange-400",
    titleLine: "bg-orange-500 shadow-orange-500",
    cardBorderHover: "hover:border-orange-500/40 hover:shadow-orange-500/5",
    glow: "bg-orange-500/5 group-hover:bg-orange-500/10",
    iconContainerHover: "group-hover:bg-orange-500/10 group-hover:border-orange-500/20",
    iconHover: "group-hover:text-orange-400",
    cardTitleHover: "group-hover:text-orange-300",
    progressText: "text-orange-400",
    progressBar: "bg-gradient-to-r from-orange-600 to-amber-500"
  },
  {
    titleText: "text-rose-400",
    titleLine: "bg-rose-500 shadow-rose-500",
    cardBorderHover: "hover:border-rose-500/40 hover:shadow-rose-500/5",
    glow: "bg-rose-500/5 group-hover:bg-rose-500/10",
    iconContainerHover: "group-hover:bg-rose-500/10 group-hover:border-rose-500/20",
    iconHover: "group-hover:text-rose-400",
    cardTitleHover: "group-hover:text-rose-300",
    progressText: "text-rose-400",
    progressBar: "bg-gradient-to-r from-rose-600 to-pink-500"
  }
];

export default function AcademyPage() {
  const [categorizedCourses, setCategorizedCourses] = useState<Record<string, any[]>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCoursesAndProgress = async () => {
      let savedCompleted: string[] = [];
      if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('komparent_completed_lessons');
        if (saved) {
          savedCompleted = JSON.parse(saved);
        }
      }

      const { data, error } = await supabase
        .from('lessons')
        .select('*');

      if (!error && data) {
        const courseMap: { [key: string]: any } = {};
        
        data.forEach((lesson) => {
          if (!courseMap[lesson.course_slug]) {
            courseMap[lesson.course_slug] = {
              title: lesson.course_title,
              slug: lesson.course_slug,
              category: lesson.course_category || 'Genel Eğitimler',
              totalLessons: 0,
              completedCount: 0,
            };
          }
          
          courseMap[lesson.course_slug].totalLessons += 1;
          
          if (savedCompleted.includes(lesson.id)) {
            courseMap[lesson.course_slug].completedCount += 1;
          }
        });

        const groups: Record<string, any[]> = {};
        Object.values(courseMap).forEach((course) => {
          if (!groups[course.category]) {
            groups[course.category] = [];
          }
          groups[course.category].push(course);
        });

        setCategorizedCourses(groups);
      }
      setLoading(false);
    };

    fetchCoursesAndProgress();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#020202] flex items-center justify-center text-purple-500">
        <Loader2 size={40} className="animate-spin" />
      </div>
    );
    
  }

  return (
    <div className="min-h-screen bg-[#020202] text-white pt-28 pb-32 px-4 md:px-12 font-sans selection:bg-purple-500/30">
      <div className="max-w-[1400px] mx-auto">
        
        {/* ÜST BAŞLIK ALANI VE DÜZELTİLMİŞ BOŞLUK (mb-32) */}
        <div className="text-center max-w-3xl mx-auto mb-32 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-semibold tracking-wide uppercase mb-2">
            <Sparkles size={16} /> Komparent Akademi
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent pb-2">
            Geleceğin Mühendislik Dünyasını Keşfet
          </h1>
          <p className="text-lg text-white/50 font-medium">
            Permanent magnet motorlardan gömülü sistem tasarımlarına kadar en ileri düzey teknik eğitimler. İzle, pratik yap ve ilerlemeni takip et.
          </p>
        </div>

        {/* KATEGORİ VE KURS LİSTESİ */}
        {Object.keys(categorizedCourses).length === 0 ? (
          <div className="text-center text-white/40 p-12 bg-white/[0.01] rounded-[2rem] border border-white/5">
            Henüz eklenmiş aktif bir eğitim programı bulunmuyor.
          </div>
        ) : (
          <div className="flex flex-col space-y-24">
            {Object.entries(categorizedCourses).map(([category, courses], catIndex) => {
              
              // 🔥 O Kategoriye Ait Temayı Çek
              const theme = categoryThemes[catIndex % categoryThemes.length];

              return (
                <section key={category} className="w-full">
                  
                  {/* Kategori Başlığı */}
                  <div className="mb-10 flex items-center gap-5">
                    <div className={`w-2.5 h-10 md:h-12 rounded-full ${theme.titleLine} shadow-[0_0_15px_rgba(0,0,0,0.5)]`}></div>
                    <h2 className={`text-3xl md:text-5xl font-black tracking-tighter ${theme.titleText}`}>
                      {category}
                    </h2>
                  </div>
                  
                  {/* Dinamik Tema Uygulanmış Kurs Kartları */}
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {courses.map((course) => {
                      const progressPercentage = course.totalLessons > 0 
                        ? Math.round((course.completedCount / course.totalLessons) * 100) 
                        : 0;

                      return (
                        <div 
                          key={course.slug}
                          className={`group relative bg-[#0a0a0a] border border-white/[0.06] rounded-[2.5rem] p-8 flex flex-col justify-between transition-all duration-500 shadow-xl overflow-hidden ${theme.cardBorderHover}`}
                        >
                          <div className={`absolute top-0 right-0 w-32 h-32 blur-[50px] rounded-full transition-all duration-500 ${theme.glow}`} />
                          
                          <div>
                            <div className="flex items-center justify-between mb-8">
                              <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 transition-all duration-500 relative z-10 ${theme.iconContainerHover}`}>
                                <BookOpen size={22} className={`text-white/70 transition-colors ${theme.iconHover}`} />
                              </div>
                              
                              {/* %100 Biten Eğitimlerde Yeşil Rozet Ezici Güç Olarak Kalır */}
                              {progressPercentage === 100 && (
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold font-mono relative z-10">
                                  <Award size={14} /> TAMAMLANDI
                                </span>
                              )}
                            </div>

                            <h2 className={`text-2xl font-bold tracking-tight mb-4 transition-colors line-clamp-2 relative z-10 text-white/90 ${theme.cardTitleHover}`}>
                              {course.title}
                            </h2>
                          </div>

                          <div className="mt-8 space-y-6 relative z-10">
                            <div className="space-y-2">
                              <div className="flex justify-between items-end text-xs font-medium">
                                <span className="text-white/40 font-mono">Modüller: {course.completedCount}/{course.totalLessons}</span>
                                <span className={`${progressPercentage === 100 ? 'text-emerald-400' : theme.progressText} font-black font-mono`}>
                                  %{progressPercentage} Tamamlandı
                                </span>
                              </div>
                              
                              <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden border border-white/[0.02]">
                                <div 
                                  className={`h-full transition-all duration-500 rounded-full ${
                                    progressPercentage === 100 ? 'bg-emerald-500' : theme.progressBar
                                  }`}
                                  style={{ width: `${progressPercentage}%` }}
                                />
                              </div>
                            </div>

                            <Link 
                              href={`/akademi/${course.slug}`}
                              className="w-full py-4 bg-white hover:bg-zinc-200 text-black font-bold rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 group/btn"
                            >
                              {progressPercentage > 0 && progressPercentage < 100 ? 'Eğitime Devam Et' : progressPercentage === 100 ? 'Tekrar İzle' : 'Eğitime Başla'}
                              <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                            </Link>
                          </div>

                        </div>
                      );
                    })}
                  </div>

                  {catIndex !== Object.keys(categorizedCourses).length - 1 && (
                    <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mt-24"></div>
                  )}

                </section>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}