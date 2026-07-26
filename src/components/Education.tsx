import React from 'react';
import { GraduationCap, MapPin, Calendar, BookOpen, CheckCircle2, Award } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 bg-[#09090b] relative border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-sky-500/10 text-sky-400 text-xs font-bold uppercase tracking-wider mb-3 border border-sky-500/20">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
            Education & Academic Performance
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            Comprehensive academic track record from Graduation (B.Tech CSE) to Intermediate (MPC) and High School (SSC).
          </p>
        </div>

        {/* Education Timeline Cards */}
        <div className="space-y-8 max-w-4xl mx-auto">
          {EDUCATION.map((edu, index) => (
            <div
              key={index}
              className="bg-[#111113] border border-zinc-800 rounded-2xl p-6 sm:p-8 shadow-2xl relative hover:border-sky-500/30 transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between pb-6 mb-6 border-b border-zinc-800 gap-4">
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center text-zinc-950 shrink-0 font-bold shadow-lg shadow-sky-500/20">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{edu.institution}</h3>
                    <p className="text-sm font-semibold text-sky-400 mt-0.5">{edu.degree} • {edu.major}</p>
                    
                    <div className="flex flex-wrap items-center gap-4 mt-2 text-xs text-zinc-400">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-sky-400" />
                        <span>{edu.location}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-sky-400" />
                        <span>{edu.period}</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* CGPA / Score Badge */}
                <div className="px-4 py-2 bg-[#09090b] rounded-xl border border-sky-500/30 text-center shrink-0">
                  <span className="text-[10px] uppercase font-bold text-zinc-400 block">Academic Score</span>
                  <span className="text-xl font-extrabold text-sky-400">{edu.cgpa}</span>
                </div>

              </div>

              {/* Highlights */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-sky-400" />
                  <span>Key Academic Highlights & Coursework</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {edu.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-zinc-300 bg-[#09090b] p-3 rounded-xl border border-zinc-800">
                      <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
