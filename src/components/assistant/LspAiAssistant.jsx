import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, X, Send, RotateCcw, ArrowUpRight, Bot } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useMarketplace } from '../../context/MarketplaceContext';
import { generateAssistantReply } from '../../services/assistantService';
import { readStorage, writeStorage } from '../../utils/storage';

const CHAT_KEY = 'assistant_history';

export function LspAiAssistant() {
  const { t, language } = useLanguage();
  const { professionals } = useMarketplace();
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState(() => readStorage(CHAT_KEY, []));

  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    writeStorage(CHAT_KEY, messages.slice(-24));
  }, [messages]);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open, messages, typing]);

  const sendMessage = async (rawText) => {
    const text = String(rawText || '').trim();
    if (!text || typing) return;

    const userMsg = { id: `u-${Date.now()}`, role: 'user', text };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    try {
      const reply = await generateAssistantReply({ message: text, language, professionals });
      const botMsg = {
        id: `b-${Date.now()}`,
        role: 'assistant',
        text: reply.text,
        links: reply.links || [],
        quickReplies: reply.quickReplies || [],
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: 'assistant',
          text:
            language === 'hi'
              ? 'क्षमा करें, अभी उत्तर प्राप्त नहीं हो सका। कृपया पुनः प्रयास करें।'
              : 'Sorry, I could not generate a response right now. Please try again.',
          links: [],
          quickReplies: [],
        },
      ]);
    } finally {
      setTyping(false);
    }
  };

  const handleReset = () => {
    setMessages([]);
    writeStorage(CHAT_KEY, []);
  };

  const handleNavigate = (to) => {
    navigate(to);
    if (window.innerWidth < 640) setOpen(false);
  };

  const starters = t('assistant.starters');

  return (
    <>
      {/* Floating Chat Panel */}
      {open && (
        <section
          aria-label={t('assistant.name')}
          className="fixed bottom-20 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[390px] h-[min(560px,calc(100vh-7.5rem))] bg-white border border-[#E4E7EC] rounded-2xl shadow-card-hover flex flex-col overflow-hidden animate-fade-in"
        >
          {/* Header */}
          <div className="px-4 py-3.5 bg-[#1A2250] text-white flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 text-[#14B8A6]" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm font-semibold leading-tight truncate">{t('assistant.name')}</h2>
                <p className="text-[11px] text-slate-300 leading-tight truncate">{t('assistant.subtitle')}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                  title={t('assistant.resetLabel')}
                  aria-label={t('assistant.resetLabel')}
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                aria-label={t('common.close')}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#F8F9FB]">
            {/* Welcome block */}
            <div className="bg-white border border-[#E4E7EC] rounded-2xl p-4 space-y-2">
              <p className="text-sm font-semibold text-[#0F172A]">{t('assistant.welcomeTitle')}</p>
              <p className="text-xs text-[#64748B] leading-relaxed">{t('assistant.welcomeDesc')}</p>
            </div>

            {messages.length === 0 && Array.isArray(starters) && (
              <div className="space-y-2">
                <p className="text-[11px] font-semibold text-[#64748B] px-1">{t('assistant.suggestedLabel')}</p>
                <div className="flex flex-col gap-1.5">
                  {starters.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="text-left px-3.5 py-2 text-xs font-medium text-[#1A2250] bg-white border border-[#E4E7EC] hover:border-[#1A2250] hover:bg-[#F3F4FA] rounded-xl transition-colors"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((msg) => (
              <div key={msg.id} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'} gap-2`}>
                <div
                  className={`max-w-[88%] px-3.5 py-2.5 rounded-2xl text-[13px] leading-relaxed whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-[#1A2250] text-white rounded-br-md'
                      : 'bg-white border border-[#E4E7EC] text-[#0F172A] rounded-bl-md'
                  }`}
                >
                  {msg.text}
                </div>

                {msg.links?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 max-w-[92%]">
                    {msg.links.map((lnk) => (
                      <button
                        key={lnk.to + lnk.label}
                        type="button"
                        onClick={() => handleNavigate(lnk.to)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-[11px] font-semibold text-[#0F766E] bg-[#F0FDFA] border border-[#99F6E4] hover:bg-[#CCFBF1] rounded-lg transition-colors"
                      >
                        <span>{lnk.label}</span>
                        <ArrowUpRight className="w-3 h-3 shrink-0" />
                      </button>
                    ))}
                  </div>
                )}

                {msg.quickReplies?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 max-w-[92%]">
                    {msg.quickReplies.map((qr) => (
                      <button
                        key={qr}
                        type="button"
                        onClick={() => sendMessage(qr)}
                        className="px-2.5 py-1 text-[11px] font-medium text-[#475569] bg-white border border-[#D0D5DD] hover:border-[#1A2250] hover:text-[#1A2250] rounded-lg transition-colors"
                      >
                        {qr}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {typing && (
              <div className="flex items-start">
                <div className="px-3.5 py-2.5 bg-white border border-[#E4E7EC] rounded-2xl rounded-bl-md text-xs text-[#64748B]">
                  {t('assistant.typing')}
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="p-3 bg-white border-t border-[#E4E7EC] shrink-0 space-y-1.5"
          >
            <div className="flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t('assistant.placeholder')}
                className="flex-1 px-3.5 py-2.5 text-[13px] bg-[#F8F9FB] border border-[#D0D5DD] rounded-xl text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#1A2250] outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || typing}
                aria-label={t('assistant.sendLabel')}
                className="w-10 h-10 rounded-xl bg-[#1A2250] hover:bg-[#252E68] disabled:opacity-40 text-white flex items-center justify-center transition-colors shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[10px] text-center text-[#94A3B8]">{t('assistant.demoNote')}</p>
          </form>
        </section>
      )}

      {/* Floating Launcher Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? t('common.close') : t('assistant.name')}
        aria-expanded={open}
        className="fixed bottom-4 right-4 sm:right-6 z-50 h-12 px-4 rounded-full bg-[#1A2250] hover:bg-[#252E68] text-white shadow-card-hover inline-flex items-center gap-2 transition-transform active:scale-95 whitespace-nowrap"
      >
        {open ? (
          <X className="w-5 h-5" aria-hidden="true" />
        ) : (
          <>
            <MessageSquare className="w-4 h-4 text-[#14B8A6]" aria-hidden="true" />
            <span className="hidden sm:inline text-xs font-semibold">{t('assistant.openLabel')}</span>
          </>
        )}
      </button>
    </>
  );
}
