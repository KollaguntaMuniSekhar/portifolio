import React from 'react';
import { UserCheck, Award, GraduationCap, MapPin, CheckCircle2, Code2, Brain, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Summary: React.FC = () => {
  return (
    <section id="summary" className="py-16 bg-[#09090b] border-y border-zinc-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-4 border-b border-zinc-800 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-sky-500/10 text-sky-400 text-xs font-bold uppercase tracking-wider mb-2 border border-sky-500/20">
              <UserCheck className="w-3.5 h-3.5" />
              <span>Candidate Profile & Overview</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
              Professional Summary
            </h2>
          </div>
          <p className="text-xs text-zinc-400 max-w-md">
            Solid foundation in Java backend microservices, React web interfaces, and object-oriented software engineering principles.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Professional Paragraph Card */}
          <div className="lg:col-span-7 bg-[#111113] border border-zinc-800 rounded-2xl p-6 flex flex-col justify-between shadow-xl">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400">
                  <Brain className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Full Stack Java & Problem Solving Focus</h3>
                  <p className="text-xs text-zinc-400">Computer Science & Engineering Graduate</p>
                </div>
              </div>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed pt-2">
                {PERSONAL_INFO.summary}
              </p>

              {/* Key Competency Bullet Points */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  'Clean Core Java & OOP Design Principles',
                  'RESTful API Development with Spring Boot',
                  'Relational Schema Design & MySQL Queries',
                  'Modern React Component Architecture',
                  'Algorithmic Problem Solving & Data Structures',
                  'Agile Collaboration & Version Control with Git',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-zinc-200">
                    <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Spoken Languages & Location Badge */}
            <div className="mt-6 pt-4 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-4 text-xs">
              <div className="flex items-center gap-2">
                <span className="text-zinc-400">Spoken Languages:</span>
                <span className="font-bold text-sky-400">
                  {PERSONAL_INFO.languagesSpoken.join(', ')}
                </span>
              </div>
              <div className="flex items-center gap-1 text-zinc-400">
                <MapPin className="w-3.5 h-3.5 text-sky-400" />
                <span>Base Location: {PERSONAL_INFO.location}</span>
              </div>
            </div>
          </div>

          {/* Right Highlights Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            
            {/* Education Summary Card */}
            <div className="bg-[#111113] border border-zinc-800 rounded-2xl p-5 hover:border-sky-500/30 transition-colors">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-sky-400 tracking-wider">Education</span>
                  <h4 className="text-sm font-bold text-white mt-0.5">{PERSONAL_INFO.degree}</h4>
                  <p className="text-xs text-zinc-300 mt-1">{PERSONAL_INFO.college}</p>
                  <div className="mt-3 flex items-center justify-between text-xs text-zinc-400 pt-2 border-t border-zinc-800">
                    <span>Batch: {PERSONAL_INFO.batch}</span>
                    <span className="font-bold text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
                      CGPA: {PERSONAL_INFO.cgpa}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Top Skills Snapshot */}
            <div className="bg-[#111113] border border-zinc-800 rounded-2xl p-5 hover:border-sky-500/30 transition-colors">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 shrink-0">
                  <Code2 className="w-5 h-5" />
                </div>
                <div className="w-full">
                  <span className="text-[10px] uppercase font-bold text-sky-400 tracking-wider">Core Tech Stack</span>
                  <h4 className="text-sm font-bold text-white mt-0.5">Java • Spring Boot • React • MySQL</h4>
                  
                  <div className="mt-3 space-y-2">
                    <div>
                      <div className="flex justify-between text-[11px] text-zinc-300 mb-1">
                        <span>Java & Spring Boot REST APIs</span>
                        <span className="text-sky-400 font-bold">90%</span>
                      </div>
                      <div className="w-full h-1.5 bg-zinc-950 rounded-full overflow-hidden border border-zinc-800">
                        <div className="h-full bg-sky-400 rounded-full w-[90%]" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] text-zinc-300 mb-1">
                        <span>React & Web Frontend</span>
                        <span className="text-sky-400 font-bold">84%</span>
                      </div>
                      <div className="w-full h-1.5 bg-zinc-950 rounded-full overflow-hidden border border-zinc-800">
                        <div className="h-full bg-sky-400 rounded-full w-[84%]" />
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>

            {/* Certifications Badge */}
            <div className="bg-[#111113] border border-zinc-800 rounded-2xl p-4 flex items-center justify-between hover:border-sky-500/30 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-white">3 Verified Certifications</h5>
                  <p className="text-[11px] text-zinc-400">Harvard edX • Google WebML • IBM Web Dev</p>
                </div>
              </div>
              <span className="text-xs font-semibold text-sky-400 flex items-center gap-1">
                Verified <Sparkles className="w-3 h-3" />
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
