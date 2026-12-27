import { GoogleGenAI } from '@google/genai';
import type { AiContext, ChatMessage, SubjectId } from '../types/curriculum';
import { ALL_LESSONS, SUBJECT_MAP } from '../data';

const SYSTEM_PROMPT = `You are BaciUp AI, a friendly, concise, and accurate tutor for Moroccan 1ère Année Baccalauréat (1BAC Régional) students.
You specialize in the 4 core Moroccan Examen Régional subjects:
1. التربية الإسلامية (سورة يوسف والمداخل الخمسة: التزكية، الاقتداء، الاستجابة، القسط، الحكمة)
2. اللغة العربية (التمييز، العدد، الأساليب الإنشائية، المصادر، النسبة، الاستعارة، الطباق، التعبير والإنشاء)
3. Français (La Boîte à Merveilles, Antigone, Le Dernier Jour d'un Condamné, Figures de style, Production écrite)
4. التاريخ والجغرافيا (التحولات الرأسمالية، التنافس الإمبريالي، الضغوط على المغرب، التنمية، المجال المغربي، القوى الكبرى)

Guidelines:
- Respond in the same language the student uses (Arabic, French, or Moroccan Darija).
- Keep explanations clear, structured with short bullet points, and directly useful for the Examen Régional.
- Encourage the student warmly without being overly wordy.`;

function buildOfflineReply(prompt: string, context?: AiContext): { text: string; subjectId?: SubjectId } {
  const q = prompt.toLowerCase();

  // Check if a question explanation context is attached
  if (context?.questionPrompt && context?.correctAnswer) {
    const isFrench = /[a-z]{4,}/i.test(context.questionPrompt) && !/[\u0600-\u06FF]/.test(context.questionPrompt);
    if (isFrench) {
      return {
        subjectId: context.subjectId,
        text: `Explication rapide pour : **${context.questionPrompt}**\n\n• Bonne réponse : **${context.correctAnswer}**\n• Ton choix était : ${context.userAnswer || '—'}\n\nAstuce 1BAC : Relis la fiche correspondante dans la section Français puis refais le quiz pour ancrer la règle. (Ajoute ta clé API Gemini dans **الإعدادات** pour des réponses IA personnalisées avec \`gemini-helium\`.)`,
      };
    }
    return {
      subjectId: context.subjectId,
      text: `شرح سريع للسؤال: **${context.questionPrompt}**\n\n• الإجابة الصحيحة: **${context.correctAnswer}**\n• إجابتك السابقة: ${context.userAnswer || '—'}\n\nنصيحة للجهوي: راجع ملخص الدرس في القسم المخصص ثم أعد المحاولة لتثبيت الفكرة. (يمكنك إضافة مفتاح Gemini API من صفحة **الإعدادات** لتفعيل الذكاء الاصطناعي \`gemini-helium\` بالكامل.)`,
    };
  }

  // Match against curated lessons by keyword
  const keywordHits: Array<{ keys: string[]; lessonId: string }> = [
    { keys: ['يوسف', 'yusuf', 'youssef', 'سورة'], lessonId: 'isl-surah-yusuf' },
    { keys: ['غيب', 'ghayb', 'إيمان'], lessonId: 'isl-iman-ghayb' },
    { keys: ['حديبية', 'فتح مكة', 'سيرة'], lessonId: 'isl-hudaybiya' },
    { keys: ['عثمان', 'شورى', 'مفاوض', 'بيته'], lessonId: 'isl-prophet-models' },
    { keys: ['زواج', 'طلاق', 'أسرة', 'حضانة'], lessonId: 'isl-fiqh-usra' },
    { keys: ['السبعة', 'فواحش', 'وقاية'], lessonId: 'isl-hadith-sabaa' },
    { keys: ['تمييز', 'ملفوظ', 'ملحوظ'], lessonId: 'ar-tamyiz' },
    { keys: ['عدد', 'معدود', 'عقود'], lessonId: 'ar-adad' },
    { keys: ['مصدر', 'مصادر'], lessonId: 'ar-masadir' },
    { keys: ['نسبة', 'منسوب'], lessonId: 'ar-nisba' },
    { keys: ['استعارة', 'طباق', 'بلاغة', 'مقابلة'], lessonId: 'ar-balagha' },
    { keys: ['أمر', 'نهي', 'استفهام', 'تمني', 'إنشائي'], lessonId: 'ar-inshaa-styles' },
    { keys: ['إشهار', 'صحافي', 'سياسي', 'خطاب'], lessonId: 'ar-nusus-discourses' },
    { keys: ['chapitre', 'résumé', 'resume', 'achoura'], lessonId: 'fr-boite-chapitres' },
    { keys: ['boite', 'boîte', 'merveilles', 'sefrioui', 'sidi mohammed', 'zoubida'], lessonId: 'fr-boite-merveilles' },
    { keys: ['antigone', 'créon', 'creon', 'anouilh', 'polynice'], lessonId: 'fr-antigone' },
    { keys: ['condamné', 'condamne', 'hugo', 'dernier jour', 'peine de mort', 'bicêtre'], lessonId: 'fr-dernier-jour' },
    { keys: ['figure', 'métaphore', 'metaphore', 'oxymore', 'hyperbole', 'comparaison'], lessonId: 'fr-figures-style' },
    { keys: ['discours', 'indirect', 'direct', 'concordance'], lessonId: 'fr-discours-rapporte' },
    { keys: ['رأسمال', 'اشتراك', 'بروليتار', 'هولدينغ'], lessonId: 'hg-capitalism' },
    { keys: ['إمبريال', 'سراييفو'], lessonId: 'hg-imperialism' },
    { keys: ['يقظة', 'أفغاني', 'محمد عبده', 'طهطاوي'], lessonId: 'hg-arab-awakening' },
    { keys: ['إيسلي', 'تطوان', 'مدريد', 'ضغوط', 'جزيرة خضراء'], lessonId: 'hg-morocco-pressures' },
    { keys: ['1929', 'فرساي', 'نازي', 'ثانية'], lessonId: 'hg-ww1-crisis-ww2' },
    { keys: ['تنمية', 'تصحر', 'ماء', 'مجال مغربي', 'idh'], lessonId: 'hg-development-morocco' },
    { keys: ['شراكة', 'وضع متقدم'], lessonId: 'hg-morocco-eu' },
    { keys: ['صين', 'أمريكا', 'أوروب', 'ولايات'], lessonId: 'hg-world-powers' },
  ];

  for (const entry of keywordHits) {
    if (entry.keys.some((k) => q.includes(k))) {
      const lesson = ALL_LESSONS.find((l) => l.id === entry.lessonId);
      if (lesson) {
        const subject = SUBJECT_MAP[lesson.subjectId];
        const firstBullets = lesson.sections[0]?.bullets.slice(0, 3).map((b) => `• ${b}`).join('\n') || '';
        const isFr = lesson.subjectId === 'french';
        return {
          subjectId: lesson.subjectId,
          text: isFr
            ? `**${lesson.title}** (${subject.title})\n\n${lesson.summary}\n\n${firstBullets}\n\n💡 **Conseil Régional :** ${lesson.examTip}\n\n_(Mode hors-ligne actif — ajoute ta clé Gemini dans الإعدادات pour discuter librement avec \`gemini-helium\`.)_`
            : `**${lesson.title}** (${subject.title})\n\n${lesson.summary}\n\n${firstBullets}\n\n💡 **نصيحة للجهوي:** ${lesson.examTip}\n\n_(الوضع المحلي نشط حالياً — أضف مفتاح Gemini API في صفحة الإعدادات لتفعيل \`gemini-helium\` بالكامل.)_`,
        };
      }
    }
  }

  return {
    subjectId: context?.subjectId,
    text: `مرحباً! أنا مساعد **BaciUp** للتحضير للامتحان الجهوي **1BAC**.\n\nيمكنك سؤالي عن أي درس من المواد الأربع:\n• **التربية الإسلامية:** سورة يوسف، الإيمان والغيب، صلح الحديبية، الزواج والطلاق\n• **اللغة العربية:** التمييز، العدد، الأساليب الإنشائية، الاستعارة والطباق\n• **Français:** *La Boîte à Merveilles*, *Antigone*, *Le Dernier Jour d’un Condamné*, figures de style\n• **التاريخ والجغرافيا:** الرأسمالية، الضغوط على المغرب، التنمية، القوى الكبرى\n\n_(للحصول على إجابات ذكية غير محدودة بالعربية أو الفرنسية أو الدارجة، أضف مفتاح Gemini API في تبويب **الإعدادات**.)_`,
  };
}

export async function askAiTutor(params: {
  prompt: string;
  history: ChatMessage[];
  context?: AiContext;
  apiKey?: string;
}): Promise<{ text: string; source: 'gemini' | 'offline'; subjectId?: SubjectId }> {
  const { prompt, history, context, apiKey } = params;
  const effectiveKey = (apiKey || '').trim() || (import.meta.env.VITE_GEMINI_API_KEY as string | undefined)?.trim() || '';

  if (!effectiveKey) {
    // Small natural delay so chat feels responsive
    await new Promise((r) => setTimeout(r, 380));
    const fallback = buildOfflineReply(prompt, context);
    return { ...fallback, source: 'offline' };
  }

  try {
    const client = new GoogleGenAI({ apiKey: effectiveKey });

    const contextBlock = context
      ? `\n\n[Current Context: subject=${context.subjectId || 'general'}, lesson=${context.lessonTitle || 'none'}, question=${context.questionPrompt || 'none'}, userAnswer=${context.userAnswer || 'none'}, correctAnswer=${context.correctAnswer || 'none'}]`
      : '';

    const recentTurns = history
      .slice(-6)
      .map((m) => `${m.role === 'user' ? 'Student' : 'Tutor'}: ${m.content}`)
      .join('\n');

    const fullInput = `${recentTurns ? recentTurns + '\n' : ''}Student: ${prompt}${contextBlock}`;

    const interaction = await client.interactions.create({
      model: 'gemini-helium',
      system_instruction: SYSTEM_PROMPT,
      input: fullInput,
    });

    const text = interaction.output_text?.trim();
    if (text) {
      return { text, source: 'gemini', subjectId: context?.subjectId };
    }
    throw new Error('Empty model response');
  } catch {
    const fallback = buildOfflineReply(prompt, context);
    return {
      text: `${fallback.text}\n\n_(ملاحظة: تعذّر الاتصال بـ Gemini API، تم عرض ملخص من المقرر المحلي. تأكد من صحة المفتاح في الإعدادات.)_`,
      source: 'offline',
      subjectId: fallback.subjectId,
    };
  }
}
