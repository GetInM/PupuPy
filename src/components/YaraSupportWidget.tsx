import React, { useState, useRef, useEffect } from 'react';
import {
  MessageSquare,
  X,
  Send,
  Bot,
  User,
  Sparkles,
  Loader2,
  ChevronDown,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export const YaraSupportWidget: React.FC = () => {
  const { locale, profile, firebaseUser } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const getWelcomeText = (loc: typeof locale) =>
    loc === 'am'
      ? 'ሰላም! እኔ ያራ (Yara) ነኝ። ከኮዲንግ ትምህርትዎ፣ ከ CBE ወይም ቴሌብር ክፍያ ደረሰኝ ማጣሪያ ጋር በተያያዘ ማንኛውንም ጥያቄ መጠየቅ ይችላሉ!'
      : loc === 'ar'
      ? 'مرحباً! أنا يارا، مساعدتك الذكية لدعم العملاء في مدرسة بوبو. كيف يمكنني مساعدتك اليوم؟'
      : "Hello! I'm Yara, your AI support assistant at PupuPy School. Ask me anything about coding lessons, CBE/Telebirr receipts, or Plus access!";

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg_welcome',
      role: 'assistant',
      text: getWelcomeText(locale),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputVal, setInputVal] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages((prev) =>
      prev.map((m) => (m.id === 'msg_welcome' ? { ...m, text: getWelcomeText(locale) } : m))
    );
  }, [locale]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, messages]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputVal;
    if (!query.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `msg_${Date.now()}`,
      role: 'user',
      text: query.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputVal('');
    setLoading(true);

    try {
      const historyPayload = messages.map((m) => ({
        role: m.role,
        text: m.text,
      }));

      const res = await fetch('/api/support/yara', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query.trim(),
          history: historyPayload,
          locale,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const defaultReply =
          locale === 'am'
            ? 'እናመሰግናለን! ሌላ ምን ልርዳዎ?'
            : locale === 'ar'
            ? 'شكراً لتواصلك! كيف يمكنني مساعدتك أيضاً؟'
            : 'Thank you for reaching out! How else can I help?';
        const botReply: ChatMessage = {
          id: `msg_${Date.now() + 1}`,
          role: 'assistant',
          text: data.reply || defaultReply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages((prev) => [...prev, botReply]);
      } else {
        throw new Error('Support service error');
      }
    } catch (err) {
      const fallbackReply: ChatMessage = {
        id: `msg_${Date.now() + 1}`,
        role: 'assistant',
        text:
          locale === 'am'
            ? 'ይቅርታ፣ አሁን መልስ መስጠት አልቻልኩም። እባክዎ ትንሽ ቆይተው እንደገና ይሞክሩ።'
            : locale === 'ar'
            ? 'عذراً، واجهت مشكلة في الاتصال. يرجى المحاولة مرة أخرى لاحقاً.'
            : 'I encountered a brief connection error. Please try asking again in a moment!',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, fallbackReply]);
    } finally {
      setLoading(false);
    }
  };

  const quickPrompts = [
    locale === 'am' ? 'የ CBE ደረሰኝ እንዴት እናስገባ?' : locale === 'ar' ? 'كيف أرفع إيصال CBE؟' : 'How to upload CBE receipt?',
    locale === 'am' ? 'ሁሉም የጀማሪ ደረጃዎች ነፃ ናቸው?' : locale === 'ar' ? 'هل مستويات المبتدئين مجانية؟' : 'Are beginner levels free?',
    locale === 'am' ? 'ፓይተን ኮድ እንዴት እሞክራለሁ?' : locale === 'ar' ? 'كيف أجرب بايثون؟' : 'How to test Python code?',
  ];

  return (
    <aside
      aria-label="Yara AI Support"
      className="fixed bottom-4 start-4 z-40 flex flex-col items-start max-w-[calc(100vw-2rem)]"
    >
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2.5 py-2.5 px-4 bg-[#1565C0] hover:bg-[#0D47A1] text-white rounded-full text-xs font-bold shadow-xl backdrop-blur-xs transition-all hover:scale-105 group"
          aria-label="Open Yara Support"
        >
          <div className="w-6 h-6 rounded-full bg-white text-[#1565C0] flex items-center justify-center font-black text-xs shadow-xs">
            Y
          </div>
          <span>{locale === 'am' ? 'ያራ' : locale === 'ar' ? 'يارا' : 'Yara'}</span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="w-80 sm:w-96 bg-white dark:bg-[#111C30] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col h-[480px] animate-in slide-in-from-bottom-3 duration-200">
          {/* Chat Header */}
          <div className="p-4 bg-[#0B2A5B] text-white flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-2xl bg-[#1565C0] text-white flex items-center justify-center font-black text-sm shadow-sm border border-white/20">
                Y
              </div>
              <div>
                <div className="font-heading font-bold text-sm flex items-center gap-1.5">
                  <span>{locale === 'am' ? 'ያራ' : locale === 'ar' ? 'يارا' : 'Yara'}</span>
                  <span className="text-[10px] bg-emerald-500 text-white px-1.5 py-0.2 rounded-full font-bold">
                    AI
                  </span>
                </div>
                <p className="text-[10px] text-slate-300">
                  {locale === 'am' ? 'ድጋፍ' : locale === 'ar' ? 'الدعم' : 'Support'}
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-3.5 overflow-y-auto space-y-3 bg-slate-50/70 dark:bg-slate-900/40 text-xs">
            {messages.map((m) => {
              const isAssistant = m.role === 'assistant';
              return (
                <div
                  key={m.id}
                  className={`flex items-start gap-2 ${isAssistant ? '' : 'flex-row-reverse'}`}
                >
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-[11px] font-bold ${
                      isAssistant
                        ? 'bg-[#1565C0] text-white shadow-xs'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {isAssistant ? 'Y' : 'U'}
                  </div>

                  <div
                    className={`max-w-[78%] p-3 rounded-2xl leading-relaxed ${
                      isAssistant
                        ? 'bg-white dark:bg-[#111C30] text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-800 shadow-2xs'
                        : 'bg-[#1565C0] text-white shadow-2xs'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{m.text}</p>
                    <span
                      className={`block text-[9px] mt-1 ${
                        isAssistant ? 'text-slate-400' : 'text-blue-200 text-end'
                      }`}
                    >
                      {m.timestamp}
                    </span>
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-[#1565C0] text-white flex items-center justify-center font-bold text-[11px]">
                  Y
                </div>
                <div className="p-3 bg-white dark:bg-[#111C30] rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-1.5 text-slate-400">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span className="text-[11px]">
                    {locale === 'am' ? 'ያራ እየጻፈች ነው...' : locale === 'ar' ? 'يارا تكتب...' : 'Yara is typing...'}
                  </span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts Bar */}
          <div className="p-2 bg-white dark:bg-[#111C30] border-t border-slate-100 dark:border-slate-800 flex gap-1.5 overflow-x-auto shrink-0">
            {quickPrompts.map((prompt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSendMessage(prompt)}
                className="px-2.5 py-1 rounded-lg text-[10px] font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 whitespace-nowrap transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-3 bg-white dark:bg-[#111C30] border-t border-slate-200 dark:border-slate-800 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder={
                locale === 'am'
                  ? 'ጥያቄዎን ይጠይቁ...'
                  : locale === 'ar'
                  ? 'اكتب سؤالك هنا...'
                  : 'Ask Yara a question...'
              }
              className="flex-1 px-3 py-2 text-xs bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#1565C0]"
            />
            <button
              type="submit"
              disabled={loading || !inputVal.trim()}
              className="p-2.5 bg-[#1565C0] hover:bg-[#0D47A1] text-white rounded-xl transition-colors disabled:opacity-40"
              aria-label="Send"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </aside>
  );
};
