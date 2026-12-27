import React, { useEffect, useRef, useState } from 'react';
import { Bot, Send, Sparkles, User, X } from 'lucide-react';
import { askAiTutor } from '../services/aiTutor';
import { SUBJECT_MAP } from '../data';
import type { AiContext, ChatMessage } from '../types/curriculum';

interface AiTutorViewProps {
  apiKey: string;
  initialContext?: AiContext | null;
  onClearContext: () => void;
  onOpenSettings: () => void;
}

const SUGGESTIONS = [
  'لخّص لي قيم سورة يوسف للجهوي',
  'ما الفرق بين التمييز الملفوظ والملحوظ؟',
  'Résume Antigone en 4 points simples',
  'شنو هي أهم تواريخ الضغوط على المغرب؟',
];

function renderInlineMarkdown(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|_[^_]+_|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-black">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('_') && part.endsWith('_')) {
      return (
        <em key={idx} className="italic opacity-80">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          dir="ltr"
          className="rounded bg-black/10 px-1 py-0.5 font-mono text-[11px]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export const AiTutorView: React.FC<AiTutorViewProps> = ({
  apiKey,
  initialContext,
  onClearContext,
  onOpenSettings,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        'مرحباً! أنا **BaciUp AI**، أستاذك الذكي لـ **1ère Année Bac**.\nاسألني بالعربية، بالفرنسية، أو بالدارجة حول أي درس أو تمرين!',
      timestamp: Date.now(),
      source: apiKey ? 'gemini' : 'offline',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const autoSentRef = useRef<string | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async (text: string, ctx?: AiContext) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: Date.now(),
      subjectId: ctx?.subjectId,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const reply = await askAiTutor({
      prompt: trimmed,
      history: messages,
      context: ctx ?? initialContext ?? undefined,
      apiKey,
    });

    const botMsg: ChatMessage = {
      id: `a-${Date.now()}`,
      role: 'assistant',
      content: reply.text,
      timestamp: Date.now(),
      subjectId: reply.subjectId,
      source: reply.source,
    };
    setMessages((prev) => [...prev, botMsg]);
    setLoading(false);
  };

  useEffect(() => {
    if (!initialContext) return;
    const key = `${initialContext.lessonTitle || ''}-${initialContext.questionPrompt || ''}`;
    if (!key || autoSentRef.current === key) return;
    if (initialContext.questionPrompt) {
      autoSentRef.current = key;
      void sendMessage(
        `اشرح لي هذا السؤال: ${initialContext.questionPrompt}`,
        initialContext
      );
    }
  }, [initialContext]);

  const hasKey = Boolean(apiKey.trim() || import.meta.env.VITE_GEMINI_API_KEY);

  return (
    <div className="flex h-full min-h-[calc(100vh-76px)] flex-col bg-slate-50">
      {/* Header */}
      <div className="sticky top-0 z-20 border-b-2 border-slate-200 bg-white/95 px-4 py-3 backdrop-blur-md">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-sm">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-arabic text-base font-black text-slate-900">
                المساعد الذكي BaciUp AI
              </h1>
              <p className="text-[11px] font-bold text-slate-500">
                {hasKey ? 'Gemini • gemini-helium متصل ✓' : 'الوضع المحلي • جاهز لربط Gemini'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenSettings}
            className={`rounded-xl border-2 px-2.5 py-1 text-[11px] font-black ${
              hasKey
                ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                : 'border-amber-200 bg-amber-50 text-amber-700'
            }`}
          >
            {hasKey ? 'API ✓' : 'أضف المفتاح'}
          </button>
        </div>

        {/* Active context badge */}
        {initialContext && (
          <div className="mt-2.5 flex items-center justify-between gap-2 rounded-2xl border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-bold text-sky-800">
            <span className="truncate">
              {initialContext.subjectId && SUBJECT_MAP[initialContext.subjectId]?.icon}{' '}
              سياق: {initialContext.lessonTitle || 'مراجعة عامة'}
            </span>
            <button
              type="button"
              onClick={onClearContext}
              className="rounded-full p-0.5 hover:bg-sky-100"
              aria-label="Clear context"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          const isArabicText = /[\u0600-\u06FF]/.test(msg.content);
          return (
            <div
              key={msg.id}
              className={`flex items-end gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              {!isUser && (
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-600">
                  <Bot className="h-4 w-4" />
                </div>
              )}

              <div
                dir={isArabicText ? 'rtl' : 'ltr'}
                className={`max-w-[82%] whitespace-pre-wrap rounded-3xl px-4 py-3 text-sm font-semibold leading-relaxed shadow-sm ${
                  isArabicText ? 'font-arabic' : 'font-latin'
                } ${
                  isUser
                    ? 'rounded-br-md bg-[#1CB0F6] text-white'
                    : 'rounded-bl-md border-2 border-slate-200 bg-white text-slate-800'
                }`}
              >
                {renderInlineMarkdown(msg.content)}
              </div>

              {isUser && (
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-200 text-slate-600">
                  <User className="h-4 w-4" />
                </div>
              )}
            </div>
          );
        })}

        {loading && (
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-100 text-sky-600">
              <Bot className="h-4 w-4" />
            </div>
            <div className="rounded-3xl border-2 border-slate-200 bg-white px-4 py-3 text-xs font-extrabold text-slate-400">
              جاري التفكير...
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Quick Suggestions */}
      {messages.length <= 2 && (
        <div className="flex gap-2 overflow-x-auto px-4 pb-2">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => void sendMessage(s)}
              className="duo-btn font-arabic shrink-0 rounded-2xl border-2 border-sky-200 bg-white px-3 py-1.5 text-xs font-bold text-sky-700 shadow-sm"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Composer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void sendMessage(input);
        }}
        className="border-t-2 border-slate-200 bg-white px-3 py-2.5"
      >
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="اسأل بالعربية، الفرنسية أو الدارجة..."
            dir="auto"
            className="font-arabic h-11 flex-1 rounded-2xl border-2 border-slate-200 bg-slate-50 px-4 text-sm font-semibold text-slate-800 placeholder:text-slate-400 focus:border-sky-400 focus:bg-white focus:outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="duo-btn flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#1CB0F6] text-white shadow-[0_3px_0_#1899D6] disabled:opacity-40"
            aria-label="Send message"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>
      </form>
    </div>
  );
};
