import React from 'react';
import {
  Code,
  Terminal,
  Database,
  MapPin,
  Mail,
  Phone,
  Github,
  Linkedin,
  ArrowRight,
  Sparkles,
  Award,
  Layers,
  Server,
  FileCode2,
  Download,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { downloadResumeFile } from '../utils/downloadResume';

interface HeroProps {
  onOpenAiAssistant: () => void;
  onOpenResume: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenAiAssistant,
  onOpenResume,
  onNavigate,
}) => {
  return (
    <section id="hero" className="relative min-h-[90vh] pt-28 pb-16 flex items-center overflow-hidden bg-[#09090b]">
      {/* Abstract Background Accents */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-sky-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#27272a15_1px,transparent_1px),linear-gradient(to_bottom,#27272a15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Content Column */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Status & Available Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#111113] border border-zinc-800 text-xs text-zinc-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="font-medium text-emerald-400">Available for Software Engineering Roles</span>
              <span className="text-zinc-600">•</span>
              <span className="text-zinc-400">Bengaluru, KA</span>
            </div>

            {/* Candidate Name & Title */}
            <div>
              <div className="inline-block px-3 py-1 bg-sky-500/10 text-sky-400 text-[10px] font-bold tracking-widest uppercase rounded mb-3 border border-sky-500/20">
                Full-Stack Java Developer
              </div>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white uppercase leading-tight">
                KOLLAGUNTA <br />
                <span className="bg-gradient-to-r from-sky-400 via-sky-200 to-white bg-clip-text text-transparent">
                  MUNI SEKHAR
                </span>
              </h1>
              <p className="mt-3 text-lg sm:text-xl font-semibold text-sky-400 flex items-center gap-2">
                <Server className="w-5 h-5 text-sky-400 shrink-0" />
                <span>Full Stack Java Developer</span>
              </p>
            </div>

            {/* Short Bio Summary */}
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-2xl">
              Computer Science Graduate (2022-2026 Batch, CGPA 7.48) with deep proficiency in{' '}
              <span className="text-sky-400 font-semibold">Java, Spring Boot, React.js, MySQL</span>, and object-oriented REST architecture. Experienced in engineering full-stack applications like the Food Delivery System.
            </p>

            {/* Quick Tech Badge Grid */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {[
                { name: 'Core Java & OOP', icon: Code },
                { name: 'Spring Boot REST', icon: Server },
                { name: 'React.js', icon: Layers },
                { name: 'MySQL Database', icon: Database },
                { name: 'Data Structures', icon: FileCode2 },
                { name: 'Git & GitHub', icon: Github },
              ].map((tech) => {
                const IconComponent = tech.icon;
                return (
                  <span
                    key={tech.name}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#111113] border border-zinc-800 text-xs font-medium text-zinc-200"
                  >
                    <IconComponent className="w-3.5 h-3.5 text-sky-400" />
                    <span>{tech.name}</span>
                  </span>
                );
              })}
            </div>

            {/* Primary Call to Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onNavigate('projects')}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-400 hover:bg-sky-300 text-zinc-950 font-bold text-sm shadow-lg shadow-sky-500/20 transition-all hover:scale-[1.02]"
              >
                <span>View Food Delivery App</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('skills')}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-[#111113] hover:bg-zinc-800 text-zinc-200 border border-zinc-800 text-sm font-semibold transition-all hover:border-sky-500/50"
              >
                <Code className="w-4 h-4 text-sky-400" />
                <span>Explore Technical Skills</span>
              </button>

              <button
                onClick={onOpenAiAssistant}
                className="flex items-center gap-2 px-4 py-3 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 text-sky-300 border border-sky-500/30 text-sm font-medium transition-all"
              >
                <Sparkles className="w-4 h-4 text-sky-400 animate-pulse" />
                <span>Ask about Muni</span>
              </button>
            </div>

            {/* Direct Contact Badges */}
            <div className="pt-4 border-t border-zinc-800/80 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-zinc-400">
              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                className="flex items-center gap-1.5 hover:text-sky-300 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-sky-400" />
                <span>+91 {PERSONAL_INFO.phone}</span>
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center gap-1.5 hover:text-sky-300 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-sky-400" />
                <span>{PERSONAL_INFO.email}</span>
              </a>

              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-sky-400" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
            </div>

          </div>

          {/* Right Column: Code Window & Candidate Highlight Card */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Interactive Code Mock Card */}
            <div className="bg-[#111113] border border-zinc-800 rounded-2xl p-5 shadow-2xl relative backdrop-blur-md">
              
              {/* Window Header */}
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 font-mono text-xs text-zinc-400">FullStackJavaDeveloper.java</span>
                </div>
                <span className="text-[10px] font-mono uppercase bg-sky-500/10 text-sky-400 px-2 py-0.5 rounded border border-sky-500/20 font-bold">
                  JDK 17 + Spring 3
                </span>
              </div>

              {/* Code Snippet Preview */}
              <div className="mt-4 font-mono text-xs leading-relaxed text-zinc-300 overflow-x-auto space-y-1">
                <p className="text-sky-400">@Component</p>
                <p><span className="text-purple-400">public class</span> <span className="text-white font-bold">MuniSekhar</span> <span className="text-purple-400">implements</span> <span className="text-sky-300">SoftwareEngineer</span> &#123;</p>
                
                <p className="pl-4 text-zinc-500">// Personal & Qualification attributes</p>
                <p className="pl-4"><span className="text-purple-400">private final</span> String name = <span className="text-emerald-400">"{PERSONAL_INFO.name}"</span>;</p>
                <p className="pl-4"><span className="text-purple-400">private final</span> String degree = <span className="text-emerald-400">"B.Tech CSE (2022-2026)"</span>;</p>
                <p className="pl-4"><span className="text-purple-400">private final</span> double cgpa = <span className="text-sky-400">{PERSONAL_INFO.cgpa}</span>;</p>
                <p className="pl-4"><span className="text-purple-400">private final</span> List&lt;String&gt; techStack = List.of(</p>
                <p className="pl-8 text-emerald-400">"Java", "Spring Boot", "React", "MySQL", "MongoDB", "Data Structures"</p>
                <p className="pl-4">);</p>

                <p className="pl-4 pt-2 text-sky-400">@Override</p>
                <p className="pl-4"><span className="text-purple-400">public</span> ValueOffer <span className="text-white font-bold">buildScalableSoftware</span>() &#123;</p>
                <p className="pl-8"><span className="text-purple-400">return new</span> ValueOffer(</p>
                <p className="pl-12 text-zinc-400">"Clean object-oriented code",</p>
                <p className="pl-12 text-zinc-400">"Robust Spring Boot REST APIs",</p>
                <p className="pl-12 text-zinc-400">"Fast problem solving & continuous learning"</p>
                <p className="pl-8">);</p>
                <p className="pl-4">&#125;</p>
                <p>&#125;</p>
              </div>

              {/* Bottom Quick Metric Highlight */}
              <div className="mt-4 pt-4 border-t border-zinc-800 grid grid-cols-3 gap-2 text-center">
                <div className="p-2 bg-[#09090b] rounded-xl border border-zinc-800">
                  <p className="text-lg font-bold text-sky-400">7.48</p>
                  <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">B.Tech CGPA</p>
                </div>
                <div className="p-2 bg-[#09090b] rounded-xl border border-zinc-800">
                  <p className="text-lg font-bold text-sky-400">3</p>
                  <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Certifications</p>
                </div>
                <div className="p-2 bg-[#09090b] rounded-xl border border-zinc-800">
                  <p className="text-lg font-bold text-sky-400">2026</p>
                  <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Graduation</p>
                </div>
              </div>

            </div>

            {/* Quick Download Resume Bar */}
            <div className="bg-[#111113] border border-zinc-800 rounded-xl p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-sky-400" />
                <span className="text-zinc-300 font-medium">Full Stack Java Developer Resume</span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={downloadResumeFile}
                  className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold rounded-lg flex items-center gap-1.5 transition-colors shadow-sm"
                  title="Download Resume File"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Resume</span>
                </button>
                <button
                  onClick={onOpenResume}
                  className="text-sky-400 hover:text-sky-300 font-bold underline underline-offset-2"
                >
                  Preview Resume &rarr;
                </button>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
