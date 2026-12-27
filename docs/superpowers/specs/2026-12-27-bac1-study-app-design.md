# 1er Bac Study App — Design Specification

**Date:** 2026-12-27  
**Target Level:** Moroccan 1ère Année Baccalauréat (الأولى باكالوريا — الامتحان الجهوي)  
**App Name (working):** **BaciUp** (1BAC Régional Companion)  
**Architecture:** Mobile-first React + Vite + TypeScript Web App, structured for **Capacitor Android** packaging  
**Status:** Draft — awaiting approval before scaffolding

---

## 1. Intent & Why

Moroccan **1er Bac** students preparing for the *Examen Régional* bounce between scattered PDFs and websites (**AlloSchool**, **Scola.ma**, **9rayti.com**) for four core exam subjects, often without interactive practice or instant help when stuck. This app brings those lessons together into four clean, separate subject spaces, adds a **Duolingo-style gamified exercise path** for active recall, and pairs both with a **dedicated Gemini AI study tutor** (`gemini-helium`) that answers questions in Arabic, French, or Darija right inside the lesson or quiz context.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- **Four separate, clearly organized lesson sections** aligned with the official 1BAC Moroccan syllabus:
  1. **التربية الإسلامية** (`dir="rtl"`, Arabic) — سورة يوسف + المداخل الخمسة (التزكية، الاقتداء، الاستجابة، القسط، الحكمة)
  2. **اللغة العربية** (`dir="rtl"`, Arabic) — علوم اللغة (التمييز، العدد، الأمر، النهي، الاستفهام، التمني، المصادر، النسبة، الاستعارة، الطباق) + النصوص والتعبير والإنشاء
  3. **Français** (`dir="ltr"`, French) — *La Boîte à Merveilles* (Ahmed Sefrioui), *Antigone* (Jean Anouilh), *Le Dernier Jour d'un Condamné* (Victor Hugo) + Langue & Production écrite
  4. **التاريخ والجغرافيا** (`dir="rtl"`, Arabic) — التاريخ (التحولات الرأسمالية، التنافس الإمبريالي، الضغوط الاستعمارية على المغرب ومحاولات الإصلاح) + الجغرافيا (التنمية، المجال المغربي، إعداد التراب الوطني، التهيئة الحضرية والريفية، العالم العربي، الولايات المتحدة، الاتحاد الأوروبي، الصين)
- **Structured lesson reader**: key points, definitions/glossary, summary cards, exam tips, and direct "Practice this lesson" / "Ask AI" buttons.
- **Duolingo-style Exercises section**:
  - Winding visual skill path with unit headers and circular nodes (completed / active / locked)
  - Full-screen interactive quiz session with progress bar, hearts (lives), XP, daily streak, and combo feedback
  - Multiple question types: MCQ, True/False, Term-Definition Match, and Word-Bank / Fill-in-the-blank
  - Instant bottom feedback sheet (correct in green, incorrect in coral with concise explanation + one-tap **"Ask AI Tutor"** button)
  - Session summary card (XP earned, accuracy %, streak updated)
- **Dedicated AI Tutor (`gemini-helium`)**:
  - Own bottom-nav tab plus contextual launch from any lesson or exercise question
  - Supports Arabic, French, and Darija
  - Uses `@google/genai` Interactions API (`gemini-helium`) when configured with a Gemini API key (either via `.env` / optional local proxy or in-app Settings), with a built-in curriculum-aware offline fallback so the tutor works immediately even before a key is added
- **Capacitor Android ready**:
  - Clean Vite SPA outputting to `dist/`, pre-configured `capacitor.config.ts`, safe-area inset CSS, mobile-first bottom navigation, touch targets ≥ 44px
  - Clear setup steps in `README.md` to add Android (`npx cap add android`) and build the APK once JDK + Android SDK are installed
- **Local progress persistence**: XP, daily streak, hearts, completed lessons, and unlocked exercise nodes stored in `localStorage`.

### Non-Goals
- User accounts, cloud sync, or social leaderboards in v1
- Covering other Moroccan levels (Primary, Collège/3AC, 2BAC) in v1
- Live scraping of AlloSchool/Scola.ma/9rayti.com at runtime (curated, structured local curriculum data is used instead for speed and offline reliability)
- Compiling an `.apk` in this session (since JDK and Android SDK are not currently installed on this machine)

### Anti-Goals
- Mixing Arabic and French text directions inconsistently (Arabic sections must render `dir="rtl"` cleanly; French sections must render `dir="ltr"` cleanly)
- Walls of unformatted PDF-like text instead of scannable mobile study cards
- Using deprecated Gemini models or legacy SDKs (always use `gemini-helium` and `@google/genai`)

---

## 3. Constraints

- **Available tools on machine:** `node` and `npm` are installed; `android` CLI and `java` are not currently installed in PATH.
- **No active workspace yet:** Project will live at `C:\Users\moumni\.gemini\antigravity\scratch\bac1-study-app`.
- **Browser API key safety:** Never hardcode secrets in source; support setting a Gemini API key in `.env` (for dev/proxy) or locally in the user's browser Settings (stored only in `localStorage`), with clear notice about production backends.

---

## 4. Approaches Considered

| Approach | Description | Trade-offs | Selected? |
|---|---|---|---|
| **1. Mobile-first Web App / PWA** | React + Vite + TypeScript web app installable to Android home screen | Instant build & preview, zero SDK blockers, not a compiled `.apk` | No |
| **2. Native Android (Kotlin + Jetpack Compose)** | True native Android app via `android-cli` | True `.apk`, but blocked until JDK + Android CLI + Android SDK are installed | No |
| **3. React + Vite + Capacitor Android Ready** | Mobile-first React + Vite + TS app with `capacitor.config.ts`, safe-area layout, and Android packaging instructions | Instant live build & preview now, clean path to `.apk` once Android SDK is installed | **Yes (user selected Option 3)** |

---

## 5. Architecture & Key Decisions

### Navigation & App Shell
- **Mobile-first bottom navigation bar** (4 tabs, max width `480px` centered with sleek phone frame on desktop, full-bleed on mobile):
  1. **Home / Courses (الدروس)** — Dashboard with streak/XP strip, quick "Continue Learning" card, and the 4 separate subject cards.
  2. **Practice (التمارين)** — The Duolingo-style winding exercise path with subject switcher pills at the top.
  3. **AI Tutor (المساعد الذكي)** — Dedicated chat screen with suggested 1BAC prompts, subject context chip, and streaming/animated responses.
  4. **Profile / Settings (الإعدادات)** — Progress summary, XP/streak stats, daily goal, reset progress, and optional Gemini API key configuration.
- **Dedicated Subject Views**: Tapping any of the 4 subject cards opens its own color-coded space containing unit tabs, scannable lesson cards, summaries, key terms, and a direct "Practice this unit" button.

### Visual Identity & Typography
- **Subject Accent Colors:**
  - التربية الإسلامية: Emerald `#10B981`
  - اللغة العربية: Amber `#F59E0B`
  - Français: Royal Blue `#3B82F6`
  - التاريخ والجغرافيا: Terracotta `#F97316`
- **Duolingo Exercise Palette:** Vibrant success green `#58CC02` / `#46A302`, error coral `#FF4B4B` / `#EA2B2B`, XP gold `#FFC800`, crisp tactile 3D-press bottom borders on buttons and quiz option cards.
- **Fonts:** `Nunito` / `Inter` for French & UI metrics, `Cairo` for Arabic lessons and RTL headings.

### Folder Structure
```text
bac1-study-app/
├── capacitor.config.ts
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── README.md
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── types/
    │   └── curriculum.ts
    ├── data/
    │   ├── islamicEducation.ts
    │   ├── arabicLanguage.ts
    │   ├── frenchLanguage.ts
    │   ├── historyGeography.ts
    │   ├── exercises.ts
    │   └── index.ts
    ├── services/
    │   ├── aiTutor.ts         # Gemini Interactions API (gemini-helium) + offline fallback
    │   └── progressStore.ts   # localStorage persistence (XP, streak, hearts, nodes)
    └── components/
        ├── BottomNav.tsx
        ├── HomeView.tsx
        ├── SubjectView.tsx
        ├── LessonReader.tsx
        ├── DuolingoPath.tsx
        ├── ExerciseSession.tsx
        ├── AiTutorView.tsx
        └── ProfileSettingsView.tsx
```

### What's Left to the Builder
- Exact wording of individual quiz questions (grounded in the official 1BAC Moroccan syllabus researched from AlloSchool, Scola.ma, and 9rayti.com)
- Subtle micro-animations (node pulse, button press depth, session complete confetti/celebration)
- Responsive desktop framing (clean centered mobile shell with optional wide view for comfortable laptop studying)
