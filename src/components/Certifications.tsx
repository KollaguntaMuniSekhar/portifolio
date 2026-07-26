import React, { useState } from 'react';
import { Award, ExternalLink, CheckCircle2, Sparkles, Building2, Calendar, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { Certification } from '../types';

export const Certifications: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  return (
    <section id="certifications" className="py-20 bg-[#09090b] relative border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-4 border-b border-zinc-800 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-sky-500/10 text-sky-400 text-xs font-bold uppercase tracking-wider mb-2 border border-sky-500/20">
              <Award className="w-3.5 h-3.5" />
              <span>Verified Qualifications</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight">
              Certifications
            </h2>
          </div>
          <p className="text-xs text-zinc-400 max-w-md">
            Verified course programs from Harvard University, Google, and IBM covering leadership, browser machine learning, and modern web engineering.
          </p>
        </div>

        {/* Certifications Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.id}
              className="bg-[#111113] border border-zinc-800 rounded-2xl p-6 flex flex-col justify-between hover:border-sky-500/30 transition-all hover:shadow-xl group"
            >
              <div className="space-y-4">
                
                {/* Issuer Badge & Date */}
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 text-[11px] font-bold bg-[#09090b] text-sky-400 border border-zinc-800 rounded-lg flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-sky-400" />
                    <span>{cert.platform}</span>
                  </span>
                  <span className="text-xs text-zinc-400 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                    <span>{cert.date}</span>
                  </span>
                </div>

                {/* Title & Issuer */}
                <div>
                  <h3 className="text-base font-bold text-white group-hover:text-sky-400 transition-colors leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-semibold text-sky-400/80 mt-1">{cert.issuer}</p>
                </div>

                {/* Description */}
                <p className="text-xs text-zinc-300 leading-relaxed">
                  {cert.description}
                </p>

                {/* Skills Learned */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {cert.skillsLearned.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 text-[10px] font-medium bg-[#09090b] text-zinc-300 rounded border border-zinc-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </div>

              {/* Bottom Verification Footer */}
              <div className="mt-6 pt-4 border-t border-zinc-800 flex items-center justify-between">
                <span className="text-[11px] font-mono text-zinc-500 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Verified</span>
                </span>

                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-bold text-sky-400 hover:text-sky-300 flex items-center gap-1"
                >
                  <span>Verify Credentials</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
