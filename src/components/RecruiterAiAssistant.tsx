import React, { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Sparkles, User, RefreshCw, Phone, Mail, CheckCircle2 } from 'lucide-react';
import { ChatMessage } from '../types';

interface RecruiterAiAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RecruiterAiAssistant: React.FC<RecruiterAiAssistantProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'ai',
      text: "Hello! I am Muni Sekhar's AI Assistant. Ask me anything about Muni's Java Spring Boot mastery, React projects, B.Tech CSE performance, certifications, or how to contact him for job opportunities!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [inputPrompt, setInputPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedQuestions = [
    'Why hire Muni Sekhar for a Java Developer role?',
    'Tell me about his Food Delivery Spring Boot app.',
    'What is Muni\'s academic background & CGPA?',
    'How can I schedule an interview with Muni?',
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const handleSendMessage = async (textToSend?: string) => {
    const promptText = textToSend || inputPrompt;
    if (!promptText.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: promptText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputPrompt('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: promptText,
          chatHistory: messages,
        }),
      });

      const data = await response.json();
      const aiReplyText = data.reply || data.fallbackReply || 'Muni Sekhar is a Full Stack Java Developer with expertise in Java, Spring Boot, React, and MySQL. Contact him directly at munisekhark11@gmail.com!';

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: aiReplyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (error) {
      console.error('Recruiter AI Error', error);
      const errorMsg: ChatMessage = {
        id: `ai-err-${Date.now()}`,
        sender: 'ai',
        text: 'Kollagunta Muni Sekhar is a Full Stack Java Developer based in Bengaluru (B.Tech CSE, CGPA 7.48). You can reach him directly at munisekhark11@gmail.com or +91 9392797641.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/80 backdrop-blur-sm p-2 sm:p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-lg h-[90vh] bg-[#111113] border border-zinc-800 rounded-2xl flex flex-col shadow-2xl overflow-hidden relative">
        
        {/* Header */}
        <div className="p-4 bg-[#09090b] border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-400 to-sky-600 flex items-center justify-center text-zinc-950 font-bold shadow-md shadow-sky-500/20">
              <Sparkles className="w-5 h-5 text-zinc-950" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-tight flex items-center gap-1.5">
                <span>Ask about Muni</span>
              </h3>
              <p className="text-[11px] text-zinc-400">Powered by Gemini AI • Instant Candidate Intelligence</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-zinc-400 hover:text-white rounded-lg bg-[#111113] border border-zinc-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Suggested Quick Prompts */}
        <div className="p-3 bg-[#09090b] border-b border-zinc-800 overflow-x-auto no-scrollbar">
          <p className="text-[10px] uppercase font-bold text-zinc-400 mb-1.5">Quick Questions:</p>
          <div className="flex items-center gap-1.5 text-[11px] no-scrollbar">
            {suggestedQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(q)}
                disabled={loading}
                className="px-2.5 py-1 bg-[#111113] hover:bg-zinc-800 text-sky-400 border border-zinc-800 rounded-lg whitespace-nowrap transition-colors shrink-0"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Message Stream */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-[#09090b]">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.sender === 'ai' && (
                <div className="w-7 h-7 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 shrink-0 mt-0.5">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed space-y-1 ${
                  msg.sender === 'user'
                    ? 'bg-sky-400 text-zinc-950 font-bold rounded-tr-none shadow'
                    : 'bg-[#111113] text-zinc-200 border border-zinc-800 rounded-tl-none'
                }`}
              >
                <p className="whitespace-pre-line">{msg.text}</p>
                <span className={`block text-[9px] text-right ${msg.sender === 'user' ? 'text-zinc-900 font-semibold' : 'text-zinc-500'}`}>
                  {msg.timestamp}
                </span>
              </div>

              {msg.sender === 'user' && (
                <div className="w-7 h-7 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-300 shrink-0 mt-0.5">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex gap-3 justify-start">
              <div className="w-7 h-7 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 shrink-0">
                <RefreshCw className="w-4 h-4 animate-spin" />
              </div>
              <div className="p-3 bg-[#111113] border border-zinc-800 rounded-2xl text-xs text-zinc-400 rounded-tl-none">
                Muni AI Copilot is thinking...
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Direct Contact Bar */}
        <div className="p-2.5 bg-[#09090b] border-t border-zinc-800 flex items-center justify-around text-xs text-zinc-400">
          <a href="tel:9392797641" className="flex items-center gap-1 hover:text-sky-400 transition-colors">
            <Phone className="w-3.5 h-3.5 text-sky-400" />
            <span>Call +91 9392797641</span>
          </a>
          <a href="mailto:munisekhark11@gmail.com" className="flex items-center gap-1 hover:text-sky-400 transition-colors">
            <Mail className="w-3.5 h-3.5 text-sky-400" />
            <span>munisekhark11@gmail.com</span>
          </a>
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="p-3 bg-[#09090b] border-t border-zinc-800 flex items-center gap-2"
        >
          <input
            type="text"
            value={inputPrompt}
            onChange={(e) => setInputPrompt(e.target.value)}
            placeholder="Ask about Muni Sekhar..."
            className="flex-1 px-3 py-2 bg-[#111113] border border-zinc-800 rounded-xl text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-sky-500"
          />
          <button
            type="submit"
            disabled={!inputPrompt.trim() || loading}
            className="p-2.5 bg-sky-400 hover:bg-sky-300 disabled:opacity-50 text-zinc-950 rounded-xl font-bold transition-all shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

      </div>
    </div>
  );
};
