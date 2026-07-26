import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Summary } from './components/Summary';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { Certifications } from './components/Certifications';
import { Education } from './components/Education';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { RecruiterAiAssistant } from './components/RecruiterAiAssistant';
import { ResumeModal } from './components/ResumeModal';
import { SEOHead } from './components/SEOHead';

export default function App() {
  const [aiAssistantOpen, setAiAssistantOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  const handleNavigate = (sectionId: string) => {
    const elem = document.getElementById(sectionId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 font-sans selection:bg-sky-400 selection:text-zinc-950">
      <SEOHead />
      {/* Navigation Header */}
      <Header
        onOpenAiAssistant={() => setAiAssistantOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
        onNavigate={handleNavigate}
      />

      {/* Hero Section */}
      <main>
        <Hero
          onOpenAiAssistant={() => setAiAssistantOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
          onNavigate={handleNavigate}
        />

        {/* Candidate Profile Summary & Overview */}
        <Summary />

        {/* Full Stack Skills & Code Quality Inspector */}
        <SkillsSection />

        {/* Featured Projects */}
        <ProjectsSection />

        {/* Verified Certifications (Harvard edX, Google, IBM) */}
        <Certifications />

        {/* Education Timeline */}
        <Education />

        {/* Contact & Recruiter Message Form */}
        <ContactSection onOpenAiAssistant={() => setAiAssistantOpen(true)} />
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Recruiter AI Copilot Assistant Drawer */}
      <RecruiterAiAssistant
        isOpen={aiAssistantOpen}
        onClose={() => setAiAssistantOpen(false)}
      />

      {/* Digital Printable Resume Modal */}
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}
