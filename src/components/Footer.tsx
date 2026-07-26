import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Youtube, Instagram, Linkedin, Github, Sparkles, ArrowUp, Download } from 'lucide-react';
import { siSnapchat, siX } from 'simple-icons';
import { downloadResumeFile } from '../utils/downloadResume';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

const SnapchatIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d={siSnapchat.path} />
  </svg>
);

const XIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d={siX.path} />
  </svg>
);

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#09090b] border-t border-zinc-800 text-zinc-400 text-xs py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Brand & Nav Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-zinc-800">
          
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center text-zinc-950 font-black text-base shadow-md">
              M
            </div>
            <div>
              <p className="font-bold text-white text-sm uppercase tracking-tight">{PERSONAL_INFO.name}</p>
              <p className="text-[11px] text-zinc-500">
                Full Stack Java Developer & Software Engineer
              </p>
            </div>
          </div>

          {/* Quick Nav */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
            <button onClick={() => onNavigate('summary')} className="hover:text-sky-400 transition-colors">
              Summary
            </button>
            <button onClick={() => onNavigate('skills')} className="hover:text-sky-400 transition-colors">
              Skills
            </button>
            <button onClick={() => onNavigate('projects')} className="hover:text-sky-400 transition-colors">
              Projects
            </button>
            <button onClick={() => onNavigate('certifications')} className="hover:text-sky-400 transition-colors">
              Certifications
            </button>
            <button onClick={() => onNavigate('contact')} className="hover:text-sky-400 transition-colors">
              Contact
            </button>
            <button
              onClick={downloadResumeFile}
              className="px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold rounded flex items-center gap-1 transition-colors"
            >
              <Download className="w-3 h-3" />
              <span>Download Resume</span>
            </button>
          </div>

          {/* Scroll to Top */}
          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-[#111113] hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5"
          >
            <ArrowUp className="w-4 h-4 text-sky-400" />
            <span>Back to top</span>
          </button>

        </div>

        {/* Social Media Links & Logos Grid */}
        <div className="py-8 border-b border-zinc-800">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 mb-4">
            <span className="text-xs font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-sky-400" />
              <span>Connect & Follow Muni Sekhar</span>
            </span>
            <span className="text-[11px] text-zinc-500">Official Profiles & Handles</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {/* YouTube */}
            <a
              href={PERSONAL_INFO.youtube}
              target="_blank"
              rel="noreferrer"
              className="p-3 bg-[#111113] hover:bg-red-500/10 border border-zinc-800 hover:border-red-500/40 rounded-xl text-zinc-300 hover:text-red-400 transition-all group flex flex-col items-center justify-center gap-1.5 text-center"
            >
              <Youtube className="w-5 h-5 text-red-500 group-hover:scale-110 transition-transform" />
              <span className="font-bold text-xs">YouTube</span>
              <span className="text-[10px] text-zinc-500 group-hover:text-red-300 truncate max-w-full">
                @{PERSONAL_INFO.socialHandles.youtube}
              </span>
            </a>

            {/* Instagram */}
            <a
              href={PERSONAL_INFO.instagram}
              target="_blank"
              rel="noreferrer"
              className="p-3 bg-[#111113] hover:bg-pink-500/10 border border-zinc-800 hover:border-pink-500/40 rounded-xl text-zinc-300 hover:text-pink-400 transition-all group flex flex-col items-center justify-center gap-1.5 text-center"
            >
              <Instagram className="w-5 h-5 text-pink-500 group-hover:scale-110 transition-transform" />
              <span className="font-bold text-xs">Instagram</span>
              <span className="text-[10px] text-zinc-500 group-hover:text-pink-300 truncate max-w-full">
                @{PERSONAL_INFO.socialHandles.instagram}
              </span>
            </a>

            {/* Snapchat */}
            <a
              href={PERSONAL_INFO.snapchat}
              target="_blank"
              rel="noreferrer"
              className="p-3 bg-[#111113] hover:bg-yellow-500/10 border border-zinc-800 hover:border-yellow-500/40 rounded-xl text-zinc-300 hover:text-yellow-300 transition-all group flex flex-col items-center justify-center gap-1.5 text-center"
            >
              <SnapchatIcon className="w-5 h-5 text-yellow-400 group-hover:scale-110 transition-transform" />
              <span className="font-bold text-xs">Snapchat</span>
              <span className="text-[10px] text-zinc-500 group-hover:text-yellow-200 truncate max-w-full">
                @{PERSONAL_INFO.socialHandles.snapchat}
              </span>
            </a>

            {/* LinkedIn */}
            <a
              href={PERSONAL_INFO.linkedIn}
              target="_blank"
              rel="noreferrer"
              className="p-3 bg-[#111113] hover:bg-sky-500/10 border border-zinc-800 hover:border-sky-500/40 rounded-xl text-zinc-300 hover:text-sky-400 transition-all group flex flex-col items-center justify-center gap-1.5 text-center"
            >
              <Linkedin className="w-5 h-5 text-sky-400 group-hover:scale-110 transition-transform" />
              <span className="font-bold text-xs">LinkedIn</span>
              <span className="text-[10px] text-zinc-500 group-hover:text-sky-300 truncate max-w-full">
                Muni Sekhar
              </span>
            </a>

            {/* GitHub */}
            <a
              href={PERSONAL_INFO.gitHub}
              target="_blank"
              rel="noreferrer"
              className="p-3 bg-[#111113] hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-500/50 rounded-xl text-zinc-300 hover:text-white transition-all group flex flex-col items-center justify-center gap-1.5 text-center"
            >
              <Github className="w-5 h-5 text-zinc-300 group-hover:scale-110 transition-transform" />
              <span className="font-bold text-xs">GitHub</span>
              <span className="text-[10px] text-zinc-500 group-hover:text-zinc-300 truncate max-w-full">
                @{PERSONAL_INFO.socialHandles.github}
              </span>
            </a>

            {/* X (Twitter) */}
            <a
              href={PERSONAL_INFO.x}
              target="_blank"
              rel="noreferrer"
              className="p-3 bg-[#111113] hover:bg-sky-400/10 border border-zinc-800 hover:border-sky-400/40 rounded-xl text-zinc-300 hover:text-sky-300 transition-all group flex flex-col items-center justify-center gap-1.5 text-center"
            >
              <XIcon className="w-5 h-5 text-zinc-200 group-hover:scale-110 transition-transform" />
              <span className="font-bold text-xs">X (Twitter)</span>
              <span className="text-[10px] text-zinc-500 group-hover:text-sky-200 truncate max-w-full">
                @{PERSONAL_INFO.socialHandles.x}
              </span>
            </a>
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex items-center justify-center text-center text-[11px] text-zinc-500 w-full">
          <p>
            © {new Date().getFullYear()} KOLLAGUNTA MUNI SEKHAR. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};
