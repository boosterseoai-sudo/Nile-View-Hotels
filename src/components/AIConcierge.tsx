import { useState, useRef, useEffect, type FormEvent } from 'react';
import { MessageSquare, X, Send, Loader2 } from 'lucide-react';
import type { Language } from '../types/hospitality.ts';
import { UI_COPY } from '../data/translations.ts';

interface Message {
  role: 'user' | 'model';
  text: string;
}

interface AIConciergeProps {
  language: Language;
}

export function AIConcierge({ language }: AIConciergeProps) {
  const t = UI_COPY[language];
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: t.concierge.greeting },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].role === 'model') {
        return [{ role: 'model', text: t.concierge.greeting }];
      }
      return prev;
    });
  }, [language, t.concierge.greeting]);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  const sendMessage = async (e: FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    const historyPayload = messages.slice(-6);
    setMessages((prev) => [...prev, { role: 'user', text }]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/concierge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          language,
          history: historyPayload,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessages((prev) => [
          ...prev,
          {
            role: 'model',
            text: data?.error || 'Unable to reach the concierge service right now. Please try again shortly.',
          },
        ]);
      } else {
        setMessages((prev) => [...prev, { role: 'model', text: data.reply }]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'model',
          text:
            language === 'en'
              ? 'Connection error while contacting the concierge. Please check your network and try again.'
              : 'የኔትወርክ ችግር አጋጥሟል። እባክዎ እንደገና ይሞክሩ።',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open AI Hotel Concierge"
          className="inline-flex items-center gap-2.5 bg-[#102A43] text-white px-5 py-3.5 shadow-xl border border-[#C5A46D]/40 hover:bg-[#1E3E5C] transition-colors cursor-pointer"
        >
          <MessageSquare className="h-4 w-4 text-[#C5A46D]" />
          <span className="text-xs font-semibold tracking-wide whitespace-nowrap">
            {t.concierge.title}
          </span>
        </button>
      )}

      {open && (
        <div className="w-[340px] sm:w-[390px] h-[520px] max-h-[80vh] bg-white border border-[#102A43]/20 shadow-2xl flex flex-col">
          <div className="bg-[#102A43] text-white px-5 py-4 flex items-center justify-between">
            <div>
              <h2 className="font-display text-xl font-medium leading-tight">{t.concierge.title}</h2>
              <p className="text-[11px] text-[#F8F6F1]/70 mt-0.5">{t.concierge.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close AI Hotel Concierge"
              className="p-1.5 text-white/75 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F8F6F1]/60">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                    m.role === 'user'
                      ? 'bg-[#102A43] text-white'
                      : 'bg-white text-[#252525] border border-[#102A43]/10'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white border border-[#102A43]/10 px-3.5 py-2.5 text-xs text-[#5F666D] inline-flex items-center gap-2">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-[#C5A46D]" />
                  {language === 'en' ? 'Consulting property directory...' : 'መረጃ እየተፈለገ ነው...'}
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form onSubmit={sendMessage} className="p-3 bg-white border-t border-[#102A43]/10 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.concierge.placeholder}
              className="flex-1 text-sm px-3 py-2 border border-[#102A43]/20 focus:border-[#C5A46D] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label={t.concierge.send}
              className="bg-[#102A43] text-white px-3.5 py-2 hover:bg-[#1E3E5C] disabled:opacity-40 cursor-pointer"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
