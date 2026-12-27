# BaciUp — 1er Bac Study Companion

Mobile-first study app for **Moroccan 1ère Année Baccalauréat (الأولى باكالوريا — الامتحان الجهوي)**, inspired by curated syllabus summaries from **AlloSchool**, **Scola.ma**, and **9rayti.com**.

## Features
- **4 Separate Lesson Sections** with proper RTL/LTR layout:
  - **التربية الإسلامية** (`rtl`) — سورة يوسف + المداخل الخمسة
  - **اللغة العربية** (`rtl`) — علوم اللغة، النصوص، والتعبير والإنشاء
  - **Français** (`ltr`) — *La Boîte à Merveilles*, *Antigone*, *Le Dernier Jour d'un Condamné*, Figures de style & Production écrite
  - **التاريخ والجغرافيا** (`rtl`) — التاريخ المعاصر والمغربي + الجغرافيا (التنمية، المجال المغربي، القوى الكبرى)
- **Duolingo-style Exercises** — winding learning path, hearts, XP, daily streak, MCQ / True-False / Word-bank fill-in-the-blank / Match pairs, and instant feedback sheets.
- **Dedicated AI Tutor (`gemini-helium`)** — powered by `@google/genai` Interactions API (with an instant offline curriculum-aware fallback when no API key is set).
- **Capacitor Android ready** — configured via `capacitor.config.ts`.

## Run Locally
```bash
npm install
npm run dev
```

## Enable Live Gemini AI Tutor
Either:
1. Open the **حسابي (Profile)** tab inside the app and paste your Gemini API key (saved locally in `localStorage`), **or**
2. Set `VITE_GEMINI_API_KEY` in a `.env` file.

> Note: For a public production deployment, proxy Gemini API calls through a backend server instead of storing a key in the browser.

## Package as an Android APK (Capacitor)
Once JDK and the Android SDK are installed:
```bash
npm run build
npx cap add android
npx cap sync android
npx cap open android
```
