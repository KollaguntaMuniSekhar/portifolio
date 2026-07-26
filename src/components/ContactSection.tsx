import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Linkedin, Github, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface ContactSectionProps {
  onOpenAiAssistant: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenAiAssistant }) => {
  const [formState, setFormState] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email) return;

    setIsSending(true);

    try {
      // 1. Post details to backend contact route
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      });
    } catch (err) {
      console.warn('Backend API submission warning:', err);
    }

    // 2. Automatically launch pre-filled mail client trigger to munisekhark11@gmail.com
    const mailSubject = encodeURIComponent(`Portfolio Recruiter Inquiry: ${formState.name}${formState.company ? ` (${formState.company})` : ''}`);
    const mailBody = encodeURIComponent(
      `Hello Muni Sekhar,\n\nI submitted an inquiry on your portfolio website with the following details:\n\n• Full Name: ${formState.name}\n• Company / Organization: ${formState.company || 'N/A'}\n• Work Email: ${formState.email}\n• Contact Phone: ${formState.phone || 'N/A'}\n\n• Message / Job Details:\n${formState.message || 'I would like to discuss potential full-stack Java developer opportunities with you.'}\n\nLooking forward to speaking with you!`
    );

    const mailtoUrl = `mailto:munisekhark11@gmail.com?subject=${mailSubject}&body=${mailBody}`;
    window.open(mailtoUrl, '_blank');

    setIsSending(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 bg-[#09090b] relative border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-sky-500/10 text-sky-400 text-xs font-bold uppercase tracking-wider mb-3 border border-sky-500/20">
            <Mail className="w-3.5 h-3.5" />
            <span>Get in Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
            Contact & Hire Muni Sekhar
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            Interested in discussing full-time software developer opportunities, interviews, or engineering projects? Connect directly via phone, email, or recruiter form.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Direct Contact Cards Column */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Phone Card */}
            <a
              href={`tel:${PERSONAL_INFO.phone}`}
              className="bg-[#111113] border border-zinc-800 rounded-2xl p-5 flex items-center gap-4 hover:border-sky-500/50 transition-all group shadow-md"
            >
              <div className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 shrink-0 group-hover:scale-105 transition-transform">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-zinc-400">Direct Mobile Phone</p>
                <p className="text-lg font-bold text-white group-hover:text-sky-400 transition-colors">
                  +91 {PERSONAL_INFO.phone}
                </p>
                <p className="text-xs text-zinc-400">Instant calls & WhatsApp</p>
              </div>
            </a>

            {/* Email Card */}
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="bg-[#111113] border border-zinc-800 rounded-2xl p-5 flex items-center gap-4 hover:border-sky-500/50 transition-all group shadow-md"
            >
              <div className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 shrink-0 group-hover:scale-105 transition-transform">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-zinc-400">Official Email</p>
                <p className="text-base font-bold text-white group-hover:text-sky-400 transition-colors">
                  {PERSONAL_INFO.email}
                </p>
                <p className="text-xs text-zinc-400">Responds within hours</p>
              </div>
            </a>

            {/* Location Card */}
            <div className="bg-[#111113] border border-zinc-800 rounded-2xl p-5 flex items-center gap-4 shadow-md">
              <div className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-zinc-400">Current Base</p>
                <p className="text-base font-bold text-white">
                  {PERSONAL_INFO.location}
                </p>
                <p className="text-xs text-zinc-400">Open to relocation & hybrid work</p>
              </div>
            </div>

            {/* Social & Copilot Banner */}
            <div className="bg-[#111113] border border-zinc-800 rounded-2xl p-5 space-y-3">
              <p className="text-xs font-bold text-zinc-300">Professional Network Links:</p>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={PERSONAL_INFO.linkedIn}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 bg-[#09090b] hover:bg-zinc-800 text-zinc-200 border border-zinc-800 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-sky-400" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={PERSONAL_INFO.gitHub}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 bg-[#09090b] hover:bg-zinc-800 text-zinc-200 border border-zinc-800 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <Github className="w-4 h-4 text-zinc-300" />
                  <span>GitHub</span>
                </a>
              </div>

              <button
                onClick={onOpenAiAssistant}
                className="w-full mt-2 py-2.5 px-3 bg-sky-500/10 hover:bg-sky-500/20 text-sky-300 border border-sky-500/30 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <Sparkles className="w-4 h-4 text-sky-400" />
                <span>Ask about Muni</span>
              </button>
            </div>

          </div>

          {/* Recruiter Message Form */}
          <div className="lg:col-span-7 bg-[#111113] border border-zinc-800 rounded-2xl p-6 sm:p-8 shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-1 uppercase tracking-tight">
              Send an Interview Inquiry or Message
            </h3>
            <p className="text-xs text-zinc-400 mb-6">
              Fill out the form below to initiate direct recruiter contact with KOLLAGUNTA MUNI SEKHAR.
            </p>

            {submitted ? (
              <div className="p-6 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-center space-y-4 my-4">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h4 className="text-lg font-bold text-white">Email Dispatched to munisekhark11@gmail.com!</h4>
                <p className="text-xs text-zinc-300 leading-relaxed max-w-md mx-auto">
                  Thank you, <strong className="text-white">{formState.name}</strong>. Your inquiry details ({formState.company ? `${formState.company}, ` : ''}{formState.email}) have been dispatched directly to Kollagunta Muni Sekhar.
                </p>
                <div className="p-3 bg-[#09090b] rounded-xl border border-zinc-800 text-left text-xs text-zinc-300 space-y-1 font-mono max-w-md mx-auto">
                  <p><span className="text-zinc-500">To:</span> munisekhark11@gmail.com</p>
                  <p><span className="text-zinc-500">From:</span> {formState.name} &lt;{formState.email}&gt;</p>
                  {formState.company && <p><span className="text-zinc-500">Company:</span> {formState.company}</p>}
                  {formState.phone && <p><span className="text-zinc-500">Phone:</span> {formState.phone}</p>}
                </div>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormState({ name: '', company: '', email: '', phone: '', message: '' });
                  }}
                  className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold rounded-xl transition-colors mt-2"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="e.g. Anand Sharma"
                      className="w-full px-3.5 py-2.5 bg-[#09090b] border border-zinc-800 rounded-xl text-xs text-zinc-200 focus:outline-none focus:border-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1">Company / Organization</label>
                    <input
                      type="text"
                      value={formState.company}
                      onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                      placeholder="e.g. Infosys / Tech Corp"
                      className="w-full px-3.5 py-2.5 bg-[#09090b] border border-zinc-800 rounded-xl text-xs text-zinc-200 focus:outline-none focus:border-sky-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1">Work Email *</label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="recruiter@company.com"
                      className="w-full px-3.5 py-2.5 bg-[#09090b] border border-zinc-800 rounded-xl text-xs text-zinc-200 focus:outline-none focus:border-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1">Contact Phone</label>
                    <input
                      type="tel"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      placeholder="+91 9876543210"
                      className="w-full px-3.5 py-2.5 bg-[#09090b] border border-zinc-800 rounded-xl text-xs text-zinc-200 focus:outline-none focus:border-sky-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1">Message / Job Role Details</label>
                  <textarea
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Provide details regarding full stack Java developer position, tech stack, or interview schedule..."
                    className="w-full p-3.5 bg-[#09090b] border border-zinc-800 rounded-xl text-xs text-zinc-200 focus:outline-none focus:border-sky-500 leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full py-3 px-5 bg-sky-400 hover:bg-sky-300 text-zinc-950 font-bold text-xs rounded-xl shadow-lg shadow-sky-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSending ? 'Sending...' : 'Send Message'}</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
