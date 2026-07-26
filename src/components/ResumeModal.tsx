import React, { useState } from 'react';
import { FileText, X, Download, Copy, Check, Printer } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS, CERTIFICATIONS, EDUCATION } from '../data/portfolioData';
import { downloadResumeFile } from '../utils/downloadResume';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const plainTextResume = `
KOLLAGUNTA MUNI SEKHAR
Bengaluru, KA | 9392797641 | munisekhark11@gmail.com
LinkedIn: ${PERSONAL_INFO.linkedIn} | GitHub: ${PERSONAL_INFO.gitHub}

PROFESSIONAL SUMMARY
${PERSONAL_INFO.summary}

EDUCATION
${EDUCATION.map(e => `${e.institution}, ${e.location}\n${e.degree}, ${e.major} (${e.period}) | Score: ${e.cgpa}`).join('\n\n')}

TECHNICAL SKILLS
- Programming Languages: Java, JavaScript, SQL
- Frameworks & Libraries: Spring Boot, React
- Databases: MySQL, MongoDB
- Tools & Platforms: Git, GitHub, Postman, Maven
- Spoken Languages: Telugu, Hindi, English

PROJECTS
Food Delivery Application (Nov 2022 - May 2026)
- Built full stack e-commerce web platform with Spring Boot REST API, React SPA frontend, and MySQL database.
- Implemented real-time order processing lifecycle, menu catalog management, and shopping cart context.

CERTIFICATIONS
1. Managing Happiness | Harvard University via edX | Apr 2024
2. WebML102: Google AI for JavaScript Developers with TensorFlow.js | Google via edX | Apr 2024
3. CAD101EN: Introduction to Web Development with HTML5, CSS3, and JavaScript | IBM via edX | Dec 2024
`.trim();

  const handleCopyText = () => {
    navigator.clipboard.writeText(plainTextResume);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-6 overflow-y-auto">
      <div className="w-full max-w-4xl bg-[#111113] border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col my-auto max-h-[92vh]">
        
        {/* Header Bar */}
        <div className="p-4 bg-[#09090b] border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-sky-400" />
            <h3 className="text-sm font-bold text-white uppercase tracking-tight">
              Resume Document - KOLLAGUNTA MUNI SEKHAR
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={downloadResumeFile}
              className="px-3 py-1.5 text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-zinc-950 rounded-lg flex items-center gap-1.5 transition-colors shadow-sm"
              title="Download Resume File"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Resume</span>
            </button>

            <button
              onClick={handleCopyText}
              className="px-3 py-1.5 text-xs font-semibold bg-[#111113] hover:bg-zinc-800 text-zinc-200 border border-zinc-800 rounded-lg flex items-center gap-1.5 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Text'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-3 py-1.5 text-xs font-bold bg-sky-400 hover:bg-sky-300 text-zinc-950 rounded-lg flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 text-zinc-400 hover:text-white rounded-lg bg-[#111113] border border-zinc-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Body */}
        <div className="p-6 sm:p-10 bg-white text-slate-900 overflow-y-auto space-y-5 font-serif select-text">
          
          {/* Header */}
          <div className="text-center border-b pb-3 border-slate-300 space-y-1">
            <h1 className="text-2xl sm:text-3xl font-serif uppercase tracking-wide text-slate-900 font-normal">
              KOLLAGUNTA MUNI SEKHAR
            </h1>
            <p className="text-xs italic text-slate-700 font-sans">
              Full Stack Java Developer
            </p>
            <div className="flex flex-wrap justify-center items-center gap-3 text-xs font-sans text-slate-800 pt-1">
              <span>📞 {PERSONAL_INFO.phone}</span>
              <span>✉️ {PERSONAL_INFO.email}</span>
              <a href={PERSONAL_INFO.linkedIn} target="_blank" rel="noreferrer" className="text-sky-800 hover:underline">
                LinkedIn
              </a>
              <a href={PERSONAL_INFO.gitHub} target="_blank" rel="noreferrer" className="text-sky-800 hover:underline">
                GitHub
              </a>
              <span>📍 Bengaluru</span>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="space-y-1 font-sans">
            <h2 className="text-xs font-bold text-slate-900 uppercase border-b border-slate-900 pb-0.5 tracking-wider font-serif">
              PROFESSIONAL SUMMARY
            </h2>
            <p className="text-xs text-slate-800 leading-relaxed pt-1">
              {PERSONAL_INFO.summary}
            </p>
          </div>

          {/* Education */}
          <div className="space-y-2 font-sans">
            <h2 className="text-xs font-bold text-slate-900 uppercase border-b border-slate-900 pb-0.5 tracking-wider font-serif">
              EDUCATION
            </h2>
            {EDUCATION.map((edu, idx) => (
              <div key={idx} className="text-xs">
                <div className="flex justify-between items-baseline font-bold text-slate-900">
                  <span>{edu.institution} <span className="font-normal text-slate-700">| {edu.location}</span></span>
                  <span>{edu.period}</span>
                </div>
                <div className="flex justify-between items-baseline text-slate-800 italic">
                  <span>{edu.degree}, {edu.major}</span>
                  <span className="not-italic font-medium">{edu.cgpa.includes('%') ? `Score : ${edu.cgpa}` : `CGPA : ${edu.cgpa}`}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Projects */}
          <div className="space-y-3 font-sans">
            <h2 className="text-xs font-bold text-slate-900 uppercase border-b border-slate-900 pb-0.5 tracking-wider font-serif">
              PROJECTS
            </h2>
            {PROJECTS.map((proj) => (
              <div key={proj.id} className="text-xs space-y-1">
                <div className="font-bold text-slate-900 text-sm">
                  {proj.title}
                </div>
                {proj.subtitle && (
                  <div className="italic text-slate-700 font-medium">
                    {proj.subtitle}
                  </div>
                )}
                <ul className="list-disc list-outside ml-4 text-xs text-slate-800 space-y-1 pt-0.5">
                  {proj.highlights.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
                <div className="text-xs pt-0.5">
                  <span className="font-bold italic text-slate-900">Technologies / Tools Used : </span>
                  <span className="italic text-slate-800">{proj.techStack.join(', ')}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Skills */}
          <div className="space-y-1.5 font-sans">
            <h2 className="text-xs font-bold text-slate-900 uppercase border-b border-slate-900 pb-0.5 tracking-wider font-serif">
              SKILLS
            </h2>
            <div className="text-xs text-slate-900 space-y-1">
              <div className="grid grid-cols-[160px_1fr] gap-2">
                <span className="font-bold">Databases :</span>
                <span>MySQL, MongoDB</span>
              </div>
              <div className="grid grid-cols-[160px_1fr] gap-2">
                <span className="font-bold">Frameworks & Libraries :</span>
                <span>React, Spring Boot, Hibernate</span>
              </div>
              <div className="grid grid-cols-[160px_1fr] gap-2">
                <span className="font-bold">Languages :</span>
                <span>Telugu, Hindi, English</span>
              </div>
              <div className="grid grid-cols-[160px_1fr] gap-2">
                <span className="font-bold">Programming Languages :</span>
                <span>Java, JavaScript, HTML, CSS</span>
              </div>
              <div className="grid grid-cols-[160px_1fr] gap-2">
                <span className="font-bold">Tools & Platforms :</span>
                <span>Git, GitHub</span>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-1.5 font-sans">
            <h2 className="text-xs font-bold text-slate-900 uppercase border-b border-slate-900 pb-0.5 tracking-wider font-serif">
              CERTIFICATIONS
            </h2>
            <div className="space-y-1 text-xs text-slate-900">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.id} className="flex flex-wrap items-center gap-1.5">
                  <span className="font-bold">{cert.title}</span>
                  <span>| {cert.issuer} |</span>
                  <span className="text-slate-700">{cert.date}</span>
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-700 underline font-medium"
                  >
                    Verify
                  </a>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
