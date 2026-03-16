This file is a merged representation of the entire codebase, combined into a single document by Repomix.

# File Summary

## Purpose
This file contains a packed representation of the entire repository's contents.
It is designed to be easily consumable by AI systems for analysis, code review,
or other automated processes.

## File Format
The content is organized as follows:
1. This summary section
2. Repository information
3. Directory structure
4. Repository files (if enabled)
5. Multiple file entries, each consisting of:
  a. A header with the file path (## File: path/to/file)
  b. The full contents of the file in a code block

## Usage Guidelines
- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.

## Notes
- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Files are sorted by Git change count (files with more changes are at the bottom)

# Directory Structure
```
stitch_meowfolio_landing_page/
  About.tsx
  ats_scorer_initial_input_state.html
  ats_scorer_report_view.html
  chapter_1_first_impressions.html
  chapter_2_the_latex_advantage.html
  chapter_3_the_impact_formula.html
  chapter_4_beating_the_ats.html
  chapter_5_projects_over_experience.html
  chapter_6_proofing_polish.html
  chapter_7_submission_strategy.html
  choose_your_path_pre_auth.html
  dashboard_updated_navigation.html
  DESIGN.md
  edit_resume_updated_navigation.html
  editor_customize_annotated_updates.html
  editor_template_selection_updated_nav.html
  Home.tsx
  jd_analyzer_initial_input_state.html
  jd_analyzer_layout_refinement.html
  learn_with_mochii_chapter_home.html
  LoginModal.tsx
  my_profile_meowfolio.html
  my_resumes_updated_navigation.html
  pick_your_template_pre_auth.html
  resume_editor_pre_auth.html
```

# Files

## File: stitch_meowfolio_landing_page/About.tsx
```typescript
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="flex-grow">
      {/* Hero Section */}
      <section className="px-6 py-24 bg-surface-bright overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-primary-fixed px-4 py-1.5 rounded-full">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
              <span className="text-on-primary-fixed-variant font-label text-sm font-bold uppercase tracking-wider">The Story</span>
            </div>
            <h1 className="font-headline text-5xl md:text-7xl font-extrabold leading-[1.1] tracking-tighter">
              Built by a student. <span className="text-primary-container">For students.</span>
            </h1>
            <p className="text-xl text-on-surface-variant leading-relaxed max-w-lg">
              We know the struggle of finding your first internship. MeowFolio was born from the frustration of complex tools and poor design, creating a space where your skills shine without the hassle.
            </p>
          </div>
          <div className="relative">
            <div className="absolute -top-12 -left-12 w-64 h-64 bg-secondary-container rounded-full blur-3xl opacity-30"></div>
            <div className="relative bg-surface-container-lowest rounded-xl p-8 shadow-tactile rotate-3 border border-outline-variant/10">
              <img className="w-full h-[400px] object-contain rounded-lg grayscale hover:grayscale-0 transition-all duration-700" alt="Developer and a cute cat mascot with graduation cap" src="/Mochii_Graduation.png"/>
              <div className="absolute -bottom-6 -right-6 bg-tertiary-fixed p-6 rounded-lg shadow-tactile -rotate-6">
                <span className="font-headline font-bold text-on-tertiary-fixed">Class of 2024 ✨</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Block */}
      <section className="px-6 py-32 bg-surface-container-low">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <span className="material-symbols-outlined text-primary text-6xl" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
          <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tight leading-tight">
            Resume building shouldn't require a <span className="underline decoration-primary-container decoration-8 underline-offset-4">design degree.</span>
          </h2>
          <p className="text-2xl text-on-surface-variant font-medium leading-relaxed italic">
            "Our mission is simple: to make the most powerful typesetting tools accessible through a playful, intuitive interface. Because your potential shouldn't be hidden behind a bad layout."
          </p>
        </div>
      </section>

      {/* Mochii's Origin */}
      <section className="px-6 py-24 bg-surface-bright">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div className="order-2 md:order-1 relative">
            <div className="bg-surface-container-high rounded-lg p-4 shadow-tactile overflow-hidden">
              <img className="w-full aspect-square object-contain rounded-lg" alt="Rejected cat at a desk looking at job rejections" src="/Rejected_Mochii.png"/>
            </div>
            {/* Lavender Callout */}
            <div className="absolute -bottom-8 left-12 bg-secondary-container p-6 rounded-lg shadow-tactile border-4 border-white max-w-xs transform hover:scale-105 transition-transform">
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>chat_bubble</span>
                <p className="font-headline font-bold text-on-secondary-container leading-tight">
                  Mochii says: I got rejected in Meowogle. Never again.
                </p>
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2 space-y-8">
            <h2 className="font-headline text-5xl font-extrabold tracking-tight">Meet Mochii</h2>
            <div className="space-y-6 text-lg text-on-surface-variant leading-relaxed">
              <p>Mochii wasn't always a tech-savvy cat. Legend has it, he spent months trying to format a two-column resume in a standard word processor, only for it to break every time he added a new skill.</p>
              <p>After 42 rejection emails—all formatted beautifully by the companies themselves—Mochii decided that enough was enough. He teamed up with a human student to build a tool that handles the "scary tech" so you can focus on the words.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Developer Section */}
      <section className="px-6 py-24 bg-surface-container">
        <div className="max-w-3xl mx-auto">
          <div className="bg-surface-container-lowest rounded-xl p-10 shadow-tactile flex flex-col md:flex-row gap-10 items-center md:items-start relative">
            <div className="w-40 h-40 bg-primary-fixed rounded-full overflow-hidden border-8 border-white shadow-tactile flex-shrink-0">
              <img className="w-full h-full object-cover" alt="Developer portrait with friendly smile" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHzp3WLBA6M9i0ST5pN2DNB04nr49QEuQeDL_eWjuTD4kxAljiFEHNMLlKFIkxRxDWrr1r1clC2Vh6nMK1Mj6FEnincm8SQ6MomYFz0XLWeuVx7O8iilm-Jrr-U_96oy7KY5G1Ko148jyElLnAkX9Gi1PzXchScsRMkV68_vmKFs36YyZL21uMNV3xiDNstypDfBPgDaORjzfQ1TLc1Jul553z0v2A00StXPDr6lu0S3fGCBPpGSyfmeQUZKtFCV2viLECXmYvoMSh"/>
            </div>
            <div className="space-y-6 text-center md:text-left">
              <div>
                <h3 className="font-headline text-3xl font-bold">The Human Behind the Cat</h3>
                <div className="flex flex-wrap gap-2 mt-3 justify-center md:justify-start">
                  <span className="bg-tertiary-fixed px-4 py-1 rounded-full text-sm font-bold text-on-tertiary-fixed-variant">BTech Student</span>
                  <span className="bg-secondary-fixed px-4 py-1 rounded-full text-sm font-bold text-on-secondary-fixed-variant">Solo Developer</span>
                </div>
              </div>
              <p className="text-on-surface-variant leading-relaxed italic">
                "I'm currently a senior engineering student who spends more time thinking about UI typography than my actual coursework. MeowFolio is my way of giving back to the community that helped me grow."
              </p>
              <div className="flex gap-6 justify-center md:justify-start border-t border-outline-variant/10 pt-6">
                <a className="flex items-center gap-2 font-label font-bold text-primary hover:opacity-70 transition-opacity" href="#">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>code</span> GitHub
                </a>
                <a className="flex items-center gap-2 font-label font-bold text-primary hover:opacity-70 transition-opacity" href="#">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>work</span> LinkedIn
                </a>
                <a className="flex items-center gap-2 font-label font-bold text-primary hover:opacity-70 transition-opacity" href="#">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>mail</span> Email
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why LaTeX? Section */}
      <section className="px-6 py-32 bg-[#F5F0EB]">
        <div className="max-w-7xl mx-auto space-y-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-2xl space-y-4">
              <h2 className="font-headline text-5xl font-extrabold tracking-tight">The "Why" Behind LaTeX</h2>
              <p className="text-xl text-on-surface-variant">We use the world's most powerful typesetting system so you don't have to.</p>
            </div>
            <div className="bg-primary/5 px-6 py-4 rounded-lg border border-primary/10">
              <span className="font-mono text-primary font-bold">\documentclass{'{MeowFolio}'}</span>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-surface-container-lowest p-8 rounded-xl shadow-tactile border-t-8 border-primary hover:-translate-y-2 transition-transform duration-300">
              <div className="w-14 h-14 bg-primary-fixed rounded-lg flex items-center justify-center mb-8">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>grid_view</span>
              </div>
              <h4 className="font-headline text-2xl font-bold mb-4">Pixel-perfect</h4>
              <p className="text-on-surface-variant leading-relaxed">Mathematical precision in every margin, line-break, and font pairing. No awkward gaps or weird spacing.</p>
            </div>
            {/* Card 2 */}
            <div className="bg-surface-container-lowest p-8 rounded-xl shadow-tactile border-t-8 border-secondary hover:-translate-y-2 transition-transform duration-300">
              <div className="w-14 h-14 bg-secondary-fixed rounded-lg flex items-center justify-center mb-8">
                <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>search_check</span>
              </div>
              <h4 className="font-headline text-2xl font-bold mb-4">ATS-safe</h4>
              <p className="text-on-surface-variant leading-relaxed">Robots love LaTeX. Our output is structured perfectly for Applicant Tracking Systems to read every word correctly.</p>
            </div>
            {/* Card 3 */}
            <div className="bg-surface-container-lowest p-8 rounded-xl shadow-tactile border-t-8 border-tertiary hover:-translate-y-2 transition-transform duration-300">
              <div className="w-14 h-14 bg-tertiary-fixed rounded-lg flex items-center justify-center mb-8">
                <span className="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>language</span>
              </div>
              <h4 className="font-headline text-2xl font-bold mb-4">Universal Consistency</h4>
              <p className="text-on-surface-variant leading-relaxed">It looks the same on a recruiter's Mac as it does on your laptop. True consistency across all platforms and devices.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Strip */}
      <div className="bg-inverse-surface py-12 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-12">
          <div className="flex items-center gap-4 group">
            <span className="material-symbols-outlined text-primary-fixed text-4xl group-hover:rotate-12 transition-transform">redeem</span>
            <span className="text-inverse-on-surface font-headline text-2xl font-bold">Always free</span>
          </div>
          <div className="flex items-center gap-4 group">
            <span className="material-symbols-outlined text-secondary-fixed text-4xl group-hover:rotate-12 transition-transform">school</span>
            <span className="text-inverse-on-surface font-headline text-2xl font-bold">Student-first</span>
          </div>
          <div className="flex items-center gap-4 group">
            <span className="material-symbols-outlined text-tertiary-fixed text-4xl group-hover:rotate-12 transition-transform">verified_user</span>
            <span className="text-inverse-on-surface font-headline text-2xl font-bold">Honest by default</span>
          </div>
        </div>
      </div>

      {/* Closing Section */}
      <section className="px-6 py-32 bg-surface flex flex-col items-center text-center">
        <div className="relative mb-16">
          <div className="absolute inset-0 bg-primary-container blur-3xl opacity-20 scale-150"></div>
          <img className="w-64 h-64 object-contain rounded-full border-8 border-white shadow-tactile relative z-10" alt="Mochii mascot holding a sign saying Go get that internship" src="/Mochii_Graduation.png"/>
          <div className="absolute -top-4 -right-12 bg-primary text-on-primary px-6 py-3 rounded-xl shadow-tactile font-bold text-xl rotate-12 z-20">
            Go get that internship! 🚀
          </div>
        </div>
        <h2 className="font-headline text-5xl md:text-6xl font-extrabold tracking-tight mb-8">Ready to write your story?</h2>
        <button className="bg-primary text-on-primary px-12 py-6 rounded-full font-label font-black text-2xl shadow-tactile hover:scale-[1.05] active:scale-[0.95] transition-all hover:bg-primary-container">
          Build my resume
        </button>
      </section>
    </div>
  );
}
```

## File: stitch_meowfolio_landing_page/ats_scorer_initial_input_state.html
```html
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;family=Inter:wght@400;500;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "surface-container": "#f1ede7",
                        "inverse-surface": "#31302d",
                        "surface-container-low": "#f7f3ed",
                        "surface-container-highest": "#e6e2dc",
                        "surface-bright": "#fdf9f3",
                        "on-tertiary-container": "#17412d",
                        "on-secondary-fixed-variant": "#4d4068",
                        "error": "#ba1a1a",
                        "on-tertiary": "#ffffff",
                        "surface-dim": "#dddad4",
                        "on-error-container": "#93000a",
                        "secondary-container": "#deccfd",
                        "primary": "#9d4223",
                        "on-surface": "#1c1c18",
                        "on-secondary-fixed": "#21143a",
                        "tertiary-container": "#81ad94",
                        "on-tertiary-fixed": "#002113",
                        "error-container": "#ffdad6",
                        "tertiary-fixed-dim": "#a4d1b6",
                        "surface-variant": "#e6e2dc",
                        "outline": "#89726b",
                        "on-primary-fixed-variant": "#7e2b0d",
                        "primary-fixed-dim": "#ffb59d",
                        "surface-container-lowest": "#ffffff",
                        "secondary-fixed-dim": "#d0bfef",
                        "primary-fixed": "#ffdbd0",
                        "on-background": "#1c1c18",
                        "on-primary-fixed": "#390b00",
                        "secondary": "#655781",
                        "outline-variant": "#dcc1b8",
                        "on-tertiary-fixed-variant": "#254f3a",
                        "surface": "#fdf9f3",
                        "surface-container-high": "#ebe8e2",
                        "on-secondary-container": "#62547e",
                        "inverse-primary": "#ffb59d",
                        "tertiary-fixed": "#bfedd1",
                        "inverse-on-surface": "#f4f0ea",
                        "on-primary-container": "#6c1e02",
                        "on-error": "#ffffff",
                        "surface-tint": "#9d4223",
                        "tertiary": "#3d6751",
                        "primary-container": "#f4845f",
                        "background": "#fdf9f3",
                        "secondary-fixed": "#eaddff",
                        "on-primary": "#ffffff",
                        "on-secondary": "#ffffff",
                        "on-surface-variant": "#56423c"
                    },
                    fontFamily: {
                        "headline": ["Plus Jakarta Sans"],
                        "body": ["Inter"],
                        "label": ["Plus Jakarta Sans"]
                    },
                    borderRadius: {"DEFAULT": "1rem", "lg": "2rem", "xl": "3rem", "full": "9999px"},
                },
            },
        }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
            vertical-align: middle;
        }
        body {
            font-family: 'Inter', sans-serif;
            background-color: #fdf9f3;
            color: #1c1c18;
        }
        .nav-link-active {
            color: #9d4223;
            font-weight: 700;
            position: relative;
        }
        .nav-link-active::after {
            content: '';
            position: absolute;
            bottom: -28px;
            left: 0;
            width: 100%;
            height: 3px;
            background-color: #9d4223;
            border-radius: 99px;
        }
        .dropdown:hover .dropdown-menu {
            display: block;
        }
        .resume-skeleton {
            background: linear-gradient(135deg, #ffffff 0%, #f7f3ed 100%);
            box-shadow: inset 0 0 0 1px rgba(137, 114, 107, 0.1);
        }
        .custom-shadow {
            box-shadow: 0px 12px 32px rgba(28, 28, 24, 0.06);
        }
    </style>
</head>
<body class="bg-surface">
<div class="flex flex-col h-screen overflow-hidden">
<!-- TopNavBar -->
<header class="h-20 px-8 flex items-center justify-between border-b border-outline-variant/10 bg-surface z-50">
<div class="flex items-center gap-4 w-1/4">
<div class="w-10 h-10 rounded-lg bg-primary-container flex items-center justify-center text-on-primary">
<span class="material-symbols-outlined">description</span>
</div>
<h1 class="font-headline text-xl font-extrabold tracking-tight">Tactile</h1>
</div>
<!-- Center Navigation -->
<nav class="flex items-center gap-8">
<a class="text-sm font-label font-medium text-on-surface-variant hover:text-primary transition-colors" href="#">Dashboard</a>
<a class="text-sm font-label font-medium text-on-surface-variant hover:text-primary transition-colors" href="#">Resumes</a>
<a class="text-sm font-label font-medium text-on-surface-variant hover:text-primary transition-colors" href="#">JD Analyzer</a>
<a class="text-sm font-label nav-link-active" href="#">ATS Scorer</a>
</nav>
<!-- Right Controls -->
<div class="flex items-center justify-end gap-6 w-1/4">
<div class="flex items-center gap-2">
<button class="px-5 py-2 rounded-full bg-surface-container-highest text-on-surface-variant font-label font-bold text-sm hover:bg-surface-container-high transition-colors">ATS Score</button>
<button class="px-5 py-2 rounded-full bg-primary text-on-primary font-label font-bold text-sm shadow-sm hover:shadow-md transition-all">Download</button>
</div>
<div class="h-8 w-[1px] bg-outline-variant/30"></div>
<!-- User Avatar with Dropdown -->
<div class="relative dropdown group">
<button class="flex items-center gap-1 hover:opacity-80 transition-opacity">
<div class="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container overflow-hidden">
<span class="material-symbols-outlined">person</span>
</div>
<span class="material-symbols-outlined text-on-surface-variant">expand_more</span>
</button>
<!-- Dropdown Menu -->
<div class="dropdown-menu hidden absolute right-0 top-full mt-2 w-48 bg-surface-container-lowest border border-outline-variant/20 rounded-xl shadow-xl overflow-hidden py-2 animate-in fade-in slide-in-from-top-2 duration-200">
<a class="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-on-surface hover:bg-surface-container transition-colors" href="#">
<span class="material-symbols-outlined text-sm">account_circle</span>
                            My Profile
                        </a>
<div class="h-[1px] bg-outline-variant/10 my-1 mx-2"></div>
<a class="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-error hover:bg-error-container/10 transition-colors" href="#">
<span class="material-symbols-outlined text-sm">logout</span>
                            Logout
                        </a>
</div>
</div>
</div>
</header>
<!-- Workspace Layout -->
<div class="flex-1 flex overflow-hidden p-6 gap-6">
<!-- Left Panel: Resume Selection -->
<section class="w-[400px] flex flex-col gap-6 overflow-y-auto pr-2">
<div class="bg-surface-container-low p-8 rounded-lg flex flex-col gap-8 flex-1 border border-outline-variant/10 shadow-sm">
<header>
<span class="font-label text-xs font-bold uppercase tracking-widest text-primary mb-2 block">Preparation</span>
<h2 class="font-headline text-3xl font-extrabold text-on-surface">Select Resume</h2>
</header>
<div class="flex flex-col gap-4">
<!-- High-fidelity Resume Card -->
<div class="group relative bg-surface-container-lowest rounded-2xl p-4 custom-shadow border border-outline-variant/10 cursor-pointer hover:border-primary/30 transition-all overflow-hidden">
<div class="resume-skeleton w-full aspect-[3/4] rounded-lg p-6 flex flex-col gap-4 mb-4">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-full bg-primary-fixed shrink-0"></div>
<div class="flex-1 space-y-2">
<div class="h-2 w-1/2 bg-outline-variant/30 rounded"></div>
<div class="h-2 w-1/4 bg-outline-variant/20 rounded"></div>
</div>
</div>
<div class="space-y-3 pt-4 border-t border-outline-variant/10">
<div class="h-2 w-full bg-outline-variant/20 rounded"></div>
<div class="h-2 w-full bg-outline-variant/20 rounded"></div>
<div class="h-2 w-3/4 bg-outline-variant/20 rounded"></div>
</div>
<div class="space-y-3 pt-2">
<div class="h-2 w-full bg-outline-variant/20 rounded"></div>
<div class="h-2 w-5/6 bg-outline-variant/20 rounded"></div>
</div>
<div class="mt-auto flex justify-between items-end">
<div class="h-8 w-8 bg-tertiary-fixed rounded-sm"></div>
<div class="h-2 w-1/4 bg-outline-variant/10 rounded"></div>
</div>
</div>
<div class="flex items-center justify-between px-2">
<div class="flex flex-col min-w-0">
<span class="text-[10px] font-bold text-primary uppercase tracking-tighter">Active Resume</span>
<span class="font-bold text-on-surface truncate">Senior_UX_Designer.pdf</span>
</div>
<button class="w-8 h-8 flex items-center justify-center rounded-full bg-surface-container text-on-surface-variant hover:bg-primary-container hover:text-on-primary-container transition-colors">
<span class="material-symbols-outlined text-lg">swap_horiz</span>
</button>
</div>
</div>
</div>
<!-- Checklist -->
<div class="flex flex-col gap-4">
<label class="text-xs font-label font-bold text-on-surface-variant">ATS FORMATTING RULES</label>
<div class="flex flex-col gap-3">
<div class="flex items-center gap-4 p-4 rounded-xl bg-surface-container-lowest shadow-sm">
<div class="w-6 h-6 rounded-full bg-tertiary-fixed flex items-center justify-center">
<span class="material-symbols-outlined text-on-tertiary-fixed text-sm" style="font-variation-settings: 'FILL' 1;">check</span>
</div>
<span class="text-sm font-medium text-on-surface">No tables used</span>
</div>
<div class="flex items-center gap-4 p-4 rounded-xl bg-surface-container-lowest shadow-sm">
<div class="w-6 h-6 rounded-full bg-tertiary-fixed flex items-center justify-center">
<span class="material-symbols-outlined text-on-tertiary-fixed text-sm" style="font-variation-settings: 'FILL' 1;">check</span>
</div>
<span class="text-sm font-medium text-on-surface">Standard fonts only</span>
</div>
</div>
</div>
</div>
</section>
<!-- Right Panel: Run Scan State -->
<section class="flex-1 bg-surface-container-low rounded-lg p-10 flex flex-col items-center justify-center text-center overflow-y-auto">
<div class="max-w-md flex flex-col items-center gap-8">
<!-- Hero Mochii Illustration -->
<div class="relative w-64 h-64 bg-surface-container-highest rounded-full flex items-center justify-center shadow-inner group">
<!-- Mascot Body -->
<div class="w-40 h-40 bg-white rounded-full flex items-center justify-center relative shadow-lg">
<!-- Eyes -->
<div class="absolute w-2 h-2 bg-[#1c1c18] rounded-full left-12 top-16"></div>
<div class="absolute w-2 h-2 bg-[#1c1c18] rounded-full right-12 top-16"></div>
<!-- Blush -->
<div class="absolute w-4 h-4 bg-primary-fixed-dim rounded-full blur-[2px] opacity-40 top-[70px] left-8"></div>
<div class="absolute w-4 h-4 bg-primary-fixed-dim rounded-full blur-[2px] opacity-40 top-[70px] right-8"></div>
<!-- Mouth -->
<div class="w-6 h-2 border-b-2 border-[#1c1c18] rounded-full mt-8"></div>
</div>
<!-- Animated Magnifying Glass -->
<div class="absolute bottom-10 right-10 w-24 h-24 rotate-[-15deg] transition-transform duration-500 group-hover:scale-110">
<div class="w-16 h-16 rounded-full border-[6px] border-primary-container bg-surface-container-lowest/40 backdrop-blur-sm flex items-center justify-center relative">
<div class="w-full h-[1px] bg-primary/20 absolute rotate-45"></div>
<div class="w-10 h-10 bg-surface-container-lowest/30 rounded-full border border-primary/10"></div>
</div>
<div class="w-3 h-10 bg-primary-container rounded-full absolute -bottom-4 left-1/2 -translate-x-1/2 -rotate-12 origin-top"></div>
</div>
<!-- Resume Sheet -->
<div class="absolute top-10 left-10 w-20 h-28 bg-white rounded shadow-md border border-outline-variant/10 p-2 flex flex-col gap-2 -rotate-[10deg]">
<div class="h-2 w-3/4 bg-surface-container-highest rounded"></div>
<div class="h-1 w-full bg-surface-container rounded"></div>
<div class="h-1 w-full bg-surface-container rounded"></div>
<div class="h-1 w-2/3 bg-surface-container rounded"></div>
<div class="mt-auto h-4 w-4 bg-primary-container rounded-full self-end"></div>
</div>
</div>
<div class="space-y-4">
<h2 class="font-headline text-3xl font-extrabold text-on-surface">Ready for your ATS Scan?</h2>
<p class="text-on-surface-variant font-medium leading-relaxed max-w-sm">
                            Select your resume from the left panel and Mochii will analyze it against common applicant tracking systems.
                        </p>
</div>
<button class="w-full max-w-xs py-5 rounded-full bg-primary-container text-on-primary-container font-headline font-extrabold text-xl flex items-center justify-center gap-3 shadow-xl hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all">
<span class="material-symbols-outlined text-2xl" style="font-variation-settings: 'FILL' 1;">analytics</span>
                        Run ATS Scan
                    </button>
</div>
</section>
</div>
</div>
<!-- Floating Mochii Component (Static for UI) -->
<div class="fixed bottom-12 right-12 flex flex-col items-center gap-4">
<div class="bg-surface-container-lowest p-4 rounded-2xl shadow-xl border border-outline-variant/20 relative">
<p class="text-xs font-medium text-on-surface italic">"Let's see if your resume is readable!"</p>
<div class="absolute -bottom-2 right-8 w-4 h-4 bg-surface-container-lowest rotate-45 border-b border-r border-outline-variant/20"></div>
</div>
<div class="w-20 h-20 bg-primary-fixed rounded-full flex items-center justify-center shadow-lg group cursor-pointer hover:scale-110 transition-transform">
<div class="w-14 h-14 bg-white rounded-full flex items-center justify-center relative overflow-hidden">
<div class="absolute w-1.5 h-1.5 bg-[#1c1c18] rounded-full left-4 top-6"></div>
<div class="absolute w-1.5 h-1.5 bg-[#1c1c18] rounded-full right-4 top-6"></div>
<div class="w-4 h-1.5 border-b-2 border-[#1c1c18] rounded-full mt-4"></div>
<div class="absolute top-1 left-2 w-3 h-3 bg-primary-fixed-dim rounded-full blur-[1px] opacity-60"></div>
<div class="absolute top-1 right-2 w-3 h-3 bg-primary-fixed-dim rounded-full blur-[1px] opacity-60"></div>
</div>
</div>
</div>
</body></html>
```

## File: stitch_meowfolio_landing_page/ats_scorer_report_view.html
```html
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;family=Inter:wght@400;500;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "surface-container": "#f1ede7",
                        "inverse-surface": "#31302d",
                        "surface-container-low": "#f7f3ed",
                        "surface-container-highest": "#e6e2dc",
                        "surface-bright": "#fdf9f3",
                        "on-tertiary-container": "#17412d",
                        "on-secondary-fixed-variant": "#4d4068",
                        "error": "#ba1a1a",
                        "on-tertiary": "#ffffff",
                        "surface-dim": "#dddad4",
                        "on-error-container": "#93000a",
                        "secondary-container": "#deccfd",
                        "primary": "#9d4223",
                        "on-surface": "#1c1c18",
                        "on-secondary-fixed": "#21143a",
                        "tertiary-container": "#81ad94",
                        "on-tertiary-fixed": "#002113",
                        "error-container": "#ffdad6",
                        "tertiary-fixed-dim": "#a4d1b6",
                        "surface-variant": "#e6e2dc",
                        "outline": "#89726b",
                        "on-primary-fixed-variant": "#7e2b0d",
                        "primary-fixed-dim": "#ffb59d",
                        "surface-container-lowest": "#ffffff",
                        "secondary-fixed-dim": "#d0bfef",
                        "primary-fixed": "#ffdbd0",
                        "on-background": "#1c1c18",
                        "on-primary-fixed": "#390b00",
                        "secondary": "#655781",
                        "outline-variant": "#dcc1b8",
                        "on-tertiary-fixed-variant": "#254f3a",
                        "surface": "#fdf9f3",
                        "surface-container-high": "#ebe8e2",
                        "on-secondary-container": "#62547e",
                        "inverse-primary": "#ffb59d",
                        "tertiary-fixed": "#bfedd1",
                        "inverse-on-surface": "#f4f0ea",
                        "on-primary-container": "#6c1e02",
                        "on-error": "#ffffff",
                        "surface-tint": "#9d4223",
                        "tertiary": "#3d6751",
                        "primary-container": "#f4845f",
                        "background": "#fdf9f3",
                        "secondary-fixed": "#eaddff",
                        "on-primary": "#ffffff",
                        "on-secondary": "#ffffff",
                        "on-surface-variant": "#56423c"
                    },
                    fontFamily: {
                        "headline": ["Plus Jakarta Sans"],
                        "body": ["Inter"],
                        "label": ["Plus Jakarta Sans"]
                    },
                    borderRadius: {"DEFAULT": "1rem", "lg": "2rem", "xl": "3rem", "full": "9999px"},
                },
            },
        }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
            vertical-align: middle;
        }
        body {
            font-family: 'Inter', sans-serif;
            background-color: #fdf9f3;
            color: #1c1c18;
        }
        .nav-link-active {
            color: #9d4223;
            font-weight: 700;
            position: relative;
        }
        .nav-link-active::after {
            content: '';
            position: absolute;
            bottom: -28px;
            left: 0;
            width: 100%;
            height: 3px;
            background-color: #9d4223;
            border-radius: 99px;
        }
        .dropdown:hover .dropdown-menu {
            display: block;
        }
        /* Custom Scrollbar for side panels */
        .custom-scrollbar::-webkit-scrollbar {
            width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
            background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
            background: rgba(137, 114, 107, 0.2);
            border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: rgba(137, 114, 107, 0.4);
        }
    </style>
</head>
<body class="bg-surface">
<div class="flex flex-col h-screen overflow-hidden">
<!-- TopNavBar -->
<header class="h-20 px-8 flex items-center justify-between border-b border-outline-variant/10 bg-surface z-50">
<div class="flex items-center gap-4 w-1/4">
<div class="w-10 h-10 rounded-lg bg-primary-container flex items-center justify-center text-on-primary">
<span class="material-symbols-outlined">description</span>
</div>
<h1 class="font-headline text-xl font-extrabold tracking-tight">Tactile</h1>
</div>
<!-- Center Navigation -->
<nav class="flex items-center gap-8">
<a class="text-sm font-label font-medium text-on-surface-variant hover:text-primary transition-colors" href="#">Dashboard</a>
<a class="text-sm font-label font-medium text-on-surface-variant hover:text-primary transition-colors" href="#">Resumes</a>
<a class="text-sm font-label font-medium text-on-surface-variant hover:text-primary transition-colors" href="#">JD Analyzer</a>
<a class="text-sm font-label nav-link-active" href="#">ATS Scorer</a>
</nav>
<!-- Right Controls -->
<div class="flex items-center justify-end gap-6 w-1/4">
<div class="flex items-center gap-2">
<button class="px-5 py-2 rounded-full bg-surface-container-highest text-on-surface-variant font-label font-bold text-sm hover:bg-surface-container-high transition-colors">ATS Score</button>
<button class="px-5 py-2 rounded-full bg-primary text-on-primary font-label font-bold text-sm shadow-sm hover:shadow-md transition-all">Download</button>
</div>
<div class="h-8 w-[1px] bg-outline-variant/30"></div>
<!-- User Avatar with Dropdown -->
<div class="relative dropdown group">
<button class="flex items-center gap-1 hover:opacity-80 transition-opacity">
<div class="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container overflow-hidden">
<span class="material-symbols-outlined">person</span>
</div>
<span class="material-symbols-outlined text-on-surface-variant">expand_more</span>
</button>
<!-- Dropdown Menu -->
<div class="dropdown-menu hidden absolute right-0 top-full mt-2 w-48 bg-surface-container-lowest border border-outline-variant/20 rounded-xl shadow-xl overflow-hidden py-2 animate-in fade-in slide-in-from-top-2 duration-200">
<a class="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-on-surface hover:bg-surface-container transition-colors" href="#">
<span class="material-symbols-outlined text-sm">account_circle</span>
                            My Profile
                        </a>
<div class="h-[1px] bg-outline-variant/10 my-1 mx-2"></div>
<a class="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-error hover:bg-error-container/10 transition-colors" href="#">
<span class="material-symbols-outlined text-sm">logout</span>
                            Logout
                        </a>
</div>
</div>
</div>
</header>
<!-- Workspace Layout -->
<div class="flex-1 flex overflow-hidden p-6 gap-6">
<!-- Left Pane: ATS Input & Controls (Resume Selector) -->
<section class="w-[400px] flex flex-col gap-6 overflow-y-auto custom-scrollbar pr-2">
<div class="bg-surface-container-low rounded-lg p-8 flex flex-col gap-8 shadow-sm">
<header>
<span class="text-[10px] font-label font-bold uppercase tracking-widest text-primary mb-2 block">Analyzer</span>
<h2 class="font-headline text-3xl font-extrabold text-on-surface leading-none">ATS Input &amp; Controls</h2>
</header>
<!-- Select Resume -->
<div class="flex flex-col gap-4">
<label class="text-xs font-label font-bold text-on-surface-variant uppercase">Select Resume</label>
<div class="bg-surface-container-highest rounded-xl p-4 flex items-center justify-between cursor-pointer border-2 border-transparent hover:border-primary-fixed transition-all">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-lg bg-surface-container-lowest flex items-center justify-center">
<span class="material-symbols-outlined text-primary">description</span>
</div>
<div>
<p class="text-sm font-bold text-on-surface">Senior_UX_Designer.pdf</p>
<p class="text-[10px] text-on-surface-variant">Modified 2 hours ago</p>
</div>
</div>
<span class="material-symbols-outlined text-on-surface-variant">expand_more</span>
</div>
</div>
<!-- Checklist -->
<div class="flex flex-col gap-4">
<label class="text-xs font-label font-bold text-on-surface-variant uppercase">ATS Formatting Rules</label>
<div class="flex flex-col gap-3">
<div class="flex items-center gap-4 p-4 rounded-xl bg-surface-container-lowest shadow-sm">
<div class="w-6 h-6 rounded-full bg-tertiary-fixed flex items-center justify-center">
<span class="material-symbols-outlined text-on-tertiary-fixed text-sm" style="font-variation-settings: 'FILL' 1;">check</span>
</div>
<span class="text-sm font-medium text-on-surface">No tables used</span>
</div>
<div class="flex items-center gap-4 p-4 rounded-xl bg-surface-container-lowest shadow-sm">
<div class="w-6 h-6 rounded-full bg-tertiary-fixed flex items-center justify-center">
<span class="material-symbols-outlined text-on-tertiary-fixed text-sm" style="font-variation-settings: 'FILL' 1;">check</span>
</div>
<span class="text-sm font-medium text-on-surface">Standard fonts only</span>
</div>
<div class="flex items-center gap-4 p-4 rounded-xl bg-surface-container-lowest shadow-sm">
<div class="w-6 h-6 rounded-full bg-error-container flex items-center justify-center">
<span class="material-symbols-outlined text-on-error-container text-sm">close</span>
</div>
<span class="text-sm font-medium text-on-surface">Contains images/icons</span>
</div>
<div class="flex items-center gap-4 p-4 rounded-xl bg-surface-container-lowest shadow-sm">
<div class="w-6 h-6 rounded-full bg-surface-container flex items-center justify-center">
<div class="w-2 h-2 rounded-full bg-outline"></div>
</div>
<span class="text-sm font-medium text-on-surface-variant">Single column layout</span>
</div>
</div>
</div>
<button class="w-full py-4 rounded-xl bg-primary text-on-primary font-headline font-extrabold text-lg flex items-center justify-center gap-2 shadow-lg hover:shadow-xl active:scale-95 transition-all">
<span class="material-symbols-outlined">analytics</span>
                        Run ATS Scan
                    </button>
</div>
<!-- App Mascot Tip -->
<div class="mt-auto p-6 bg-secondary-fixed rounded-lg relative overflow-hidden">
<div class="relative z-10">
<p class="text-xs font-bold text-on-secondary-fixed mb-1 uppercase">Pro Tip</p>
<p class="text-sm text-on-secondary-fixed-variant leading-relaxed">Mochii says: Removing profile pictures increases readability by 14%!</p>
</div>
<div class="absolute -right-4 -bottom-4 w-24 h-24 bg-secondary-container/50 rounded-full blur-2xl"></div>
<!-- Mascot Face -->
<div class="absolute right-4 bottom-2 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md">
<div class="w-8 h-8 bg-[#deccfd] rounded-full flex items-center justify-center relative">
<div class="absolute w-1 h-1 bg-[#21143a] rounded-full left-2 top-3"></div>
<div class="absolute w-1 h-1 bg-[#21143a] rounded-full right-2 top-3"></div>
<div class="w-2 h-[2px] bg-[#21143a] mt-2 rounded-full"></div>
</div>
</div>
</div>
</section>
<!-- Right Pane: The Full ATS Score Report -->
<section class="flex-1 bg-surface-container-low rounded-lg p-10 flex flex-col gap-10 overflow-y-auto custom-scrollbar">
<div class="flex items-start justify-between">
<div>
<span class="text-[10px] font-label font-bold uppercase tracking-widest text-secondary mb-2 block">Summary Report</span>
<h2 class="font-headline text-4xl font-extrabold text-on-surface">ATS Score Report</h2>
</div>
<div class="relative w-32 h-32 flex items-center justify-center">
<svg class="w-full h-full -rotate-90">
<circle class="text-surface-container-highest" cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" stroke-width="8"></circle>
<circle class="text-primary" cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" stroke-dasharray="364" stroke-dashoffset="80" stroke-linecap="round" stroke-width="8"></circle>
</svg>
<div class="absolute flex flex-col items-center">
<span class="text-3xl font-headline font-extrabold text-on-surface">78%</span>
<span class="text-[10px] font-bold text-on-surface-variant uppercase">Good</span>
</div>
</div>
</div>
<!-- Category Breakdown Bento -->
<div class="grid grid-cols-4 gap-4">
<div class="p-6 bg-surface-container-lowest rounded-lg border-b-4 border-tertiary shadow-sm">
<p class="text-[10px] font-bold text-on-surface-variant uppercase mb-1">Formatting</p>
<p class="text-2xl font-headline font-extrabold text-on-surface">92/100</p>
</div>
<div class="p-6 bg-surface-container-lowest rounded-lg border-b-4 border-primary shadow-sm">
<p class="text-[10px] font-bold text-on-surface-variant uppercase mb-1">Keywords</p>
<p class="text-2xl font-headline font-extrabold text-on-surface">64/100</p>
</div>
<div class="p-6 bg-surface-container-lowest rounded-lg border-b-4 border-secondary shadow-sm">
<p class="text-[10px] font-bold text-on-surface-variant uppercase mb-1">Structure</p>
<p class="text-2xl font-headline font-extrabold text-on-surface">88/100</p>
</div>
<div class="p-6 bg-surface-container-lowest rounded-lg border-b-4 border-primary-container shadow-sm">
<p class="text-[10px] font-bold text-on-surface-variant uppercase mb-1">Readability</p>
<p class="text-2xl font-headline font-extrabold text-on-surface">71/100</p>
</div>
</div>
<!-- Issues List -->
<div class="flex flex-col gap-4">
<h3 class="font-headline text-xl font-bold text-on-surface">What to Fix</h3>
<div class="flex flex-col gap-3">
<div class="flex items-center gap-4 p-5 rounded-2xl bg-surface-container-lowest border-l-8 border-error">
<div class="w-10 h-10 rounded-full bg-error-container flex items-center justify-center text-error">
<span class="material-symbols-outlined">warning</span>
</div>
<div class="flex-1">
<p class="font-bold text-on-surface">Keyword Gap: Senior UX Leadership</p>
<p class="text-xs text-on-surface-variant">Critical keyword missing from your profile summary.</p>
</div>
<span class="px-3 py-1 rounded-full bg-error-container text-on-error-container text-[10px] font-bold uppercase">Critical</span>
</div>
<div class="flex items-center gap-4 p-5 rounded-2xl bg-surface-container-lowest border-l-8 border-primary-container">
<div class="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-primary">
<span class="material-symbols-outlined">error</span>
</div>
<div class="flex-1">
<p class="font-bold text-on-surface">Avoid Chart Graphics</p>
<p class="text-xs text-on-surface-variant">The 'Skills' bar charts cannot be read by legacy ATS software.</p>
</div>
<span class="px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-[10px] font-bold uppercase">Moderate</span>
</div>
<div class="flex items-center gap-4 p-5 rounded-2xl bg-surface-container-lowest border-l-8 border-secondary-fixed">
<div class="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center text-secondary">
<span class="material-symbols-outlined">info</span>
</div>
<div class="flex-1">
<p class="font-bold text-on-surface">Contact Links Formatting</p>
<p class="text-xs text-on-surface-variant">Use standard hyperlink formatting for your LinkedIn profile.</p>
</div>
<span class="px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant text-[10px] font-bold uppercase">Low</span>
</div>
</div>
</div>
<!-- Footer Action -->
<div class="mt-auto pt-10">
<button class="w-full py-5 rounded-full bg-secondary text-on-secondary font-headline font-bold text-lg flex items-center justify-center gap-3 shadow-lg hover:shadow-xl hover:bg-secondary/90 transition-all">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">auto_awesome</span>
                        Generate Suggestions
                    </button>
</div>
</section>
</div>
</div>
<!-- Floating Mascot Hint -->
<div class="fixed bottom-12 right-12 flex flex-col items-center gap-4 z-50">
<div class="bg-surface-container-lowest p-4 rounded-2xl shadow-xl border border-outline-variant/20 relative">
<p class="text-xs font-medium text-on-surface italic">"Need help rewriting that summary?"</p>
<div class="absolute -bottom-2 right-8 w-4 h-4 bg-surface-container-lowest rotate-45 border-b border-r border-outline-variant/20"></div>
</div>
<div class="w-20 h-20 bg-primary-fixed rounded-full flex items-center justify-center shadow-lg group cursor-pointer hover:scale-110 transition-transform">
<div class="w-14 h-14 bg-white rounded-full flex items-center justify-center relative overflow-hidden">
<div class="absolute w-1.5 h-1.5 bg-[#1c1c18] rounded-full left-4 top-6"></div>
<div class="absolute w-1.5 h-1.5 bg-[#1c1c18] rounded-full right-4 top-6"></div>
<div class="w-4 h-1.5 border-b-2 border-[#1c1c18] rounded-full mt-4"></div>
<div class="absolute top-1 left-2 w-3 h-3 bg-primary-fixed-dim rounded-full blur-[1px] opacity-60"></div>
<div class="absolute top-1 right-2 w-3 h-3 bg-primary-fixed-dim rounded-full blur-[1px] opacity-60"></div>
</div>
</div>
</div>
</body></html>
```

## File: stitch_meowfolio_landing_page/chapter_1_first_impressions.html
```html
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;family=Inter:wght@400;500;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              "on-tertiary-container": "#17412d",
              "surface-dim": "#dddad4",
              "outline": "#89726b",
              "on-error-container": "#93000a",
              "on-tertiary-fixed": "#002113",
              "secondary-container": "#deccfd",
              "on-secondary": "#ffffff",
              "tertiary-container": "#81ad94",
              "surface-tint": "#9d4223",
              "surface-container-low": "#f7f3ed",
              "primary": "#9d4223",
              "surface-container": "#f1ede7",
              "on-background": "#1c1c18",
              "secondary-fixed-dim": "#d0bfef",
              "on-primary-fixed-variant": "#7e2b0d",
              "on-surface-variant": "#56423c",
              "tertiary-fixed": "#bfedd1",
              "on-primary": "#ffffff",
              "on-surface": "#1c1c18",
              "surface": "#fdf9f3",
              "on-tertiary": "#ffffff",
              "on-primary-fixed": "#390b00",
              "secondary-fixed": "#eaddff",
              "primary-container": "#f4845f",
              "on-secondary-fixed": "#21143a",
              "surface-container-high": "#ebe8e2",
              "tertiary-fixed-dim": "#a4d1b6",
              "surface-variant": "#e6e2dc",
              "on-tertiary-fixed-variant": "#254f3a",
              "surface-bright": "#fdf9f3",
              "inverse-surface": "#31302d",
              "background": "#fdf9f3",
              "error-container": "#ffdad6",
              "tertiary": "#3d6751",
              "error": "#ba1a1a",
              "primary-fixed-dim": "#ffb59d",
              "on-primary-container": "#6c1e02",
              "on-error": "#ffffff",
              "on-secondary-fixed-variant": "#4d4068",
              "secondary": "#655781",
              "outline-variant": "#dcc1b8",
              "inverse-on-surface": "#f4f0ea",
              "surface-container-lowest": "#ffffff",
              "surface-container-highest": "#e6e2dc",
              "inverse-primary": "#ffb59d",
              "on-secondary-container": "#62547e",
              "primary-fixed": "#ffdbd0"
            },
            fontFamily: {
              "headline": ["Plus Jakarta Sans"],
              "body": ["Inter"],
              "label": ["Plus Jakarta Sans"]
            },
            borderRadius: {"DEFAULT": "1rem", "lg": "2rem", "xl": "3rem", "full": "9999px"},
          },
        },
      }
    </script>
<style>
        body { font-family: 'Inter', sans-serif; background-color: #fdf9f3; }
        .font-headline { font-family: 'Plus Jakarta Sans', sans-serif; }
        .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }
        .progress-bar-fill { width: 35%; transition: width 0.3s ease; }
        .tactile-card { box-shadow: 0px 12px 32px rgba(28, 28, 24, 0.04); }
        .mochii-gradient { background: linear-gradient(135deg, #9d4223 0%, #f4845f 100%); }
    </style>
</head>
<body class="text-on-surface">
<!-- Top Navigation Bar -->
<nav class="sticky top-0 z-50 bg-surface-container-highest border-b border-outline-variant/20 px-6 py-4">
<div class="max-w-7xl mx-auto flex items-center justify-between">
<div class="flex items-center gap-8">
<span class="font-headline text-2xl font-extrabold text-primary tracking-tight">MeowFolio</span>
<div class="hidden md:flex items-center gap-6">
<a class="font-label text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors" href="#">Home</a>
<a class="font-label text-sm font-semibold text-primary transition-colors" href="#">Learn</a>
<a class="font-label text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors" href="#">FAQ</a>
<a class="font-label text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors" href="#">About</a>
</div>
</div>
<div class="flex items-center gap-4">
<button class="px-6 py-2 font-label text-sm font-bold text-on-surface hover:text-primary transition-all">Login</button>
<button class="px-6 py-2 bg-primary text-on-primary font-label text-sm font-bold rounded-full tactile-card hover:scale-105 active:scale-95 transition-all">Get Started</button>
</div>
</div>
</nav>
<!-- Reading Progress Bar -->
<div class="fixed top-[73px] left-0 w-full h-1.5 bg-surface-container z-40">
<div class="h-full mochii-gradient progress-bar-fill"></div>
</div>
<main class="max-w-4xl mx-auto px-6 pt-16 pb-32">
<!-- Breadcrumbs -->
<nav class="flex items-center gap-2 mb-8">
<span class="font-label text-xs uppercase tracking-widest text-on-surface-variant/60">Learn with Mochii</span>
<span class="material-symbols-outlined text-sm text-outline-variant">chevron_right</span>
<span class="font-label text-xs uppercase tracking-widest text-primary font-bold">Chapter 1</span>
</nav>
<!-- Hero Header -->
<header class="mb-24">
<div class="inline-flex items-center px-4 py-1.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label text-xs font-bold mb-6">
                5 MIN READ
            </div>
<h1 class="font-headline text-5xl md:text-7xl font-extrabold tracking-tight text-on-surface mb-8 leading-[1.1]">
                First Impressions: <span class="text-primary">The 6-Second Rule</span>
</h1>
<p class="text-xl md:text-2xl text-on-surface-variant font-body leading-relaxed max-w-2xl">
                Before a human ever reads your experience, they've already decided if they like you. Let's master the subconscious art of the resume scan.
            </p>
</header>
<!-- Storytelling Block 1: The Why -->
<section class="mb-24 flex flex-col md:flex-row items-start gap-12">
<div class="flex-1 order-2 md:order-1">
<h2 class="font-headline text-3xl font-bold mb-6">Recruiters are Speed-Daters</h2>
<div class="space-y-6 text-lg text-on-surface-variant leading-relaxed">
<p>Think of your resume as a billboard on a highway. Recruiters spend an average of <strong>six seconds</strong> looking at a resume before deciding "Yes" or "No".</p>
<p>They aren't looking for every detail yet; they are looking for visual anchors. If their eyes have to work too hard to find your name, your current role, or your skills, they've already moved on to the next candidate.</p>
</div>
</div>
<div class="w-full md:w-72 order-1 md:order-2">
<div class="bg-surface-container-low rounded-xl p-6 tactile-card relative overflow-hidden group">
<div class="absolute -top-4 -right-4 w-24 h-24 bg-primary-fixed/30 rounded-full blur-2xl group-hover:bg-primary-fixed/50 transition-all"></div>
<img alt="Abstract representation of speed and motion" class="w-full aspect-square object-cover rounded-lg mb-4" data-alt="Blurred eye tracking movements on a digital interface" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdhxnp2hu0m6uAeqTdAIKE2W2nm07GCO32a_DLL8MX5VkZnkULr_2sUQjETzd8SYjpbVnTnaTx7NPGgvvsiNdwtHuUL8X2Pj_kPmmyBI9X0rJ5s2VUgzgS6684S2Fq1w03IJDgf_m8DCEI-7BTBBnVTbXfUiih_vV2Ebe4NQll0fiVg1lt3cE_ueaZU77hhuHBeRCZeYYQqakYtUAXsS1z_n-rZ4_5FCHKHSEqNE0BPQU70opxEkreDpprwgugEQkLCJ0lqZUqfyWq"/>
<p class="font-label text-xs text-on-surface-variant italic">Source: Eye-tracking study by Ladders (2023)</p>
</div>
</div>
</section>
<!-- Mochii Tip Callout (Zigzag Left) -->
<div class="mb-24 -mx-4 md:-mx-12">
<div class="bg-primary-container/10 border-l-8 border-primary rounded-r-3xl p-8 flex items-start gap-6">
<div class="w-16 h-16 rounded-full bg-primary-container flex-shrink-0 flex items-center justify-center text-on-primary-container">
<span class="material-symbols-outlined text-3xl">lightbulb</span>
</div>
<div>
<h4 class="font-headline text-xl font-extrabold text-on-primary-container mb-2">Mochii's Pro Tip</h4>
<p class="text-on-primary-container/80 text-lg leading-relaxed italic">
                        "If you can't tell what you do from 3 feet away in 6 seconds, your layout is too busy! White space is your best friend, not your enemy."
                    </p>
</div>
</div>
</div>
<!-- Section: The Header -->
<section class="mb-24 flex flex-col md:flex-row items-start gap-12">
<div class="w-full md:w-80">
<div class="aspect-[3/4] bg-surface-container-highest rounded-2xl p-4 tactile-card border border-outline-variant/10">
<div class="w-full h-12 bg-primary/20 rounded-md mb-4 flex items-center px-4">
<div class="w-1/2 h-2 bg-primary/30 rounded"></div>
</div>
<div class="space-y-3">
<div class="w-full h-32 bg-surface-container-lowest rounded-md"></div>
<div class="w-2/3 h-4 bg-surface-variant rounded"></div>
<div class="w-full h-4 bg-surface-variant rounded"></div>
</div>
</div>
<p class="mt-4 font-label text-xs text-center text-on-surface-variant">The "F-Pattern" of reading resumes</p>
</div>
<div class="flex-1">
<h2 class="font-headline text-3xl font-bold mb-6">Make Your Header Sing</h2>
<div class="space-y-6 text-lg text-on-surface-variant leading-relaxed">
<p>Your header is the "Prime Real Estate". It should contain:</p>
<ul class="space-y-4">
<li class="flex items-center gap-3">
<span class="material-symbols-outlined text-tertiary">check_circle</span>
<span><strong>Visual Hierarchy:</strong> Your name should be the largest text on the page.</span>
</li>
<li class="flex items-center gap-3">
<span class="material-symbols-outlined text-tertiary">check_circle</span>
<span><strong>Target Job Title:</strong> Tell them who you are before they read the rest.</span>
</li>
<li class="flex items-center gap-3">
<span class="material-symbols-outlined text-tertiary">check_circle</span>
<span><strong>Clickable Links:</strong> LinkedIn and Portfolio are non-negotiable.</span>
</li>
</ul>
</div>
</div>
</section>
<!-- Interactive Challenge Block -->
<section class="mb-24">
<div class="bg-secondary-container text-on-secondary-container rounded-3xl p-10 tactile-card relative overflow-hidden">
<div class="relative z-10">
<div class="flex items-center gap-4 mb-6">
<div class="bg-secondary text-on-secondary px-4 py-1 rounded-full font-label text-xs font-bold">THE MOCHII CHALLENGE</div>
<div class="h-px flex-1 bg-on-secondary-container/20"></div>
</div>
<h3 class="font-headline text-4xl font-extrabold mb-6 leading-tight">The 6-Second Audit</h3>
<p class="text-xl mb-8 opacity-90">Open your current resume, set a timer for 6 seconds, and look away. Now, look at it until the timer rings. Can you answer these 3 questions?</p>
<div class="grid md:grid-cols-3 gap-6 mb-10">
<div class="bg-surface-container-lowest/40 backdrop-blur-md p-6 rounded-2xl border border-white/20">
<span class="text-3xl font-headline font-black text-secondary mb-2 block">01.</span>
<p class="font-semibold">What is your primary job title?</p>
</div>
<div class="bg-surface-container-lowest/40 backdrop-blur-md p-6 rounded-2xl border border-white/20">
<span class="text-3xl font-headline font-black text-secondary mb-2 block">02.</span>
<p class="font-semibold">How many years of experience?</p>
</div>
<div class="bg-surface-container-lowest/40 backdrop-blur-md p-6 rounded-2xl border border-white/20">
<span class="text-3xl font-headline font-black text-secondary mb-2 block">03.</span>
<p class="font-semibold">What's your top skill?</p>
</div>
</div>
<button class="bg-secondary text-on-secondary px-8 py-4 rounded-full font-label text-lg font-bold tactile-card hover:scale-105 active:scale-95 transition-all flex items-center gap-2">
                        I've completed the audit
                        <span class="material-symbols-outlined">celebration</span>
</button>
</div>
<!-- Decorative element -->
<div class="absolute -bottom-20 -right-20 w-80 h-80 bg-primary-container/20 rounded-full blur-3xl"></div>
</div>
</section>
<!-- Storytelling End: Next Chapter -->
<div class="flex flex-col items-center text-center py-16 border-t border-outline-variant/30">
<div class="w-24 h-24 bg-surface-container rounded-full flex items-center justify-center mb-8">
<span class="material-symbols-outlined text-4xl text-primary">auto_stories</span>
</div>
<h4 class="font-headline text-2xl font-bold mb-4">You've mastered the First Impression!</h4>
<p class="text-on-surface-variant max-w-md mb-10 text-lg">In the next chapter, we'll dive into "The Power Verb Injection" to make your bullet points pop.</p>
<a class="inline-flex items-center gap-3 bg-surface-container-highest text-on-surface-variant px-10 py-5 rounded-full font-label font-extrabold hover:bg-primary hover:text-on-primary transition-all" href="#">
                Continue to Chapter 2
                <span class="material-symbols-outlined">arrow_forward</span>
</a>
</div>
</main>
<!-- Footer Component -->
<footer class="bg-surface-container-low border-t border-outline-variant/10 pt-20 pb-12 px-6">
<div class="max-w-7xl mx-auto">
<div class="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
<div>
<h5 class="font-headline text-2xl font-extrabold text-primary mb-6">MeowFolio</h5>
<p class="text-on-surface-variant max-w-xs leading-relaxed">Leveling up the next generation of digital creators, one resume at a time.</p>
</div>
<div class="grid grid-cols-2 md:grid-cols-3 gap-12">
<div class="flex flex-col gap-4">
<span class="font-label text-xs font-black uppercase tracking-tighter text-outline">Platform</span>
<a class="text-sm font-medium hover:text-primary" href="#">Home</a>
<a class="text-sm font-medium hover:text-primary" href="#">Learn</a>
<a class="text-sm font-medium hover:text-primary" href="#">FAQ</a>
</div>
<div class="flex flex-col gap-4">
<span class="font-label text-xs font-black uppercase tracking-tighter text-outline">Company</span>
<a class="text-sm font-medium hover:text-primary" href="#">About</a>
<a class="text-sm font-medium hover:text-primary" href="#">Contact</a>
<a class="text-sm font-medium hover:text-primary" href="#">Privacy</a>
</div>
<div class="flex flex-col gap-4">
<span class="font-label text-xs font-black uppercase tracking-tighter text-outline">Legal</span>
<a class="text-sm font-medium hover:text-primary" href="#">Terms</a>
<a class="text-sm font-medium hover:text-primary" href="#">Cookies</a>
</div>
</div>
</div>
<div class="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-outline-variant/10 gap-6">
<p class="font-label text-xs text-on-surface-variant/60">© 2024 MeowFolio Learning Platform. All rights reserved.</p>
<div class="flex gap-6">
<span class="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-primary transition-colors">language</span>
<span class="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-primary transition-colors">diversity_3</span>
<span class="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-primary transition-colors">shield</span>
</div>
</div>
</div>
</footer>
</body></html>
```

## File: stitch_meowfolio_landing_page/chapter_2_the_latex_advantage.html
```html
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;family=Inter:wght@300;400;500;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              "on-tertiary-container": "#17412d",
              "surface-dim": "#dddad4",
              "outline": "#89726b",
              "on-error-container": "#93000a",
              "on-tertiary-fixed": "#002113",
              "secondary-container": "#deccfd",
              "on-secondary": "#ffffff",
              "tertiary-container": "#81ad94",
              "surface-tint": "#9d4223",
              "surface-container-low": "#f7f3ed",
              "primary": "#9d4223",
              "surface-container": "#f1ede7",
              "on-background": "#1c1c18",
              "secondary-fixed-dim": "#d0bfef",
              "on-primary-fixed-variant": "#7e2b0d",
              "on-surface-variant": "#56423c",
              "tertiary-fixed": "#bfedd1",
              "on-primary": "#ffffff",
              "on-surface": "#1c1c18",
              "surface": "#fdf9f3",
              "on-tertiary": "#ffffff",
              "on-primary-fixed": "#390b00",
              "secondary-fixed": "#eaddff",
              "primary-container": "#f4845f",
              "on-secondary-fixed": "#21143a",
              "surface-container-high": "#ebe8e2",
              "tertiary-fixed-dim": "#a4d1b6",
              "surface-variant": "#e6e2dc",
              "on-tertiary-fixed-variant": "#254f3a",
              "surface-bright": "#fdf9f3",
              "inverse-surface": "#31302d",
              "background": "#fdf9f3",
              "error-container": "#ffdad6",
              "tertiary": "#3d6751",
              "error": "#ba1a1a",
              "primary-fixed-dim": "#ffb59d",
              "on-primary-container": "#6c1e02",
              "on-error": "#ffffff",
              "on-secondary-fixed-variant": "#4d4068",
              "secondary": "#655781",
              "outline-variant": "#dcc1b8",
              "inverse-on-surface": "#f4f0ea",
              "surface-container-lowest": "#ffffff",
              "surface-container-highest": "#e6e2dc",
              "inverse-primary": "#ffb59d",
              "on-secondary-container": "#62547e",
              "primary-fixed": "#ffdbd0"
            },
            fontFamily: {
              "headline": ["Plus Jakarta Sans"],
              "body": ["Inter"],
              "label": ["Plus Jakarta Sans"]
            },
            borderRadius: {"DEFAULT": "1rem", "lg": "2rem", "xl": "3rem", "full": "9999px"},
          },
        },
      }
    </script>
<style>
      body { font-family: 'Inter', sans-serif; }
      .font-headline { font-family: 'Plus Jakarta Sans', sans-serif; }
      .material-symbols-outlined {
        font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
      }
      .reading-progress {
        width: 35%;
      }
      .glass-card {
        background: rgba(230, 226, 220, 0.6);
        backdrop-filter: blur(20px);
      }
    </style>
</head>
<body class="bg-surface text-on-surface antialiased">
<!-- Top Navigation Bar -->
<nav class="sticky top-0 z-50 bg-surface-container-highest/80 backdrop-blur-md px-6 py-4 border-b border-outline-variant/20">
<div class="max-w-7xl mx-auto flex items-center justify-between">
<div class="flex items-center gap-8">
<span class="text-2xl font-headline font-extrabold text-primary tracking-tight">MeowFolio</span>
<div class="hidden md:flex gap-6">
<a class="font-label text-sm font-semibold hover:text-primary transition-colors" href="#">Home</a>
<a class="font-label text-sm font-semibold text-primary transition-colors" href="#">Learn</a>
<a class="font-label text-sm font-semibold hover:text-primary transition-colors" href="#">FAQ</a>
<a class="font-label text-sm font-semibold hover:text-primary transition-colors" href="#">About</a>
</div>
</div>
<div class="flex items-center gap-4">
<button class="px-6 py-2.5 font-label text-sm font-bold text-on-surface-variant hover:bg-surface-container-high transition-all rounded-full">Login</button>
<button class="px-6 py-2.5 font-label text-sm font-bold bg-primary text-on-primary rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all">Get Started</button>
</div>
</div>
<!-- Progress Bar -->
<div class="absolute bottom-0 left-0 w-full h-1 bg-surface-variant">
<div class="h-full bg-primary-container reading-progress"></div>
</div>
</nav>
<!-- Content Area -->
<main class="max-w-4xl mx-auto px-6 py-12">
<!-- Breadcrumbs -->
<nav class="flex items-center gap-2 mb-8 text-on-surface-variant/70">
<span class="font-label text-xs uppercase tracking-widest font-bold">Learn with Mochii</span>
<span class="material-symbols-outlined text-sm">chevron_right</span>
<span class="font-label text-xs uppercase tracking-widest font-bold text-primary">Chapter 2</span>
</nav>
<!-- Hero Section -->
<section class="mb-24">
<div class="flex flex-col md:flex-row gap-12 items-end justify-between mb-8">
<div class="max-w-2xl">
<span class="inline-block px-4 py-1.5 bg-tertiary-fixed text-on-tertiary-fixed font-label text-xs font-bold rounded-full mb-6">ESSENTIAL SKILLS</span>
<h1 class="text-5xl md:text-6xl font-headline font-extrabold tracking-tight leading-tight mb-6">
                        The LaTeX Advantage: <span class="text-primary-container">Why it Beats MS Word</span>
</h1>
</div>
<div class="hidden md:block">
<div class="w-32 h-32 bg-primary-fixed rounded-full flex items-center justify-center p-4 relative overflow-hidden group">
<div class="absolute inset-0 bg-gradient-to-tr from-primary to-primary-container opacity-10 group-hover:opacity-20 transition-opacity"></div>
<span class="material-symbols-outlined text-5xl text-on-primary-fixed-variant">description</span>
</div>
</div>
</div>
<p class="text-xl text-on-surface-variant leading-relaxed font-body font-light">
                Creating a resume isn't just about writing down your history; it's about engineering a document that survives the "AI Screening" and looks stunning to human eyes.
            </p>
</section>
<!-- Mochii Intro Block -->
<div class="bg-secondary-fixed p-8 rounded-xl mb-24 relative overflow-hidden">
<div class="absolute -right-8 -bottom-8 opacity-10">
<span class="material-symbols-outlined text-9xl">pets</span>
</div>
<div class="flex flex-col md:flex-row gap-8 items-center relative z-10">
<div class="w-24 h-24 rounded-full bg-surface-container-lowest flex-shrink-0 flex items-center justify-center border-4 border-white shadow-xl">
<span class="material-symbols-outlined text-4xl text-secondary">sentiment_satisfied</span>
</div>
<div>
<h4 class="font-headline font-bold text-lg text-on-secondary-fixed mb-2">Mochii says...</h4>
<p class="font-body text-on-secondary-fixed-variant italic">"Meow! Did you know that some font kerning in Word can confuse a resume scanner? LaTeX is like a secret code that makes your professional life purr-fectly organized!"</p>
</div>
</div>
</div>
<!-- Comparison Section (ZigZag) -->
<section class="space-y-32">
<!-- Point 1: ATS Compatibility -->
<div class="flex flex-col md:flex-row gap-12 items-center">
<div class="flex-1 order-2 md:order-1">
<h2 class="text-3xl font-headline font-bold mb-6 flex items-center gap-3">
<span class="w-10 h-10 rounded-full bg-tertiary text-on-tertiary flex items-center justify-center text-base">01</span>
                        ATS Compatibility
                    </h2>
<p class="text-on-surface-variant leading-relaxed mb-6 font-body">
                        Applicant Tracking Systems (ATS) can struggle with the hidden XML markers in Microsoft Word documents. LaTeX produces "clean" PDFs where text is stored as pure data, ensuring recruiters' software parses every single one of your skills correctly.
                    </p>
<div class="p-6 bg-surface-container-low rounded-lg border-l-4 border-tertiary">
<p class="text-sm font-semibold text-tertiary uppercase tracking-widest mb-1">PRO TIP</p>
<p class="text-sm text-on-surface">Standard Word columns often break reading order for bots. LaTeX handles layout through logical blocks, keeping your story linear for AI.</p>
</div>
</div>
<div class="flex-1 order-1 md:order-2 bg-surface-container-high aspect-square rounded-lg flex items-center justify-center relative overflow-hidden">
<div class="absolute inset-4 bg-white rounded-lg shadow-sm p-6 flex flex-col gap-4">
<div class="h-4 bg-surface-container w-3/4 rounded-full"></div>
<div class="h-4 bg-surface-container w-1/2 rounded-full"></div>
<div class="h-4 bg-surface-container w-5/6 rounded-full"></div>
<div class="mt-4 p-3 bg-tertiary-fixed rounded-md text-on-tertiary-fixed text-xs font-bold flex items-center gap-2">
<span class="material-symbols-outlined text-sm" style="font-variation-settings: 'FILL' 1;">check_circle</span>
                            100% PARSING SUCCESS
                        </div>
</div>
</div>
</div>
<!-- Point 2: Pixel-Perfect Spacing -->
<div class="flex flex-col md:flex-row gap-12 items-center">
<div class="flex-1 bg-surface-container aspect-video rounded-xl relative group">
<div class="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-xl"></div>
<div class="absolute inset-8 border border-outline-variant/30 rounded-lg flex items-center justify-center">
<span class="material-symbols-outlined text-6xl text-outline-variant">straighten</span>
</div>
</div>
<div class="flex-1">
<h2 class="text-3xl font-headline font-bold mb-6 flex items-center gap-3">
<span class="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center text-base">02</span>
                        Micro-Typography
                    </h2>
<p class="text-on-surface-variant leading-relaxed mb-6 font-body">
                        Word uses a "What You See Is What You Get" engine, which often leads to uneven white space when you add more content. LaTeX uses mathematical algorithms for justification, kerning, and ligatures.
                    </p>
<ul class="space-y-4">
<li class="flex items-start gap-3">
<span class="material-symbols-outlined text-primary mt-0.5">done</span>
<span class="text-on-surface font-body font-medium">Mathematical spacing consistency</span>
</li>
<li class="flex items-start gap-3">
<span class="material-symbols-outlined text-primary mt-0.5">done</span>
<span class="text-on-surface font-body font-medium">Automated margin optimization</span>
</li>
</ul>
</div>
</div>
<!-- Point 3: The MeowFolio Engine -->
<div class="p-12 bg-surface-container-lowest rounded-xl shadow-[0_12px_32px_rgba(28,28,24,0.06)] relative overflow-hidden">
<div class="absolute top-0 right-0 p-8">
<span class="material-symbols-outlined text-8xl text-surface-container-highest/50 rotate-12">auto_awesome</span>
</div>
<div class="max-w-xl relative z-10">
<h2 class="text-4xl font-headline font-extrabold mb-6 leading-tight">
                        Why MeowFolio uses the LaTeX Engine
                    </h2>
<p class="text-on-surface-variant leading-relaxed mb-8 font-body">
                        We’ve combined the power of a professional typesetting system with an interface that’s as easy as filling out a form. No code required—just pure, high-end professional output.
                    </p>
<button class="bg-on-background text-surface px-8 py-4 rounded-full font-label font-bold text-sm flex items-center gap-3 hover:bg-primary transition-all group">
                        Try the Editor
                        <span class="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
</button>
</div>
</div>
</section>
<!-- Final Mochii Tip -->
<div class="mt-32 mb-12 flex justify-center">
<div class="glass-card p-8 rounded-lg max-w-lg text-center relative">
<div class="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 bg-white rounded-full p-2 shadow-lg border-2 border-primary-container">
<img alt="Mochii the Cat" class="w-full h-full object-cover rounded-full" data-alt="Cute ginger cat mascot looking friendly" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHgeQG76VU8A3cW_r9coKEllXlhkhDjkn0k74vcMy1Q-KE8EmmK4Y2elpk7bFVE4JK9jZj_6bYAqAkb2XcC18XUhihGXy2SAtqu4pEdh4Rvo3p_Oxid8BN_oYlc4bYL4Gbw8iQNS4zl9Li1M_vvNpXTKHaW1Y4I5dMP679Am8H26x-8ra3PPzFOyv0FaPyyJTqI8EOZ3cj-nkGp0CP2z_N4t6A2RUIrlUtuVSiGDOSVoX3hBVYjnlg1WEwu_iN8Y2x3-S93IGtE61I"/>
</div>
<div class="mt-10">
<h5 class="font-headline font-bold text-on-surface mb-3">Mochii's Final Meow</h5>
<p class="text-on-surface-variant font-body text-sm leading-relaxed">
                        "Your resume is your first handshake. Why use a shaky one from Word when you can have the firm, confident grip of LaTeX? Next chapter: Building your first section!"
                    </p>
</div>
</div>
</div>
<!-- Next Lesson Link -->
<div class="flex justify-between items-center py-12 border-t border-outline-variant/20 mt-12">
<div class="flex flex-col">
<span class="text-xs uppercase tracking-widest text-on-surface-variant/50 font-bold mb-1">Previous</span>
<a class="text-on-surface font-headline font-bold hover:text-primary transition-colors" href="#">The Resume Mythos</a>
</div>
<div class="flex flex-col items-end">
<span class="text-xs uppercase tracking-widest text-on-surface-variant/50 font-bold mb-1">Up Next</span>
<a class="text-primary font-headline font-bold hover:text-primary-container transition-colors flex items-center gap-2" href="#">
                    Sectioning for Impact
                    <span class="material-symbols-outlined">trending_flat</span>
</a>
</div>
</div>
</main>
<!-- Footer -->
<footer class="bg-surface-container-low border-t border-outline-variant/10 py-16">
<div class="max-w-7xl mx-auto px-6">
<div class="flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
<div>
<span class="text-2xl font-headline font-extrabold text-primary mb-6 block">MeowFolio</span>
<p class="text-on-surface-variant max-w-xs text-sm leading-relaxed font-body">
                        Elevating career narratives through beautiful, technically superior resumes.
                    </p>
</div>
<div class="grid grid-cols-2 md:grid-cols-3 gap-12">
<div class="flex flex-col gap-4">
<span class="font-label text-xs font-bold uppercase tracking-widest text-primary">Platform</span>
<a class="text-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Home</a>
<a class="text-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Learn</a>
</div>
<div class="flex flex-col gap-4">
<span class="font-label text-xs font-bold uppercase tracking-widest text-primary">Support</span>
<a class="text-sm text-on-surface-variant hover:text-primary transition-colors" href="#">FAQ</a>
<a class="text-sm text-on-surface-variant hover:text-primary transition-colors" href="#">About</a>
<a class="text-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Contact</a>
</div>
<div class="flex flex-col gap-4">
<span class="font-label text-xs font-bold uppercase tracking-widest text-primary">Legal</span>
<a class="text-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Privacy</a>
<a class="text-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Terms</a>
</div>
</div>
</div>
<div class="pt-8 border-t border-outline-variant/10">
<p class="text-xs text-on-surface-variant/50 font-label">© 2024 MeowFolio Learning Platform. All rights reserved.</p>
</div>
</div>
</footer>
</body></html>
```

## File: stitch_meowfolio_landing_page/chapter_3_the_impact_formula.html
```html
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;family=Inter:wght@400;500;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              "surface-container-lowest": "#ffffff",
              "on-background": "#1c1c18",
              "surface-dim": "#dddad4",
              "on-secondary-fixed": "#21143a",
              "on-primary-container": "#6c1e02",
              "surface-tint": "#9d4223",
              "on-primary": "#ffffff",
              "surface-variant": "#e6e2dc",
              "tertiary-fixed-dim": "#a4d1b6",
              "secondary-fixed-dim": "#d0bfef",
              "outline-variant": "#dcc1b8",
              "error": "#ba1a1a",
              "on-primary-fixed": "#390b00",
              "background": "#fdf9f3",
              "surface-container-highest": "#e6e2dc",
              "on-tertiary-fixed": "#002113",
              "primary-fixed": "#ffdbd0",
              "surface-container-high": "#ebe8e2",
              "inverse-on-surface": "#f4f0ea",
              "on-tertiary-container": "#17412d",
              "surface-container": "#f1ede7",
              "tertiary-container": "#81ad94",
              "surface-bright": "#fdf9f3",
              "secondary-fixed": "#eaddff",
              "on-secondary-fixed-variant": "#4d4068",
              "on-secondary": "#ffffff",
              "outline": "#89726b",
              "on-error-container": "#93000a",
              "on-surface": "#1c1c18",
              "on-error": "#ffffff",
              "tertiary-fixed": "#bfedd1",
              "secondary": "#655781",
              "on-secondary-container": "#62547e",
              "on-tertiary": "#ffffff",
              "inverse-primary": "#ffb59d",
              "primary": "#9d4223",
              "on-tertiary-fixed-variant": "#254f3a",
              "on-primary-fixed-variant": "#7e2b0d",
              "secondary-container": "#deccfd",
              "primary-container": "#f4845f",
              "error-container": "#ffdad6",
              "tertiary": "#3d6751",
              "inverse-surface": "#31302d",
              "surface-container-low": "#f7f3ed",
              "on-surface-variant": "#56423c",
              "surface": "#fdf9f3",
              "primary-fixed-dim": "#ffb59d"
            },
            fontFamily: {
              "headline": ["Plus Jakarta Sans"],
              "body": ["Inter"],
              "label": ["Plus Jakarta Sans"]
            },
            borderRadius: {"DEFAULT": "1rem", "lg": "2rem", "xl": "3rem", "full": "9999px"},
          },
        },
      }
    </script>
<style>
        body { font-family: 'Inter', sans-serif; }
        h1, h2, h3, .font-headline { font-family: 'Plus Jakarta Sans', sans-serif; }
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
            display: inline-block;
            line-height: 1;
            text-transform: none;
            letter-spacing: normal;
            word-wrap: normal;
            white-space: nowrap;
            direction: ltr;
        }
        .glass-card {
            background: rgba(230, 226, 220, 0.6);
            backdrop-filter: blur(20px);
        }
    </style>
</head>
<body class="bg-background text-on-surface min-h-screen pb-32">
<!-- TopAppBar -->
<header class="sticky top-0 z-50 bg-surface/80 backdrop-blur-md px-6 py-4 flex items-center justify-between">
<div class="flex items-center gap-4">
<button class="p-2 hover:bg-surface-container-high rounded-full transition-colors">
<span class="material-symbols-outlined text-on-surface-variant" data-icon="menu">menu</span>
</button>
<h1 class="text-xl font-headline font-bold text-on-surface">Learn with Mochii</h1>
</div>
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-on-surface-variant text-3xl" data-icon="account_circle">account_circle</span>
</div>
</header>
<!-- Breadcrumbs & Progress Area -->
<nav class="max-w-5xl mx-auto px-6 pt-8">
<div class="flex items-center gap-2 mb-6">
<span class="text-label-md text-on-surface-variant flex items-center gap-2">
                Home 
                <span class="material-symbols-outlined text-sm" data-icon="chevron_right">chevron_right</span>
                Curriculum
                <span class="material-symbols-outlined text-sm" data-icon="chevron_right">chevron_right</span>
<span class="font-bold text-primary">The Impact Formula</span>
</span>
</div>
<!-- ProgressBar -->
<div class="bg-surface-container-low p-6 rounded-xl mb-12">
<div class="flex justify-between items-end mb-3">
<div>
<p class="text-xs font-headline font-bold uppercase tracking-wider text-on-surface-variant mb-1">Course Progress</p>
<p class="text-sm text-on-surface font-medium">Chapter 5 of 7</p>
</div>
<p class="text-2xl font-headline font-extrabold text-primary">75%</p>
</div>
<div class="w-full bg-surface-variant h-3 rounded-full overflow-hidden">
<div class="bg-primary h-full rounded-full" style="width: 75%"></div>
</div>
</div>
</nav>
<!-- Main Content Canvas -->
<main class="max-w-5xl mx-auto px-6 space-y-24">
<!-- Hero Section -->
<section class="relative">
<div class="absolute -top-12 -right-12 w-64 h-64 bg-primary-container/20 rounded-full blur-3xl -z-10"></div>
<div class="max-w-2xl">
<span class="inline-block px-4 py-1.5 bg-tertiary-fixed text-on-tertiary-fixed text-xs font-bold rounded-full mb-6 uppercase tracking-widest">Mastery Chapter</span>
<h2 class="text-5xl md:text-6xl font-headline font-extrabold tracking-tight text-on-surface mb-8 leading-[1.1]">The Impact Formula</h2>
<p class="text-lg text-on-surface-variant leading-relaxed">Turn mundane tasks into powerful career wins. We're moving beyond "what you did" to "how you changed the world" (or at least the codebase).</p>
</div>
</section>
<!-- Mochii Story Block (Asymmetric Layout) -->
<section class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
<div class="lg:col-span-5 relative group">
<div class="aspect-square rounded-xl bg-secondary-container overflow-hidden shadow-sm">
<img alt="Coding workspace with soft lighting" class="w-full h-full object-cover mix-blend-multiply opacity-80" data-alt="Cute orange cat coding on a tiny laptop" src="https://lh3.googleusercontent.com/aida-public/AB6AXuASoPQ-9ZI0xPfkjsXxiPDysdq1KcJQw25A22NnFjMny6YzbEEnh55R9CRnLVRSkXIWjZVGXt9Qx2370wWh1oSu5tRrA2ycmv2zXzK2fbm0Uafe6DtM_VlkzWJhXZU9S13Pv2H1bgejv1c4VaVw88En_ujaGIcc6kJvJNY2o6pbpi1DS1zhb5sjuLdslZT5V3hI4Ja1WT4_TvPsYz3F4MLGnHNCna6erC6e8RMJyAIa8yTdb8VfeY48Q0p1kD0pQXxBZo7WsisVmFAX"/>
</div>
<div class="absolute -bottom-6 -right-6 glass-card p-6 rounded-lg max-w-[240px] shadow-xl">
<p class="text-sm italic font-medium text-on-secondary-fixed-variant leading-snug">"My first resume said 'I wrote code'. I didn't get any interviews. Then I discovered the formula..."</p>
<div class="mt-4 flex items-center gap-2">
<div class="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
<span class="material-symbols-outlined text-white text-sm" data-icon="pets">pets</span>
</div>
<span class="text-xs font-headline font-bold">Mochii's Origin</span>
</div>
</div>
</div>
<div class="lg:col-span-7 lg:pl-12">
<h3 class="text-3xl font-headline font-bold mb-6">A Bullet Point's Soul</h3>
<p class="text-on-surface-variant text-lg mb-8 leading-relaxed">
                    Recruiters spend 6 seconds per resume. They aren't looking for a list of chores. They are looking for **Evidence of Value**. Mochii learned that every bullet needs to be a mini-story with a beginning (the action), a middle (the task), and an end (the victory).
                </p>
<div class="flex flex-wrap gap-4">
<div class="px-5 py-3 bg-surface-container-highest rounded-full text-sm font-bold border border-outline-variant/20">#EngineeringExpertise</div>
<div class="px-5 py-3 bg-surface-container-highest rounded-full text-sm font-bold border border-outline-variant/20">#ResumeHacks</div>
</div>
</div>
</section>
<!-- Visual Formula (Bento-style Grid) -->
<section class="space-y-12">
<div class="text-center max-w-xl mx-auto">
<h3 class="text-4xl font-headline font-black mb-4 italic">The Formula</h3>
<p class="text-on-surface-variant">Glue these three pieces together for instant impact.</p>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
<!-- Action Verb -->
<div class="bg-primary-container p-8 rounded-lg flex flex-col justify-between min-h-[280px]">
<div class="w-14 h-14 bg-on-primary-container/10 rounded-full flex items-center justify-center mb-6">
<span class="material-symbols-outlined text-on-primary-container text-3xl" data-icon="bolt">bolt</span>
</div>
<div>
<h4 class="text-2xl font-headline font-extrabold text-on-primary-container mb-2">Action Verb</h4>
<p class="text-on-primary-container/80 text-sm">Start strong. Use words like *Optimized*, *Architected*, or *Orchestrated*.</p>
</div>
</div>
<!-- Task -->
<div class="bg-secondary-container p-8 rounded-lg flex flex-col justify-between min-h-[280px]">
<div class="w-14 h-14 bg-on-secondary-container/10 rounded-full flex items-center justify-center mb-6">
<span class="material-symbols-outlined text-on-secondary-container text-3xl" data-icon="settings">settings</span>
</div>
<div>
<h4 class="text-2xl font-headline font-extrabold text-on-secondary-container mb-2">The Task</h4>
<p class="text-on-secondary-container/80 text-sm">What did you actually build? Be specific about the tech stack and complexity.</p>
</div>
</div>
<!-- Result -->
<div class="bg-tertiary-container p-8 rounded-lg flex flex-col justify-between min-h-[280px]">
<div class="w-14 h-14 bg-on-tertiary-container/10 rounded-full flex items-center justify-center mb-6">
<span class="material-symbols-outlined text-on-tertiary-container text-3xl" data-icon="trending_up">trending_up</span>
</div>
<div>
<h4 class="text-2xl font-headline font-extrabold text-on-tertiary-container mb-2">The Result</h4>
<p class="text-on-tertiary-container/80 text-sm">The ROI. Numbers, percentages, or time saved. Show the "So What?".</p>
</div>
</div>
</div>
</section>
<!-- Before vs After Engineering Cards -->
<section class="space-y-12">
<h3 class="text-3xl font-headline font-bold">Engineering Examples</h3>
<div class="grid grid-cols-1 gap-8">
<!-- Example 1 -->
<div class="group bg-surface-container-low rounded-xl overflow-hidden flex flex-col md:flex-row border border-outline-variant/10">
<div class="flex-1 p-8 bg-surface-container-highest/30">
<div class="flex items-center gap-2 mb-4 text-on-surface-variant opacity-60">
<span class="material-symbols-outlined text-sm" data-icon="close">close</span>
<span class="text-xs font-bold uppercase tracking-widest">The "Mehh" Before</span>
</div>
<p class="text-lg text-on-surface-variant font-medium italic">"Fixed bugs in the checkout flow and added some new features."</p>
</div>
<div class="md:w-16 bg-surface-container flex items-center justify-center py-4 md:py-0">
<span class="material-symbols-outlined text-primary text-3xl" data-icon="arrow_forward">arrow_forward</span>
</div>
<div class="flex-1 p-8 bg-surface-container-lowest shadow-sm">
<div class="flex items-center gap-2 mb-4 text-primary">
<span class="material-symbols-outlined text-sm" data-icon="check_circle" style="font-variation-settings: 'FILL' 1;">check_circle</span>
<span class="text-xs font-bold uppercase tracking-widest">The Impact After</span>
</div>
<p class="text-lg text-on-surface font-bold leading-relaxed">
<span class="text-primary">Optimized</span> the React checkout pipeline by <span class="text-secondary">implementing lazy loading and Redux caching</span>, resulting in a <span class="text-tertiary">24% reduction in cart abandonment</span>.
                        </p>
</div>
</div>
<!-- Example 2 -->
<div class="group bg-surface-container-low rounded-xl overflow-hidden flex flex-col md:flex-row border border-outline-variant/10">
<div class="flex-1 p-8 bg-surface-container-highest/30">
<div class="flex items-center gap-2 mb-4 text-on-surface-variant opacity-60">
<span class="material-symbols-outlined text-sm" data-icon="close">close</span>
<span class="text-xs font-bold uppercase tracking-widest">The "Mehh" Before</span>
</div>
<p class="text-lg text-on-surface-variant font-medium italic">"Moved the database to the cloud for better performance."</p>
</div>
<div class="md:w-16 bg-surface-container flex items-center justify-center py-4 md:py-0">
<span class="material-symbols-outlined text-primary text-3xl" data-icon="arrow_forward">arrow_forward</span>
</div>
<div class="flex-1 p-8 bg-surface-container-lowest shadow-sm">
<div class="flex items-center gap-2 mb-4 text-primary">
<span class="material-symbols-outlined text-sm" data-icon="check_circle" style="font-variation-settings: 'FILL' 1;">check_circle</span>
<span class="text-xs font-bold uppercase tracking-widest">The Impact After</span>
</div>
<p class="text-lg text-on-surface font-bold leading-relaxed">
<span class="text-primary">Architected</span> a multi-region AWS migration for <span class="text-secondary">PostgreSQL databases using Terraform</span>, improving <span class="text-tertiary">query latency by 45%</span> for international users.
                        </p>
</div>
</div>
</div>
</section>
<!-- CTA / Footer -->
<section class="bg-primary text-on-primary p-12 rounded-xl text-center relative overflow-hidden">
<div class="absolute top-0 right-0 p-8 opacity-10">
<span class="material-symbols-outlined text-9xl" data-icon="psychology">psychology</span>
</div>
<h3 class="text-4xl font-headline font-black mb-6">Ready to Rewrite?</h3>
<p class="text-primary-fixed mb-8 max-w-lg mx-auto">Open your resume and find one task. Apply the formula and watch it transform from a duty to an achievement.</p>
<button class="bg-surface-container-lowest text-primary px-10 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition-all active:scale-95">
                Download Bullet Workbook
            </button>
</section>
</main>
<!-- FAB -->
<button class="fixed bottom-28 right-8 bg-primary text-on-primary px-6 py-4 rounded-xl flex items-center gap-3 shadow-xl z-50 hover:shadow-2xl transition-all">
<span class="material-symbols-outlined" data-icon="smart_toy">smart_toy</span>
<span class="font-headline font-bold text-sm">Mochii's Tip</span>
</button>
<!-- BottomNavBar -->
<nav class="fixed bottom-0 left-0 right-0 bg-surface-container-highest/90 backdrop-blur-xl border-t border-outline-variant/10 px-6 py-3 z-50">
<div class="max-w-md mx-auto flex justify-between items-center">
<div class="flex flex-col items-center gap-1 text-primary">
<span class="material-symbols-outlined" data-icon="school" style="font-variation-settings: 'FILL' 1;">school</span>
<span class="text-[10px] font-bold">Lessons</span>
</div>
<div class="flex flex-col items-center gap-1 text-on-surface-variant">
<span class="material-symbols-outlined" data-icon="edit_note">edit_note</span>
<span class="text-[10px] font-bold">Practice</span>
</div>
<div class="flex flex-col items-center gap-1 text-on-surface-variant">
<span class="material-symbols-outlined" data-icon="groups">groups</span>
<span class="text-[10px] font-bold">Community</span>
</div>
<div class="flex flex-col items-center gap-1 text-on-surface-variant">
<span class="material-symbols-outlined" data-icon="person">person</span>
<span class="text-[10px] font-bold">Profile</span>
</div>
</div>
</nav>
</body></html>
```

## File: stitch_meowfolio_landing_page/chapter_4_beating_the_ats.html
```html
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;family=Inter:wght@400;500;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              "on-tertiary-container": "#17412d",
              "surface-dim": "#dddad4",
              "outline": "#89726b",
              "on-error-container": "#93000a",
              "on-tertiary-fixed": "#002113",
              "secondary-container": "#deccfd",
              "on-secondary": "#ffffff",
              "tertiary-container": "#81ad94",
              "surface-tint": "#9d4223",
              "surface-container-low": "#f7f3ed",
              "primary": "#9d4223",
              "surface-container": "#f1ede7",
              "on-background": "#1c1c18",
              "secondary-fixed-dim": "#d0bfef",
              "on-primary-fixed-variant": "#7e2b0d",
              "on-surface-variant": "#56423c",
              "tertiary-fixed": "#bfedd1",
              "on-primary": "#ffffff",
              "on-surface": "#1c1c18",
              "surface": "#fdf9f3",
              "on-tertiary": "#ffffff",
              "on-primary-fixed": "#390b00",
              "secondary-fixed": "#eaddff",
              "primary-container": "#f4845f",
              "on-secondary-fixed": "#21143a",
              "surface-container-high": "#ebe8e2",
              "tertiary-fixed-dim": "#a4d1b6",
              "surface-variant": "#e6e2dc",
              "on-tertiary-fixed-variant": "#254f3a",
              "surface-bright": "#fdf9f3",
              "inverse-surface": "#31302d",
              "background": "#fdf9f3",
              "error-container": "#ffdad6",
              "tertiary": "#3d6751",
              "error": "#ba1a1a",
              "primary-fixed-dim": "#ffb59d",
              "on-primary-container": "#6c1e02",
              "on-error": "#ffffff",
              "on-secondary-fixed-variant": "#4d4068",
              "secondary": "#655781",
              "outline-variant": "#dcc1b8",
              "inverse-on-surface": "#f4f0ea",
              "surface-container-lowest": "#ffffff",
              "surface-container-highest": "#e6e2dc",
              "inverse-primary": "#ffb59d",
              "on-secondary-container": "#62547e",
              "primary-fixed": "#ffdbd0"
            },
            fontFamily: {
              "headline": ["Plus Jakarta Sans"],
              "body": ["Inter"],
              "label": ["Plus Jakarta Sans"]
            },
            borderRadius: {"DEFAULT": "1rem", "lg": "2rem", "xl": "3rem", "full": "9999px"},
          },
        },
      }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .progress-bar-fill {
            width: 45%;
        }
        .zigzag-blob {
            border-radius: 45% 55% 70% 30% / 30% 60% 40% 70%;
        }
    </style>
</head>
<body class="bg-surface text-on-surface font-body selection:bg-primary-container selection:text-on-primary-container">
<!-- Top Navigation Bar -->
<nav class="sticky top-0 z-50 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/20 px-6 py-4">
<div class="max-w-7xl mx-auto flex items-center justify-between">
<div class="flex items-center gap-8">
<span class="font-headline text-2xl font-extrabold tracking-tight text-primary">MeowFolio</span>
<div class="hidden md:flex items-center gap-6">
<a class="font-label text-sm font-semibold hover:text-primary transition-colors" href="#">Home</a>
<a class="font-label text-sm font-semibold text-primary" href="#">Learn</a>
<a class="font-label text-sm font-semibold hover:text-primary transition-colors" href="#">FAQ</a>
<a class="font-label text-sm font-semibold hover:text-primary transition-colors" href="#">About</a>
</div>
</div>
<div class="flex items-center gap-4">
<button class="font-label text-sm font-semibold px-4 py-2 hover:bg-surface-container-high rounded-full transition-all">Login</button>
<button class="font-label text-sm font-semibold bg-primary text-on-primary px-6 py-2 rounded-full shadow-lg shadow-primary/10 hover:shadow-xl hover:shadow-primary/20 transition-all active:scale-95">Get Started</button>
</div>
</div>
</nav>
<!-- Reading Progress Bar -->
<div class="fixed top-[73px] left-0 w-full h-1.5 bg-surface-container-high z-50">
<div class="h-full bg-gradient-to-r from-primary to-primary-container progress-bar-fill rounded-r-full transition-all duration-300"></div>
</div>
<main class="max-w-4xl mx-auto px-6 py-12 md:py-24">
<!-- Breadcrumbs -->
<nav class="mb-12 flex items-center gap-2 overflow-x-auto whitespace-nowrap">
<a class="font-label text-xs uppercase tracking-widest text-on-surface-variant font-bold hover:text-primary" href="#">Learn with Mochii</a>
<span class="material-symbols-outlined text-xs text-outline-variant">chevron_right</span>
<span class="font-label text-xs uppercase tracking-widest text-primary font-bold">Chapter 4</span>
</nav>
<!-- Hero Section -->
<header class="mb-24 relative">
<div class="absolute -top-12 -right-12 w-64 h-64 bg-secondary-fixed/30 zigzag-blob blur-3xl -z-10"></div>
<div class="inline-flex items-center gap-2 bg-tertiary-fixed px-4 py-1.5 rounded-full mb-6 border border-tertiary-container/20">
<span class="material-symbols-outlined text-[18px] text-on-tertiary-container" style="font-variation-settings: 'FILL' 1;">smart_toy</span>
<span class="font-label text-xs font-bold text-on-tertiary-container">MEETING THE ROBOT</span>
</div>
<h1 class="font-headline text-5xl md:text-7xl font-extrabold text-on-surface leading-[1.1] tracking-tight mb-8">
                Beating the ATS: <span class="text-primary italic">Meeting the Robot</span>
</h1>
<p class="text-xl md:text-2xl text-on-surface-variant leading-relaxed max-w-2xl">
                Before your resume ever reaches a human recruiter, it has to charm a mechanical gatekeeper. Let's learn how to speak its language.
            </p>
</header>
<!-- Content Section 1: Intro -->
<section class="mb-24 flex flex-col md:flex-row gap-12 items-center">
<div class="flex-1">
<h2 class="font-headline text-3xl font-bold mb-6 text-on-surface">What is an ATS?</h2>
<div class="space-y-4 text-lg text-on-surface-variant leading-relaxed">
<p>Applicant Tracking Systems (ATS) are software applications that help companies manage recruitment. Think of it as a huge digital filing cabinet with a very picky librarian.</p>
<p>These systems scan your resume for keywords, dates, and formatting to determine if you're a good match for the job description before a human ever sees your name.</p>
</div>
</div>
<div class="w-full md:w-1/3 aspect-square bg-surface-container-low rounded-xl relative overflow-hidden group">
<div class="absolute inset-4 bg-surface-container-highest rounded-lg flex items-center justify-center transition-transform group-hover:scale-105 duration-500">
<span class="material-symbols-outlined text-7xl text-primary/30" style="font-variation-settings: 'FILL' 0;">database</span>
</div>
</div>
</section>
<!-- Mochii Tip Callout -->
<aside class="mb-24 bg-secondary-container/50 backdrop-blur-sm p-8 md:p-12 rounded-lg relative overflow-hidden border border-secondary-fixed/20">
<div class="flex gap-8 items-start relative z-10">
<div class="shrink-0 w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-lg">
<span class="material-symbols-outlined text-secondary text-3xl" style="font-variation-settings: 'FILL' 1;">pets</span>
</div>
<div class="space-y-3">
<span class="font-label text-xs font-black uppercase tracking-tighter text-secondary">Mochii says...</span>
<p class="font-headline text-xl md:text-2xl font-bold text-on-secondary-container">"Don't be afraid of the robot! It's just looking for patterns. If you keep things simple and clear, the robot becomes your best friend."</p>
</div>
</div>
<div class="absolute -bottom-10 -right-10 w-40 h-40 bg-secondary-fixed-dim/20 rounded-full blur-2xl"></div>
</aside>
<!-- Content Section 2: Traps -->
<section class="mb-24">
<h2 class="font-headline text-3xl font-bold mb-12 text-on-surface">Common Formatting Traps</h2>
<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
<!-- Trap 1 -->
<div class="p-8 bg-surface-container-lowest rounded-lg border border-outline-variant/10 shadow-sm hover:shadow-md transition-shadow">
<div class="w-12 h-12 bg-error-container/30 text-error rounded-full flex items-center justify-center mb-6">
<span class="material-symbols-outlined">table_chart</span>
</div>
<h3 class="font-headline text-xl font-bold mb-3">Complex Tables</h3>
<p class="text-on-surface-variant text-sm leading-relaxed">ATS often struggle to read content inside tables, leading to jumbled text or missing sections in your profile.</p>
</div>
<!-- Trap 2 -->
<div class="p-8 bg-surface-container-lowest rounded-lg border border-outline-variant/10 shadow-sm hover:shadow-md transition-shadow">
<div class="w-12 h-12 bg-error-container/30 text-error rounded-full flex items-center justify-center mb-6">
<span class="material-symbols-outlined">view_column</span>
</div>
<h3 class="font-headline text-xl font-bold mb-3">Dual Columns</h3>
<p class="text-on-surface-variant text-sm leading-relaxed">The software reads left-to-right. Dual columns can confuse the reading order, mixing your skills with your job history.</p>
</div>
<!-- Trap 3 -->
<div class="p-8 bg-surface-container-lowest rounded-lg border border-outline-variant/10 shadow-sm hover:shadow-md transition-shadow">
<div class="w-12 h-12 bg-error-container/30 text-error rounded-full flex items-center justify-center mb-6">
<span class="material-symbols-outlined">image</span>
</div>
<h3 class="font-headline text-xl font-bold mb-3">Graphics &amp; Icons</h3>
<p class="text-on-surface-variant text-sm leading-relaxed">Robots can't "see" images. If your contact info is in a graphic, the robot might think you don't have a phone number.</p>
</div>
</div>
</section>
<!-- Content Section 3: Optimization -->
<section class="mb-24 flex flex-col md:flex-row-reverse gap-12 items-center">
<div class="flex-1">
<h2 class="font-headline text-3xl font-bold mb-6 text-on-surface">How to Optimize</h2>
<div class="space-y-6">
<div class="flex gap-4">
<div class="shrink-0 w-8 h-8 rounded-full bg-tertiary-fixed text-on-tertiary-container flex items-center justify-center font-bold">1</div>
<div>
<h4 class="font-bold mb-1">Mirror the Keywords</h4>
<p class="text-on-surface-variant">Identify 3-5 key skills from the job description and weave them naturally into your bullet points.</p>
</div>
</div>
<div class="flex gap-4">
<div class="shrink-0 w-8 h-8 rounded-full bg-tertiary-fixed text-on-tertiary-container flex items-center justify-center font-bold">2</div>
<div>
<h4 class="font-bold mb-1">Standard Section Headers</h4>
<p class="text-on-surface-variant">Use "Experience" instead of "My Career Journey." Robots love predictable labels.</p>
</div>
</div>
<div class="flex gap-4">
<div class="shrink-0 w-8 h-8 rounded-full bg-tertiary-fixed text-on-tertiary-container flex items-center justify-center font-bold">3</div>
<div>
<h4 class="font-bold mb-1">Simple File Types</h4>
<p class="text-on-surface-variant">When in doubt, use a .docx or a standard PDF. Avoid using fancy design tools that export text as vectors.</p>
</div>
</div>
</div>
</div>
<div class="w-full md:w-1/2 aspect-video bg-primary-container rounded-lg relative overflow-hidden flex items-center justify-center">
<div class="absolute inset-0 opacity-20">
<div class="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
</div>
<div class="relative z-10 bg-white/10 backdrop-blur-md p-6 rounded-md border border-white/20 w-3/4">
<div class="h-2 w-1/2 bg-white/40 rounded-full mb-3"></div>
<div class="h-2 w-full bg-white/20 rounded-full mb-2"></div>
<div class="h-2 w-full bg-white/20 rounded-full mb-2"></div>
<div class="h-2 w-3/4 bg-white/20 rounded-full"></div>
</div>
<!-- Bubble Badge -->
<div class="absolute top-4 right-4 bg-tertiary-fixed text-on-tertiary-container font-label text-[10px] font-bold px-3 py-1 rounded-full shadow-sm">READABLE</div>
</div>
</section>
<!-- Final Storytelling Block -->
<section class="mb-12 text-center py-16 bg-surface-container rounded-lg border border-outline-variant/5">
<h3 class="font-headline text-2xl font-bold mb-4">You've Met the Robot!</h3>
<p class="text-on-surface-variant max-w-lg mx-auto mb-10 leading-relaxed">Congratulations, you've completed Chapter 4. You're now equipped to bypass the gatekeepers and get your resume into human hands.</p>
<div class="flex flex-col sm:flex-row gap-4 justify-center">
<button class="px-8 py-4 bg-primary text-on-primary rounded-full font-bold shadow-lg hover:shadow-primary/25 transition-all active:scale-95">Next: Chapter 5</button>
<button class="px-8 py-4 bg-surface-container-highest text-on-surface rounded-full font-bold hover:bg-surface-variant transition-all">Review Traps</button>
</div>
</section>
</main>
<!-- Footer -->
<footer class="bg-surface-container-low py-16 border-t border-outline-variant/10">
<div class="max-w-7xl mx-auto px-6">
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
<div>
<span class="font-headline text-xl font-black text-primary mb-6 block">MeowFolio</span>
<p class="text-on-surface-variant text-sm leading-relaxed">Empowering job seekers with playful wisdom and editorial design. Let's land that dream job together.</p>
</div>
<div class="flex flex-col gap-4">
<span class="font-label text-xs font-black uppercase tracking-widest text-on-surface-variant">Links</span>
<a class="text-sm hover:text-primary transition-colors" href="#">Home</a>
<a class="text-sm hover:text-primary transition-colors" href="#">Learn</a>
<a class="text-sm hover:text-primary transition-colors" href="#">FAQ</a>
</div>
<div class="flex flex-col gap-4">
<span class="font-label text-xs font-black uppercase tracking-widest text-on-surface-variant">Company</span>
<a class="text-sm hover:text-primary transition-colors" href="#">About</a>
<a class="text-sm hover:text-primary transition-colors" href="#">Contact</a>
<a class="text-sm hover:text-primary transition-colors" href="#">Privacy</a>
</div>
<div class="flex flex-col gap-4">
<span class="font-label text-xs font-black uppercase tracking-widest text-on-surface-variant">Legal</span>
<a class="text-sm hover:text-primary transition-colors" href="#">Terms</a>
<a class="text-sm hover:text-primary transition-colors" href="#">Cookie Policy</a>
</div>
</div>
<div class="pt-8 border-t border-outline-variant/10 flex flex-col md:flex-row justify-between items-center gap-4">
<p class="text-xs text-on-surface-variant">© 2024 MeowFolio Learning Platform. All rights reserved.</p>
<div class="flex gap-6">
<a class="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors" href="#"><span class="material-symbols-outlined text-[18px]">share</span></a>
<a class="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors" href="#"><span class="material-symbols-outlined text-[18px]">mail</span></a>
</div>
</div>
</div>
</footer>
</body></html>
```

## File: stitch_meowfolio_landing_page/chapter_5_projects_over_experience.html
```html
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;family=Inter:wght@400;500;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              "surface-container-lowest": "#ffffff",
              "on-background": "#1c1c18",
              "surface-dim": "#dddad4",
              "on-secondary-fixed": "#21143a",
              "on-primary-container": "#6c1e02",
              "surface-tint": "#9d4223",
              "on-primary": "#ffffff",
              "surface-variant": "#e6e2dc",
              "tertiary-fixed-dim": "#a4d1b6",
              "secondary-fixed-dim": "#d0bfef",
              "outline-variant": "#dcc1b8",
              "error": "#ba1a1a",
              "on-primary-fixed": "#390b00",
              "background": "#fdf9f3",
              "surface-container-highest": "#e6e2dc",
              "on-tertiary-fixed": "#002113",
              "primary-fixed": "#ffdbd0",
              "surface-container-high": "#ebe8e2",
              "inverse-on-surface": "#f4f0ea",
              "on-tertiary-container": "#17412d",
              "surface-container": "#f1ede7",
              "tertiary-container": "#81ad94",
              "surface-bright": "#fdf9f3",
              "secondary-fixed": "#eaddff",
              "on-secondary-fixed-variant": "#4d4068",
              "on-secondary": "#ffffff",
              "outline": "#89726b",
              "on-error-container": "#93000a",
              "on-surface": "#1c1c18",
              "on-error": "#ffffff",
              "tertiary-fixed": "#bfedd1",
              "secondary": "#655781",
              "on-secondary-container": "#62547e",
              "on-tertiary": "#ffffff",
              "inverse-primary": "#ffb59d",
              "primary": "#9d4223",
              "on-tertiary-fixed-variant": "#254f3a",
              "on-primary-fixed-variant": "#7e2b0d",
              "secondary-container": "#deccfd",
              "primary-container": "#f4845f",
              "error-container": "#ffdad6",
              "tertiary": "#3d6751",
              "inverse-surface": "#31302d",
              "surface-container-low": "#f7f3ed",
              "on-surface-variant": "#56423c",
              "surface": "#fdf9f3",
              "primary-fixed-dim": "#ffb59d"
            },
            fontFamily: {
              "headline": ["Plus Jakarta Sans"],
              "body": ["Inter"],
              "label": ["Plus Jakarta Sans"]
            },
            borderRadius: {"DEFAULT": "1rem", "lg": "2rem", "xl": "3rem", "full": "9999px"},
          },
        },
      }
    </script>
<style>
        body { font-family: 'Inter', sans-serif; }
        h1, h2, h3, .font-headline { font-family: 'Plus Jakarta Sans', sans-serif; }
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
            vertical-align: middle;
        }
        .glass-effect {
            background: rgba(230, 226, 220, 0.6);
            backdrop-filter: blur(20px);
        }
    </style>
</head>
<body class="bg-background text-on-surface min-h-screen pb-32">
<!-- TopAppBar -->
<header class="sticky top-0 z-50 bg-surface/80 backdrop-blur-md px-6 py-4 flex items-center justify-between">
<div class="flex items-center gap-4">
<span class="material-symbols-outlined text-on-surface-variant">menu</span>
<h1 class="text-xl font-bold font-headline text-on-surface">Learn with Mochii</h1>
</div>
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-primary text-3xl">account_circle</span>
</div>
</header>
<!-- ProgressBar -->
<div class="px-6 py-4 bg-surface-container-low">
<div class="flex justify-between items-end mb-2">
<span class="text-label-md font-bold text-on-surface-variant uppercase tracking-wider text-xs">Course Progress</span>
<span class="text-body-sm text-on-surface-variant">Chapter 5 of 7</span>
</div>
<div class="h-3 w-full bg-surface-container-highest rounded-full overflow-hidden">
<div class="h-full bg-primary-container w-[75%] rounded-full"></div>
</div>
</div>
<!-- Breadcrumbs -->
<nav class="px-6 py-4 flex items-center gap-2 text-sm">
<span class="text-on-surface-variant">Home</span>
<span class="material-symbols-outlined text-sm text-outline">chevron_right</span>
<span class="text-on-surface-variant">Curriculum</span>
<span class="material-symbols-outlined text-sm text-outline">chevron_right</span>
<span class="text-primary font-semibold">The Impact Formula</span>
</nav>
<main class="max-w-5xl mx-auto px-6 py-12">
<!-- Hero Section -->
<section class="mb-24">
<div class="inline-block bg-tertiary-fixed text-on-tertiary-fixed px-4 py-1 rounded-full text-xs font-bold uppercase tracking-tighter mb-6">
                Special Edition: Indian BTech Path
            </div>
<h2 class="text-5xl md:text-7xl font-extrabold font-headline leading-tight tracking-tight mb-8">
                Projects <span class="text-primary">over</span> Experience.
            </h2>
<p class="text-xl text-on-surface-variant max-w-2xl leading-relaxed">
                In the Indian tech landscape, a polished GitHub repo often speaks louder than a generic internship certificate. Let's master the art of documentation.
            </p>
</section>
<!-- ZigZag Explanation Blocks -->
<div class="space-y-32">
<!-- Block 1 -->
<div class="flex flex-col md:flex-row items-center gap-12">
<div class="flex-1 order-2 md:order-1">
<div class="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-on-primary mb-6">
<span class="material-symbols-outlined">description</span>
</div>
<h3 class="text-3xl font-bold font-headline mb-4">The Documentation Loop</h3>
<p class="text-on-surface-variant leading-relaxed mb-6">
                        Stop treating your college projects as "one-and-done" assignments. To an Indian recruiter, a project without a README is a project that doesn't exist. Document the 'Why', the 'How', and the 'Struggle'.
                    </p>
<div class="p-6 bg-surface-container-high rounded-lg border-l-4 border-primary">
<p class="italic text-on-surface-variant font-medium">"I built this because I saw students in my hostel struggling to track laundry slots." — This context is gold.</p>
</div>
</div>
<div class="flex-1 order-1 md:order-2 w-full">
<div class="aspect-video bg-surface-container-highest rounded-xl overflow-hidden relative group">
<img class="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 transition-all duration-500" data-alt="Code editor showing a well-structured README file" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRoB_paPT7bBSNPJvQ0aiV9WcbiXEHa1lbn3z2yyy4KrR6u7Asx2u-z4rja0hKxpV7Q1bsbBidSDoC_0lPlGoXntwS_H3xXGWX_E6YnCUh-3GuuJ4iG8xEIwYNQhx6UnE5T4xX0att0kCYuzXoXPfXIDvPUs0o90A6TEC2TVNio3yBlmDPwa7t4WQH60IZa4TsvqJc5MbtolQgR9pDSSdSxLAK9BsS9Jv5yiI2fCY4XPYWfSFn9BsB2GgYhK_MfnZwT7bGi_Gdju9T"/>
<div class="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
</div>
</div>
</div>
<!-- Block 2 -->
<div class="flex flex-col md:flex-row items-center gap-12">
<div class="flex-1 w-full">
<div class="grid grid-cols-2 gap-4">
<div class="bg-surface-container-lowest p-6 rounded-lg shadow-sm border border-outline-variant/20 rotate-[-2deg]">
<div class="w-8 h-8 bg-secondary-container rounded-full flex items-center justify-center mb-4">
<span class="material-symbols-outlined text-secondary text-sm">code</span>
</div>
<div class="h-2 w-3/4 bg-surface-variant rounded mb-2"></div>
<div class="h-2 w-1/2 bg-surface-variant rounded"></div>
</div>
<div class="bg-surface-container-lowest p-6 rounded-lg shadow-sm border border-outline-variant/20 rotate-[3deg] mt-8">
<div class="w-8 h-8 bg-tertiary-fixed rounded-full flex items-center justify-center mb-4">
<span class="material-symbols-outlined text-tertiary text-sm">link</span>
</div>
<div class="h-2 w-3/4 bg-surface-variant rounded mb-2"></div>
<div class="h-2 w-1/2 bg-surface-variant rounded"></div>
</div>
</div>
</div>
<div class="flex-1">
<div class="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center text-on-secondary mb-6">
<span class="material-symbols-outlined">layers</span>
</div>
<h3 class="text-3xl font-bold font-headline mb-4">Visual Proof Matters</h3>
<p class="text-on-surface-variant leading-relaxed">
                        Recruiters spend 6 seconds on a resume. Your Project Cards need to be "Skimmable". Use high-contrast badges for your Tech Stacks and ensure your GitHub links are front-and-center.
                    </p>
</div>
</div>
</div>
<!-- Project Cards Bento Grid -->
<section class="mt-32">
<h3 class="text-2xl font-bold font-headline mb-8 flex items-center gap-2">
<span class="material-symbols-outlined text-primary">auto_awesome</span>
                The Ideal Project Card
            </h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
<!-- Main Card -->
<div class="md:col-span-2 bg-surface-container-lowest p-8 rounded-xl shadow-[0_12px_32px_rgba(28,28,24,0.06)] border border-outline-variant/10 relative overflow-hidden">
<div class="absolute top-0 right-0 p-4">
<span class="material-symbols-outlined text-primary-container text-4xl opacity-20">rocket_launch</span>
</div>
<div class="flex gap-3 mb-6">
<span class="px-3 py-1 bg-primary-fixed text-on-primary-fixed-variant text-[10px] font-bold rounded-full">FINTECH</span>
<span class="px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed-variant text-[10px] font-bold rounded-full">WEB3</span>
</div>
<h4 class="text-2xl font-bold font-headline mb-2">Khata-Chain</h4>
<p class="text-on-surface-variant mb-8 text-sm leading-relaxed max-w-md">
                        A decentralized ledger system for local Kirana stores to manage 'Udhaar' using Ethereum smart contracts. Solves trust issues in micro-lending.
                    </p>
<div class="flex items-center justify-between">
<div class="flex -space-x-2">
<div class="w-8 h-8 rounded-full bg-surface-container-highest border-2 border-surface-container-lowest flex items-center justify-center">
<span class="text-[10px] font-bold">TS</span>
</div>
<div class="w-8 h-8 rounded-full bg-surface-container-highest border-2 border-surface-container-lowest flex items-center justify-center">
<span class="text-[10px] font-bold">SOL</span>
</div>
</div>
<div class="flex gap-4">
<span class="material-symbols-outlined text-on-surface-variant hover:text-primary cursor-pointer">link</span>
<span class="material-symbols-outlined text-on-surface-variant hover:text-primary cursor-pointer">terminal</span>
</div>
</div>
</div>
<!-- Side Info -->
<div class="bg-primary-container p-8 rounded-xl text-on-primary-container flex flex-col justify-between">
<div>
<span class="material-symbols-outlined text-4xl mb-4">lightbulb</span>
<h4 class="text-xl font-bold font-headline mb-2">The Impact Metric</h4>
</div>
<p class="text-sm font-medium opacity-90">
                        Always include a metric. "Reduced data entry time by 40%" is better than "Used React for UI".
                    </p>
</div>
</div>
</section>
</main>
<!-- FAB -->
<div class="fixed bottom-24 right-6 z-50">
<button class="flex items-center gap-3 bg-primary text-on-primary px-6 py-4 rounded-full shadow-lg hover:scale-105 transition-transform">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">smart_toy</span>
<span class="font-bold font-label">Mochii's Tip</span>
</button>
</div>
<!-- Mochii Tip Callout (Contextual) -->
<div class="fixed bottom-40 left-6 right-6 md:left-auto md:w-80 z-40 bg-white p-6 rounded-lg shadow-xl border-t-4 border-secondary-container">
<div class="flex items-start gap-4">
<div class="bg-secondary-container p-2 rounded-lg">
<span class="material-symbols-outlined text-secondary">tips_and_updates</span>
</div>
<div>
<h5 class="font-bold text-sm mb-1">GitHub links</h5>
<p class="text-xs text-on-surface-variant leading-normal">
                    Don't just link the repo. Link the specific file where the "meat" of the logic exists. It shows you value the recruiter's time.
                </p>
</div>
</div>
</div>
<!-- BottomNavBar -->
<nav class="fixed bottom-0 left-0 right-0 bg-surface-container-highest/90 backdrop-blur-lg border-t border-outline-variant/30 px-6 py-3 flex justify-between items-center z-50">
<div class="flex flex-col items-center gap-1 text-primary">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">school</span>
<span class="text-[10px] font-bold font-label">Lessons</span>
</div>
<div class="flex flex-col items-center gap-1 text-on-surface-variant opacity-60">
<span class="material-symbols-outlined">edit_note</span>
<span class="text-[10px] font-bold font-label">Practice</span>
</div>
<div class="flex flex-col items-center gap-1 text-on-surface-variant opacity-60">
<span class="material-symbols-outlined">groups</span>
<span class="text-[10px] font-bold font-label">Community</span>
</div>
<div class="flex flex-col items-center gap-1 text-on-surface-variant opacity-60">
<span class="material-symbols-outlined">person</span>
<span class="text-[10px] font-bold font-label">Profile</span>
</div>
</nav>
</body></html>
```

## File: stitch_meowfolio_landing_page/chapter_6_proofing_polish.html
```html
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Learn with Mochii - Chapter 6</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;family=Inter:wght@300;400;500;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              "surface-container-lowest": "#ffffff",
              "on-background": "#1c1c18",
              "surface-dim": "#dddad4",
              "on-secondary-fixed": "#21143a",
              "on-primary-container": "#6c1e02",
              "surface-tint": "#9d4223",
              "on-primary": "#ffffff",
              "surface-variant": "#e6e2dc",
              "tertiary-fixed-dim": "#a4d1b6",
              "secondary-fixed-dim": "#d0bfef",
              "outline-variant": "#dcc1b8",
              "error": "#ba1a1a",
              "on-primary-fixed": "#390b00",
              "background": "#fdf9f3",
              "surface-container-highest": "#e6e2dc",
              "on-tertiary-fixed": "#002113",
              "primary-fixed": "#ffdbd0",
              "surface-container-high": "#ebe8e2",
              "inverse-on-surface": "#f4f0ea",
              "on-tertiary-container": "#17412d",
              "surface-container": "#f1ede7",
              "tertiary-container": "#81ad94",
              "surface-bright": "#fdf9f3",
              "secondary-fixed": "#eaddff",
              "on-secondary-fixed-variant": "#4d4068",
              "on-secondary": "#ffffff",
              "outline": "#89726b",
              "on-error-container": "#93000a",
              "on-surface": "#1c1c18",
              "on-error": "#ffffff",
              "tertiary-fixed": "#bfedd1",
              "secondary": "#655781",
              "on-secondary-container": "#62547e",
              "on-tertiary": "#ffffff",
              "inverse-primary": "#ffb59d",
              "primary": "#9d4223",
              "on-tertiary-fixed-variant": "#254f3a",
              "on-primary-fixed-variant": "#7e2b0d",
              "secondary-container": "#deccfd",
              "primary-container": "#f4845f",
              "error-container": "#ffdad6",
              "tertiary": "#3d6751",
              "inverse-surface": "#31302d",
              "surface-container-low": "#f7f3ed",
              "on-surface-variant": "#56423c",
              "surface": "#fdf9f3",
              "primary-fixed-dim": "#ffb59d"
            },
            fontFamily: {
              "headline": ["Plus Jakarta Sans"],
              "body": ["Inter"],
              "label": ["Plus Jakarta Sans"]
            },
            borderRadius: {"DEFAULT": "1rem", "lg": "2rem", "xl": "3rem", "full": "9999px"},
          },
        },
      }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .bg-gradient-primary {
            background: linear-gradient(135deg, #9d4223 0%, #f4845f 100%);
        }
        .glass-card {
            background: rgba(230, 226, 220, 0.6);
            backdrop-filter: blur(20px);
        }
    </style>
</head>
<body class="bg-background text-on-surface font-body selection:bg-primary-fixed">
<!-- TopAppBar -->
<nav class="sticky top-0 z-50 bg-surface/80 backdrop-blur-md px-6 py-4 flex items-center justify-between border-b border-outline-variant/10">
<div class="flex items-center gap-4">
<span class="material-symbols-outlined text-on-surface-variant p-2 hover:bg-surface-variant rounded-full transition-colors cursor-pointer">menu</span>
<h1 class="font-headline font-bold text-xl tracking-tight">Learn with Mochii</h1>
</div>
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-on-surface-variant p-2 hover:bg-surface-variant rounded-full transition-colors cursor-pointer">account_circle</span>
</div>
</nav>
<!-- Progress & Navigation Breadcrumbs -->
<header class="px-6 pt-8 max-w-5xl mx-auto">
<div class="flex flex-wrap items-center gap-2 mb-6">
<span class="text-label-md text-on-surface-variant font-label">Home</span>
<span class="material-symbols-outlined text-sm text-outline">chevron_right</span>
<span class="text-label-md text-on-surface-variant font-label">Curriculum</span>
<span class="material-symbols-outlined text-sm text-outline">chevron_right</span>
<span class="text-label-md text-primary font-bold font-label">The Impact Formula</span>
</div>
<div class="bg-surface-container-low rounded-xl p-6 mb-12">
<div class="flex justify-between items-end mb-3">
<div>
<span class="text-xs uppercase tracking-widest font-label font-bold text-on-surface-variant opacity-60">Course Progress</span>
<p class="text-label-md text-on-surface-variant font-medium">Chapter 5 of 7</p>
</div>
<span class="text-primary font-headline font-bold text-2xl">75%</span>
</div>
<div class="w-full bg-surface-container-highest h-3 rounded-full overflow-hidden">
<div class="bg-primary h-full rounded-full transition-all duration-1000" style="width: 75%;"></div>
</div>
</div>
</header>
<main class="px-6 pb-32 max-w-5xl mx-auto">
<!-- Hero Section -->
<section class="mb-16">
<div class="flex flex-col md:flex-row md:items-end justify-between gap-8">
<div class="max-w-2xl">
<span class="inline-block px-4 py-1 bg-tertiary-fixed text-on-tertiary-fixed rounded-full text-xs font-bold font-label mb-4">CHAPTER 6</span>
<h2 class="font-headline text-5xl md:text-6xl font-extrabold tracking-tight text-on-background leading-none">
                        Proofing &amp; <span class="text-primary">Polish.</span>
</h2>
<p class="mt-6 text-lg text-on-surface-variant leading-relaxed">
                        The final stretch. Before you hit submit, we need to ensure every pixel is aligned and every comma is in its place. Precision is the silent signal of professionalism.
                    </p>
</div>
</div>
</section>
<!-- Bento Grid: The Checklist -->
<section class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
<!-- Main Checklist Card -->
<div class="md:col-span-2 bg-surface-container-lowest p-8 rounded-lg shadow-sm">
<div class="flex items-center gap-3 mb-8">
<div class="p-3 bg-primary-container rounded-2xl">
<span class="material-symbols-outlined text-on-primary-container">fact_check</span>
</div>
<h3 class="font-headline text-2xl font-bold">Mochii Checklist</h3>
</div>
<ul class="space-y-6">
<li class="flex items-start gap-4 p-4 rounded-xl hover:bg-surface-container-low transition-colors group">
<div class="w-6 h-6 rounded-md border-2 border-outline-variant flex-shrink-0 mt-1 group-hover:border-primary transition-colors"></div>
<div>
<p class="font-headline font-semibold text-on-surface">The Spelling Sweep</p>
<p class="text-sm text-on-surface-variant mt-1">Check for "your/you're" and common typos that auto-correct misses.</p>
</div>
</li>
<li class="flex items-start gap-4 p-4 rounded-xl hover:bg-surface-container-low transition-colors group">
<div class="w-6 h-6 rounded-md border-2 border-outline-variant flex-shrink-0 mt-1 group-hover:border-primary transition-colors"></div>
<div>
<p class="font-headline font-semibold text-on-surface">Contact Info Verification</p>
<p class="text-sm text-on-surface-variant mt-1">Dial your own number. Click your own email link. Do they work?</p>
</div>
</li>
<li class="flex items-start gap-4 p-4 rounded-xl hover:bg-surface-container-low transition-colors group">
<div class="w-6 h-6 rounded-md border-2 border-outline-variant flex-shrink-0 mt-1 group-hover:border-primary transition-colors"></div>
<div>
<p class="font-headline font-semibold text-on-surface">Layout Alignment</p>
<p class="text-sm text-on-surface-variant mt-1">Check for "widows" (single words on a new line) and consistent margins.</p>
</div>
</li>
</ul>
</div>
<!-- Small Detail Card -->
<div class="bg-secondary-container p-8 rounded-lg flex flex-col justify-between">
<div>
<span class="material-symbols-outlined text-on-secondary-container text-4xl mb-4">spellcheck</span>
<h4 class="font-headline text-xl font-bold text-on-secondary-container">The 10-Minute Rule</h4>
<p class="mt-4 text-on-secondary-fixed-variant leading-relaxed">
                        Step away from your screen for 10 minutes before the final proofread. Fresh eyes find the hidden flaws.
                    </p>
</div>
<div class="mt-8 pt-8 border-t border-on-secondary-container/10">
<button class="w-full py-4 bg-surface-container-lowest rounded-full font-bold font-label text-secondary hover:shadow-lg transition-all active:scale-95">
                        Download Guide
                    </button>
</div>
</div>
</section>
<!-- Mochii Moment (Asymmetric Layout) -->
<section class="relative py-12">
<div class="absolute inset-0 bg-surface-container-high rounded-xl -rotate-1 scale-105 z-0"></div>
<div class="relative z-10 bg-surface-container-lowest p-8 md:p-12 rounded-xl flex flex-col md:flex-row gap-12 items-center">
<div class="w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden flex-shrink-0 border-4 border-primary-fixed shadow-xl">
<img alt="Cute orange cat looking thoughtful" class="w-full h-full object-cover" data-alt="A cute orange cat looking thoughtful with big eyes" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCh7LhHqH1kI_YnSkF-9-sCXWFLkR2psjAXzkgWJ5zcYItMZ2T_Y4icnoiQei4KQtpCvS5D3V5Md0vZiv1ZkHvKSAKt8rUo9X-we9pg1xeDi6qOASbesEAiY56_2wDcnWC1ZehUOuLKzu0K8gGUrKPoDFYPYhygq2VP6FTbGfy1LPq5DN-BqKEqhUAB7wTJQNgfmqjNUnrcX3tSmquFQ4bbGyokBcwGvBjp4rX3H__-6Qo1mdTYYLeqTQj97JK5bfxn1CaBOcRPH43b"/>
</div>
<div class="flex-1">
<div class="inline-flex items-center gap-2 px-3 py-1 bg-primary-fixed text-on-primary-fixed-variant rounded-full text-xs font-bold font-label mb-6">
<span class="material-symbols-outlined text-sm">auto_awesome</span>
                        MOCHII MOMENT
                    </div>
<h3 class="font-headline text-3xl font-bold mb-4 text-on-surface">The Resume Incident</h3>
<p class="text-on-surface-variant text-lg leading-relaxed italic">
                        "In my 47th resume application, I was so excited that I listed my primary skill as 'Exellent Attention to Detail.' Yes, I misspelled 'Excellent.' I didn't get the job, but I did get a very kind email from the recruiter about the irony. Now, I proofread three times—and so should you!"
                    </p>
</div>
</div>
</section>
<!-- Final Action Section -->
<section class="mt-24 text-center">
<h4 class="font-headline text-2xl font-bold mb-8 text-on-surface">Ready for the final submission?</h4>
<div class="flex flex-col sm:flex-row items-center justify-center gap-4">
<button class="px-10 py-5 bg-gradient-primary text-on-primary rounded-full font-headline font-bold text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all active:scale-95">
                    Submit Final Version
                </button>
<button class="px-10 py-5 bg-surface-container-highest text-on-surface rounded-full font-headline font-bold text-lg hover:bg-surface-dim transition-all">
                    Save as Draft
                </button>
</div>
</section>
</main>
<!-- FAB -->
<button class="fixed bottom-24 right-6 flex items-center gap-3 px-6 py-4 bg-primary text-on-primary rounded-xl shadow-2xl hover:shadow-primary/30 transition-all active:scale-90 z-50">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">smart_toy</span>
<span class="font-label font-bold">Mochii's Tip</span>
</button>
<!-- BottomNavBar -->
<nav class="fixed bottom-0 left-0 right-0 bg-surface-container-highest/90 backdrop-blur-xl border-t border-outline-variant/20 px-4 py-3 z-40">
<div class="max-w-md mx-auto flex justify-between items-center">
<div class="flex flex-col items-center gap-1 text-primary cursor-pointer">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">school</span>
<span class="text-[10px] font-bold font-label">Lessons</span>
</div>
<div class="flex flex-col items-center gap-1 text-on-surface-variant opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
<span class="material-symbols-outlined">edit_note</span>
<span class="text-[10px] font-bold font-label">Practice</span>
</div>
<div class="flex flex-col items-center gap-1 text-on-surface-variant opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
<span class="material-symbols-outlined">groups</span>
<span class="text-[10px] font-bold font-label">Community</span>
</div>
<div class="flex flex-col items-center gap-1 text-on-surface-variant opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
<span class="material-symbols-outlined">person</span>
<span class="text-[10px] font-bold font-label">Profile</span>
</div>
</div>
</nav>
</body></html>
```

## File: stitch_meowfolio_landing_page/chapter_7_submission_strategy.html
```html
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;family=Inter:wght@400;500;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              "surface-container-lowest": "#ffffff",
              "on-background": "#1c1c18",
              "surface-dim": "#dddad4",
              "on-secondary-fixed": "#21143a",
              "on-primary-container": "#6c1e02",
              "surface-tint": "#9d4223",
              "on-primary": "#ffffff",
              "surface-variant": "#e6e2dc",
              "tertiary-fixed-dim": "#a4d1b6",
              "secondary-fixed-dim": "#d0bfef",
              "outline-variant": "#dcc1b8",
              "error": "#ba1a1a",
              "on-primary-fixed": "#390b00",
              "background": "#fdf9f3",
              "surface-container-highest": "#e6e2dc",
              "on-tertiary-fixed": "#002113",
              "primary-fixed": "#ffdbd0",
              "surface-container-high": "#ebe8e2",
              "inverse-on-surface": "#f4f0ea",
              "on-tertiary-container": "#17412d",
              "surface-container": "#f1ede7",
              "tertiary-container": "#81ad94",
              "surface-bright": "#fdf9f3",
              "secondary-fixed": "#eaddff",
              "on-secondary-fixed-variant": "#4d4068",
              "on-secondary": "#ffffff",
              "outline": "#89726b",
              "on-error-container": "#93000a",
              "on-surface": "#1c1c18",
              "on-error": "#ffffff",
              "tertiary-fixed": "#bfedd1",
              "secondary": "#655781",
              "on-secondary-container": "#62547e",
              "on-tertiary": "#ffffff",
              "inverse-primary": "#ffb59d",
              "primary": "#9d4223",
              "on-tertiary-fixed-variant": "#254f3a",
              "on-primary-fixed-variant": "#7e2b0d",
              "secondary-container": "#deccfd",
              "primary-container": "#f4845f",
              "error-container": "#ffdad6",
              "tertiary": "#3d6751",
              "inverse-surface": "#31302d",
              "surface-container-low": "#f7f3ed",
              "on-surface-variant": "#56423c",
              "surface": "#fdf9f3",
              "primary-fixed-dim": "#ffb59d"
            },
            fontFamily: {
              "headline": ["Plus Jakarta Sans"],
              "body": ["Inter"],
              "label": ["Plus Jakarta Sans"]
            },
            borderRadius: {"DEFAULT": "1rem", "lg": "2rem", "xl": "3rem", "full": "9999px"},
          },
        },
      }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .bg-frosted {
            background-color: rgba(230, 226, 220, 0.6);
            backdrop-filter: blur(20px);
        }
        .signature-gradient {
            background: linear-gradient(135deg, #9d4223 0%, #f4845f 100%);
        }
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #fdf9f3; }
        ::-webkit-scrollbar-thumb { background: #dcc1b8; border-radius: 10px; }
    </style>
</head>
<body class="bg-surface font-body text-on-surface selection:bg-primary-fixed selection:text-on-primary-fixed-variant">
<!-- TopAppBar -->
<nav class="sticky top-0 z-50 bg-surface/80 backdrop-blur-md px-6 py-4 flex items-center justify-between">
<div class="flex items-center gap-4">
<span class="material-symbols-outlined text-on-surface-variant cursor-pointer">menu</span>
<span class="font-headline font-bold text-lg tracking-tight">Learn with Mochii</span>
</div>
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-on-surface-variant p-2 hover:bg-surface-container-high rounded-full transition-colors cursor-pointer">account_circle</span>
</div>
</nav>
<main class="max-w-5xl mx-auto px-6 py-8 pb-32">
<!-- Breadcrumbs -->
<nav class="flex items-center gap-2 text-label text-sm text-on-surface-variant mb-8">
<span class="hover:text-primary cursor-pointer">Home</span>
<span class="material-symbols-outlined text-xs">chevron_right</span>
<span class="hover:text-primary cursor-pointer">Curriculum</span>
<span class="material-symbols-outlined text-xs">chevron_right</span>
<span class="font-semibold text-on-surface">The Impact Formula</span>
</nav>
<!-- ProgressBar -->
<div class="mb-12 bg-surface-container-low p-6 rounded-lg border border-outline-variant/10">
<div class="flex justify-between items-end mb-3">
<div>
<span class="block text-label font-bold text-primary-fixed-variant text-xs uppercase tracking-widest mb-1">Course Progress</span>
<h3 class="font-headline font-extrabold text-2xl text-on-surface">Chapter 5 of 7</h3>
</div>
<span class="font-headline font-bold text-primary text-3xl">75%</span>
</div>
<div class="w-full bg-surface-container-highest h-4 rounded-full overflow-hidden">
<div class="signature-gradient h-full rounded-full transition-all duration-1000" style="width: 75%;"></div>
</div>
</div>
<!-- Hero Section -->
<section class="mb-20">
<header class="flex flex-col md:flex-row md:items-end justify-between gap-6">
<div class="max-w-2xl">
<span class="bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest inline-block mb-4">Final Module</span>
<h1 class="font-headline text-5xl md:text-6xl font-extrabold leading-[1.1] tracking-tight text-on-surface mb-6">
                        Submission <br/><span class="text-primary-container">Strategy</span>
</h1>
<p class="text-on-surface-variant text-lg leading-relaxed font-medium">
                        You’ve built the skills. You’ve refined the projects. Now, it’s time to deliver. Choosing between on-campus and off-campus isn't about better—it's about <span class="text-primary italic">alignment</span>.
                    </p>
</div>
</header>
</section>
<!-- Comparison Table (Tactile Dreamscape style) -->
<section class="mb-24">
<h2 class="font-headline text-3xl font-bold mb-8">On-Campus vs Off-Campus</h2>
<div class="overflow-hidden rounded-lg bg-surface-container-low shadow-sm border border-outline-variant/20">
<div class="grid grid-cols-3 bg-surface-container-highest font-headline font-bold text-sm text-on-surface-variant py-4 px-6 border-b border-outline-variant/30">
<div>Feature</div>
<div>On-Campus Drives</div>
<div>Off-Campus Strategy</div>
</div>
<!-- Row 1 -->
<div class="grid grid-cols-3 py-6 px-6 items-center border-b border-outline-variant/10 hover:bg-surface-container transition-colors">
<div class="font-bold text-on-surface-variant">Competition</div>
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-primary text-sm" style="font-variation-settings: 'FILL' 1;">groups</span>
<span class="text-on-surface font-medium">Internal Peers</span>
</div>
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-secondary text-sm" style="font-variation-settings: 'FILL' 1;">public</span>
<span class="text-on-surface font-medium">Global Talent Pool</span>
</div>
</div>
<!-- Row 2 -->
<div class="grid grid-cols-3 py-6 px-6 items-center border-b border-outline-variant/10 hover:bg-surface-container transition-colors">
<div class="font-bold text-on-surface-variant">Process Speed</div>
<div class="text-on-surface">Accelerated (1-3 Days)</div>
<div class="text-on-surface">Variable (2-8 Weeks)</div>
</div>
<!-- Row 3 -->
<div class="grid grid-cols-3 py-6 px-6 items-center border-b border-outline-variant/10 hover:bg-surface-container transition-colors">
<div class="font-bold text-on-surface-variant">Prep Focus</div>
<div class="text-on-surface">DS Algo + Core Fundamentals</div>
<div class="text-on-surface">Specialized Projects + Referral</div>
</div>
<!-- Row 4 -->
<div class="grid grid-cols-3 py-6 px-6 items-center hover:bg-surface-container transition-colors">
<div class="font-bold text-on-surface-variant">Leverage</div>
<div class="text-on-surface">Placement Cell Support</div>
<div class="text-on-surface">Network &amp; Personal Brand</div>
</div>
</div>
</section>
<!-- Bento Grid Insights -->
<section class="grid grid-cols-1 md:grid-cols-12 gap-6 mb-32">
<div class="md:col-span-7 bg-surface-container-lowest p-10 rounded-lg relative overflow-hidden group">
<div class="relative z-10">
<h3 class="font-headline text-2xl font-bold mb-4">The Secret of Referrals</h3>
<p class="text-on-surface-variant leading-relaxed">Off-campus success is 80% networking. A referral doesn't just get you an interview; it places you at the top of the 'must-screen' stack. Mochii recommends building 3 genuine connections before applying.</p>
</div>
<div class="absolute -right-10 -bottom-10 opacity-10 group-hover:opacity-20 transition-opacity">
<span class="material-symbols-outlined text-[180px]">handshake</span>
</div>
</div>
<div class="md:col-span-5 bg-primary-container/10 p-10 rounded-lg border border-primary-container/20 flex flex-col justify-center">
<span class="material-symbols-outlined text-primary mb-4 text-4xl">lightbulb</span>
<h3 class="font-headline text-2xl font-bold mb-2 text-on-primary-container">Hybrid Move</h3>
<p class="text-on-primary-container/80 text-sm">Use on-campus to sharpen your interview reflexes, but keep your primary energy for off-campus roles that match your niche dream.</p>
</div>
</section>
<!-- Mochii Moment - Floating/Overlapping Aesthetic -->
<section class="relative bg-secondary-container/30 rounded-xl p-12 mb-32 border border-secondary-container/40">
<div class="flex flex-col md:flex-row items-center gap-12">
<div class="w-48 h-48 flex-shrink-0 bg-surface-container-lowest rounded-full border-4 border-secondary-container p-4 overflow-hidden shadow-xl">
<img alt="" class="w-full h-full object-cover rounded-full" data-alt="Cute orange cat looking curiously into the camera" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKRijz2BTTtIQoaGrLl-YX9lFQ0J7ICMDvQEV3nHhmsNDPqPs_yaCjSMKmQ2ojj--zctdEJQ85IzIaXKmRRtgKJlTFt4kqjWDagk5ntuTBu0i-jRvs2EljmR9VlIA6Ztb-MiYuZ8n5j8JDNzU6Tql8DwHVWPbqKkLAVm9IadrgaaY2rYtzCwN9xzhTbRxps4Cdc3K-AFhnzZRNGeadZGTc6_40Jo9PujdPIiuTxr1hFiqsh_IVPklsCabU6zTkdjAtsowWMqCnP8l_"/>
</div>
<div class="flex-1">
<h4 class="font-headline text-3xl font-extrabold text-secondary mb-4">Closing Mochii Moment</h4>
<p class="text-on-secondary-fixed-variant text-xl italic font-medium leading-relaxed mb-6">
                        "You've come so far, little explorer! The world of tech isn't just about code—it's about the heart you put into your work. Go out there and show them exactly why you're unique. Mochii is purr-oud of you!"
                    </p>
<div class="flex gap-2">
<span class="w-3 h-3 rounded-full bg-secondary"></span>
<span class="w-3 h-3 rounded-full bg-secondary/50"></span>
<span class="w-3 h-3 rounded-full bg-secondary/20"></span>
</div>
</div>
</div>
<!-- Absolute decoration -->
<div class="absolute -top-6 -right-6 bg-tertiary-fixed text-on-tertiary-fixed px-6 py-3 rounded-full font-bold shadow-lg transform rotate-6">
                Good Luck! ✨
            </div>
</section>
<!-- Final CTA -->
<section class="text-center mb-16">
<p class="text-on-surface-variant font-medium mb-8">Ready to showcase your journey?</p>
<button class="group signature-gradient text-on-primary px-12 py-6 rounded-full font-headline font-extrabold text-xl shadow-xl transition-all hover:scale-105 active:scale-95 flex items-center gap-3 mx-auto">
                Open MeowFolio
                <span class="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
</button>
</section>
</main>
<!-- FAB -->
<button class="fixed bottom-24 right-6 bg-surface-container-lowest text-on-surface p-4 rounded-xl flex items-center gap-3 shadow-lg border border-outline-variant/30 hover:bg-primary-fixed transition-colors z-40">
<span class="material-symbols-outlined text-primary" style="font-variation-settings: 'FILL' 1;">smart_toy</span>
<span class="font-headline font-bold text-sm">Mochii's Tip</span>
</button>
<!-- BottomNavBar -->
<nav class="fixed bottom-0 left-0 right-0 bg-surface-container-highest border-t border-outline-variant/20 px-4 py-3 flex justify-around items-center z-50">
<button class="flex flex-col items-center gap-1 text-primary">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">school</span>
<span class="text-[10px] font-bold">Lessons</span>
</button>
<button class="flex flex-col items-center gap-1 text-on-surface-variant hover:text-primary transition-colors">
<span class="material-symbols-outlined">edit_note</span>
<span class="text-[10px] font-bold">Practice</span>
</button>
<button class="flex flex-col items-center gap-1 text-on-surface-variant hover:text-primary transition-colors">
<span class="material-symbols-outlined">groups</span>
<span class="text-[10px] font-bold">Community</span>
</button>
<button class="flex flex-col items-center gap-1 text-on-surface-variant hover:text-primary transition-colors">
<span class="material-symbols-outlined">person</span>
<span class="text-[10px] font-bold">Profile</span>
</button>
</nav>
</body></html>
```

## File: stitch_meowfolio_landing_page/choose_your_path_pre_auth.html
```html
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;family=Inter:wght@400;500;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              "surface-container-lowest": "#ffffff",
              "surface-container-highest": "#e6e2dc",
              "inverse-primary": "#ffb59d",
              "secondary": "#655781",
              "outline-variant": "#dcc1b8",
              "inverse-on-surface": "#f4f0ea",
              "on-secondary-fixed-variant": "#4d4068",
              "primary-fixed-dim": "#ffb59d",
              "on-primary-container": "#6c1e02",
              "on-error": "#ffffff",
              "primary-fixed": "#ffdbd0",
              "on-secondary-container": "#62547e",
              "tertiary-fixed-dim": "#a4d1b6",
              "surface-variant": "#e6e2dc",
              "on-tertiary-fixed-variant": "#254f3a",
              "surface-container-high": "#ebe8e2",
              "secondary-fixed": "#eaddff",
              "primary-container": "#f4845f",
              "on-secondary-fixed": "#21143a",
              "on-tertiary": "#ffffff",
              "on-primary-fixed": "#390b00",
              "error": "#ba1a1a",
              "error-container": "#ffdad6",
              "tertiary": "#3d6751",
              "surface-bright": "#fdf9f3",
              "inverse-surface": "#31302d",
              "background": "#fdf9f3",
              "secondary-fixed-dim": "#d0bfef",
              "on-primary-fixed-variant": "#7e2b0d",
              "surface-container": "#f1ede7",
              "on-background": "#1c1c18",
              "tertiary-container": "#81ad94",
              "surface-tint": "#9d4223",
              "surface-container-low": "#f7f3ed",
              "primary": "#9d4223",
              "surface": "#fdf9f3",
              "on-surface": "#1c1c18",
              "tertiary-fixed": "#bfedd1",
              "on-primary": "#ffffff",
              "on-surface-variant": "#56423c",
              "on-error-container": "#93000a",
              "outline": "#89726b",
              "surface-dim": "#dddad4",
              "on-tertiary-container": "#17412d",
              "on-tertiary-fixed": "#002113",
              "secondary-container": "#deccfd",
              "on-secondary": "#ffffff"
            },
            fontFamily: {
              "headline": ["Plus Jakarta Sans"],
              "body": ["Inter"],
              "label": ["Plus Jakarta Sans"]
            },
            borderRadius: {"DEFAULT": "1rem", "lg": "2rem", "xl": "3rem", "full": "9999px"},
          },
        },
      }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
            vertical-align: middle;
        }
        body {
            font-family: 'Inter', sans-serif;
            background-color: #fdf9f3;
            color: #1c1c18;
        }
        .editorial-shadow {
            box-shadow: 0px 12px 32px rgba(28, 28, 24, 0.06);
        }
        .glass-card {
            background: rgba(230, 226, 220, 0.6);
            backdrop-filter: blur(20px);
        }
        .gradient-cta {
            background: linear-gradient(135deg, #9d4223 0%, #f4845f 100%);
        }
    </style>
</head>
<body class="bg-background min-h-screen flex flex-col">
<!-- TopNavBar (Rendered as per JSON guidelines with customized links for Pre-auth) -->
<nav class="sticky top-0 z-50 bg-surface-container-highest px-8 py-4 flex items-center justify-between editorial-shadow">
<div class="flex items-center gap-8">
<span class="font-headline text-2xl font-bold text-primary tracking-tight">MeowFolio</span>
<div class="hidden md:flex items-center gap-6">
<a class="font-label text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors" href="#">Dashboard</a>
<a class="font-label text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors" href="#">Resumes</a>
<a class="font-label text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors" href="#">JD Analyzer</a>
<a class="font-label text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors" href="#">ATS Scorer</a>
</div>
</div>
<div class="flex items-center gap-4">
<button class="px-6 py-2.5 rounded-full font-label text-sm font-bold text-primary border-2 border-primary/20 hover:bg-primary-fixed transition-all">Log in</button>
<button class="px-6 py-2.5 rounded-full font-label text-sm font-bold text-on-primary gradient-cta shadow-lg active:scale-95 transition-all">Download</button>
</div>
</nav>
<main class="flex-grow flex flex-col items-center justify-center px-6 py-12 max-w-7xl mx-auto w-full">
<!-- Progress Bar Section -->
<div class="w-full max-w-2xl mb-16">
<div class="flex items-center justify-between mb-4">
<div class="flex flex-col items-center gap-2">
<div class="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-on-primary">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">check</span>
</div>
<span class="font-label text-xs font-bold text-primary">Choose Path</span>
</div>
<div class="flex-grow h-1 bg-surface-container-highest mx-4 rounded-full overflow-hidden">
<div class="w-0 h-full bg-primary/20"></div>
</div>
<div class="flex flex-col items-center gap-2">
<div class="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface-variant">
<span class="material-symbols-outlined">style</span>
</div>
<span class="font-label text-xs font-bold text-on-surface-variant">Template</span>
</div>
<div class="flex-grow h-1 bg-surface-container-highest mx-4 rounded-full"></div>
<div class="flex flex-col items-center gap-2">
<div class="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface-variant">
<span class="material-symbols-outlined">edit_note</span>
</div>
<span class="font-label text-xs font-bold text-on-surface-variant">Edit</span>
</div>
<div class="flex-grow h-1 bg-surface-container-highest mx-4 rounded-full"></div>
<div class="flex flex-col items-center gap-2">
<div class="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface-variant">
<span class="material-symbols-outlined">download</span>
</div>
<span class="font-label text-xs font-bold text-on-surface-variant">Download</span>
</div>
</div>
</div>
<!-- Hero Greeting -->
<div class="text-center mb-12">
<h1 class="font-headline text-5xl md:text-6xl font-extrabold text-on-surface tracking-tighter mb-4">
                Let's land your <span class="text-primary italic">dream job.</span>
</h1>
<p class="font-body text-lg text-on-surface-variant max-w-lg mx-auto">
                Select how you'd like to start your journey today. Mochii is here to help!
            </p>
</div>
<!-- Main Path Selection Interaction Area -->
<div class="relative w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
<!-- Mochii Mascot (Absolute Centered) -->
<div class="hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
<div class="relative group">
<div class="absolute -inset-4 bg-tertiary-fixed rounded-full blur-2xl opacity-40 group-hover:opacity-60 transition-opacity"></div>
<div class="w-48 h-48 relative flex items-center justify-center">
<img alt="Mochii the Cat Mascot" class="w-40 h-40 object-contain drop-shadow-xl" data-alt="A cute orange robotic cat mascot illustration" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGOQnoZTYp0jw3bx-BQ5bJ3_TF-mIvA1_yG-4EgRT4HA5Hcfjh40EUDp2PrH8I8wYVZbcH_QGCC1n3Dv6gXQH1M0feOnoyaUZia8RjnLGw5AMbXxbwnyO61xZUEz7YG4ZgFVqfP5a7B0xfQRDB8tfdHgW7QnpHa5LHVZNrvEE52eGyCEqZcO9pqFYDf6_LRNhGzE2gzRsTmbT8Ltun8_gyGoFXIcMGKosTcgs-2_LVzGfxQc2P1rY1mbTvWJTcH5UOB7by9anCemFI"/>
<div class="absolute -top-6 -right-12 bg-surface-container-lowest editorial-shadow px-4 py-2 rounded-xl rotate-12 border border-outline-variant/20">
<p class="font-label text-xs font-bold text-primary">Meow! You got this!</p>
</div>
</div>
</div>
</div>
<!-- Path 1: Upload & Refine -->
<button class="group relative flex flex-col items-center text-center p-12 bg-surface-container-low rounded-xl hover:bg-surface-container-highest transition-all editorial-shadow border border-transparent hover:border-outline-variant/30 overflow-hidden">
<div class="w-24 h-24 mb-8 rounded-full bg-secondary-container flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
<span class="material-symbols-outlined text-4xl" style="font-variation-settings: 'wght' 600;">upload_file</span>
</div>
<h3 class="font-headline text-2xl font-bold text-on-surface mb-3">Upload &amp; Refine</h3>
<p class="font-body text-on-surface-variant text-sm leading-relaxed max-w-xs">
                    Import your existing PDF or Word resume and let our AI optimize it for ATS.
                </p>
<div class="mt-8 flex items-center gap-2 text-primary font-label text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                    Start Uploading <span class="material-symbols-outlined">arrow_forward</span>
</div>
<!-- Bubble Badge -->
<div class="absolute -top-2 -right-2 bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase editorial-shadow">
                    Popular
                </div>
</button>
<!-- Path 2: Build from Scratch -->
<button class="group relative flex flex-col items-center text-center p-12 bg-surface-container-low rounded-xl hover:bg-surface-container-highest transition-all editorial-shadow border border-transparent hover:border-outline-variant/30 overflow-hidden">
<div class="w-24 h-24 mb-8 rounded-full bg-primary-fixed flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
<span class="material-symbols-outlined text-4xl" style="font-variation-settings: 'wght' 600;">edit_square</span>
</div>
<h3 class="font-headline text-2xl font-bold text-on-surface mb-3">Build from Scratch</h3>
<p class="font-body text-on-surface-variant text-sm leading-relaxed max-w-xs">
                    Start with a clean slate. We'll guide you through every step of the professional summary.
                </p>
<div class="mt-8 flex items-center gap-2 text-primary font-label text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                    Open Editor <span class="material-symbols-outlined">arrow_forward</span>
</div>
<div class="absolute -top-2 -right-2 bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase editorial-shadow">
                    Kawaii
                </div>
</button>
</div>
<!-- Trust / Benefits Section -->
<div class="mt-24 w-full grid grid-cols-1 md:grid-cols-3 gap-8">
<div class="flex flex-col items-center text-center p-6 bg-surface-container-lowest rounded-lg editorial-shadow">
<span class="material-symbols-outlined text-tertiary mb-4" style="font-variation-settings: 'FILL' 1;">verified</span>
<h4 class="font-headline text-sm font-bold mb-1">ATS-Friendly</h4>
<p class="font-body text-xs text-on-surface-variant">Guaranteed to pass most corporate scanning systems.</p>
</div>
<div class="flex flex-col items-center text-center p-6 bg-surface-container-lowest rounded-lg editorial-shadow">
<span class="material-symbols-outlined text-tertiary mb-4" style="font-variation-settings: 'FILL' 1;">magic_button</span>
<h4 class="font-headline text-sm font-bold mb-1">AI Suggestions</h4>
<p class="font-body text-xs text-on-surface-variant">Smart action verbs and professional phrasing help.</p>
</div>
<div class="flex flex-col items-center text-center p-6 bg-surface-container-lowest rounded-lg editorial-shadow">
<span class="material-symbols-outlined text-tertiary mb-4" style="font-variation-settings: 'FILL' 1;">security</span>
<h4 class="font-headline text-sm font-bold mb-1">Private &amp; Secure</h4>
<p class="font-body text-xs text-on-surface-variant">Your data is encrypted and never shared without consent.</p>
</div>
</div>
</main>
<!-- Simple Pre-Auth Footer -->
<footer class="bg-surface-container-highest py-12 px-8 mt-12">
<div class="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
<div class="flex flex-col gap-2">
<span class="font-headline text-xl font-bold text-on-surface">MeowFolio</span>
<p class="font-body text-xs text-on-surface-variant max-w-xs">Helping professionals find their purr-fect career path through thoughtful design and AI guidance.</p>
</div>
<div class="flex gap-12">
<div class="flex flex-col gap-3">
<span class="font-label text-xs font-bold text-on-surface uppercase tracking-widest">Product</span>
<a class="text-xs text-on-surface-variant hover:text-primary transition-colors" href="#">Templates</a>
<a class="text-xs text-on-surface-variant hover:text-primary transition-colors" href="#">Pricing</a>
<a class="text-xs text-on-surface-variant hover:text-primary transition-colors" href="#">Success Stories</a>
</div>
<div class="flex flex-col gap-3">
<span class="font-label text-xs font-bold text-on-surface uppercase tracking-widest">Company</span>
<a class="text-xs text-on-surface-variant hover:text-primary transition-colors" href="#">About Us</a>
<a class="text-xs text-on-surface-variant hover:text-primary transition-colors" href="#">Privacy</a>
<a class="text-xs text-on-surface-variant hover:text-primary transition-colors" href="#">Terms</a>
</div>
</div>
<div class="flex gap-4">
<div class="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface-variant hover:bg-primary-fixed transition-colors cursor-pointer">
<span class="material-symbols-outlined">public</span>
</div>
<div class="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface-variant hover:bg-primary-fixed transition-colors cursor-pointer">
<span class="material-symbols-outlined">alternate_email</span>
</div>
</div>
</div>
<div class="max-w-7xl mx-auto pt-8 mt-8 border-t border-outline-variant/20 flex justify-between items-center">
<p class="font-body text-[10px] text-on-surface-variant">© 2024 MeowFolio Inc. All rights reserved.</p>
<p class="font-body text-[10px] text-on-surface-variant italic">Made with love and catnip.</p>
</div>
</footer>
</body></html>
```

## File: stitch_meowfolio_landing_page/dashboard_updated_navigation.html
```html
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MeowFolio | Dashboard</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;family=Inter:wght@400;500;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "surface-container-lowest": "#ffffff",
                        "secondary": "#655781",
                        "on-tertiary": "#ffffff",
                        "on-error": "#ffffff",
                        "secondary-fixed-dim": "#d0bfef",
                        "secondary-fixed": "#eaddff",
                        "surface-container": "#f1ede7",
                        "on-background": "#1c1c18",
                        "on-primary-container": "#6c1e02",
                        "on-primary-fixed": "#390b00",
                        "on-secondary-fixed": "#21143a",
                        "on-primary-fixed-variant": "#7e2b0d",
                        "background": "#fdf9f3",
                        "on-tertiary-container": "#17412d",
                        "surface-container-low": "#f7f3ed",
                        "on-secondary": "#ffffff",
                        "inverse-primary": "#ffb59d",
                        "surface-container-highest": "#e6e2dc",
                        "surface-variant": "#e6e2dc",
                        "primary-fixed": "#ffdbd0",
                        "on-secondary-fixed-variant": "#4d4068",
                        "tertiary-fixed": "#bfedd1",
                        "on-tertiary-fixed-variant": "#254f3a",
                        "error": "#ba1a1a",
                        "tertiary-fixed-dim": "#a4d1b6",
                        "on-error-container": "#93000a",
                        "tertiary": "#3d6751",
                        "primary": "#9d4223",
                        "inverse-surface": "#31302d",
                        "surface-tint": "#9d4223",
                        "surface-container-high": "#ebe8e2",
                        "primary-container": "#f4845f",
                        "surface-bright": "#fdf9f3",
                        "outline": "#89726b",
                        "on-surface": "#1c1c18",
                        "on-tertiary-fixed": "#002113",
                        "error-container": "#ffdad6",
                        "secondary-container": "#deccfd",
                        "inverse-on-surface": "#f4f0ea",
                        "surface-dim": "#dddad4",
                        "on-surface-variant": "#56423c",
                        "surface": "#fdf9f3",
                        "outline-variant": "#dcc1b8",
                        "on-secondary-container": "#62547e",
                        "primary-fixed-dim": "#ffb59d",
                        "on-primary": "#ffffff",
                        "tertiary-container": "#81ad94"
                    },
                    fontFamily: {
                        "headline": ["Plus Jakarta Sans"],
                        "body": ["Inter"],
                        "label": ["Plus Jakarta Sans"]
                    },
                    borderRadius: { "DEFAULT": "1rem", "lg": "2rem", "xl": "3rem", "full": "9999px" },
                },
            },
        }
    </script>
<style>
        body {
            background-color: #fdf9f3;
            color: #1c1c18;
            font-family: 'Inter', sans-serif;
        }
        .tactile-card {
            background: white;
            border: 2px solid #1c1c18;
            box-shadow: 6px 6px 0px 0px rgba(28, 28, 24, 0.1);
            transition: all 0.2s ease;
        }
        .tactile-card:hover {
            transform: translate(-2px, -2px);
            box-shadow: 8px 8px 0px 0px rgba(28, 28, 24, 0.15);
        }
        .chunky-button {
            border: 2px solid #1c1c18;
            box-shadow: 4px 4px 0px 0px #1c1c18;
            transition: all 0.1s ease;
        }
        .chunky-button:active {
            transform: translate(2px, 2px);
            box-shadow: 0px 0px 0px 0px #1c1c18;
        }
        .group:hover .dropdown-menu {
            display: block;
        }
    </style>
</head>
<body class="min-h-screen">
<!-- Top Navigation Bar -->
<nav class="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b-2 border-on-surface/10 px-6 py-4 flex items-center justify-between">
<div class="flex items-center gap-2">
<div class="w-10 h-10 bg-primary-container rounded-lg flex items-center justify-center tactile-card">
<span class="material-symbols-outlined text-on-primary-container" style="font-variation-settings: 'FILL' 1;">pets</span>
</div>
<span class="font-headline font-bold text-xl tracking-tight">MeowFolio</span>
</div>
<!-- Center Navigation Links -->
<div class="hidden lg:flex items-center gap-8">
<a class="font-label text-sm font-bold text-primary border-b-2 border-primary pb-1" href="#">Dashboard</a>
<a class="font-label text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors" href="#">Resumes</a>
<a class="font-label text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors" href="#">JD Analyzer</a>
<a class="font-label text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors" href="#">ATS Scorer</a>
</div>
<div class="flex items-center gap-4 md:gap-6">
<button class="chunky-button bg-primary text-on-primary px-5 py-2 rounded-full font-label font-bold text-sm hidden sm:block">
                Create New
            </button>
<div class="flex items-center gap-2 md:gap-4">
<button class="w-10 h-10 flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors rounded-full">
<span class="material-symbols-outlined">notifications</span>
</button>
<button class="w-10 h-10 flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors rounded-full">
<span class="material-symbols-outlined">settings</span>
</button>
<!-- User Avatar with Dropdown -->
<div class="relative group">
<button class="flex items-center gap-1 p-1 rounded-full border-2 border-on-surface hover:ring-4 ring-primary/20 transition-all">
<div class="w-8 h-8 rounded-full overflow-hidden">
<img alt="Kawaii cat user avatar" data-alt="Close up of a cute fluffy orange cat" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLDeqYjYf96sLtERWjZrweTPhHOvZGcPmrXIvyf8xcirQt_c6WzQ7JNve70ppNh_hue-ArbofVSRFryYiYXfFc9J6TP_TvyHyUxRFQsD6wdYTe3KI_TgjUEMEDporJKiWo8pZYsyb53jgWUx_A1kxODTvLhLSm4G4rQjSNug7CCgyuYXbx9tI4ZRrpgryYsjekzb54o7OyTFle-v28nLYDHXcKy3whO8YTR8TJCy1v1MzB4uqR6Dr6bdN8r371MVbLz1r09nBbn0K2"/>
</div>
<span class="material-symbols-outlined text-sm">arrow_drop_down</span>
</button>
<!-- Dropdown Menu -->
<div class="dropdown-menu hidden absolute right-0 mt-2 w-48 bg-white border-2 border-on-surface rounded-xl shadow-[4px_4px_0px_0px_rgba(28,28,24,1)] overflow-hidden">
<a class="flex items-center gap-3 px-4 py-3 text-sm font-label font-bold text-on-surface hover:bg-surface-container transition-colors" href="#">
<span class="material-symbols-outlined text-lg">person</span>
                            My Profile
                        </a>
<div class="h-[1px] bg-on-surface/10"></div>
<a class="flex items-center gap-3 px-4 py-3 text-sm font-label font-bold text-error hover:bg-error-container transition-colors" href="#">
<span class="material-symbols-outlined text-lg">logout</span>
                            Logout
                        </a>
</div>
</div>
</div>
</div>
</nav>
<div class="flex">
<!-- Main Content Area - Full Width -->
<main class="flex-1 p-8 md:p-12 lg:px-24">
<!-- Greeting -->
<header class="mb-12">
<p class="font-label text-sm uppercase tracking-widest text-primary font-bold mb-2">Welcome Back</p>
<h1 class="font-headline text-4xl md:text-5xl font-extrabold text-on-surface leading-tight">
                    Good morning, <br class="md:hidden"/> Alexander Thompson! 🐾
                </h1>
</header>
<!-- KPI Cards Grid -->
<section class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
<!-- KPI 1 -->
<div class="tactile-card p-6 bg-tertiary-fixed rounded-xl flex flex-col gap-4">
<div class="flex items-center justify-between">
<div class="w-12 h-12 bg-white rounded-lg flex items-center justify-center border-2 border-on-surface">
<span class="material-symbols-outlined text-tertiary text-3xl">verified</span>
</div>
<div class="bg-white/50 px-2 py-1 rounded-full border border-on-surface text-[10px] font-bold font-label flex items-center gap-1">
<span class="material-symbols-outlined text-[12px]">trending_up</span>
                            +5% this week
                        </div>
</div>
<div>
<h3 class="font-label font-bold text-on-tertiary-fixed-variant text-sm">Average ATS Score</h3>
<p class="font-headline text-4xl font-extrabold text-on-tertiary-fixed-variant">78%</p>
</div>
<div class="h-2 bg-on-tertiary-fixed-variant/10 rounded-full overflow-hidden">
<div class="h-full bg-tertiary w-[78%]"></div>
</div>
</div>
<!-- KPI 2 -->
<div class="tactile-card p-6 bg-primary-fixed rounded-xl flex flex-col gap-4">
<div class="flex items-center justify-between">
<div class="w-12 h-12 bg-white rounded-lg flex items-center justify-center border-2 border-on-surface">
<span class="material-symbols-outlined text-primary text-3xl">auto_fix_high</span>
</div>
<div class="bg-white/50 px-2 py-1 rounded-full border border-on-surface text-[10px] font-bold font-label flex items-center gap-1">
<span class="material-symbols-outlined text-[12px]">trending_up</span>
                            +2% this week
                        </div>
</div>
<div>
<h3 class="font-label font-bold text-on-primary-fixed-variant text-sm">Resume Strength</h3>
<p class="font-headline text-4xl font-extrabold text-on-primary-fixed-variant">85%</p>
</div>
<div class="h-2 bg-on-primary-fixed-variant/10 rounded-full overflow-hidden">
<div class="h-full bg-primary w-[85%]"></div>
</div>
</div>
<!-- KPI 3 -->
<div class="tactile-card p-6 bg-secondary-fixed rounded-xl flex flex-col gap-4">
<div class="flex items-center justify-between">
<div class="w-12 h-12 bg-white rounded-lg flex items-center justify-center border-2 border-on-surface">
<span class="material-symbols-outlined text-secondary text-3xl">handshake</span>
</div>
<div class="bg-white/50 px-2 py-1 rounded-full border border-on-surface text-[10px] font-bold font-label flex items-center gap-1">
<span class="material-symbols-outlined text-[12px]">trending_down</span>
                            -1% this week
                        </div>
</div>
<div>
<h3 class="font-label font-bold text-on-secondary-fixed-variant text-sm">JD Match Success</h3>
<p class="font-headline text-4xl font-extrabold text-on-secondary-fixed-variant">72%</p>
</div>
<div class="h-2 bg-on-secondary-fixed-variant/10 rounded-full overflow-hidden">
<div class="h-full bg-secondary w-[72%]"></div>
</div>
</div>
</section>
<!-- Dashboard Grid Layout -->
<div class="grid grid-cols-1 lg:grid-cols-3 gap-10">
<!-- Main Content (2/3) -->
<div class="lg:col-span-2 space-y-8">
<div>
<div class="flex items-center justify-between mb-6">
<h2 class="font-headline text-2xl font-bold">Active Resumes</h2>
<button class="text-sm font-label font-bold text-primary flex items-center gap-1 hover:underline">
                                View all
                                <span class="material-symbols-outlined text-sm">arrow_forward</span>
</button>
</div>
<!-- Resume Grid -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
<!-- Resume Card -->
<div class="tactile-card overflow-hidden group">
<div class="h-48 bg-surface-container-highest relative overflow-hidden">
<div class="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
<img alt="Resume thumbnail" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Close up of a clean professional resume layout on white paper" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgeA7g-5D1FFGDtuWnecey3Q1xPF5gOs6nFgiFRYQN1mOIyQtYUFBf0sjrIxh9cskE1Vx2esXgHZ8Dpn-8jO3VI-jJEXD99kvRp_D7snymqN-E45yCP4W3K31nBhoznMgEA_6eDFtEx58bjzF1Y08qjKWA3Ki138tEcCakEw1DuU8w9wHc-OCOQ_C2uzQrFhAORqkco-lK8Z3YJHrE5mWksi4lygH_Gp2kakzDGRgElfAv_MHdhNbNNsGPVQPsqUQ-RJafn7BcpFDl"/>
<div class="absolute top-4 right-4 bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-bold px-2 py-1 rounded-full border border-on-surface shadow-sm">
                                        MATCH 94%
                                    </div>
</div>
<div class="p-5 flex flex-col gap-4">
<div>
<h4 class="font-headline font-bold text-lg">Senior Product Designer</h4>
<p class="font-body text-xs text-on-surface-variant flex items-center gap-1">
<span class="material-symbols-outlined text-xs">schedule</span>
                                            Last edited 2 hours ago
                                        </p>
</div>
<button class="chunky-button bg-primary text-on-primary w-full py-3 rounded-xl font-label font-bold text-sm">
                                        Continue Editing
                                    </button>
</div>
</div>
<!-- Placeholder for Add New -->
<button class="border-2 border-dashed border-outline-variant rounded-2xl flex flex-col items-center justify-center gap-4 hover:bg-surface-container-low transition-colors group p-8">
<div class="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center border-2 border-outline-variant group-hover:border-primary group-hover:bg-primary-fixed transition-all">
<span class="material-symbols-outlined text-3xl text-outline group-hover:text-primary">add</span>
</div>
<p class="font-label font-bold text-on-surface-variant group-hover:text-primary">Create New Resume</p>
</button>
</div>
</div>
<!-- Mochii's Tip Box -->
<div class="bg-surface-container-highest rounded-3xl p-8 border-2 border-on-surface flex items-center gap-8 relative overflow-hidden">
<div class="absolute top-0 right-0 w-32 h-32 bg-primary-container opacity-10 rounded-full translate-x-10 -translate-y-10"></div>
<div class="w-24 h-24 flex-shrink-0 bg-white rounded-2xl border-2 border-on-surface rotate-[-4deg] overflow-hidden flex items-center justify-center p-2">
<img alt="Mochii illustration" class="w-full h-full object-cover rounded-xl" data-alt="A cute chubby white cartoon style cat face" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5d_JdyQFg9VPjsFQbXzoUBZB76El96AQvRU4KHtHlFJgN71JS42mjEHiEwdMDZKbq2ohttjcuJ8IWHY4Radf5uCafD7l7yGwAIqtx4Fbt4vzKr883z9j7BLlyI3gEunFk8Cbi4QOJz_W1vYhg1cob8dS0oQ5Pxd6ByvSfIhm9CnufW2SOuujyRm8GilwkEWNXfqctkiE-XHC8CLDDdaOQft9BXtGs_7jZsWYMvvlFenUkVXeNdvJoR1diKenvlceqmO3AGnNpeli5"/>
</div>
<div class="space-y-2 relative z-10">
<h4 class="font-headline font-extrabold text-xl">Mochii's Tip</h4>
<p class="font-body text-on-surface-variant leading-relaxed">
                                Alexander, adding your GitHub link could boost your score by another <span class="text-primary font-bold">8%</span>! 🐾 
                            </p>
<button class="text-sm font-label font-bold text-primary underline underline-offset-4 decoration-2">Add link now</button>
</div>
</div>
</div>
<!-- Sidebar (1/3) -->
<div class="space-y-8">
<div>
<h2 class="font-headline text-2xl font-bold mb-6">Quick Actions</h2>
<div class="flex flex-col gap-4">
<button class="tactile-card w-full p-4 flex items-center gap-4 text-left group">
<div class="w-12 h-12 bg-tertiary-fixed rounded-xl flex items-center justify-center border-2 border-on-surface group-hover:rotate-6 transition-transform">
<span class="material-symbols-outlined text-on-tertiary-fixed-variant">check_circle</span>
</div>
<div class="flex-1">
<p class="font-label font-bold text-sm">Run New ATS Check</p>
<p class="font-body text-xs text-on-surface-variant">Analyze against a job posting</p>
</div>
<span class="material-symbols-outlined text-on-surface-variant">chevron_right</span>
</button>
<button class="tactile-card w-full p-4 flex items-center gap-4 text-left group">
<div class="w-12 h-12 bg-secondary-fixed rounded-xl flex items-center justify-center border-2 border-on-surface group-hover:rotate-6 transition-transform">
<span class="material-symbols-outlined text-on-secondary-fixed-variant">match_word</span>
</div>
<div class="flex-1">
<p class="font-label font-bold text-sm">New JD Match</p>
<p class="font-body text-xs text-on-surface-variant">Compare your resume to skills</p>
</div>
<span class="material-symbols-outlined text-on-surface-variant">chevron_right</span>
</button>
<button class="tactile-card w-full p-4 flex items-center gap-4 text-left group">
<div class="w-12 h-12 bg-primary-fixed rounded-xl flex items-center justify-center border-2 border-on-surface group-hover:rotate-6 transition-transform">
<span class="material-symbols-outlined text-on-primary-fixed-variant">download</span>
</div>
<div class="flex-1">
<p class="font-label font-bold text-sm">Download Current PDF</p>
<p class="font-body text-xs text-on-surface-variant">Get your latest version</p>
</div>
<span class="material-symbols-outlined text-on-surface-variant">chevron_right</span>
</button>
</div>
</div>
<!-- Progress Card -->
<div class="tactile-card p-6 bg-surface-container-lowest">
<h3 class="font-headline font-bold mb-4">Profile Completeness</h3>
<div class="flex items-center gap-4 mb-6">
<div class="relative w-16 h-16">
<svg class="w-full h-full" viewbox="0 0 36 36">
<path class="stroke-current text-surface-container" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke-width="4"></path>
<path class="stroke-current text-primary" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke-dasharray="90, 100" stroke-linecap="round" stroke-width="4"></path>
</svg>
<div class="absolute inset-0 flex items-center justify-center">
<span class="font-headline font-bold text-xs">90%</span>
</div>
</div>
<p class="font-body text-xs text-on-surface-variant">Almost there! Your profile is highly visible to recruiters.</p>
</div>
<ul class="space-y-3">
<li class="flex items-center gap-2 text-xs font-label text-on-surface-variant">
<span class="material-symbols-outlined text-tertiary text-sm" style="font-variation-settings: 'FILL' 1;">check_circle</span>
                                Contact information added
                            </li>
<li class="flex items-center gap-2 text-xs font-label text-on-surface-variant">
<span class="material-symbols-outlined text-tertiary text-sm" style="font-variation-settings: 'FILL' 1;">check_circle</span>
                                Work experience detailed
                            </li>
<li class="flex items-center gap-2 text-xs font-label text-on-surface-variant">
<span class="material-symbols-outlined text-outline-variant text-sm">circle</span>
                                Link social portfolios (GitHub/Dribbble)
                            </li>
</ul>
</div>
</div>
</div>
</main>
</div>
</body></html>
```

## File: stitch_meowfolio_landing_page/DESIGN.md
```markdown
# Design System Strategy: The Tactile Dreamscape

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Tactile Dreamscape."** 

We are moving away from the "flat, sterile web" and toward a digital experience that feels like a collection of soft, physical objects resting on a warm, pillowy surface. While the aesthetic is "Kawaii," we avoid "childish" tropes by employing high-end editorial layouts: intentional asymmetry, dramatic typography scaling, and deep tonal layering. 

The goal is to create a "Gen-Z Premium" vibe—one that balances playful energy with a sophisticated, curated intentionality. We break the grid by allowing elements to overlap slightly, using the `primary-container` and `secondary-container` colors to create "islands" of content that feel floated rather than boxed.

---

## 2. Colors & Surface Philosophy
Color is not just decoration; it is our primary structural tool.

### Surface Hierarchy & Nesting
To achieve a premium look, we prohibit the use of 1px solid borders for sectioning. Boundaries must be defined through **Background Color Shifts** and **Nesting**.
- **The Base:** Use `surface` (#fdf9f3) for the outermost background.
- **The Foundation:** Use `surface-container-low` (#f7f3ed) for large content areas.
- **The Focus:** Place `surface-container-lowest` (#ffffff) cards on top of lower tiers to create a "natural lift."

### The "Glass & Gradient" Rule
Standard flat colors feel static. To provide "visual soul":
- **Floating Elements:** Use `surface-variant` at 60% opacity with a `20px` backdrop-blur to create a "frosted peach" effect.
- **Signature Gradients:** For Hero headers or Primary CTAs, use a subtle linear gradient transitioning from `primary` (#9d4223) to `primary-container` (#f4845f) at a 135-degree angle.

### Named Color Roles
- **Primary (`#9d4223` / `#f4845f`):** The "Pulse." Use for high-action items and brand moments.
- **Secondary (`#655781` / `#deccfd`):** The "Mood." Use for calm, supportive secondary actions.
- **Tertiary (`#3d6751` / `#81ad94`):** The "Accent." Use for success states, badges, or "Minty" highlights.

---

## 3. Typography: The Editorial Voice
We pair the friendly geometry of **Plus Jakarta Sans** with the invisible precision of **Inter**.

- **Display & Headlines (Plus Jakarta Sans):** These are the "personality" of the system. Use `display-lg` (3.5rem) with tight letter-spacing (-0.02em) for hero moments. The rounded terminals of the font should feel chunky and confident.
- **Body & Titles (Inter):** Inter provides the functional "cleanliness" required for readability. Use `body-lg` (1rem) for general reading to maintain a premium, spacious feel.
- **Editorial Contrast:** Always pair a `display-sm` headline with a much smaller `label-md` uppercase sub-header. This high-contrast scale creates a magazine-like quality that feels "Gen-Z Editorial" rather than "Standard SaaS."

---

## 4. Elevation & Depth: Tonal Layering
We move beyond shadows to define space.

### The Layering Principle
Depth is achieved by "stacking" the surface tiers. A `surface-container-highest` (#e6e2dc) navigation bar should sit atop a `surface-container` (#f1ede7) body. This creates a soft, tactile transition that is easier on the eyes than high-contrast lines.

### Ambient Shadows
When a physical "lift" is required (e.g., a modal or a primary button):
- **Value:** `0px 12px 32px`
- **Color:** Use `on-surface` (#1c1c18) at **4% to 8% opacity**. This mimics natural, soft ambient light. Never use pure black or high-opacity shadows.

### The "Ghost Border" Fallback
If accessibility demands a stroke, use a **Ghost Border**:
- **Token:** `outline-variant` (#dcc1b8) at **20% opacity**.
- **Rule:** Never use 100% opaque borders. They break the "Tactile Dreamscape" illusion.

---

## 5. Components

### Chunky Buttons
The heart of the Kawaii aesthetic.
- **Primary:** `primary` background, `on-primary` text. Border-radius: `full` (9999px) or `xl` (3rem).
- **Secondary:** `secondary-container` background, `on-secondary-container` text.
- **States:** On hover, apply a `1.5rem` soft shadow. On tap, scale the button down to `0.97` to provide a "squishy" physical feedback.

### Input Fields
Avoid the "boxy" look.
- **Style:** Use `surface-container-highest` as the background with no border.
- **Radius:** `md` (1.5rem).
- **Focus:** Transition the background to `primary-fixed` (#ffdbd0) rather than adding a heavy outline.

### Cards & Lists
- **The No-Divider Rule:** Never use horizontal lines to separate list items. Use vertical white space (`spacing-4` or `spacing-6`) or alternate background tints (`surface-container-low` vs `surface-container`).
- **Nesting:** A card should always be one "tier" higher than its parent container (e.g., a white `surface-container-lowest` card on a `surface-container` background).

### Signature Component: The "Bubble Badge"
A specialized chip for Gen-Z appeal. Use `tertiary-fixed` (#bfedd1) with `label-sm` bold text, with a `full` border radius. These should overlap the corners of cards or images slightly to break the "standard" alignment.

---

## 6. Do’s and Don’ts

### Do
- **Do** use intentional asymmetry. Align a headline to the left and a CTA to the far right with significant white space between them.
- **Do** use the `24` (8.5rem) spacing token for hero section padding to create a "high-end" airy feel.
- **Do** use "Soft Shadows" only on interactive elements; keep static elements grounded via tonal shifts.

### Don't
- **Don’t** use 1px solid lines or dividers. They make the UI feel "engineered" rather than "curated."
- **Don’t** use pure #000000 for text. Always use `on-surface` (#1c1c18) or `on-surface-variant` (#56423c) to keep the warmth of the cream background.
- **Don’t** crowd the interface. If you think there is enough white space, add 20% more. This system thrives on "Breathing Room."
```

## File: stitch_meowfolio_landing_page/edit_resume_updated_navigation.html
```html
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Resume Editor - MeowFolio</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;family=Inter:wght@300;400;500;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              "surface-bright": "#fdf9f3",
              "inverse-surface": "#31302d",
              "background": "#fdf9f3",
              "error-container": "#ffdad6",
              "tertiary": "#3d6751",
              "error": "#ba1a1a",
              "on-tertiary": "#ffffff",
              "on-primary-fixed": "#390b00",
              "secondary-fixed": "#eaddff",
              "primary-container": "#f4845f",
              "on-secondary-fixed": "#21143a",
              "surface-container-high": "#ebe8e2",
              "tertiary-fixed-dim": "#a4d1b6",
              "surface-variant": "#e6e2dc",
              "on-tertiary-fixed-variant": "#254f3a",
              "on-secondary-container": "#62547e",
              "primary-fixed": "#ffdbd0",
              "primary-fixed-dim": "#ffb59d",
              "on-primary-container": "#6c1e02",
              "on-error": "#ffffff",
              "on-secondary-fixed-variant": "#4d4068",
              "secondary": "#655781",
              "outline-variant": "#dcc1b8",
              "inverse-on-surface": "#f4f0ea",
              "surface-container-lowest": "#ffffff",
              "surface-container-highest": "#e6e2dc",
              "inverse-primary": "#ffb59d",
              "on-tertiary-fixed": "#002113",
              "secondary-container": "#deccfd",
              "on-secondary": "#ffffff",
              "on-tertiary-container": "#17412d",
              "surface-dim": "#dddad4",
              "outline": "#89726b",
              "on-error-container": "#93000a",
              "on-surface-variant": "#56423c",
              "tertiary-fixed": "#bfedd1",
              "on-primary": "#ffffff",
              "on-surface": "#1c1c18",
              "surface": "#fdf9f3",
              "tertiary-container": "#81ad94",
              "surface-tint": "#9d4223",
              "surface-container-low": "#f7f3ed",
              "primary": "#9d4223",
              "surface-container": "#f1ede7",
              "on-background": "#1c1c18",
              "secondary-fixed-dim": "#d0bfef",
              "on-primary-fixed-variant": "#7e2b0d"
            },
            fontFamily: {
              "headline": ["Plus Jakarta Sans"],
              "body": ["Inter"],
              "label": ["Plus Jakarta Sans"]
            },
            borderRadius: {"DEFAULT": "1rem", "lg": "2rem", "xl": "3rem", "full": "9999px"},
          },
        },
      }
    </script>
<style>
        body { font-family: 'Inter', sans-serif; background-color: #fdf9f3; }
        .font-headline { font-family: 'Plus Jakarta Sans', sans-serif; }
        .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }
        .tactile-shadow { box-shadow: 0px 8px 0px rgba(157, 66, 35, 0.1); }
        .paper-shadow { box-shadow: 0px 12px 32px rgba(28, 28, 24, 0.08); }
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e6e2dc; border-radius: 10px; }
        
        .accordion-content {
            max-height: 0;
            overflow: hidden;
            transition: max-height 0.3s ease-out, padding 0.3s ease;
        }
        details[open] .accordion-content {
            max-height: 1000px;
        }
        details > summary { list-style: none; }
        details > summary::-webkit-details-marker { display: none; }
    </style>
</head>
<body class="text-on-surface flex flex-col h-screen overflow-hidden">
<!-- Global Navigation Bar -->
<nav class="h-20 bg-surface-container-lowest border-b border-outline-variant/20 px-8 flex items-center justify-between z-30">
<div class="flex items-center gap-3">
<div class="w-10 h-10 bg-primary-container rounded-xl flex items-center justify-center tactile-shadow overflow-hidden">
<img alt="MeowFolio Logo" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAStCi4fEBcIIHo2ft7jS0U5TGZcDY81MZ8QqePnvtcZfqRWuwawV_bY1RWdeG8OTRnqvPi95EJaM0B3aD18-WdFF3IHThbEDzq_d50EL3vDKNuIYY8TNVp4i3Sd7IcVuWbYqmjl35XtWp6fjWcKtqvHtZ5TuxXzRKjaCsktpHH63Es0dYMfeHkx_EoJ_d92fEWRZ7NWWDr_rrM83Cc2XTnp02lLQ2jmbfN43USIEzAWOWj1-WVCTeRNZ5ZcpNII8eFMVL1IVpyvEuY"/>
</div>
<span class="font-headline font-extrabold text-2xl tracking-tight text-primary">MeowFolio</span>
</div>
<div class="hidden md:flex items-center bg-surface-container-low p-1 rounded-full border border-outline-variant/10">
<a class="px-6 py-2 rounded-full font-label font-bold text-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Dashboard</a>
<a class="px-6 py-2 rounded-full font-label font-bold text-sm bg-white text-primary shadow-sm" href="#">Resumes</a>
<a class="px-6 py-2 rounded-full font-label font-bold text-sm text-on-surface-variant hover:text-primary transition-colors" href="#">JD Analyzer</a>
<a class="px-6 py-2 rounded-full font-label font-bold text-sm text-on-surface-variant hover:text-primary transition-colors" href="#">ATS Scorer</a>
</div>
<div class="flex items-center gap-4">
<button class="bg-primary/10 text-primary px-6 py-2.5 rounded-full font-headline font-bold text-sm hover:bg-primary/20 transition-colors">
            Share
        </button>
<div class="flex items-center gap-2 pl-4 border-l border-outline-variant/30">
<div class="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center cursor-pointer">
<span class="material-symbols-outlined text-on-secondary-container">person</span>
</div>
<span class="material-symbols-outlined text-on-surface-variant cursor-pointer">expand_more</span>
</div>
</div>
</nav>
<div class="flex flex-1 overflow-hidden">
<!-- Main Content Area (Split View) -->
<main class="flex-1 flex overflow-hidden">
<!-- Editor Column -->
<section class="w-[45%] bg-surface-container-low flex flex-col overflow-y-auto custom-scrollbar">
<div class="px-12 py-10 max-w-2xl mx-auto w-full">
<!-- Inner Nav Tabs (Instead of sidebar) -->
<div class="flex items-center gap-2 mb-10 bg-surface-container-lowest p-1.5 rounded-2xl w-fit border border-outline-variant/10">
<button class="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-on-primary font-bold text-sm tactile-shadow">
<span class="material-symbols-outlined text-lg">edit_note</span>
                        Content
                    </button>
<button class="flex items-center gap-2 px-5 py-2.5 rounded-xl text-on-surface-variant hover:bg-surface-container-high font-bold text-sm transition-colors">
<span class="material-symbols-outlined text-lg">dashboard</span>
                        Templates
                    </button>
<button class="flex items-center gap-2 px-5 py-2.5 rounded-xl text-on-surface-variant hover:bg-surface-container-high font-bold text-sm transition-colors">
<span class="material-symbols-outlined text-lg">palette</span>
                        Design
                    </button>
</div>
<div class="mb-10">
<h2 class="font-headline text-4xl font-extrabold tracking-tight text-on-surface mb-2">Edit Details</h2>
<p class="text-on-surface-variant font-medium">Customize your professional profile identity.</p>
</div>
<!-- Accordion Wrapper -->
<div class="space-y-4">
<!-- Section: Personal Details -->
<details class="group bg-surface-container-lowest rounded-2xl overflow-hidden border border-outline-variant/10 tactile-shadow" open="">
<summary class="flex items-center justify-between px-6 py-5 cursor-pointer hover:bg-surface-container transition-colors">
<div class="flex items-center gap-4">
<div class="w-10 h-10 rounded-xl bg-primary-container/20 flex items-center justify-center">
<span class="material-symbols-outlined text-primary font-bold">person</span>
</div>
<h3 class="font-headline text-lg font-bold">Personal Details</h3>
</div>
<span class="material-symbols-outlined text-on-surface-variant transition-transform group-open:rotate-180">expand_more</span>
</summary>
<div class="accordion-content">
<div class="px-6 pb-8 pt-2">
<div class="grid grid-cols-2 gap-6">
<div class="col-span-2 space-y-2">
<label class="font-label text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-4">Full Name</label>
<input class="w-full bg-surface-container-highest border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-primary-fixed text-on-surface font-medium placeholder-on-surface-variant/40" type="text" value="Alexander Thompson"/>
</div>
<div class="col-span-2 space-y-2">
<label class="font-label text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-4">Job Title</label>
<input class="w-full bg-surface-container-highest border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-primary-fixed text-on-surface font-medium" type="text" value="Senior Product Designer"/>
</div>
<div class="space-y-2">
<label class="font-label text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-4">Email</label>
<input class="w-full bg-surface-container-highest border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-primary-fixed text-on-surface font-medium" placeholder="alex@dreamscape.io" type="email"/>
</div>
<div class="space-y-2">
<label class="font-label text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-4">Phone</label>
<input class="w-full bg-surface-container-highest border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-primary-fixed text-on-surface font-medium" placeholder="+1 (555) 000-0000" type="tel"/>
</div>
<div class="col-span-2 space-y-2">
<label class="font-label text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-4">Address</label>
<input class="w-full bg-surface-container-highest border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-primary-fixed text-on-surface font-medium" placeholder="San Francisco, CA" type="text"/>
</div>
</div>
</div>
</div>
</details>
<!-- Section: Professional Summary -->
<details class="group bg-surface-container-lowest rounded-2xl overflow-hidden border border-outline-variant/10">
<summary class="flex items-center justify-between px-6 py-5 cursor-pointer hover:bg-surface-container transition-colors">
<div class="flex items-center gap-4">
<div class="w-10 h-10 rounded-xl bg-primary-container/20 flex items-center justify-center">
<span class="material-symbols-outlined text-primary font-bold">auto_awesome</span>
</div>
<h3 class="font-headline text-lg font-bold">Professional Summary</h3>
</div>
<span class="material-symbols-outlined text-on-surface-variant transition-transform group-open:rotate-180">expand_more</span>
</summary>
<div class="accordion-content">
<div class="px-6 pb-8 pt-2 space-y-4">
<textarea class="w-full bg-surface-container-highest border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-primary-fixed text-on-surface font-medium resize-none" rows="5">Passionate Product Designer with 8+ years of experience in building scalable design systems and high-fidelity mobile experiences. Focused on merging tactile aesthetics with functional accessibility.</textarea>
<div class="flex justify-end pt-2">
<button class="flex items-center gap-2 text-primary font-bold text-sm bg-primary-fixed px-4 py-2 rounded-full">
<span class="material-symbols-outlined text-sm">magic_button</span>
                                        AI Rewrite
                                    </button>
</div>
</div>
</div>
</details>
<!-- Section: Education -->
<details class="group bg-surface-container-lowest rounded-2xl overflow-hidden border border-outline-variant/10">
<summary class="flex items-center justify-between px-6 py-5 cursor-pointer hover:bg-surface-container transition-colors">
<div class="flex items-center gap-4">
<div class="w-10 h-10 rounded-xl bg-primary-container/20 flex items-center justify-center">
<span class="material-symbols-outlined text-primary font-bold">school</span>
</div>
<h3 class="font-headline text-lg font-bold">Education</h3>
</div>
<span class="material-symbols-outlined text-on-surface-variant transition-transform group-open:rotate-180">expand_more</span>
</summary>
<div class="accordion-content">
<div class="px-6 pb-8 pt-2">
<button class="w-full py-4 border-2 border-dashed border-outline-variant rounded-xl font-bold text-on-surface-variant hover:bg-surface-container-highest transition-colors">
                                    + Add Education
                                </button>
</div>
</div>
</details>
<!-- Section: Experience -->
<details class="group bg-surface-container-lowest rounded-2xl overflow-hidden border border-outline-variant/10">
<summary class="flex items-center justify-between px-6 py-5 cursor-pointer hover:bg-surface-container transition-colors">
<div class="flex items-center gap-4">
<div class="w-10 h-10 rounded-xl bg-primary-container/20 flex items-center justify-center">
<span class="material-symbols-outlined text-primary font-bold">work</span>
</div>
<h3 class="font-headline text-lg font-bold">Experience</h3>
</div>
<span class="material-symbols-outlined text-on-surface-variant transition-transform group-open:rotate-180">expand_more</span>
</summary>
<div class="accordion-content">
<div class="px-6 pb-8 pt-2">
<button class="w-full py-4 border-2 border-dashed border-outline-variant rounded-xl font-bold text-on-surface-variant hover:bg-surface-container-highest transition-colors">
                                    + Add Work Experience
                                </button>
</div>
</div>
</details>
<!-- Section: Projects -->
<details class="group bg-surface-container-lowest rounded-2xl overflow-hidden border border-outline-variant/10">
<summary class="flex items-center justify-between px-6 py-5 cursor-pointer hover:bg-surface-container transition-colors">
<div class="flex items-center gap-4">
<div class="w-10 h-10 rounded-xl bg-primary-container/20 flex items-center justify-center">
<span class="material-symbols-outlined text-primary font-bold">folder</span>
</div>
<h3 class="font-headline text-lg font-bold">Projects</h3>
</div>
<span class="material-symbols-outlined text-on-surface-variant transition-transform group-open:rotate-180">expand_more</span>
</summary>
<div class="accordion-content">
<div class="px-6 pb-8 pt-2">
<button class="w-full py-4 border-2 border-dashed border-outline-variant rounded-xl font-bold text-on-surface-variant hover:bg-surface-container-highest transition-colors">
                                    + Add Project
                                </button>
</div>
</div>
</details>
</div>
<div class="mt-12 flex gap-4">
<button class="flex-1 bg-surface-container-highest py-4 rounded-xl font-headline font-bold hover:bg-surface-variant transition-colors">Save Draft</button>
<button class="flex-1 bg-secondary text-on-secondary py-4 rounded-xl font-headline font-bold tactile-shadow">Finish Content</button>
</div>
</div>
</section>
<!-- Preview Column -->
<section class="flex-1 bg-surface-variant flex flex-col items-center justify-start overflow-y-auto py-16 px-8 relative custom-scrollbar">
<!-- Zoom Controls -->
<div class="sticky top-0 self-end mb-8 flex items-center bg-surface-container-lowest rounded-full p-1 paper-shadow z-20">
<button class="w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface-container"><span class="material-symbols-outlined text-sm">remove</span></button>
<span class="px-3 font-label text-xs font-bold">100%</span>
<button class="w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface-container"><span class="material-symbols-outlined text-sm">add</span></button>
</div>
<!-- A4 Resume Preview -->
<div class="w-[595px] min-h-[842px] bg-white paper-shadow flex flex-col p-12 text-zinc-800">
<header class="border-b-2 border-zinc-900 pb-4 mb-6">
<h1 class="text-3xl font-serif font-bold tracking-tight uppercase">Alexander Thompson</h1>
<div class="flex justify-between items-center mt-2 text-[10px] font-medium text-zinc-600">
<span>SENIOR PRODUCT DESIGNER</span>
<div class="flex gap-3">
<span>alex@dreamscape.io</span>
<span>•</span>
<span>+1 (555) 000-0000</span>
<span>•</span>
<span>San Francisco, CA</span>
</div>
</div>
</header>
<div class="space-y-6">
<section>
<h2 class="text-xs font-bold border-b border-zinc-200 pb-1 mb-2 tracking-widest text-zinc-400 uppercase">Professional Summary</h2>
<p class="text-[11px] leading-relaxed italic">
                            Passionate Product Designer with 8+ years of experience in building scalable design systems and high-fidelity mobile experiences. Focused on merging tactile aesthetics with functional accessibility.
                        </p>
</section>
<section>
<h2 class="text-xs font-bold border-b border-zinc-200 pb-1 mb-3 tracking-widest text-zinc-400 uppercase">Experience</h2>
<div class="space-y-4">
<div>
<div class="flex justify-between items-baseline">
<h3 class="text-sm font-bold">Senior Designer • Dreamscape Labs</h3>
<span class="text-[10px] font-bold">2020 — Present</span>
</div>
<ul class="mt-1 list-disc list-inside text-[10px] leading-relaxed space-y-1 text-zinc-700">
<li>Led the redesign of the core mobile application, resulting in a 40% increase in user retention.</li>
<li>Architected the company's first internal design system, serving 12 cross-functional squads.</li>
<li>Mentored junior designers and conducted quarterly design sprints for rapid prototyping.</li>
</ul>
</div>
<div>
<div class="flex justify-between items-baseline">
<h3 class="text-sm font-bold">UI/UX Designer • Pixel Perfect Co.</h3>
<span class="text-[10px] font-bold">2017 — 2020</span>
</div>
<ul class="mt-1 list-disc list-inside text-[10px] leading-relaxed space-y-1 text-zinc-700">
<li>Developed responsive web interfaces for Fortune 500 clients in the fintech space.</li>
<li>Collaborated with engineering teams to bridge the gap between design vision and technical feasibility.</li>
</ul>
</div>
</div>
</section>
<section>
<h2 class="text-xs font-bold border-b border-zinc-200 pb-1 mb-3 tracking-widest text-zinc-400 uppercase">Education</h2>
<div class="flex justify-between items-baseline">
<h3 class="text-sm font-bold">B.A. Graphic Design • Rhode Island School of Design</h3>
<span class="text-[10px] font-bold">Class of 2016</span>
</div>
</section>
<section>
<h2 class="text-xs font-bold border-b border-zinc-200 pb-1 mb-3 tracking-widest text-zinc-400 uppercase">Skills</h2>
<div class="flex flex-wrap gap-y-1 gap-x-4 text-[10px] font-medium">
<span>Figma &amp; Adobe Suite</span>
<span>React &amp; Tailwind CSS</span>
<span>User Research</span>
<span>Design Systems</span>
<span>Prototyping</span>
</div>
</section>
</div>
</div>
<div class="mt-8 flex gap-4">
<button class="bg-surface-container-lowest px-4 py-2 rounded-full font-label text-xs font-bold paper-shadow flex items-center gap-2">
<span class="material-symbols-outlined text-sm">visibility</span>
                    Preview Mode
                </button>
<button class="bg-surface-container-lowest px-4 py-2 rounded-full font-label text-xs font-bold paper-shadow flex items-center gap-2">
<span class="material-symbols-outlined text-sm">print</span>
                    Print Marks
                </button>
</div>
</section>
</main>
</div>
<!-- Floating Mascot: Mochii -->
<div class="fixed bottom-8 right-8 z-50">
<div class="relative group">
<div class="absolute -top-16 right-0 bg-surface-container-lowest px-4 py-2 rounded-2xl rounded-br-none paper-shadow opacity-0 group-hover:opacity-100 transition-opacity border border-outline-variant/20 whitespace-nowrap">
<p class="font-label text-xs font-bold text-on-surface">Need a hand with your summary? ✨</p>
</div>
<div class="w-16 h-16 bg-primary-container rounded-full flex items-center justify-center tactile-shadow border-4 border-white cursor-pointer hover:scale-110 transition-transform">
<img alt="Mochii Mascot" class="w-10 h-10" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWrr94LyF14pxrqZ-YfC4g7IIUSwMgFUkNAQHX6aINnazDmjDJjBoBUOTwr4OI5rJia2GCmyP5Rm26JrVpxV7PXbkd88i8d8B0-hQgPNrvLGoATZuvgovvupVmTXlExGVto605UzbmhCPnA8My4za-dqp9n96fjgM9ypAVmEQd0-7z17icL84J3PvV8wo2VvvA1LW8ZP27xnJWXEsDMlkDDQf4afpPUiV8b16__UJTeOUJjV_nBCVAd8AY8ZLDj2DSmYkGTvk7bnyi"/>
</div>
</div>
</div>
<script>
    const details = document.querySelectorAll('details');
    details.forEach((targetDetail) => {
        targetDetail.addEventListener('click', (e) => {
            setTimeout(() => {
                if (targetDetail.open) {
                    details.forEach((detail) => {
                        if (detail !== targetDetail) {
                            detail.removeAttribute('open');
                            detail.classList.remove('tactile-shadow');
                        }
                    });
                    targetDetail.classList.add('tactile-shadow');
                } else {
                    targetDetail.classList.remove('tactile-shadow');
                }
            }, 0);
        });
    });
</script>
</body></html>
```

## File: stitch_meowfolio_landing_page/editor_customize_annotated_updates.html
```html
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Resume Editor - Tactile Dreamscape</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;family=Inter:wght@300;400;500;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              "surface-bright": "#fdf9f3",
              "inverse-surface": "#31302d",
              "background": "#fdf9f3",
              "error-container": "#ffdad6",
              "tertiary": "#3d6751",
              "error": "#ba1a1a",
              "on-tertiary": "#ffffff",
              "on-primary-fixed": "#390b00",
              "secondary-fixed": "#eaddff",
              "primary-container": "#f4845f",
              "on-secondary-fixed": "#21143a",
              "surface-container-high": "#ebe8e2",
              "tertiary-fixed-dim": "#a4d1b6",
              "surface-variant": "#e6e2dc",
              "on-tertiary-fixed-variant": "#254f3a",
              "on-secondary-container": "#62547e",
              "primary-fixed": "#ffdbd0",
              "primary-fixed-dim": "#ffb59d",
              "on-primary-container": "#6c1e02",
              "on-error": "#ffffff",
              "on-secondary-fixed-variant": "#4d4068",
              "secondary": "#655781",
              "outline-variant": "#dcc1b8",
              "inverse-on-surface": "#f4f0ea",
              "surface-container-lowest": "#ffffff",
              "surface-container-highest": "#e6e2dc",
              "inverse-primary": "#ffb59d",
              "on-tertiary-fixed": "#002113",
              "secondary-container": "#deccfd",
              "on-secondary": "#ffffff",
              "on-tertiary-container": "#17412d",
              "surface-dim": "#dddad4",
              "outline": "#89726b",
              "on-error-container": "#93000a",
              "on-surface-variant": "#56423c",
              "tertiary-fixed": "#bfedd1",
              "on-primary": "#ffffff",
              "on-surface": "#1c1c18",
              "surface": "#fdf9f3",
              "tertiary-container": "#81ad94",
              "surface-tint": "#9d4223",
              "surface-container-low": "#f7f3ed",
              "primary": "#9d4223",
              "surface-container": "#f1ede7",
              "on-background": "#1c1c18",
              "secondary-fixed-dim": "#d0bfef",
              "on-primary-fixed-variant": "#7e2b0d"
            },
            fontFamily: {
              "headline": ["Plus Jakarta Sans"],
              "body": ["Inter"],
              "label": ["Plus Jakarta Sans"]
            },
            borderRadius: {"DEFAULT": "1rem", "lg": "2rem", "xl": "3rem", "full": "9999px"},
          },
        },
      }
    </script>
<style>
        body { font-family: 'Inter', sans-serif; background-color: #fdf9f3; }
        .font-headline { font-family: 'Plus Jakarta Sans', sans-serif; }
        .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }
        .tactile-shadow { box-shadow: 0px 8px 0px rgba(157, 66, 35, 0.1); }
        .paper-shadow { box-shadow: 0px 12px 32px rgba(28, 28, 24, 0.08); }
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e6e2dc; border-radius: 10px; }

        input[type="range"] {
            -webkit-appearance: none;
            height: 8px;
            background: #e6e2dc;
            border-radius: 4px;
            outline: none;
        }
        input[type="range"]::-webkit-slider-thumb {
            -webkit-appearance: none;
            width: 20px;
            height: 20px;
            background: #9d4223;
            border-radius: 50%;
            cursor: pointer;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
    </style>
</head>
<body class="text-on-surface flex flex-col h-screen overflow-hidden">
<!-- TopNavBar -->
<nav class="h-20 bg-surface-container-lowest border-b border-outline-variant/20 px-8 flex items-center justify-between z-30">
<div class="flex items-center gap-4">
<div class="w-10 h-10 bg-primary-container rounded-xl flex items-center justify-center tactile-shadow">
<span class="material-symbols-outlined text-on-primary-container" style="font-variation-settings: 'FILL' 1;">description</span>
</div>
<span class="font-headline font-extrabold text-xl tracking-tight text-on-surface">Resume Editor</span>
</div>
<div class="flex items-center gap-8">
<div class="flex items-center gap-6">
<button class="font-label font-bold text-sm text-on-surface-variant hover:text-primary transition-colors">Dashboard</button>
<button class="font-label font-bold text-sm text-primary transition-colors">Resumes</button>
<button class="font-label font-bold text-sm text-on-surface-variant hover:text-primary transition-colors">JD Analyzer</button>
<button class="font-label font-bold text-sm text-on-surface-variant hover:text-primary transition-colors">ATS Scorer</button>
</div>
<div class="flex items-center gap-4 border-l border-outline-variant/30 pl-8">
<button class="bg-primary px-8 py-3 rounded-full font-headline font-bold text-on-primary tactile-shadow transition-transform hover:scale-[1.02] active:scale-[0.98]">
                Download
            </button>
</div>
</div>
</nav>
<div class="flex flex-1 overflow-hidden">
<!-- Main Content Area (Split View) -->
<main class="flex-1 flex overflow-hidden">
<!-- Editor Column (Customize View) -->
<section class="w-[45%] bg-surface-container-low flex flex-col overflow-y-auto custom-scrollbar border-r border-outline-variant/10">
<div class="px-12 py-10 max-w-2xl mx-auto w-full">
<div class="mb-10">
<h2 class="font-headline text-4xl font-extrabold tracking-tight text-on-surface mb-2">Customize</h2>
<p class="text-on-surface-variant font-medium">Fine-tune the typography and layout of your resume.</p>
</div>
<div class="space-y-8">
<!-- Font Type Selection -->
<div class="space-y-3">
<label class="font-label text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-2">Font Type</label>
<div class="grid grid-cols-3 gap-3 bg-surface-container rounded-2xl p-1.5 border border-outline-variant/10">
<button class="py-2.5 rounded-xl bg-white tactile-shadow text-sm font-bold text-on-surface">Sans</button>
<button class="py-2.5 rounded-xl text-sm font-bold text-on-surface-variant hover:bg-surface-container-highest transition-colors">Serif</button>
<button class="py-2.5 rounded-xl text-sm font-bold text-on-surface-variant hover:bg-surface-container-highest transition-colors">Mono</button>
</div>
</div>
<!-- Font Size -->
<div class="space-y-3">
<label class="font-label text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-2">Font Size</label>
<div class="grid grid-cols-3 gap-3 bg-surface-container rounded-2xl p-1.5 border border-outline-variant/10">
<button class="py-2.5 rounded-xl text-sm font-bold text-on-surface-variant hover:bg-surface-container-highest transition-colors">Small</button>
<button class="py-2.5 rounded-xl bg-white tactile-shadow text-sm font-bold text-on-surface">Medium</button>
<button class="py-2.5 rounded-xl text-sm font-bold text-on-surface-variant hover:bg-surface-container-highest transition-colors">Large</button>
</div>
</div>
<!-- Sliders Section -->
<div class="bg-surface-container-lowest rounded-3xl p-8 space-y-8 border border-outline-variant/10 tactile-shadow">
<!-- Margins -->
<div class="space-y-4">
<div class="flex justify-between items-center">
<label class="font-label text-xs font-bold uppercase tracking-widest text-on-surface-variant">Margins</label>
<span class="text-xs font-bold text-primary">24px</span>
</div>
<input class="w-full" max="48" min="8" type="range" value="24"/>
</div>
<!-- Section Spacing -->
<div class="space-y-4">
<div class="flex justify-between items-center">
<label class="font-label text-xs font-bold uppercase tracking-widest text-on-surface-variant">Section Spacing</label>
<span class="text-xs font-bold text-primary">16px</span>
</div>
<input class="w-full" max="32" min="4" type="range" value="16"/>
</div>
<!-- Line Height -->
<div class="space-y-4">
<div class="flex justify-between items-center">
<label class="font-label text-xs font-bold uppercase tracking-widest text-on-surface-variant">Line Height</label>
<span class="text-xs font-bold text-primary">1.5</span>
</div>
<input class="w-full" max="2" min="1" step="0.1" type="range" value="1.5"/>
</div>
</div>
<!-- Text Alignment -->
<div class="space-y-3">
<label class="font-label text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-2">Text Alignment</label>
<div class="grid grid-cols-2 gap-3 bg-surface-container rounded-2xl p-1.5 border border-outline-variant/10">
<button class="py-3 rounded-xl bg-white tactile-shadow flex items-center justify-center gap-2 font-bold text-sm">
<span class="material-symbols-outlined text-base">format_align_left</span>
                                Left
                            </button>
<button class="py-3 rounded-xl flex items-center justify-center gap-2 font-bold text-sm text-on-surface-variant hover:bg-surface-container-highest transition-colors">
<span class="material-symbols-outlined text-base">format_align_center</span>
                                Center
                            </button>
</div>
</div>
</div>
<div class="mt-12 flex gap-4">
<button class="flex-1 bg-surface-container-highest py-4 rounded-xl font-headline font-bold hover:bg-surface-variant transition-colors">Reset Defaults</button>
<button class="flex-1 bg-secondary text-on-secondary py-4 rounded-xl font-headline font-bold tactile-shadow">Apply Changes</button>
</div>
</div>
</section>
<!-- Preview Column -->
<section class="flex-1 bg-surface-variant flex flex-col items-center justify-start overflow-y-auto py-16 px-8 relative">
<!-- Zoom Controls -->
<div class="absolute top-8 right-8 flex items-center bg-surface-container-lowest rounded-full p-1 paper-shadow z-20">
<button class="w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface-container"><span class="material-symbols-outlined text-sm">remove</span></button>
<span class="px-3 font-label text-xs font-bold">100%</span>
<button class="w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface-container"><span class="material-symbols-outlined text-sm">add</span></button>
</div>
<!-- A4 Resume Preview -->
<div class="w-[595px] h-[842px] bg-white paper-shadow flex flex-col p-12 text-zinc-800">
<header class="border-b-2 border-zinc-900 pb-4 mb-6">
<h1 class="text-3xl font-serif font-bold tracking-tight uppercase">Alexander Thompson</h1>
<div class="flex justify-between items-center mt-2 text-[10px] font-medium text-zinc-600">
<span>SENIOR PRODUCT DESIGNER</span>
<div class="flex gap-3">
<span>alex@dreamscape.io</span>
<span>•</span>
<span>+1 (555) 000-0000</span>
<span>•</span>
<span>San Francisco, CA</span>
</div>
</div>
</header>
<div class="space-y-6">
<section>
<h2 class="text-xs font-bold border-b border-zinc-200 pb-1 mb-2 tracking-widest text-zinc-400 uppercase">Professional Summary</h2>
<p class="text-[11px] leading-relaxed italic">
                            Passionate Product Designer with 8+ years of experience in building scalable design systems and high-fidelity mobile experiences. Focused on merging tactile aesthetics with functional accessibility.
                        </p>
</section>
<section>
<h2 class="text-xs font-bold border-b border-zinc-200 pb-1 mb-3 tracking-widest text-zinc-400 uppercase">Experience</h2>
<div class="space-y-4">
<div>
<div class="flex justify-between items-baseline">
<h3 class="text-sm font-bold">Senior Designer • Dreamscape Labs</h3>
<span class="text-[10px] font-bold">2020 — Present</span>
</div>
<ul class="mt-1 list-disc list-inside text-[10px] leading-relaxed space-y-1 text-zinc-700">
<li>Led the redesign of the core mobile application, resulting in a 40% increase in user retention.</li>
<li>Architected the company's first internal design system, serving 12 cross-functional squads.</li>
<li>Mentored junior designers and conducted quarterly design sprints for rapid prototyping.</li>
</ul>
</div>
<div>
<div class="flex justify-between items-baseline">
<h3 class="text-sm font-bold">UI/UX Designer • Pixel Perfect Co.</h3>
<span class="text-[10px] font-bold">2017 — 2020</span>
</div>
<ul class="mt-1 list-disc list-inside text-[10px] leading-relaxed space-y-1 text-zinc-700">
<li>Developed responsive web interfaces for Fortune 500 clients in the fintech space.</li>
<li>Collaborated with engineering teams to bridge the gap between design vision and technical feasibility.</li>
</ul>
</div>
</div>
</section>
<section>
<h2 class="text-xs font-bold border-b border-zinc-200 pb-1 mb-3 tracking-widest text-zinc-400 uppercase">Education</h2>
<div class="flex justify-between items-baseline">
<h3 class="text-sm font-bold">B.A. Graphic Design • Rhode Island School of Design</h3>
<span class="text-[10px] font-bold">Class of 2016</span>
</div>
</section>
<section>
<h2 class="text-xs font-bold border-b border-zinc-200 pb-1 mb-3 tracking-widest text-zinc-400 uppercase">Skills</h2>
<div class="flex flex-wrap gap-y-1 gap-x-4 text-[10px] font-medium">
<span>Figma &amp; Adobe Suite</span>
<span>React &amp; Tailwind CSS</span>
<span>User Research</span>
<span>Design Systems</span>
<span>Prototyping</span>
</div>
</section>
</div>
</div>
<div class="mt-8 flex gap-4">
<button class="bg-surface-container-lowest px-4 py-2 rounded-full font-label text-xs font-bold paper-shadow flex items-center gap-2">
<span class="material-symbols-outlined text-sm">visibility</span>
                    Preview Mode
                </button>
<button class="bg-surface-container-lowest px-4 py-2 rounded-full font-label text-xs font-bold paper-shadow flex items-center gap-2">
<span class="material-symbols-outlined text-sm">print</span>
                    Print Marks
                </button>
</div>
</section>
</main>
</div>
<!-- Floating Mascot: Mochii -->
<div class="fixed bottom-8 right-8 z-50">
<div class="relative group">
<div class="absolute -top-16 right-0 bg-surface-container-lowest px-4 py-2 rounded-2xl rounded-br-none paper-shadow opacity-0 group-hover:opacity-100 transition-opacity border border-outline-variant/20 whitespace-nowrap">
<p class="font-label text-xs font-bold text-on-surface">Need a hand with your summary? ✨</p>
</div>
<div class="w-16 h-16 bg-primary-container rounded-full flex items-center justify-center tactile-shadow border-4 border-white cursor-pointer hover:scale-110 transition-transform">
<img alt="Mochii Mascot" class="w-10 h-10" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWrr94LyF14pxrqZ-YfC4g7IIUSwMgFUkNAQHX6aINnazDmjDJjBoBUOTwr4OI5rJia2GCmyP5Rm26JrVpxV7PXbkd88i8d8B0-hQgPNrvLGoATZuvgovvupVmTXlExGVto605UzbmhCPnA8My4za-dqp9n96fjgM9ypAVmEQd0-7z17icL84J3PvV8wo2VvvA1LW8ZP27xnJWXEsDMlkDDQf4afpPUiV8b16__UJTeOUJjV_nBCVAd8AY8ZLDj2DSmYkGTvk7bnyi"/>
</div>
</div>
</div>
</body></html>
```

## File: stitch_meowfolio_landing_page/editor_template_selection_updated_nav.html
```html
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Resume Editor - Tactile Dreamscape</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;family=Inter:wght@300;400;500;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              "surface-bright": "#fdf9f3",
              "inverse-surface": "#31302d",
              "background": "#fdf9f3",
              "error-container": "#ffdad6",
              "tertiary": "#3d6751",
              "error": "#ba1a1a",
              "on-tertiary": "#ffffff",
              "on-primary-fixed": "#390b00",
              "secondary-fixed": "#eaddff",
              "primary-container": "#f4845f",
              "on-secondary-fixed": "#21143a",
              "surface-container-high": "#ebe8e2",
              "tertiary-fixed-dim": "#a4d1b6",
              "surface-variant": "#e6e2dc",
              "on-tertiary-fixed-variant": "#254f3a",
              "on-secondary-container": "#62547e",
              "primary-fixed": "#ffdbd0",
              "primary-fixed-dim": "#ffb59d",
              "on-primary-container": "#6c1e02",
              "on-error": "#ffffff",
              "on-secondary-fixed-variant": "#4d4068",
              "secondary": "#655781",
              "outline-variant": "#dcc1b8",
              "inverse-on-surface": "#f4f0ea",
              "surface-container-lowest": "#ffffff",
              "surface-container-highest": "#e6e2dc",
              "inverse-primary": "#ffb59d",
              "on-tertiary-fixed": "#002113",
              "secondary-container": "#deccfd",
              "on-secondary": "#ffffff",
              "on-tertiary-container": "#17412d",
              "surface-dim": "#dddad4",
              "outline": "#89726b",
              "on-error-container": "#93000a",
              "on-surface-variant": "#56423c",
              "tertiary-fixed": "#bfedd1",
              "on-primary": "#ffffff",
              "on-surface": "#1c1c18",
              "surface": "#fdf9f3",
              "tertiary-container": "#81ad94",
              "surface-tint": "#9d4223",
              "surface-container-low": "#f7f3ed",
              "primary": "#9d4223",
              "surface-container": "#f1ede7",
              "on-background": "#1c1c18",
              "secondary-fixed-dim": "#d0bfef",
              "on-primary-fixed-variant": "#7e2b0d"
            },
            fontFamily: {
              "headline": ["Plus Jakarta Sans"],
              "body": ["Inter"],
              "label": ["Plus Jakarta Sans"]
            },
            borderRadius: {"DEFAULT": "1rem", "lg": "2rem", "xl": "3rem", "full": "9999px"},
          },
        },
      }
    </script>
<style>
        body { font-family: 'Inter', sans-serif; background-color: #fdf9f3; }
        .font-headline { font-family: 'Plus Jakarta Sans', sans-serif; }
        .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }
        .tactile-shadow { box-shadow: 0px 8px 0px rgba(157, 66, 35, 0.1); }
        .paper-shadow { box-shadow: 0px 12px 32px rgba(28, 28, 24, 0.08); }
        .custom-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e6e2dc; border-radius: 10px; }
        
        .template-card {
            border: 2px solid #e6e2dc;
            transition: all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        .template-card:hover {
            border-color: #f4845f;
            transform: translateY(-2px);
        }
        .template-card.active {
            border-color: #9d4223;
            background-color: #ffffff;
            box-shadow: 0px 4px 12px rgba(157, 66, 35, 0.1);
        }
        .template-card.active .check-badge {
            display: flex;
        }

        .nav-link {
            position: relative;
            padding: 0.5rem 1rem;
            font-weight: 700;
            font-family: 'Plus Jakarta Sans', sans-serif;
            color: #56423c;
            transition: all 0.2s ease;
        }
        .nav-link:hover { color: #9d4223; }
        .nav-link.active { color: #9d4223; }
        .nav-link.active::after {
            content: '';
            position: absolute;
            bottom: -2px;
            left: 1rem;
            right: 1rem;
            height: 3px;
            background: #9d4223;
            border-radius: 99px;
        }
    </style>
</head>
<body class="text-on-surface flex flex-col h-screen overflow-hidden">
<!-- TopNavBar -->
<nav class="h-20 bg-surface-container-lowest border-b border-outline-variant/20 px-8 flex items-center justify-between z-30 shrink-0">
<div class="flex items-center gap-4 w-1/4">
<div class="w-10 h-10 bg-primary-container rounded-xl flex items-center justify-center tactile-shadow">
<span class="material-symbols-outlined text-on-primary-container" style="font-variation-settings: 'FILL' 1;">description</span>
</div>
<span class="font-headline font-extrabold text-xl tracking-tight text-on-surface">Resume Editor</span>
</div>
<div class="flex items-center justify-center gap-2 flex-1">
<a class="nav-link" href="#">Dashboard</a>
<a class="nav-link active" href="#">Resumes</a>
<a class="nav-link" href="#">JD Analyzer</a>
<a class="nav-link" href="#">ATS Scorer</a>
</div>
<div class="flex items-center justify-end w-1/4">
<div class="relative group">
<button class="w-12 h-12 flex items-center justify-center rounded-2xl bg-surface-container-low border-2 border-outline-variant/20 tactile-shadow hover:bg-surface-container-high transition-colors">
<span class="material-symbols-outlined text-primary" style="font-variation-settings: 'FILL' 1;">account_circle</span>
</button>
<!-- Dropdown -->
<div class="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl paper-shadow border border-outline-variant/20 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
<a class="flex items-center gap-3 px-4 py-3 hover:bg-surface-container-low transition-colors text-sm font-bold font-headline text-on-surface" href="#">
<span class="material-symbols-outlined text-lg">person</span>
                        My Profile
                    </a>
<div class="h-px bg-outline-variant/10 mx-2 my-1"></div>
<a class="flex items-center gap-3 px-4 py-3 hover:bg-surface-container-low transition-colors text-sm font-bold font-headline text-error" href="#">
<span class="material-symbols-outlined text-lg text-error">logout</span>
                        Logout
                    </a>
</div>
</div>
</div>
</nav>
<div class="flex flex-1 overflow-hidden">
<!-- Main Content Area (Split View) - Full Width now that sidebar is gone -->
<main class="flex-1 flex overflow-hidden">
<!-- Editor Column: Template Choice -->
<section class="w-1/2 bg-surface-container-low flex flex-col overflow-hidden">
<div class="px-8 pt-10 pb-6 w-full shrink-0">
<div class="mb-8">
<h2 class="font-headline text-3xl font-extrabold tracking-tight text-on-surface mb-2">Choose Template</h2>
<p class="text-on-surface-variant text-sm font-medium">Select a layout that best represents your professional story.</p>
</div>
<!-- Filter Tabs -->
<div class="flex items-center gap-2 overflow-x-auto pb-2 custom-scrollbar no-scrollbar">
<button class="px-5 py-2 rounded-full bg-primary text-on-primary font-label text-sm font-bold shadow-sm whitespace-nowrap">All</button>
<button class="px-5 py-2 rounded-full bg-surface-container-lowest text-on-surface-variant border border-outline-variant/20 font-label text-sm font-bold hover:bg-white transition-colors whitespace-nowrap">Minimal</button>
<button class="px-5 py-2 rounded-full bg-surface-container-lowest text-on-surface-variant border border-outline-variant/20 font-label text-sm font-bold hover:bg-white transition-colors whitespace-nowrap">Two-column</button>
<button class="px-5 py-2 rounded-full bg-surface-container-lowest text-on-surface-variant border border-outline-variant/20 font-label text-sm font-bold hover:bg-white transition-colors whitespace-nowrap">Compact</button>
<button class="px-5 py-2 rounded-full bg-surface-container-lowest text-on-surface-variant border border-outline-variant/20 font-label text-sm font-bold hover:bg-white transition-colors whitespace-nowrap">Modern</button>
<button class="px-5 py-2 rounded-full bg-surface-container-lowest text-on-surface-variant border border-outline-variant/20 font-label text-sm font-bold hover:bg-white transition-colors whitespace-nowrap">Creative</button>
</div>
</div>
<div class="flex-1 overflow-y-auto custom-scrollbar px-8 pb-10">
<div class="grid grid-cols-2 gap-6">
<!-- Template Card 1: Minimal -->
<div class="template-card active group relative bg-surface-container-lowest p-3 rounded-2xl cursor-pointer">
<div class="aspect-[3/4] bg-surface-variant rounded-xl overflow-hidden mb-3 relative border border-outline-variant/10">
<div class="absolute inset-0 p-4 flex flex-col gap-2">
<div class="w-2/3 h-1.5 bg-white/80 rounded-full"></div>
<div class="w-full h-1 bg-white/40 rounded-full"></div>
<div class="w-full h-1 bg-white/40 rounded-full"></div>
<div class="w-1/2 h-1 bg-white/40 rounded-full mb-2"></div>
<div class="flex-1 bg-white/60 rounded-lg"></div>
<div class="flex-1 bg-white/60 rounded-lg"></div>
</div>
<div class="check-badge absolute bottom-3 right-3 w-8 h-8 bg-primary rounded-full hidden items-center justify-center text-white shadow-lg z-10">
<span class="material-symbols-outlined text-xl">check</span>
</div>
</div>
<div class="px-1">
<h3 class="font-headline text-base font-bold text-on-surface mb-1">MeowFolio Minimal</h3>
<p class="text-on-surface-variant text-[11px] leading-tight line-clamp-2">Clean, sophisticated, and focused on high readability.</p>
</div>
</div>
<!-- Template Card 2: Two-Column -->
<div class="template-card group relative bg-surface-container-lowest p-3 rounded-2xl cursor-pointer">
<div class="aspect-[3/4] bg-surface-variant rounded-xl overflow-hidden mb-3 relative border border-outline-variant/10">
<div class="absolute inset-0 flex">
<div class="w-1/3 h-full bg-white/20 border-r border-white/10"></div>
<div class="w-2/3 h-full p-4 flex flex-col gap-2">
<div class="w-3/4 h-1.5 bg-white/80 rounded-full"></div>
<div class="w-full h-8 bg-white/40 rounded-lg mt-1"></div>
<div class="w-full h-8 bg-white/40 rounded-lg"></div>
<div class="w-full h-8 bg-white/40 rounded-lg"></div>
</div>
</div>
<div class="check-badge absolute bottom-3 right-3 w-8 h-8 bg-primary rounded-full hidden items-center justify-center text-white shadow-lg z-10">
<span class="material-symbols-outlined text-xl">check</span>
</div>
</div>
<div class="px-1">
<h3 class="font-headline text-base font-bold text-on-surface mb-1">MeowFolio Two-Column</h3>
<p class="text-on-surface-variant text-[11px] leading-tight line-clamp-2">A balanced layout with a dedicated skill sidebar.</p>
</div>
</div>
<!-- Template Card 3: Compact -->
<div class="template-card group relative bg-surface-container-lowest p-3 rounded-2xl cursor-pointer">
<div class="aspect-[3/4] bg-surface-variant rounded-xl overflow-hidden mb-3 relative border border-outline-variant/10">
<div class="absolute inset-0 p-4 flex flex-col items-center">
<div class="w-1/2 h-2 bg-white/80 rounded-full mb-4"></div>
<div class="grid grid-cols-2 gap-2 w-full mb-3">
<div class="h-8 bg-white/40 rounded-lg"></div>
<div class="h-8 bg-white/40 rounded-lg"></div>
<div class="h-8 bg-white/40 rounded-lg"></div>
<div class="h-8 bg-white/40 rounded-lg"></div>
</div>
<div class="w-full flex-1 bg-white/60 rounded-lg"></div>
</div>
<div class="check-badge absolute bottom-3 right-3 w-8 h-8 bg-primary rounded-full hidden items-center justify-center text-white shadow-lg z-10">
<span class="material-symbols-outlined text-xl">check</span>
</div>
</div>
<div class="px-1">
<h3 class="font-headline text-base font-bold text-on-surface mb-1">MeowFolio Compact</h3>
<p class="text-on-surface-variant text-[11px] leading-tight line-clamp-2">High-density layout for extensive experiences.</p>
</div>
</div>
<!-- Template Card 4: Modern -->
<div class="template-card group relative bg-surface-container-lowest p-3 rounded-2xl cursor-pointer">
<div class="aspect-[3/4] bg-surface-variant rounded-xl overflow-hidden mb-3 relative border border-outline-variant/10">
<div class="absolute inset-0 p-4">
<div class="flex gap-2 items-center mb-4">
<div class="w-8 h-8 rounded-full bg-white/60"></div>
<div class="flex-1 flex flex-col gap-1">
<div class="w-3/4 h-1.5 bg-white/80 rounded-full"></div>
<div class="w-1/2 h-1 bg-white/40 rounded-full"></div>
</div>
</div>
<div class="w-full h-12 bg-white/40 rounded-lg mb-2"></div>
<div class="w-full h-12 bg-white/40 rounded-lg"></div>
<div class="w-full h-12 bg-white/40 rounded-lg"></div>
</div>
<div class="check-badge absolute bottom-3 right-3 w-8 h-8 bg-primary rounded-full hidden items-center justify-center text-white shadow-lg z-10">
<span class="material-symbols-outlined text-xl">check</span>
</div>
</div>
<div class="px-1">
<h3 class="font-headline text-base font-bold text-on-surface mb-1">MeowFolio Modern</h3>
<p class="text-on-surface-variant text-[11px] leading-tight line-clamp-2">Sleek typography and bold sections for impact.</p>
</div>
</div>
</div>
</div>
<!-- Footer Buttons -->
<div class="p-8 border-t border-outline-variant/10 bg-surface-container-low shrink-0 flex gap-4">
<button class="flex-1 bg-surface-container-highest py-3.5 rounded-xl font-headline font-bold hover:bg-surface-variant transition-colors border-2 border-outline-variant/20 text-sm">Back to Content</button>
<button class="flex-1 bg-secondary text-on-secondary py-3.5 rounded-xl font-headline font-bold tactile-shadow border-2 border-white/20 text-sm">Confirm Template</button>
</div>
</section>
<!-- Preview Column -->
<section class="flex-1 bg-surface-variant flex flex-col items-center justify-start overflow-y-auto py-12 px-8 relative">
<!-- Zoom Controls -->
<div class="absolute top-6 right-8 flex items-center bg-surface-container-lowest rounded-full p-1 paper-shadow z-20 border-2 border-outline-variant/10">
<button class="w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface-container"><span class="material-symbols-outlined text-sm">remove</span></button>
<span class="px-3 font-label text-xs font-bold">100%</span>
<button class="w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface-container"><span class="material-symbols-outlined text-sm">add</span></button>
</div>
<!-- A4 Resume Preview -->
<div class="w-[595px] h-[842px] bg-white paper-shadow flex flex-col p-12 text-zinc-800 shrink-0">
<header class="border-b-2 border-zinc-900 pb-4 mb-6">
<h1 class="text-3xl font-serif font-bold tracking-tight uppercase">Alexander Thompson</h1>
<div class="flex justify-between items-center mt-2 text-[10px] font-medium text-zinc-600">
<span>SENIOR PRODUCT DESIGNER</span>
<div class="flex gap-3">
<span>alex@dreamscape.io</span>
<span>•</span>
<span>+1 (555) 000-0000</span>
<span>•</span>
<span>San Francisco, CA</span>
</div>
</div>
</header>
<div class="space-y-6">
<section>
<h2 class="text-xs font-bold border-b border-zinc-200 pb-1 mb-2 tracking-widest text-zinc-400 uppercase">Professional Summary</h2>
<p class="text-[11px] leading-relaxed italic">
                                Passionate Product Designer with 8+ years of experience in building scalable design systems and high-fidelity mobile experiences. Focused on merging tactile aesthetics with functional accessibility.
                            </p>
</section>
<section>
<h2 class="text-xs font-bold border-b border-zinc-200 pb-1 mb-3 tracking-widest text-zinc-400 uppercase">Experience</h2>
<div class="space-y-4">
<div>
<div class="flex justify-between items-baseline">
<h3 class="text-sm font-bold">Senior Designer • Dreamscape Labs</h3>
<span class="text-[10px] font-bold">2020 — Present</span>
</div>
<ul class="mt-1 list-disc list-inside text-[10px] leading-relaxed space-y-1 text-zinc-700">
<li>Led the redesign of the core mobile application, resulting in a 40% increase in user retention.</li>
<li>Architected the company's first internal design system, serving 12 cross-functional squads.</li>
<li>Mentored junior designers and conducted quarterly design sprints for rapid prototyping.</li>
</ul>
</div>
<div>
<div class="flex justify-between items-baseline">
<h3 class="text-sm font-bold">UI/UX Designer • Pixel Perfect Co.</h3>
<span class="text-[10px] font-bold">2017 — 2020</span>
</div>
<ul class="mt-1 list-disc list-inside text-[10px] leading-relaxed space-y-1 text-zinc-700">
<li>Developed responsive web interfaces for Fortune 500 clients in the fintech space.</li>
<li>Collaborated with engineering teams to bridge the gap between design vision and technical feasibility.</li>
</ul>
</div>
</div>
</section>
<section>
<h2 class="text-xs font-bold border-b border-zinc-200 pb-1 mb-3 tracking-widest text-zinc-400 uppercase">Education</h2>
<div class="flex justify-between items-baseline">
<h3 class="text-sm font-bold">B.A. Graphic Design • Rhode Island School of Design</h3>
<span class="text-[10px] font-bold">Class of 2016</span>
</div>
</section>
<section>
<h2 class="text-xs font-bold border-b border-zinc-200 pb-1 mb-3 tracking-widest text-zinc-400 uppercase">Skills</h2>
<div class="flex flex-wrap gap-y-1 gap-x-4 text-[10px] font-medium">
<span>Figma &amp; Adobe Suite</span>
<span>React &amp; Tailwind CSS</span>
<span>User Research</span>
<span>Design Systems</span>
<span>Prototyping</span>
</div>
</section>
</div>
</div>
<div class="mt-8 mb-12 flex gap-4">
<button class="bg-surface-container-lowest px-4 py-2 rounded-full font-label text-xs font-bold paper-shadow flex items-center gap-2 border border-outline-variant/10">
<span class="material-symbols-outlined text-sm">visibility</span>
                        Preview Mode
                    </button>
<button class="bg-surface-container-lowest px-4 py-2 rounded-full font-label text-xs font-bold paper-shadow flex items-center gap-2 border border-outline-variant/10">
<span class="material-symbols-outlined text-sm">print</span>
                        Print Marks
                    </button>
<button class="bg-primary text-on-primary px-6 py-2 rounded-full font-label text-xs font-bold tactile-shadow flex items-center gap-2 border border-white/20">
<span class="material-symbols-outlined text-sm">download</span>
                        Download Resume
                    </button>
</div>
</section>
</main>
</div>
<!-- Floating Mascot: Mochii -->
<div class="fixed bottom-8 right-8 z-50">
<div class="relative group">
<div class="absolute -top-16 right-0 bg-surface-container-lowest px-4 py-2 rounded-2xl rounded-br-none paper-shadow opacity-0 group-hover:opacity-100 transition-opacity border border-outline-variant/20 whitespace-nowrap">
<p class="font-label text-xs font-bold text-on-surface">Need help choosing a template? ✨</p>
</div>
<div class="w-16 h-16 bg-primary-container rounded-full flex items-center justify-center tactile-shadow border-4 border-white cursor-pointer hover:scale-110 transition-transform">
<img alt="Mochii Mascot" class="w-10 h-10" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWrr94LyF14pxrqZ-YfC4g7IIUSwMgFUkNAQHX6aINnazDmjDJjBoBUOTwr4OI5rJia2GCmyP5Rm26JrVpxV7PXbkd88i8d8B0-hQgPNrvLGoATZuvgovvupVmTXlExGVto605UzbmhCPnA8My4za-dqp9n96fjgM9ypAVmEQd0-7z17icL84J3PvV8wo2VvvA1LW8ZP27xnJWXEsDMlkDDQf4afpPUiV8b16__UJTeOUJjV_nBCVAd8AY8ZLDj2DSmYkGTvk7bnyi"/>
</div>
</div>
</div>
<script>
        // Selection logic for template cards
        const templateCards = document.querySelectorAll('.template-card');
        templateCards.forEach((card) => {
            card.addEventListener('click', () => {
                templateCards.forEach(c => c.classList.remove('active'));
                card.classList.add('active');
            });
        });

        // Filter tabs logic
        const filterBtns = document.querySelectorAll('.flex.items-center.gap-2.overflow-x-auto button');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => {
                    b.classList.remove('bg-primary', 'text-on-primary', 'shadow-sm');
                    b.classList.add('bg-surface-container-lowest', 'text-on-surface-variant', 'border', 'border-outline-variant/20');
                });
                btn.classList.remove('bg-surface-container-lowest', 'text-on-surface-variant', 'border', 'border-outline-variant/20');
                btn.classList.add('bg-primary', 'text-on-primary', 'shadow-sm');
            });
        });
    </script>
</body></html>
```

## File: stitch_meowfolio_landing_page/Home.tsx
```typescript
import { Link } from 'react-router-dom';

export default function Home({ onSaveResumeClick }: { onSaveResumeClick: () => void }) {
  return (
    <>
      {/* HERO SECTION */}
      <section className="relative pt-24 pb-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 relative z-10">
            <div className="inline-flex items-center gap-2 bg-lavender text-charcoal px-4 py-2 rounded-full font-label font-bold text-sm card-border shadow-tactile-sm">
              Free forever. No watermarks. 🐾
            </div>
            <h1 className="font-headline text-6xl md:text-7xl chunky-heading leading-[1.1] text-on-surface">
              Build resumes that <span className="text-coral underline decoration-4 underline-offset-8">actually</span> get read.
            </h1>
            <p className="text-xl md:text-2xl text-on-surface-variant max-w-lg font-medium">
              Even a cat got hired. You're next. 🐾
            </p>
            <div className="flex flex-col sm:flex-row gap-6 pt-4">
              <Link to="/build" className="bg-coral text-white px-10 py-5 rounded-xl font-headline font-bold text-lg flex items-center justify-center gap-2 card-border shadow-tactile hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all">
                Build my resume
                <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
              <button className="bg-white text-charcoal px-10 py-5 rounded-xl font-headline font-bold text-lg card-border shadow-tactile hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all">
                Upload my resume
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="relative z-10 bg-white p-4 rounded-xl card-border shadow-tactile-lg rotate-2">
              <img className="rounded-lg w-full h-auto aspect-[3/4] object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1GemEAI1_X_CTwyqXcV5H_6FL2u3K3BfRjPooa8D-ZgNbYM-ghISfigGaBq_zLrVepSbwM_EDDUR19ldlJ472mdj1XueHaN-6aT_GmT2AneBqawatu7OnUojtBcTSE5DeYKXRd7K9bChIC4Sjc0Ec3Zjg40suPfDYDoYoUufzBDU91Qz1lmD9KbrDcMtSwuRqvp8P9if4raD3nsln6dIIY9556M5AOExWBfyiKXnpIfUwnS_6QgMPx4qcjh1NvffpVW3c4uItpTGt" alt="Modern professional resume layout with clean typography" />
            </div>
          </div>
        </div>
      </section>

      {/* MOCHII'S STORY STRIP */}
      <section className="py-24 px-6 relative border-y-2 border-charcoal bg-white/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <h2 className="font-headline text-4xl chunky-heading text-on-surface">✨ How one cat changed everything. ✨</h2>
            <p className="text-on-surface-variant font-bold flex items-center gap-2">Swipe to see Mochii's journey <span className="material-symbols-outlined">east</span></p>
          </div>
          <div className="flex gap-8 overflow-x-auto hide-scrollbar pb-12 snap-x snap-mandatory">
            {/* Card 1 */}
            <div className="flex-none w-80 snap-center bg-white p-6 rounded-xl card-border shadow-tactile">
              <div className="w-full aspect-square bg-cream rounded-lg mb-6 card-border overflow-hidden">
                <img className="w-full h-full object-contain" src="/Prof_Mochii.png" alt="A cute orange cat typing on a tiny laptop" />
              </div>
              <p className="font-bold text-lg leading-snug">Mochii starts his job search journey.</p>
            </div>
            {/* Card 2 */}
            <div className="flex-none w-80 snap-center bg-white p-6 rounded-xl card-border shadow-tactile">
              <div className="w-full aspect-square bg-lavender/30 rounded-lg mb-6 card-border flex items-center justify-center text-charcoal">
                <span className="material-symbols-outlined text-8xl">mail</span>
              </div>
              <p className="font-bold text-lg leading-snug">Sent 47 resumes to top tech companies.</p>
            </div>
            {/* Card 3 */}
            <div className="flex-none w-80 snap-center bg-white p-6 rounded-xl card-border shadow-tactile">
              <div className="w-full aspect-square bg-cream rounded-lg mb-6 card-border overflow-hidden">
                <img className="w-full h-full object-contain" src="/Rejected_Mochii.png" alt="Sad cat looking at a rejection email screen" />
              </div>
              <p className="font-bold text-lg leading-snug">47 rejections. "Not enough experience in napping."</p>
            </div>
            {/* Card 4 */}
            <div className="flex-none w-80 snap-center bg-white p-6 rounded-xl card-border shadow-tactile-lg border-coral border-2">
              <div className="w-full aspect-square bg-coral/20 rounded-lg mb-6 card-border flex items-center justify-center">
                <span className="material-symbols-outlined text-coral text-8xl" style={{ fontVariationSettings: "'FILL' 1" }}>pets</span>
              </div>
              <p className="font-bold text-lg leading-snug">Discovers MeowFolio. A glimmer of hope!</p>
            </div>
            {/* Card 5 */}
            <div className="flex-none w-80 snap-center bg-white p-6 rounded-xl card-border shadow-tactile">
              <div className="w-full aspect-square bg-mint/30 rounded-lg mb-6 card-border flex items-center justify-center text-charcoal">
                <span className="material-symbols-outlined text-8xl">bolt</span>
              </div>
              <p className="font-bold text-lg leading-snug">Builds a professional resume in 20 minutes.</p>
            </div>
            {/* Card 6 */}
            <div className="flex-none w-80 snap-center bg-white p-6 rounded-xl card-border shadow-tactile">
              <div className="w-full aspect-square bg-cream rounded-lg mb-6 card-border overflow-hidden">
                <img className="w-full h-full object-contain" src="/Mochii_Graduation.png" alt="Happy cat wearing a small necktie looking professional" />
              </div>
              <p className="font-bold text-lg leading-snug">HIRED! Senior Treat Officer at Global Meow Inc.</p>
            </div>
            {/* CTA Card */}
            <div className="flex-none w-80 snap-center bg-coral p-8 rounded-xl card-border shadow-tactile-lg flex flex-col items-center justify-center text-center">
              <h3 className="font-headline text-3xl chunky-heading mb-6 text-white">Write your story</h3>
              <Link to="/build" className="bg-white text-charcoal px-8 py-4 rounded-full font-bold card-border shadow-tactile hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all">Get Started Now</Link>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <h2 className="font-headline text-5xl chunky-heading mb-8">Everything you need.</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <span className="bg-lavender text-charcoal px-6 py-2 rounded-full font-label font-bold text-sm card-border shadow-tactile-sm">Free forever</span>
            <span className="bg-mint text-charcoal px-6 py-2 rounded-full font-label font-bold text-sm card-border shadow-tactile-sm">No watermarks</span>
            <span className="bg-coral text-white px-6 py-2 rounded-full font-label font-bold text-sm card-border shadow-tactile-sm">ATS-ready</span>
          </div>
        </div>
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">
          {/* Feature 1 */}
          <div className="bg-white p-10 rounded-xl card-border shadow-tactile hover:translate-y-[-4px] transition-transform">
            <div className="w-16 h-16 bg-coral/20 rounded-xl flex items-center justify-center mb-8 card-border">
              <span className="material-symbols-outlined text-coral text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>edit_square</span>
            </div>
            <h3 className="font-headline text-2xl chunky-heading mb-4">Build from Scratch</h3>
            <p className="text-on-surface-variant leading-relaxed font-medium">Our guided builder asks the right questions to highlight your true potential, even if you're starting from zero.</p>
          </div>
          {/* Feature 2 */}
          <div className="bg-white p-10 rounded-xl card-border shadow-tactile hover:translate-y-[-4px] transition-transform">
            <div className="w-16 h-16 bg-mint/20 rounded-xl flex items-center justify-center mb-8 card-border">
              <span className="material-symbols-outlined text-mint text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>upload_file</span>
            </div>
            <h3 className="font-headline text-2xl chunky-heading mb-4">Upload & Refine</h3>
            <p className="text-on-surface-variant leading-relaxed font-medium">Have an old PDF? Upload it and let our AI polish the formatting and tone to modern standards instantly.</p>
          </div>
          {/* Feature 3 */}
          <div className="bg-white p-10 rounded-xl card-border shadow-tactile hover:translate-y-[-4px] transition-transform">
            <div className="w-16 h-16 bg-lavender/20 rounded-xl flex items-center justify-center mb-8 card-border">
              <span className="material-symbols-outlined text-secondary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>analytics</span>
            </div>
            <h3 className="font-headline text-2xl chunky-heading mb-4">Match & Score</h3>
            <p className="text-on-surface-variant leading-relaxed font-medium">Get a real-time score against any job description to ensure you're passing the robot screeners.</p>
          </div>
        </div>
      </section>

      {/* TEMPLATE PREVIEW */}
      <section className="py-32 px-6 bg-white/30 border-y-2 border-charcoal">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <h2 className="font-headline text-5xl chunky-heading mb-4">Pick your vibe.</h2>
          <p className="text-on-surface-variant text-lg font-bold">Curated layouts for every industry.</p>
        </div>
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
          {/* Template 1 */}
          <div className="relative group">
            <div className="absolute -top-4 -right-2 z-20 bg-mint text-charcoal px-4 py-1 rounded-full font-label font-bold text-xs card-border shadow-tactile-sm">Mint</div>
            <div className="bg-white p-2 rounded-xl card-border shadow-tactile group-hover:translate-y-[-8px] transition-all">
              <img className="w-full aspect-[3/4] object-cover rounded-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDu08sEBhgpzcu4OK9aJVEWlugSrznHPcBLyI7TEvqho3tugmH1rWG87DPH7sPdEFT2xebXjM7GWTSNZi_-skPLHbrzr_gkFFYSEsOkwjCQbui0u54nppT7ctRIc7bR1daMLUe-2B-mm9gVVTto5uMp3c-Re3wGtysMEub61_4t-nTvVmiLhSsgjkZYnKEER1ckHPU6NNPzvs_lvfTtE6EQiiEQRkEj2fxa2BdYvn4HTOS2ZQ6OAi9LWLx2xZycVMeCg_9WGbYQCA0b" alt="Minimalist resume template with clean lines" />
            </div>
            <h4 className="font-headline chunky-heading text-xl mt-8 text-center">The Minimalist</h4>
          </div>
          {/* Template 2 */}
          <div className="relative group md:-translate-y-8">
            <div className="absolute -top-4 -right-2 z-20 bg-coral text-white px-4 py-1 rounded-full font-label font-bold text-xs card-border shadow-tactile-sm">Most popular</div>
            <div className="bg-white p-2 rounded-xl card-border shadow-tactile-lg group-hover:translate-y-[-8px] transition-all">
              <img className="w-full aspect-[3/4] object-cover rounded-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDg-uxduf0Me7nK21MztT6__-NFYT5H0IomtvqHWBSE6o-c7NFj31w5OpxXQDi0hdMHgnvMgwN3pES1UUrr4So_y4e62KO1RHIybBMm635BD2PkYMfai9B_rFXyaHH0vybrfgASXGHoZoVhI4nM01b7pXdd8FiXSRX92JwGZRti3MR6XbAlwlzdOsdeoRacPLkQnTa1h6ugogHWWBs4FboHzNgAQYoUATbAWI2dPQjy3btW9R4V_0lurA_Z44zWhwgJ4POMBLQWsFD9" alt="Bold professional resume template with accent colors" />
            </div>
            <h4 className="font-headline chunky-heading text-xl mt-8 text-center">The Compact</h4>
          </div>
          {/* Template 3 */}
          <div className="relative group">
            <div className="absolute -top-4 -right-2 z-20 bg-lavender text-charcoal px-4 py-1 rounded-full font-label font-bold text-xs card-border shadow-tactile-sm">Lavender</div>
            <div className="bg-white p-2 rounded-xl card-border shadow-tactile group-hover:translate-y-[-8px] transition-all">
              <img className="w-full aspect-[3/4] object-cover rounded-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxSx1_nqnqzkZ0c1VrnsqbhyrTYWtWIwfw2fXGkqt5DsnRpMhVf1f6lcPcDk08KQVa-BdIVuCXAreUfCASHP5U8MYN0wEfTqu4IIzKD8p9v_Pu95diyfqH06iJGIYoAqvMKOlF2dmptZ10b6mwfUs88A3usFtTWi1ss0w1_gKHNKeuWXunf_a9I4fqg0KI1fSbXRMrLYYs3POSIOA5Ha4RTfJUU7kmPv9c3pEZG--pvK5-7NRBPm6eINGeiqvTaqd73hoDAsf4xV26" alt="Elegant two column resume layout" />
            </div>
            <h4 className="font-headline chunky-heading text-xl mt-8 text-center">The Two-Column</h4>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20">
          <div className="hidden lg:block sticky top-32 h-fit">
            <div className="bg-white p-3 rounded-2xl card-border shadow-tactile-lg relative">
              <img className="w-full h-[500px] object-contain rounded-xl" src="/Prof_Mochii.png" alt="Smart cat wearing reading glasses looking like a professor" />
              <div className="absolute -bottom-6 -right-6 -left-6 bg-coral p-6 rounded-xl card-border shadow-tactile">
                <p className="font-headline chunky-heading text-xl italic text-white">"Curious about something? I've got the answers right here, human."</p>
                <p className="text-sm mt-2 font-black text-white">— Professor Mochii</p>
              </div>
            </div>
          </div>
          <div>
            <h2 className="font-headline text-5xl chunky-heading mb-12">Got questions?</h2>
            <div className="space-y-6">
              {/* Q1 */}
              <div className="bg-white p-8 rounded-xl card-border shadow-tactile">
                <h3 className="font-black text-xl mb-4 flex justify-between items-center">
                  Is it really free?
                  <span className="material-symbols-outlined text-coral">expand_more</span>
                </h3>
                <p className="text-on-surface-variant font-medium">Yes! Our core builder, 3 main templates, and PDF exports are 100% free with no watermarks ever.</p>
              </div>
              {/* Q2 */}
              <div className="bg-white p-8 rounded-xl card-border shadow-tactile">
                <h3 className="font-black text-xl mb-4 flex justify-between items-center">
                  Can I create multiple resumes?
                  <span className="material-symbols-outlined text-coral">expand_more</span>
                </h3>
                <p className="text-on-surface-variant font-medium">Absolutely. You can maintain up to 5 different versions of your resume for different job roles.</p>
              </div>
              {/* Q3 */}
              <div className="bg-white p-8 rounded-xl card-border shadow-tactile">
                <h3 className="font-black text-xl mb-4 flex justify-between items-center">
                  Which formats are supported?
                  <span className="material-symbols-outlined text-coral">expand_more</span>
                </h3>
                <p className="text-on-surface-variant font-medium">Export as PDF (best for formatting) or TXT (best for some legacy portals). We're working on Word export soon.</p>
              </div>
              {/* Q4 */}
              <div className="bg-white p-8 rounded-xl card-border shadow-tactile">
                <h3 className="font-black text-xl mb-4 flex justify-between items-center">
                  Is my data private?
                  <span className="material-symbols-outlined text-coral">expand_more</span>
                </h3>
                <p className="text-on-surface-variant font-medium">We don't sell your data. Your info is encrypted and only used to generate your beautiful resumes.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
```

## File: stitch_meowfolio_landing_page/jd_analyzer_initial_input_state.html
```html
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;family=Inter:wght@400;500;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              "on-primary-fixed": "#390b00",
              "secondary-fixed-dim": "#d0bfef",
              "surface-bright": "#fdf9f3",
              "secondary": "#655781",
              "outline": "#89726b",
              "on-secondary": "#ffffff",
              "on-background": "#1c1c18",
              "surface": "#fdf9f3",
              "inverse-surface": "#31302d",
              "error-container": "#ffdad6",
              "on-primary": "#ffffff",
              "surface-container-low": "#f7f3ed",
              "on-tertiary": "#ffffff",
              "outline-variant": "#dcc1b8",
              "on-error": "#ffffff",
              "tertiary-container": "#81ad94",
              "on-tertiary-fixed": "#002113",
              "surface-container": "#f1ede7",
              "on-secondary-container": "#62547e",
              "surface-tint": "#9d4223",
              "primary-fixed": "#ffdbd0",
              "on-tertiary-fixed-variant": "#254f3a",
              "on-primary-fixed-variant": "#7e2b0d",
              "on-error-container": "#93000a",
              "tertiary-fixed-dim": "#a4d1b6",
              "error": "#ba1a1a",
              "inverse-primary": "#ffb59d",
              "tertiary-fixed": "#bfedd1",
              "background": "#fdf9f3",
              "on-secondary-fixed-variant": "#4d4068",
              "on-primary-container": "#6c1e02",
              "inverse-on-surface": "#f4f0ea",
              "primary-fixed-dim": "#ffb59d",
              "surface-container-lowest": "#ffffff",
              "surface-container-high": "#ebe8e2",
              "secondary-container": "#deccfd",
              "surface-dim": "#dddad4",
              "primary": "#9d4223",
              "on-tertiary-container": "#17412d",
              "surface-container-highest": "#e6e2dc",
              "on-surface-variant": "#56423c",
              "on-surface": "#1c1c18",
              "surface-variant": "#e6e2dc",
              "secondary-fixed": "#eaddff",
              "tertiary": "#3d6751",
              "on-secondary-fixed": "#21143a",
              "primary-container": "#f4845f"
            },
            fontFamily: {
              "headline": ["Plus Jakarta Sans"],
              "body": ["Inter"],
              "label": ["Plus Jakarta Sans"]
            },
            borderRadius: {"DEFAULT": "1rem", "lg": "2rem", "xl": "3rem", "full": "9999px"},
          },
        },
      }
    </script>
<style>
      .material-symbols-outlined {
        font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
      }
      .glass-card {
        background: rgba(230, 226, 220, 0.6);
        backdrop-filter: blur(20px);
      }
      .custom-shadow {
        box-shadow: 0px 12px 32px rgba(28, 28, 24, 0.06);
      }
      body {
        background-color: #fdf9f3;
        color: #1c1c18;
      }
      .nav-link-active {
        color: #9d4223;
        font-weight: 700;
        position: relative;
      }
      .nav-link-active::after {
        content: '';
        position: absolute;
        bottom: -4px;
        left: 0;
        width: 100%;
        height: 2px;
        background-color: #9d4223;
        border-radius: 9999px;
      }
      .resume-skeleton {
        background: linear-gradient(135deg, #ffffff 0%, #f7f3ed 100%);
        box-shadow: inset 0 0 0 1px rgba(137, 114, 107, 0.1);
      }
    </style>
</head>
<body class="font-body antialiased min-h-screen flex flex-col">
<!-- TopNavBar -->
<nav class="h-20 px-8 flex items-center justify-between bg-surface-container border-b border-outline-variant/20 sticky top-0 z-50 w-full">
<div class="flex items-center gap-4 w-1/4">
<div class="w-10 h-10 bg-primary-container rounded-lg flex items-center justify-center">
<span class="material-symbols-outlined text-on-primary-container" style="font-variation-settings: 'FILL' 1;">pets</span>
</div>
<span class="font-headline font-extrabold text-2xl tracking-tight text-on-surface">MeowFolio</span>
</div>
<!-- Center Navigation Links -->
<div class="flex items-center gap-8 justify-center flex-1">
<a class="font-label text-on-surface-variant hover:text-on-surface transition-colors" href="#">Dashboard</a>
<a class="font-label text-on-surface-variant hover:text-on-surface transition-colors" href="#">Resumes</a>
<a class="font-label nav-link-active" href="#">JD Analyzer</a>
<a class="font-label text-on-surface-variant hover:text-on-surface transition-colors" href="#">ATS Scorer</a>
</div>
<!-- Right Action Items -->
<div class="flex items-center justify-end gap-6 w-1/4">
<!-- User Profile Icon with Dropdown -->
<div class="relative group">
<div class="flex items-center gap-1 cursor-pointer">
<div class="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-fixed">
<img alt="User Profile Icon" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcJP14wtmre-YIUTVM9YzZDc5UNmURSygGM3cyjrgRDZ1DWTuGRkXMgjjLPcWB3AD87ov3ZMkLLymT3HvRz5spNCnnG1_YIg0DWUwP0WLilRVmjjGhdtYQJ7CzA-wNm5m8ik56C_EXvcgBYza6W44Hh9fptSwJI-fL5cVdbjQaNo9brn5uMw8JdTlGITb5q4eGMXBu4NxbBZmEOMik0fTKuZkz2-b7W-0FqoUuV_9qPyWlXoU8eraKkD2nSv1vPGqD47TL3saVgaYn"/>
</div>
<span class="material-symbols-outlined text-on-surface-variant text-lg">expand_more</span>
</div>
<!-- Dropdown Menu -->
<div class="absolute right-0 mt-2 w-48 bg-surface-container-lowest border border-outline-variant/20 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[60] py-2">
<a class="flex items-center gap-3 px-4 py-2 text-on-surface-variant hover:bg-surface-container-high transition-colors font-label text-sm" href="#">
<span class="material-symbols-outlined text-lg">person</span>
                        My Profile
                    </a>
<div class="h-px bg-outline-variant/10 my-1"></div>
<a class="flex items-center gap-3 px-4 py-2 text-error hover:bg-error-container/20 transition-colors font-label text-sm" href="#">
<span class="material-symbols-outlined text-lg">logout</span>
                        Logout
                    </a>
</div>
</div>
</div>
</nav>
<div class="flex flex-1 overflow-hidden w-full">
<!-- Main Workspace (Full Width) -->
<main class="flex-1 flex overflow-hidden p-6 gap-6 bg-surface">
<!-- Left Panel: Input Area -->
<section class="w-[40%] flex flex-col gap-6 overflow-y-auto pr-2">
<div class="bg-surface-container-low p-8 rounded-lg flex flex-col gap-8 flex-1 border border-outline-variant/10">
<header>
<span class="font-label text-xs font-bold uppercase tracking-widest text-primary mb-2 block">Preparation</span>
<h1 class="font-headline text-3xl font-extrabold text-on-surface">JD Analysis</h1>
</header>
<div class="flex flex-col gap-4">
<label class="font-label font-bold text-on-surface-variant ml-2">Select Resume</label>
<!-- High-fidelity Resume Card -->
<div class="group relative bg-surface-container-lowest rounded-2xl p-4 custom-shadow border border-outline-variant/10 cursor-pointer hover:border-primary/30 transition-all overflow-hidden">
<div class="resume-skeleton w-full aspect-[3/4] rounded-lg p-6 flex flex-col gap-4 mb-4">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-full bg-primary-fixed shrink-0"></div>
<div class="flex-1 space-y-2">
<div class="h-2 w-1/2 bg-outline-variant/30 rounded"></div>
<div class="h-2 w-1/4 bg-outline-variant/20 rounded"></div>
</div>
</div>
<div class="space-y-3 pt-4 border-t border-outline-variant/10">
<div class="h-2 w-full bg-outline-variant/20 rounded"></div>
<div class="h-2 w-full bg-outline-variant/20 rounded"></div>
<div class="h-2 w-3/4 bg-outline-variant/20 rounded"></div>
</div>
<div class="space-y-3 pt-2">
<div class="h-2 w-full bg-outline-variant/20 rounded"></div>
<div class="h-2 w-5/6 bg-outline-variant/20 rounded"></div>
</div>
<div class="mt-auto flex justify-between items-end">
<div class="h-8 w-8 bg-tertiary-fixed rounded-sm"></div>
<div class="h-2 w-1/4 bg-outline-variant/10 rounded"></div>
</div>
</div>
<div class="flex items-center justify-between px-2">
<div class="flex flex-col min-w-0">
<span class="text-[10px] font-bold text-primary uppercase tracking-tighter">Active Resume</span>
<span class="font-bold text-on-surface truncate">Product_Designer_Senior_2024.pdf</span>
</div>
<button class="w-8 h-8 flex items-center justify-center rounded-full bg-surface-container text-on-surface-variant hover:bg-primary-container hover:text-on-primary-container transition-colors">
<span class="material-symbols-outlined text-lg">swap_horiz</span>
</button>
</div>
</div>
</div>
</div>
</section>
<!-- Right Panel: Analysis Results -->
<section class="w-[60%] flex flex-col gap-6 overflow-y-auto"><div class="bg-surface-container-low p-8 rounded-lg flex flex-col gap-8 flex-1 border border-outline-variant/10">
<header>
<span class="font-label text-xs font-bold uppercase tracking-widest text-primary mb-2 block">Step 2</span>
<h2 class="font-headline text-3xl font-extrabold text-on-surface">Job Description</h2>
</header>
<div class="flex flex-col gap-4 flex-1">
<label class="font-label font-bold text-on-surface-variant ml-2">Paste Job Description</label>
<textarea class="w-full flex-1 min-h-[250px] bg-surface-container-highest border-none rounded-xl p-6 focus:ring-2 focus:ring-primary-fixed text-on-surface placeholder:text-outline/50 resize-none font-body leading-relaxed" placeholder="Copy and paste the job role requirements here..."></textarea>
</div>
<div class="relative flex items-center py-4">
<div class="flex-grow border-t border-outline-variant/20"></div>
<span class="flex-shrink mx-4 font-label font-bold text-outline/40">or</span>
<div class="flex-grow border-t border-outline-variant/20"></div>
</div>
<div class="flex flex-col gap-4">
<label class="font-label font-bold text-on-surface-variant ml-2">Upload a Job Description</label>
<div class="border-2 border-dashed border-outline-variant/30 bg-surface-container-lowest/50 rounded-2xl p-8 flex flex-col items-center justify-center gap-3 hover:bg-surface-container-lowest hover:border-primary/50 transition-all cursor-pointer group">
<div class="w-12 h-12 rounded-full bg-primary-fixed/30 flex items-center justify-center group-hover:scale-110 transition-transform">
<span class="material-symbols-outlined text-primary">upload_file</span>
</div>
<div class="text-center">
<p class="font-bold text-on-surface">Click to upload or drag &amp; drop</p>
<p class="text-xs text-on-surface-variant">PDF, DOCX, or TXT (Max. 5MB)</p>
</div>
</div>
</div>
<button class="w-full py-4 bg-primary text-on-primary font-headline font-bold text-lg rounded-full custom-shadow hover:scale-[1.02] active:scale-[0.97] transition-all flex items-center justify-center gap-3 mt-4">
<span class="material-symbols-outlined">query_stats</span>
        Start Analysis
    </button>
</div></section>
</main>
</div>
</body></html>
```

## File: stitch_meowfolio_landing_page/jd_analyzer_layout_refinement.html
```html
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;family=Inter:wght@400;500;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              "on-primary-fixed": "#390b00",
              "secondary-fixed-dim": "#d0bfef",
              "surface-bright": "#fdf9f3",
              "secondary": "#655781",
              "outline": "#89726b",
              "on-secondary": "#ffffff",
              "on-background": "#1c1c18",
              "surface": "#fdf9f3",
              "inverse-surface": "#31302d",
              "error-container": "#ffdad6",
              "on-primary": "#ffffff",
              "surface-container-low": "#f7f3ed",
              "on-tertiary": "#ffffff",
              "outline-variant": "#dcc1b8",
              "on-error": "#ffffff",
              "tertiary-container": "#81ad94",
              "on-tertiary-fixed": "#002113",
              "surface-container": "#f1ede7",
              "on-secondary-container": "#62547e",
              "surface-tint": "#9d4223",
              "primary-fixed": "#ffdbd0",
              "on-tertiary-fixed-variant": "#254f3a",
              "on-primary-fixed-variant": "#7e2b0d",
              "on-error-container": "#93000a",
              "tertiary-fixed-dim": "#a4d1b6",
              "error": "#ba1a1a",
              "inverse-primary": "#ffb59d",
              "tertiary-fixed": "#bfedd1",
              "background": "#fdf9f3",
              "on-secondary-fixed-variant": "#4d4068",
              "on-primary-container": "#6c1e02",
              "inverse-on-surface": "#f4f0ea",
              "primary-fixed-dim": "#ffb59d",
              "surface-container-lowest": "#ffffff",
              "surface-container-high": "#ebe8e2",
              "secondary-container": "#deccfd",
              "surface-dim": "#dddad4",
              "primary": "#9d4223",
              "on-tertiary-container": "#17412d",
              "surface-container-highest": "#e6e2dc",
              "on-surface-variant": "#56423c",
              "on-surface": "#1c1c18",
              "surface-variant": "#e6e2dc",
              "secondary-fixed": "#eaddff",
              "tertiary": "#3d6751",
              "on-secondary-fixed": "#21143a",
              "primary-container": "#f4845f"
            },
            fontFamily: {
              "headline": ["Plus Jakarta Sans"],
              "body": ["Inter"],
              "label": ["Plus Jakarta Sans"]
            },
            borderRadius: {"DEFAULT": "1rem", "lg": "2rem", "xl": "3rem", "full": "9999px"},
          },
        },
      }
    </script>
<style>
      .material-symbols-outlined {
        font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
      }
      .glass-card {
        background: rgba(230, 226, 220, 0.6);
        backdrop-filter: blur(20px);
      }
      .custom-shadow {
        box-shadow: 0px 12px 32px rgba(28, 28, 24, 0.06);
      }
      body {
        background-color: #fdf9f3;
        color: #1c1c18;
      }
      .nav-link-active {
        color: #9d4223;
        font-weight: 700;
        position: relative;
      }
      .nav-link-active::after {
        content: '';
        position: absolute;
        bottom: -4px;
        left: 0;
        width: 100%;
        height: 2px;
        background-color: #9d4223;
        border-radius: 9999px;
      }
      .resume-skeleton {
        background: linear-gradient(135deg, #ffffff 0%, #f7f3ed 100%);
        box-shadow: inset 0 0 0 1px rgba(137, 114, 107, 0.1);
      }
    </style>
</head>
<body class="font-body antialiased min-h-screen flex flex-col">
<!-- TopNavBar -->
<nav class="h-20 px-8 flex items-center justify-between bg-surface-container border-b border-outline-variant/20 sticky top-0 z-50 w-full">
<div class="flex items-center gap-4 w-1/4">
<div class="w-10 h-10 bg-primary-container rounded-lg flex items-center justify-center">
<span class="material-symbols-outlined text-on-primary-container" style="font-variation-settings: 'FILL' 1;">pets</span>
</div>
<span class="font-headline font-extrabold text-2xl tracking-tight text-on-surface">MeowFolio</span>
</div>
<!-- Center Navigation Links -->
<div class="flex items-center gap-8 justify-center flex-1">
<a class="font-label text-on-surface-variant hover:text-on-surface transition-colors" href="#">Dashboard</a>
<a class="font-label text-on-surface-variant hover:text-on-surface transition-colors" href="#">Resumes</a>
<a class="font-label nav-link-active" href="#">JD Analyzer</a>
<a class="font-label text-on-surface-variant hover:text-on-surface transition-colors" href="#">ATS Scorer</a>
</div>
<!-- Right Action Items -->
<div class="flex items-center justify-end gap-6 w-1/4">
<!-- User Profile Icon with Dropdown -->
<div class="relative group">
<div class="flex items-center gap-1 cursor-pointer">
<div class="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-fixed">
<img alt="User Profile Icon" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcJP14wtmre-YIUTVM9YzZDc5UNmURSygGM3cyjrgRDZ1DWTuGRkXMgjjLPcWB3AD87ov3ZMkLLymT3HvRz5spNCnnG1_YIg0DWUwP0WLilRVmjjGhdtYQJ7CzA-wNm5m8ik56C_EXvcgBYza6W44Hh9fptSwJI-fL5cVdbjQaNo9brn5uMw8JdTlGITb5q4eGMXBu4NxbBZmEOMik0fTKuZkz2-b7W-0FqoUuV_9qPyWlXoU8eraKkD2nSv1vPGqD47TL3saVgaYn"/>
</div>
<span class="material-symbols-outlined text-on-surface-variant text-lg">expand_more</span>
</div>
<!-- Dropdown Menu -->
<div class="absolute right-0 mt-2 w-48 bg-surface-container-lowest border border-outline-variant/20 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[60] py-2">
<a class="flex items-center gap-3 px-4 py-2 text-on-surface-variant hover:bg-surface-container-high transition-colors font-label text-sm" href="#">
<span class="material-symbols-outlined text-lg">person</span>
                        My Profile
                    </a>
<div class="h-px bg-outline-variant/10 my-1"></div>
<a class="flex items-center gap-3 px-4 py-2 text-error hover:bg-error-container/20 transition-colors font-label text-sm" href="#">
<span class="material-symbols-outlined text-lg">logout</span>
                        Logout
                    </a>
</div>
</div>
</div>
</nav>
<div class="flex flex-1 overflow-hidden w-full">
<!-- Main Workspace (Full Width) -->
<main class="flex-1 flex overflow-hidden p-6 gap-6 bg-surface">
<!-- Left Panel: Input Area -->
<section class="w-[40%] flex flex-col gap-6 overflow-y-auto pr-2">
<div class="bg-surface-container-low p-8 rounded-lg flex flex-col gap-8 flex-1 border border-outline-variant/10">
<header>
<span class="font-label text-xs font-bold uppercase tracking-widest text-primary mb-2 block">Preparation</span>
<h1 class="font-headline text-3xl font-extrabold text-on-surface">JD Analysis</h1>
</header>
<div class="flex flex-col gap-4">
<label class="font-label font-bold text-on-surface-variant ml-2">Select Resume</label>
<!-- High-fidelity Resume Card -->
<div class="group relative bg-surface-container-lowest rounded-2xl p-4 custom-shadow border border-outline-variant/10 cursor-pointer hover:border-primary/30 transition-all overflow-hidden">
<div class="resume-skeleton w-full aspect-[3/4] rounded-lg p-6 flex flex-col gap-4 mb-4">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-full bg-primary-fixed shrink-0"></div>
<div class="flex-1 space-y-2">
<div class="h-2 w-1/2 bg-outline-variant/30 rounded"></div>
<div class="h-2 w-1/4 bg-outline-variant/20 rounded"></div>
</div>
</div>
<div class="space-y-3 pt-4 border-t border-outline-variant/10">
<div class="h-2 w-full bg-outline-variant/20 rounded"></div>
<div class="h-2 w-full bg-outline-variant/20 rounded"></div>
<div class="h-2 w-3/4 bg-outline-variant/20 rounded"></div>
</div>
<div class="space-y-3 pt-2">
<div class="h-2 w-full bg-outline-variant/20 rounded"></div>
<div class="h-2 w-5/6 bg-outline-variant/20 rounded"></div>
</div>
<div class="mt-auto flex justify-between items-end">
<div class="h-8 w-8 bg-tertiary-fixed rounded-sm"></div>
<div class="h-2 w-1/4 bg-outline-variant/10 rounded"></div>
</div>
</div>
<div class="flex items-center justify-between px-2">
<div class="flex flex-col min-w-0">
<span class="text-[10px] font-bold text-primary uppercase tracking-tighter">Active Resume</span>
<span class="font-bold text-on-surface truncate">Product_Designer_Senior_2024.pdf</span>
</div>
<button class="w-8 h-8 flex items-center justify-center rounded-full bg-surface-container text-on-surface-variant hover:bg-primary-container hover:text-on-primary-container transition-colors">
<span class="material-symbols-outlined text-lg">swap_horiz</span>
</button>
</div>
</div>
</div>
<div class="flex flex-col gap-4 flex-1">
<label class="font-label font-bold text-on-surface-variant ml-2">Paste Job Description</label>
<textarea class="w-full flex-1 bg-surface-container-highest border-none rounded-xl p-6 focus:ring-2 focus:ring-primary-fixed text-on-surface placeholder:text-outline/50 resize-none font-body leading-relaxed" placeholder="Copy and paste the job role requirements here..."></textarea>
</div>
<button class="w-full py-4 bg-primary text-on-primary font-headline font-bold text-lg rounded-full custom-shadow hover:scale-[1.02] active:scale-[0.97] transition-all flex items-center justify-center gap-3">
<span class="material-symbols-outlined">query_stats</span>
                        Start Analysis
                    </button>
</div>
</section>
<!-- Right Panel: Analysis Results -->
<section class="w-[60%] flex flex-col gap-6 overflow-y-auto">
<!-- Match Score Bento Section -->
<div class="grid grid-cols-12 gap-6">
<!-- Circular Match Score -->
<div class="col-span-5 bg-surface-container-lowest p-8 rounded-lg flex flex-col items-center justify-center custom-shadow border border-outline-variant/5">
<div class="relative w-40 h-40 flex items-center justify-center">
<svg class="w-full h-full -rotate-90">
<circle cx="80" cy="80" fill="transparent" r="70" stroke="#f1ede7" stroke-width="12"></circle>
<circle cx="80" cy="80" fill="transparent" r="70" stroke="#f4845f" stroke-dasharray="440" stroke-dashoffset="96.8" stroke-linecap="round" stroke-width="12"></circle>
</svg>
<div class="absolute inset-0 flex flex-col items-center justify-center">
<span class="font-headline text-5xl font-black text-on-surface">78%</span>
<span class="font-label text-[10px] font-bold uppercase tracking-tighter text-outline">Match Score</span>
</div>
</div>
<div class="mt-6 text-center">
<p class="font-headline font-bold text-on-surface text-lg">Great Match!</p>
<p class="text-on-surface-variant text-sm px-4">Your profile is highly competitive for this specific role.</p>
</div>
</div>
<!-- Keyword Breakdown Cards -->
<div class="col-span-7 flex flex-col gap-4">
<div class="bg-tertiary-fixed p-6 rounded-lg flex items-center justify-between group overflow-hidden relative border border-outline-variant/5">
<div class="relative z-10">
<p class="font-label font-bold text-on-tertiary-fixed-variant">Matched Keywords</p>
<h3 class="font-headline text-4xl font-black text-on-tertiary-fixed">12</h3>
</div>
<span class="material-symbols-outlined text-6xl text-on-tertiary-fixed/10 absolute -right-2 top-0 rotate-12" style="font-variation-settings: 'FILL' 1;">check_circle</span>
</div>
<div class="grid grid-cols-2 gap-4">
<div class="bg-error-container p-6 rounded-lg flex flex-col gap-1 border border-outline-variant/5">
<p class="font-label font-bold text-on-error-container/70 text-sm">Missing</p>
<h3 class="font-headline text-3xl font-black text-on-error-container">04</h3>
</div>
<div class="bg-secondary-container p-6 rounded-lg flex flex-col gap-1 border border-outline-variant/5">
<p class="font-label font-bold text-on-secondary-container/70 text-sm">Partial</p>
<h3 class="font-headline text-3xl font-black text-on-secondary-container">03</h3>
</div>
</div>
</div>
</div>
<!-- Missing Keywords Section -->
<div class="bg-surface-container-low rounded-lg p-8 flex flex-col gap-6 relative border border-outline-variant/10">
<div class="flex items-center justify-between">
<h2 class="font-headline text-2xl font-extrabold text-on-surface">Missing Keywords</h2>
<span class="px-4 py-1.5 bg-tertiary-fixed text-on-tertiary-fixed-variant text-xs font-bold rounded-full">Boost Required</span>
</div>
<div class="space-y-4">
<!-- Keyword Card 1 -->
<div class="bg-surface-container-lowest p-5 rounded-xl border-l-8 border-error flex items-start gap-4 custom-shadow">
<div class="w-12 h-12 rounded-full bg-error-container flex items-center justify-center shrink-0">
<span class="material-symbols-outlined text-on-error-container">leaderboard</span>
</div>
<div>
<h4 class="font-headline font-bold text-on-surface">Stakeholder Management</h4>
<p class="text-sm text-on-surface-variant leading-relaxed mt-1">Found 4 times in JD. Not detected in your core experiences. Suggest adding cross-functional collaboration examples.</p>
</div>
</div>
<!-- Keyword Card 2 -->
<div class="bg-surface-container-lowest p-5 rounded-xl border-l-8 border-primary flex items-start gap-4 custom-shadow">
<div class="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center shrink-0">
<span class="material-symbols-outlined text-on-primary-fixed-variant">brush</span>
</div>
<div>
<h4 class="font-headline font-bold text-on-surface">Design Systems Governance</h4>
<p class="text-sm text-on-surface-variant leading-relaxed mt-1">High priority for this Senior role. Add specific mentions of tokens or documentation workflows.</p>
</div>
</div>
</div>
<!-- Illustration Placement -->
<div class="absolute -top-16 -right-4 w-28 h-28 transform rotate-12 hidden lg:block">
<img alt="Mochii Cat Illustration" class="w-full h-full object-cover rounded-full border-4 border-surface-container-lowest shadow-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBiWKioqKWM6BT5-obtGNf4ARq30H9ThDwuaVoqDIV8n79gMNP86lP6JRIyybAo0rLSZlfFQ0FdDV_mJ8QeEU_bM29O1uB7GXfhvzX5-ROG0cksHIUoH8gCbf6o9hUXIcJHd-rdpfKXBq3d6E0srgmfC0zMIXmXIZj8-VNrHC85aTb0bdNKpE81NVmE1vkyDAemo5El1YWea6BrjsJ8W_VKx7HmNACCTe6Ys5DbfML-Rbk_EFtbkuA_8AUjUc9LipuzCEsgExueVE7R"/>
</div>
<div class="mt-4 pt-6 border-t border-outline-variant/20">
<button class="w-full py-4 bg-secondary-container text-on-secondary-container font-headline font-bold text-lg rounded-full hover:bg-secondary-fixed transition-all flex items-center justify-center gap-3">
<span class="material-symbols-outlined">auto_fix_high</span>
                            Generate Suggestions
                        </button>
</div>
</div>
<!-- Bubble Badges Overlaying Section -->
<div class="flex flex-wrap gap-3 mt-4">
<span class="px-4 py-2 bg-tertiary-fixed text-on-tertiary-fixed-variant text-sm font-bold rounded-full shadow-sm">#AIGenerated</span>
<span class="px-4 py-2 bg-secondary-fixed text-on-secondary-fixed-variant text-sm font-bold rounded-full shadow-sm">#ResumeTuned</span>
<span class="px-4 py-2 bg-primary-fixed text-on-primary-fixed-variant text-sm font-bold rounded-full shadow-sm">#ATSFriendly</span>
</div>
</section>
</main>
</div>
</body></html>
```

## File: stitch_meowfolio_landing_page/learn_with_mochii_chapter_home.html
```html
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;family=Inter:wght@400;500;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              "on-tertiary-fixed": "#002113",
              "error": "#ba1a1a",
              "tertiary-fixed": "#bfedd1",
              "surface-tint": "#9d4223",
              "surface-container-high": "#ebe8e2",
              "outline": "#89726b",
              "on-surface": "#1c1c18",
              "on-primary-fixed": "#390b00",
              "surface-bright": "#fdf9f3",
              "on-tertiary": "#ffffff",
              "secondary-fixed-dim": "#d0bfef",
              "tertiary-fixed-dim": "#a4d1b6",
              "surface-container-lowest": "#ffffff",
              "surface-container-low": "#f7f3ed",
              "on-primary-fixed-variant": "#7e2b0d",
              "inverse-primary": "#ffb59d",
              "on-secondary-fixed": "#21143a",
              "on-error-container": "#93000a",
              "on-background": "#1c1c18",
              "on-error": "#ffffff",
              "tertiary-container": "#81ad94",
              "background": "#fdf9f3",
              "surface-dim": "#dddad4",
              "primary-container": "#f4845f",
              "inverse-on-surface": "#f4f0ea",
              "on-primary": "#ffffff",
              "surface": "#fdf9f3",
              "error-container": "#ffdad6",
              "on-tertiary-container": "#17412d",
              "on-secondary": "#ffffff",
              "surface-container": "#f1ede7",
              "secondary-fixed": "#eaddff",
              "outline-variant": "#dcc1b8",
              "on-secondary-container": "#62547e",
              "on-secondary-fixed-variant": "#4d4068",
              "tertiary": "#3d6751",
              "secondary-container": "#deccfd",
              "inverse-surface": "#31302d",
              "surface-container-highest": "#e6e2dc",
              "secondary": "#655781",
              "on-primary-container": "#6c1e02",
              "primary-fixed": "#ffdbd0",
              "surface-variant": "#e6e2dc",
              "primary-fixed-dim": "#ffb59d",
              "primary": "#9d4223",
              "on-tertiary-fixed-variant": "#254f3a",
              "on-surface-variant": "#56423c"
            },
            fontFamily: {
              "headline": ["Plus Jakarta Sans"],
              "body": ["Inter"],
              "label": ["Plus Jakarta Sans"]
            },
            borderRadius: {"DEFAULT": "1rem", "lg": "2rem", "xl": "3rem", "full": "9999px"},
          },
        },
      }
    </script>
<style>
        body {
            background-color: #fdf9f3;
            background-image: radial-gradient(#dcc1b8 0.5px, transparent 0.5px);
            background-size: 24px 24px;
            font-family: 'Inter', sans-serif;
        }
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .glass-peach {
            background: rgba(230, 226, 220, 0.6);
            backdrop-filter: blur(20px);
        }
        .tactile-card {
            box-shadow: 0px 12px 32px rgba(28, 28, 24, 0.06);
            transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .tactile-card:hover {
            transform: translateY(-4px);
            box-shadow: 0px 16px 40px rgba(28, 28, 24, 0.08);
        }
        .chunky-button:active {
            transform: scale(0.97);
        }
    </style>
</head>
<body class="text-on-surface">
<!-- Top Navigation Bar -->
<nav class="sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-outline-variant/20 px-6 py-4">
<div class="max-w-7xl mx-auto flex items-center justify-between">
<div class="flex items-center gap-8">
<span class="font-headline text-2xl font-extrabold tracking-tight text-primary">MeowFolio</span>
<div class="hidden md:flex items-center gap-6">
<a class="font-label text-sm font-semibold hover:text-primary transition-colors" href="#">Home</a>
<a class="font-label text-sm font-semibold text-primary" href="#">Learn</a>
<a class="font-label text-sm font-semibold hover:text-primary transition-colors" href="#">FAQ</a>
<a class="font-label text-sm font-semibold hover:text-primary transition-colors" href="#">About</a>
</div>
</div>
<div class="flex items-center gap-4">
<button class="font-label text-sm font-bold px-5 py-2 hover:bg-surface-container-high rounded-full transition-colors">Login</button>
<button class="chunky-button font-label text-sm font-bold px-6 py-2.5 bg-primary text-on-primary rounded-full shadow-lg shadow-primary/20">Get Started</button>
</div>
</div>
</nav>
<main class="max-w-7xl mx-auto px-6 py-12 lg:py-24">
<!-- Hero Section -->
<section class="grid lg:grid-cols-2 gap-16 items-center mb-24">
<div class="space-y-8">
<div class="inline-flex items-center gap-2 px-4 py-2 bg-secondary-container rounded-full text-on-secondary-container">
<span class="material-symbols-outlined text-lg" style="font-variation-settings: 'FILL' 1;">school</span>
<span class="font-label text-sm font-bold tracking-wide">Mochii's Resume School</span>
</div>
<h1 class="font-headline text-6xl lg:text-7xl font-extrabold tracking-tighter leading-tight">
                    Learn with <span class="text-primary">Mochii</span>
</h1>
<p class="text-xl text-on-surface-variant max-w-lg leading-relaxed">
                    Mochii survived 47 rejections before landing a dream job at a fish factory. Now, she's here to show you how to beat the bots and stand out.
                </p>
<div class="flex flex-wrap gap-3">
<div class="px-5 py-2 bg-surface-container-highest rounded-full flex items-center gap-2">
<span class="material-symbols-outlined text-primary text-xl">menu_book</span>
<span class="font-label font-bold text-sm">7 chapters</span>
</div>
<div class="px-5 py-2 bg-surface-container-highest rounded-full flex items-center gap-2">
<span class="material-symbols-outlined text-primary text-xl">schedule</span>
<span class="font-label font-bold text-sm">~45 min</span>
</div>
</div>
<!-- Progress Path -->
<div class="pt-6 space-y-4">
<span class="font-label text-[10px] uppercase font-black tracking-widest text-outline">Recommended Path</span>
<div class="flex items-center gap-2">
<div class="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary font-bold text-xs">1</div>
<div class="w-8 h-1 bg-outline-variant/30 rounded-full"></div>
<div class="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center font-bold text-xs text-outline">2</div>
<div class="w-8 h-1 bg-outline-variant/30 rounded-full"></div>
<div class="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center font-bold text-xs text-outline">3</div>
<div class="w-8 h-1 bg-outline-variant/30 rounded-full"></div>
<div class="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center font-bold text-xs text-outline">4</div>
<div class="w-8 h-1 bg-outline-variant/30 rounded-full"></div>
<div class="flex items-center justify-center w-8 h-8 bg-tertiary-fixed rounded-full">
<span class="material-symbols-outlined text-on-tertiary-fixed text-lg" style="font-variation-settings: 'FILL' 1;">flag</span>
</div>
</div>
</div>
</div>
<div class="relative group">
<div class="absolute -inset-4 bg-primary-container/20 rounded-full blur-3xl opacity-50 group-hover:opacity-80 transition-opacity"></div>
<div class="relative bg-surface-container-low rounded-xl aspect-square overflow-hidden flex items-center justify-center p-12 border-4 border-surface-container-highest">
<img alt="Mochii the cat with graduation cap" class="w-full h-full object-cover rounded-lg shadow-2xl rotate-3" data-alt="A cute cat wearing a tiny graduation cap" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCeyODlZ7nqfGSEPkkWcrV1iz1xDl2QBKns1Wo1fyk4kmEN76omuzKACEeQ7_OACIlHLG6sK1xgvXy41UOXdPfQt1FPTk_OfUtsD45DLuGCOGMtJEZyx1xU4vMYTLOEcQn4AyYzu2aVsF_CdjMmzC7K6M_TzX2-hJuW1saSW4nkZiWUw8ucLkwwIXF4tsciJAqnxOxS1Q0PmW6UpzFdkPkn8nZhJc6jHy7V_Pg0C2kuC4TaIB6a7vW385nPD9QeyA_ztKq4xrtVi1fx"/>
<div class="absolute bottom-10 right-10 bg-surface-container-lowest p-4 rounded-xl shadow-xl flex items-center gap-3 border border-outline-variant/20">
<div class="w-10 h-10 bg-tertiary-fixed rounded-full flex items-center justify-center">
<span class="material-symbols-outlined text-on-tertiary-fixed" style="font-variation-settings: 'FILL' 1;">verified</span>
</div>
<div>
<p class="font-label text-xs font-bold">Mochii Certified</p>
<p class="text-[10px] text-outline">100% Meow Proof</p>
</div>
</div>
</div>
</div>
</section>
<!-- Chapter Grid -->
<section class="space-y-12">
<div class="flex items-end justify-between border-b border-outline-variant/20 pb-6">
<div>
<span class="font-label text-xs uppercase font-black tracking-widest text-primary mb-2 block">All Chapters</span>
<h2 class="font-headline text-4xl font-bold">The Curriculum</h2>
</div>
<button class="flex items-center gap-2 font-label text-sm font-bold text-primary group">
                    View Course Syllabus
                    <span class="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
</button>
</div>
<div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
<!-- Card 1 -->
<div class="tactile-card bg-surface-container-lowest rounded-lg overflow-hidden relative group border border-outline-variant/10">
<div class="h-2 bg-primary w-full"></div>
<div class="p-8 space-y-6">
<div class="flex justify-between items-start">
<span class="font-headline text-6xl font-black text-outline-variant/20 absolute -right-2 top-8 group-hover:text-primary/10 transition-colors">01</span>
<div class="px-3 py-1 bg-surface-container-low rounded-full">
<span class="font-label text-[10px] font-bold text-outline">5 MIN READ</span>
</div>
<span class="material-symbols-outlined text-3xl text-primary-container" style="font-variation-settings: 'FILL' 1;">mood</span>
</div>
<div class="space-y-2">
<h3 class="font-headline text-xl font-extrabold group-hover:text-primary transition-colors">First Impressions</h3>
<p class="text-sm text-on-surface-variant leading-relaxed">Why the first 6 seconds are all you have to win the recruiter's heart.</p>
</div>
<a class="inline-flex items-center gap-2 font-label text-xs font-black uppercase tracking-widest text-primary pt-4" href="#">
                            Read chapter
                            <span class="material-symbols-outlined text-sm">east</span>
</a>
</div>
</div>
<!-- Card 2 -->
<div class="tactile-card bg-surface-container-lowest rounded-lg overflow-hidden relative group border border-outline-variant/10">
<div class="h-2 bg-secondary w-full"></div>
<div class="p-8 space-y-6">
<div class="flex justify-between items-start">
<span class="font-headline text-6xl font-black text-outline-variant/20 absolute -right-2 top-8 group-hover:text-secondary/10 transition-colors">02</span>
<div class="px-3 py-1 bg-surface-container-low rounded-full">
<span class="font-label text-[10px] font-bold text-outline">8 MIN READ</span>
</div>
<span class="material-symbols-outlined text-3xl text-secondary" style="font-variation-settings: 'FILL' 1;">potted_plant</span>
</div>
<div class="space-y-2">
<h3 class="font-headline text-xl font-extrabold group-hover:text-secondary transition-colors">The Layout Grid</h3>
<p class="text-sm text-on-surface-variant leading-relaxed">Structural secrets to keep your resume organized and readable.</p>
</div>
<a class="inline-flex items-center gap-2 font-label text-xs font-black uppercase tracking-widest text-primary pt-4" href="#">
                            Read chapter
                            <span class="material-symbols-outlined text-sm">east</span>
</a>
</div>
</div>
<!-- Card 3 -->
<div class="tactile-card bg-surface-container-lowest rounded-lg overflow-hidden relative group border border-outline-variant/10">
<div class="h-2 bg-tertiary w-full"></div>
<div class="p-8 space-y-6">
<div class="flex justify-between items-start">
<span class="font-headline text-6xl font-black text-outline-variant/20 absolute -right-2 top-8 group-hover:text-tertiary/10 transition-colors">03</span>
<div class="px-3 py-1 bg-surface-container-low rounded-full">
<span class="font-label text-[10px] font-bold text-outline">6 MIN READ</span>
</div>
<span class="material-symbols-outlined text-3xl text-tertiary" style="font-variation-settings: 'FILL' 1;">lightbulb</span>
</div>
<div class="space-y-2">
<h3 class="font-headline text-xl font-extrabold group-hover:text-tertiary transition-colors">Action Verbs</h3>
<p class="text-sm text-on-surface-variant leading-relaxed">Swap boring duties for high-impact power words that pop.</p>
</div>
<a class="inline-flex items-center gap-2 font-label text-xs font-black uppercase tracking-widest text-primary pt-4" href="#">
                            Read chapter
                            <span class="material-symbols-outlined text-sm">east</span>
</a>
</div>
</div>
<!-- Card 4 -->
<div class="tactile-card bg-surface-container-lowest rounded-lg overflow-hidden relative group border border-outline-variant/10">
<div class="h-2 bg-primary-container w-full"></div>
<div class="p-8 space-y-6">
<div class="flex justify-between items-start">
<span class="font-headline text-6xl font-black text-outline-variant/20 absolute -right-2 top-8 group-hover:text-primary-container/10 transition-colors">04</span>
<div class="px-3 py-1 bg-surface-container-low rounded-full">
<span class="font-label text-[10px] font-bold text-outline">4 MIN READ</span>
</div>
<span class="material-symbols-outlined text-3xl text-primary" style="font-variation-settings: 'FILL' 1;">robot_2</span>
</div>
<div class="space-y-2">
<h3 class="font-headline text-xl font-extrabold group-hover:text-primary transition-colors">Beating the ATS</h3>
<p class="text-sm text-on-surface-variant leading-relaxed">Optimization tricks to bypass the robotic resume gatekeepers.</p>
</div>
<a class="inline-flex items-center gap-2 font-label text-xs font-black uppercase tracking-widest text-primary pt-4" href="#">
                            Read chapter
                            <span class="material-symbols-outlined text-sm">east</span>
</a>
</div>
</div>
<!-- Card 5 -->
<div class="tactile-card bg-surface-container-lowest rounded-lg overflow-hidden relative group border border-outline-variant/10">
<div class="h-2 bg-secondary-container w-full"></div>
<div class="p-8 space-y-6">
<div class="flex justify-between items-start">
<span class="font-headline text-6xl font-black text-outline-variant/20 absolute -right-2 top-8 group-hover:text-secondary/10 transition-colors">05</span>
<div class="px-3 py-1 bg-surface-container-low rounded-full">
<span class="font-label text-[10px] font-bold text-outline">10 MIN READ</span>
</div>
<span class="material-symbols-outlined text-3xl text-secondary-container" style="font-variation-settings: 'FILL' 1;">auto_awesome</span>
</div>
<div class="space-y-2">
<h3 class="font-headline text-xl font-extrabold group-hover:text-secondary-container transition-colors">The Wow Factor</h3>
<p class="text-sm text-on-surface-variant leading-relaxed">Adding personality and flair without being unprofessional.</p>
</div>
<a class="inline-flex items-center gap-2 font-label text-xs font-black uppercase tracking-widest text-primary pt-4" href="#">
                            Read chapter
                            <span class="material-symbols-outlined text-sm">east</span>
</a>
</div>
</div>
<!-- Card 6 -->
<div class="tactile-card bg-surface-container-lowest rounded-lg overflow-hidden relative group border border-outline-variant/10">
<div class="h-2 bg-tertiary-fixed w-full"></div>
<div class="p-8 space-y-6">
<div class="flex justify-between items-start">
<span class="font-headline text-6xl font-black text-outline-variant/20 absolute -right-2 top-8 group-hover:text-tertiary-fixed/10 transition-colors">06</span>
<div class="px-3 py-1 bg-surface-container-low rounded-full">
<span class="font-label text-[10px] font-bold text-outline">7 MIN READ</span>
</div>
<span class="material-symbols-outlined text-3xl text-tertiary-fixed-dim" style="font-variation-settings: 'FILL' 1;">check_circle</span>
</div>
<div class="space-y-2">
<h3 class="font-headline text-xl font-extrabold group-hover:text-tertiary-fixed-variant transition-colors">Proofing &amp; Polish</h3>
<p class="text-sm text-on-surface-variant leading-relaxed">The final checklist to ensure zero errors before hitting send.</p>
</div>
<a class="inline-flex items-center gap-2 font-label text-xs font-black uppercase tracking-widest text-primary pt-4" href="#">
                            Read chapter
                            <span class="material-symbols-outlined text-sm">east</span>
</a>
</div>
</div>
<!-- Card 7 -->
<div class="tactile-card bg-surface-container-lowest rounded-lg overflow-hidden relative group border border-outline-variant/10">
<div class="h-2 bg-primary w-full"></div>
<div class="p-8 space-y-6">
<div class="flex justify-between items-start">
<span class="font-headline text-6xl font-black text-outline-variant/20 absolute -right-2 top-8 group-hover:text-primary/10 transition-colors">07</span>
<div class="px-3 py-1 bg-surface-container-low rounded-full">
<span class="font-label text-[10px] font-bold text-outline">5 MIN READ</span>
</div>
<span class="material-symbols-outlined text-3xl text-primary" style="font-variation-settings: 'FILL' 1;">send</span>
</div>
<div class="space-y-2">
<h3 class="font-headline text-xl font-extrabold group-hover:text-primary transition-colors">Submission Strategy</h3>
<p class="text-sm text-on-surface-variant leading-relaxed">How to follow up and manage multiple applications like a pro.</p>
</div>
<a class="inline-flex items-center gap-2 font-label text-xs font-black uppercase tracking-widest text-primary pt-4" href="#">
                            Read chapter
                            <span class="material-symbols-outlined text-sm">east</span>
</a>
</div>
</div>
</div>
</section>
<!-- Bottom CTA Section -->
<section class="mt-24">
<div class="bg-primary-container rounded-lg p-12 lg:p-20 text-center relative overflow-hidden">
<!-- Abstract background shapes -->
<div class="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full -mr-20 -mt-20 blur-3xl"></div>
<div class="absolute bottom-0 left-0 w-64 h-64 bg-secondary-container/20 rounded-full -ml-20 -mb-20 blur-3xl"></div>
<div class="relative z-10 space-y-8">
<h2 class="font-headline text-4xl lg:text-5xl font-extrabold text-on-primary tracking-tight">Ready to build yours?</h2>
<p class="text-xl text-on-primary-container max-w-xl mx-auto leading-relaxed">
                        Knowledge is power, but a finished resume is a paycheck. Put everything Mochii taught you into practice.
                    </p>
<div class="flex flex-col sm:flex-row items-center justify-center gap-4">
<button class="chunky-button px-10 py-5 bg-surface-container-lowest text-primary font-headline font-bold text-lg rounded-full shadow-xl">
                            Build my resume
                        </button>
<button class="px-8 py-5 border-2 border-on-primary text-on-primary font-headline font-bold text-lg rounded-full hover:bg-on-primary/10 transition-colors">
                            Explore Templates
                        </button>
</div>
</div>
</div>
</section>
</main>
<!-- Footer -->
<footer class="bg-surface-container-low border-t border-outline-variant/30 px-6 py-16">
<div class="max-w-7xl mx-auto">
<div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12">
<div class="col-span-2 space-y-6">
<span class="font-headline text-2xl font-extrabold tracking-tight text-primary">MeowFolio</span>
<p class="text-on-surface-variant text-sm max-w-xs leading-relaxed">
                        Helping dreamers land jobs through feline-curated career wisdom and premium design.
                    </p>
<div class="flex gap-4">
<div class="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface-variant cursor-pointer hover:bg-primary hover:text-on-primary transition-all">
<span class="material-symbols-outlined text-sm">share</span>
</div>
</div>
</div>
<div>
<h4 class="font-label text-xs font-black uppercase tracking-widest text-outline mb-6">Platform</h4>
<ul class="space-y-4">
<li><a class="text-sm font-semibold hover:text-primary transition-colors" href="#">Home</a></li>
<li><a class="text-sm font-semibold text-primary" href="#">Learn</a></li>
<li><a class="text-sm font-semibold hover:text-primary transition-colors" href="#">FAQ</a></li>
<li><a class="text-sm font-semibold hover:text-primary transition-colors" href="#">About</a></li>
</ul>
</div>
<div>
<h4 class="font-label text-xs font-black uppercase tracking-widest text-outline mb-6">Company</h4>
<ul class="space-y-4">
<li><a class="text-sm font-semibold hover:text-primary transition-colors" href="#">Contact</a></li>
<li><a class="text-sm font-semibold hover:text-primary transition-colors" href="#">Careers</a></li>
<li><a class="text-sm font-semibold hover:text-primary transition-colors" href="#">Privacy</a></li>
<li><a class="text-sm font-semibold hover:text-primary transition-colors" href="#">Terms</a></li>
</ul>
</div>
</div>
<div class="mt-16 pt-8 border-t border-outline-variant/20 flex flex-col md:flex-row justify-between items-center gap-4">
<p class="text-sm text-outline">© 2024 MeowFolio Learning Platform. All rights reserved.</p>
<div class="flex gap-8">
<span class="text-xs font-bold text-outline uppercase tracking-widest">Designed for Dreamers</span>
</div>
</div>
</div>
</footer>
</body></html>
```

## File: stitch_meowfolio_landing_page/LoginModal.tsx
```typescript
export default function LoginModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center p-4 z-[100]">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-on-background/40 backdrop-blur-sm" onClick={onClose}></div>
      
      {/* The Modal */}
      <div className="bg-surface-container-lowest w-full mx-auto max-w-[440px] rounded-xl shadow-ambient relative overflow-visible mt-12 z-10">
        {/* Mochii Illustration Header */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-48 h-48 pointer-events-none">
          <img className="w-full h-full object-contain drop-shadow-lg" src="/Prof_Mochii.png" alt="Illustration of a cute white cat peeking" />
        </div>
        
        {/* Modal Content */}
        <div className="pt-20 px-8 pb-10">
          <div className="text-center space-y-2 mb-10">
            <h2 className="font-headline text-3xl font-extrabold tracking-tight">Welcome back. 🐾</h2>
            <p className="text-on-surface-variant text-sm">Mochii kept your resume safe. Pick up where you left off.</p>
          </div>
          
          {/* Social Auth */}
          <button className="w-full py-4 px-6 bg-surface-container-highest hover:bg-surface-variant transition-colors rounded-full flex items-center justify-center gap-3 font-label font-semibold text-on-surface-variant group mb-8">
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
            </svg>
            Continue with Google
          </button>
          
          <div className="relative flex items-center gap-4 mb-8">
            <div className="h-[1px] bg-outline-variant/30 flex-grow"></div>
            <span className="text-xs font-label uppercase tracking-widest text-outline">or</span>
            <div className="h-[1px] bg-outline-variant/30 flex-grow"></div>
          </div>
          
          {/* Form Fields */}
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="block text-xs font-label font-bold uppercase tracking-wider text-on-surface-variant ml-4">Email Address</label>
              <input type="email" placeholder="meow@folio.com" className="w-full px-6 py-4 bg-surface-container rounded-lg border-none focus:ring-2 focus:ring-primary-container focus:bg-primary-fixed transition-all text-on-surface placeholder:text-outline" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center px-4">
                <label className="block text-xs font-label font-bold uppercase tracking-wider text-on-surface-variant">Password</label>
                <a href="#" className="text-xs font-label font-bold text-primary hover:text-primary-container transition-colors">Forgot password?</a>
              </div>
              <input type="password" placeholder="••••••••" className="w-full px-6 py-4 bg-surface-container rounded-lg border-none focus:ring-2 focus:ring-primary-container focus:bg-primary-fixed transition-all text-on-surface placeholder:text-outline" />
            </div>
            <button type="submit" className="w-full bg-gradient-to-r from-primary to-primary-container text-on-primary font-headline font-bold py-4 rounded-full shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-8">
              Log in
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </button>
          </form>
          
          <div className="mt-8 text-center">
            <p className="text-sm font-body text-on-surface-variant">
              New to MeowFolio?
              <a href="#" className="font-bold text-primary hover:underline decoration-2 underline-offset-4 ml-1">Sign up free</a>
            </p>
          </div>
        </div>
        
        {/* Subtle Decorative Elements */}
        <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-tertiary-fixed rounded-full -z-10"></div>
        <div className="absolute top-1/2 -left-3 w-6 h-6 bg-secondary-container rounded-full -z-10"></div>
      </div>
    </div>
  );
}
```

## File: stitch_meowfolio_landing_page/my_profile_meowfolio.html
```html
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;family=Inter:wght@400;500;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              "tertiary": "#3d6751",
              "on-tertiary-container": "#17412d",
              "on-surface-variant": "#56423c",
              "surface-container-lowest": "#ffffff",
              "on-secondary-fixed": "#21143a",
              "on-error-container": "#93000a",
              "surface-container": "#f1ede7",
              "inverse-on-surface": "#f4f0ea",
              "surface-variant": "#e6e2dc",
              "error": "#ba1a1a",
              "outline-variant": "#dcc1b8",
              "error-container": "#ffdad6",
              "tertiary-fixed-dim": "#a4d1b6",
              "background": "#fdf9f3",
              "primary-container": "#f4845f",
              "on-secondary": "#ffffff",
              "surface-container-high": "#ebe8e2",
              "primary-fixed": "#ffdbd0",
              "on-tertiary-fixed-variant": "#254f3a",
              "secondary-container": "#deccfd",
              "surface": "#fdf9f3",
              "secondary-fixed": "#eaddff",
              "on-primary-container": "#6c1e02",
              "surface-bright": "#fdf9f3",
              "on-error": "#ffffff",
              "on-primary-fixed-variant": "#7e2b0d",
              "on-primary": "#ffffff",
              "inverse-primary": "#ffb59d",
              "primary-fixed-dim": "#ffb59d",
              "primary": "#9d4223",
              "tertiary-fixed": "#bfedd1",
              "tertiary-container": "#81ad94",
              "on-tertiary": "#ffffff",
              "surface-tint": "#9d4223",
              "surface-container-highest": "#e6e2dc",
              "on-primary-fixed": "#390b00",
              "inverse-surface": "#31302d",
              "secondary-fixed-dim": "#d0bfef",
              "surface-container-low": "#f7f3ed",
              "on-secondary-container": "#62547e",
              "on-background": "#1c1c18",
              "outline": "#89726b",
              "on-surface": "#1c1c18",
              "surface-dim": "#dddad4",
              "secondary": "#655781",
              "on-secondary-fixed-variant": "#4d4068",
              "on-tertiary-fixed": "#002113"
            },
            fontFamily: {
              "headline": ["Plus Jakarta Sans"],
              "body": ["Inter"],
              "label": ["Plus Jakarta Sans"]
            },
            borderRadius: {"DEFAULT": "1rem", "lg": "2rem", "xl": "3rem", "full": "9999px"},
          },
        },
      }
    </script>
<style>
        body { font-family: 'Inter', sans-serif; background-color: #fdf9f3; }
        .font-headline { font-family: 'Plus Jakarta Sans', sans-serif; }
        .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }
        .tactile-shadow { box-shadow: 0px 12px 32px rgba(28, 28, 24, 0.06); }
        .input-focus-transition { transition: background-color 0.2s ease-in-out; }
        .input-focus-transition:focus { background-color: #ffdbd0; outline: none; }
    </style>
</head>
<body class="text-on-background min-h-screen">
<!-- TopNavBar -->
<nav class="sticky top-0 z-50 bg-surface-container-highest/80 backdrop-blur-lg px-6 py-4 flex items-center justify-between border-b border-outline-variant/20">
<div class="flex items-center gap-8">
<span class="font-headline text-2xl font-bold text-primary flex items-center gap-2">
<span class="material-symbols-outlined" data-icon="pets">pets</span>
                MeowFolio
            </span>
<div class="hidden md:flex items-center gap-6">
<a class="font-label text-sm font-semibold text-on-surface hover:text-primary transition-colors" href="#">Dashboard</a>
<a class="font-label text-sm font-semibold text-on-surface hover:text-primary transition-colors" href="#">Resumes</a>
<a class="font-label text-sm font-semibold text-on-surface hover:text-primary transition-colors" href="#">JD Analyzer</a>
<a class="font-label text-sm font-semibold text-on-surface hover:text-primary transition-colors" href="#">ATS Scorer</a>
</div>
</div>
<div class="flex items-center gap-4">
<div class="flex items-center gap-2 bg-surface-container-low pr-2 pl-1 py-1 rounded-full cursor-pointer hover:bg-surface-variant transition-colors">
<img alt="User profile avatar" class="w-8 h-8 rounded-full border-2 border-primary-container" data-alt="Portrait of a smiling young man" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0MoXz7pKSugUJqVLE-hPWLmhcQtN09SKtfn9Z6_XNoglticVsVlCxcqOqyi9AfwGlaCthIvC76rWOZeTzCCTY0cpurepUEE1uWiHBAKn3HpsVyYGO71zR4ZZ4P83aJAszBGx3Sj9EeuRENvhFeaIazIs9QlMKW70glP8tqeBA2Mm42jR57iqmjBGDUmbPByoBcwy5hZqMVySYlYO8_mp0SZD8mW1ro03byCFnASNVyXaNt-rlZgG4nA5X0FsBZ86V_n378humNQna"/>
<span class="material-symbols-outlined text-on-surface-variant" data-icon="arrow_drop_down">arrow_drop_down</span>
</div>
</div>
</nav>
<main class="max-w-4xl mx-auto px-4 py-12">
<div class="bg-surface-container-lowest tactile-shadow rounded-lg p-8 md:p-12 relative overflow-hidden">
<!-- Decorative Accent -->
<div class="absolute top-0 right-0 w-32 h-32 bg-primary-container/10 rounded-bl-full -mr-8 -mt-8"></div>
<!-- 1. Header Section -->
<section class="flex flex-col md:flex-row items-center gap-8 mb-12">
<div class="relative">
<div class="w-32 h-32 md:w-40 md:h-40 bg-secondary-fixed rounded-full flex items-center justify-center border-4 border-surface-container-high overflow-hidden shadow-inner">
<span class="font-headline text-4xl md:text-5xl font-extrabold text-on-secondary-fixed">AT</span>
</div>
<div class="absolute bottom-1 right-1 bg-primary p-2 rounded-full border-4 border-surface-container-lowest">
<span class="material-symbols-outlined text-on-primary text-xl" data-icon="edit">edit</span>
</div>
</div>
<div class="text-center md:text-left">
<p class="font-label text-xs uppercase tracking-widest text-primary font-bold mb-1">PRO ACCOUNT</p>
<h1 class="font-headline text-4xl font-extrabold text-on-surface mb-2">Alexander Thompson</h1>
<div class="flex items-center justify-center md:justify-start gap-2 text-on-surface-variant font-medium">
<span class="material-symbols-outlined text-lg" data-icon="calendar_today">calendar_today</span>
<span>Member since August 2023</span>
</div>
</div>
</section>
<!-- 2. Personal Information -->
<section class="mb-12">
<div class="flex items-center gap-3 mb-6">
<span class="material-symbols-outlined text-secondary" data-icon="person">person</span>
<h2 class="font-headline text-xl font-bold">Personal Information</h2>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
<div class="space-y-2">
<label class="font-label text-sm font-bold text-on-surface-variant ml-2">Full Name</label>
<input class="w-full bg-surface-container-highest px-6 py-4 rounded-md border-none font-body text-on-surface input-focus-transition" type="text" value="Alexander Thompson"/>
</div>
<div class="space-y-2">
<label class="font-label text-sm font-bold text-on-surface-variant ml-2">Email</label>
<input class="w-full bg-surface-container-highest px-6 py-4 rounded-md border-none font-body text-on-surface input-focus-transition" type="email" value="alex@dreamscape.io"/>
</div>
<div class="space-y-2 md:col-span-2">
<label class="font-label text-sm font-bold text-on-surface-variant ml-2">Phone Number</label>
<input class="w-full bg-surface-container-highest px-6 py-4 rounded-md border-none font-body text-on-surface input-focus-transition" type="tel" value="+1 (555) 000-0000"/>
</div>
</div>
</section>
<!-- 3. Academic Details (BTech Audience Priority) -->
<section class="mb-12 p-8 bg-surface-container-low rounded-lg">
<div class="flex items-center gap-3 mb-6">
<span class="material-symbols-outlined text-tertiary" data-icon="school">school</span>
<h2 class="font-headline text-xl font-bold">Academic Details</h2>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
<div class="space-y-2 md:col-span-2">
<label class="font-label text-sm font-bold text-on-surface-variant ml-2">College/University</label>
<input class="w-full bg-surface-container-lowest px-6 py-4 rounded-md border-none font-body text-on-surface input-focus-transition shadow-sm" type="text" value="National Institute of Technology"/>
</div>
<div class="space-y-2">
<label class="font-label text-sm font-bold text-on-surface-variant ml-2">Degree</label>
<input class="w-full bg-surface-container-lowest px-6 py-4 rounded-md border-none font-body text-on-surface input-focus-transition shadow-sm" type="text" value="B.Tech"/>
</div>
<div class="space-y-2">
<label class="font-label text-sm font-bold text-on-surface-variant ml-2">Branch</label>
<input class="w-full bg-surface-container-lowest px-6 py-4 rounded-md border-none font-body text-on-surface input-focus-transition shadow-sm" type="text" value="Computer Science &amp; Engineering"/>
</div>
<div class="space-y-2">
<label class="font-label text-sm font-bold text-on-surface-variant ml-2">Current Year</label>
<div class="relative">
<select class="w-full appearance-none bg-surface-container-lowest px-6 py-4 rounded-md border-none font-body text-on-surface input-focus-transition shadow-sm">
<option>1st Year</option>
<option>2nd Year</option>
<option>3rd Year</option>
<option selected="">4th Year</option>
</select>
<span class="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" data-icon="expand_more">expand_more</span>
</div>
</div>
</div>
</section>
<!-- 4. Account Settings -->
<section class="mb-12">
<div class="flex items-center gap-3 mb-6">
<span class="material-symbols-outlined text-on-surface-variant" data-icon="settings">settings</span>
<h2 class="font-headline text-xl font-bold">Account Settings</h2>
</div>
<div class="flex flex-col gap-6">
<div class="flex items-center justify-between p-4 bg-surface-container rounded-lg group cursor-pointer hover:bg-surface-variant transition-colors">
<div class="flex items-center gap-3">
<span class="material-symbols-outlined text-on-surface-variant" data-icon="lock">lock</span>
<span class="font-body font-semibold">Change Password</span>
</div>
<span class="material-symbols-outlined text-outline group-hover:translate-x-1 transition-transform" data-icon="chevron_right">chevron_right</span>
</div>
<div class="flex items-center justify-between p-4 bg-surface-container rounded-lg">
<div class="flex items-center gap-3">
<span class="material-symbols-outlined text-on-surface-variant" data-icon="notifications">notifications</span>
<span class="font-body font-semibold">Notification Preferences</span>
</div>
<label class="relative inline-flex items-center cursor-pointer">
<input checked="" class="sr-only peer" type="checkbox"/>
<div class="w-12 h-7 bg-outline-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
</label>
</div>
</div>
</section>
<!-- 5. Mochii's Tip -->
<section class="mt-8">
<div class="bg-secondary-container rounded-lg p-6 flex gap-4 items-start border-l-8 border-secondary">
<div class="bg-surface-container-lowest p-2 rounded-full shadow-sm">
<span class="material-symbols-outlined text-secondary" data-icon="pets">pets</span>
</div>
<div>
<p class="font-headline font-bold text-on-secondary-container mb-1">Mochii's Tip</p>
<p class="font-body text-on-secondary-container/80 text-sm leading-relaxed">
                            "Keeping your profile updated helps me find the best keywords for your JD Match! 🐾"
                        </p>
</div>
</div>
</section>
<!-- Actions -->
<div class="mt-12 flex justify-end gap-4">
<button class="px-8 py-3 rounded-full font-label font-bold text-on-surface-variant hover:bg-surface-variant transition-colors">Cancel</button>
<button class="px-10 py-3 bg-primary rounded-full font-label font-bold text-on-primary tactile-shadow hover:scale-[1.02] active:scale-[0.98] transition-all">Save Changes</button>
</div>
</div>
</main>
<!-- FAB -->
<button class="fixed bottom-8 right-8 w-14 h-14 bg-primary rounded-full flex items-center justify-center text-on-primary tactile-shadow hover:scale-110 active:scale-95 transition-all z-40">
<span class="material-symbols-outlined" data-icon="pets">pets</span>
</button>
</body></html>
```

## File: stitch_meowfolio_landing_page/my_resumes_updated_navigation.html
```html
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;family=Inter:wght@400;500;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              colors: {
                "surface-container-high": "#ebe8e2",
                "tertiary-fixed-dim": "#a4d1b6",
                "surface-variant": "#e6e2dc",
                "on-tertiary-fixed-variant": "#254f3a",
                "on-tertiary": "#ffffff",
                "on-primary-fixed": "#390b00",
                "secondary-fixed": "#eaddff",
                "primary-container": "#f4845f",
                "on-secondary-fixed": "#21143a",
                "error-container": "#ffdad6",
                "tertiary": "#3d6751",
                "error": "#ba1a1a",
                "surface-bright": "#fdf9f3",
                "inverse-surface": "#31302d",
                "background": "#fdf9f3",
                "secondary": "#655781",
                "outline-variant": "#dcc1b8",
                "inverse-on-surface": "#f4f0ea",
                "surface-container-lowest": "#ffffff",
                "surface-container-highest": "#e6e2dc",
                "inverse-primary": "#ffb59d",
                "primary-fixed-dim": "#ffb59d",
                "on-primary-container": "#6c1e02",
                "on-error": "#ffffff",
                "on-secondary-fixed-variant": "#4d4068",
                "primary-fixed": "#ffdbd0",
                "on-secondary-container": "#62547e",
                "outline": "#89726b",
                "on-error-container": "#93000a",
                "on-tertiary-container": "#17412d",
                "surface-dim": "#dddad4",
                "on-tertiary-fixed": "#002113",
                "secondary-container": "#deccfd",
                "on-secondary": "#ffffff",
                "surface-container": "#f1ede7",
                "on-background": "#1c1c18",
                "secondary-fixed-dim": "#d0bfef",
                "on-primary-fixed-variant": "#7e2b0d",
                "tertiary-container": "#81ad94",
                "surface-tint": "#9d4223",
                "surface-container-low": "#f7f3ed",
                "primary": "#9d4223",
                "on-surface": "#1c1c18",
                "surface": "#fdf9f3",
                "on-surface-variant": "#56423c",
                "tertiary-fixed": "#bfedd1",
                "on-primary": "#ffffff"
              },
              fontFamily: {
                "headline": ["Plus Jakarta Sans"],
                "body": ["Inter"],
                "label": ["Plus Jakarta Sans"]
              },
              borderRadius: {"DEFAULT": "1rem", "lg": "2rem", "xl": "3rem", "full": "9999px"},
            },
          },
        }
    </script>
<style>
        body { font-family: 'Inter', sans-serif; }
        h1, h2, h3, button, span.label { font-family: 'Plus Jakarta Sans', sans-serif; }
        .paw-pattern {
            background-image: url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm10 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm-5 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0zm10 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0z' fill='%23dcc1b8' fill-opacity='0.1'/%3E%3C/svg%3E");
        }
        .user-dropdown:focus-within .dropdown-menu {
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
        }
    </style>
</head>
<body class="bg-surface text-on-surface min-h-screen paw-pattern">
<!-- Top Navigation Bar -->
<nav class="sticky top-0 z-50 bg-surface-container/80 backdrop-blur-xl border-b border-outline-variant/10 px-8 py-4 flex items-center justify-between">
<div class="flex items-center">
<span class="text-2xl font-extrabold text-primary flex items-center gap-2">
<span class="material-symbols-outlined text-3xl" style="font-variation-settings: 'FILL' 1;">pets</span>
                MeowFolio
            </span>
</div>
<div class="hidden lg:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
<a class="font-semibold text-on-surface-variant hover:text-primary transition-colors" href="#">Dashboard</a>
<a class="font-semibold text-primary relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-primary" href="#">Resumes</a>
<a class="font-semibold text-on-surface-variant hover:text-primary transition-colors" href="#">JD Analyzer</a>
<a class="font-semibold text-on-surface-variant hover:text-primary transition-colors" href="#">ATS Scorer</a>
</div>
<div class="flex items-center gap-6">
<button class="hidden sm:block bg-primary text-on-primary px-6 py-2.5 rounded-full font-bold shadow-lg hover:shadow-primary/20 transition-all active:scale-95">
                Create New
            </button>
<div class="user-dropdown relative group flex items-center gap-1 cursor-pointer">
<button class="w-10 h-10 rounded-full bg-secondary-container overflow-hidden border-2 border-surface-container-highest flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-primary">
<img alt="User Avatar" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2gNJtYuJ5Ewt-m1JSOwllMb6__TrdjLFMh7olgOF2ZQxdhLboYejSR7zSvpC6NYwW_cW7L3ROg3B07czgX2fcpbZEDquaCVOJoKVc-82NILjVvo_Oh2WtecwHfK4Xg15O9xYeeX5x62D1C5J7gsWUeoLaIfXqPbvsiCZkzn74_FK7cpRxiEpqJtyWOQR9QnoF7wzKtlZyCwgVpKuSNg0haFjHzt56UCixelHCV2mnvj-DmcsskxMWA8GpJ6L1Ly4PbjcNqInjYHMu"/>
</button>
<span class="material-symbols-outlined text-on-surface-variant text-xl">expand_more</span>
<div class="dropdown-menu invisible opacity-0 absolute right-0 top-full mt-2 w-48 bg-surface-container-lowest rounded-xl shadow-2xl border border-outline-variant/10 transition-all duration-200 transform translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0">
<div class="py-2">
<a class="flex items-center gap-3 px-4 py-3 text-sm font-semibold text-on-surface hover:bg-surface-container transition-colors" href="#">
<span class="material-symbols-outlined text-lg">person</span>
                            My Profile
                        </a>
<div class="h-px bg-outline-variant/10 my-1"></div>
<a class="flex items-center gap-3 px-4 py-3 text-sm font-semibold text-error hover:bg-error-container/20 transition-colors" href="#">
<span class="material-symbols-outlined text-lg">logout</span>
                            Logout
                        </a>
</div>
</div>
</div>
</div>
</nav>
<main class="max-w-[1920px] mx-auto px-8 py-12">
<!-- Hero Section -->
<header class="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
<div class="space-y-4">
<div class="flex items-center gap-3">
<span class="bg-tertiary-fixed text-on-tertiary-fixed-variant px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Workspace</span>
</div>
<h1 class="text-5xl md:text-6xl font-extrabold tracking-tight text-on-surface leading-tight">
                    My <span class="text-primary italic">Resumes</span>
</h1>
<p class="text-on-surface-variant text-lg max-w-lg leading-relaxed">
                    Manage your professional feline journeys. Customize, optimize, and share your expertise with the world.
                </p>
</div>
<div class="flex items-center p-1.5 bg-surface-container-high rounded-full shadow-inner">
<button class="flex items-center gap-2 px-6 py-3 rounded-full bg-surface-container-lowest shadow-sm text-primary font-bold transition-all">
<span class="material-symbols-outlined">grid_view</span>
                    Grid View
                </button>
<button class="flex items-center gap-2 px-6 py-3 rounded-full text-on-surface-variant font-bold hover:bg-surface-variant/50 transition-all">
<span class="material-symbols-outlined">view_list</span>
                    List View
                </button>
</div>
</header>
<!-- Main Content Area: Full Width Grid -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8">
<!-- Create New Card -->
<button class="group relative flex flex-col items-center justify-center p-12 border-4 border-dashed border-outline-variant/30 rounded-lg hover:border-primary/40 hover:bg-primary-fixed/20 transition-all gap-4">
<div class="w-20 h-20 rounded-full bg-primary-fixed flex items-center justify-center text-primary group-hover:scale-110 transition-transform shadow-lg shadow-primary/10">
<span class="material-symbols-outlined text-4xl">add</span>
</div>
<span class="text-xl font-extrabold text-primary">Start Fresh Resume</span>
<p class="text-sm text-on-surface-variant font-medium">Use our smart AI builder</p>
</button>
<!-- Resume Card 1 -->
<div class="bg-surface-container-lowest p-6 rounded-lg shadow-xl shadow-surface-dim/40 border border-outline-variant/10 flex flex-col gap-6 group hover:-translate-y-2 transition-transform">
<div class="relative w-full aspect-[4/3] bg-surface-container rounded-md overflow-hidden border border-outline-variant/20">
<img alt="Mockup of a professional resume with teal accents" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAczg4fNqiB3DXFvoyCa8GoF4ZcWYCHtX2czeJ_zV0NUwbjbwOHZCCQqHb0kMeS8VR53POHEZeFR4jUq1Rhvygu9pUYZa63IrwNMoDdfS9yRcBYclLK4G6j7HF2unI_w1ux4sDyMLR6F6jOQUdh1MqLhiFVkB-jamyNy0gJunk9DdkZAHvL1wAcnRC8Drt-C5rksMRO9AFZSmTlxY1W_d0M_hF9676mB6Z1d3voqkJjlSW-HAthPJzCHmiWdWpT4ECX3yWvK3Y1D04Y"/>
<div class="absolute top-4 right-4 bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1.5 rounded-full text-xs font-black shadow-lg">
                        98% STRENGTH
                    </div>
</div>
<div class="flex justify-between items-start">
<div>
<h3 class="text-xl font-extrabold text-on-surface leading-tight">Senior Product Purr-ner</h3>
<p class="text-sm text-on-surface-variant font-medium mt-1">Modified: Oct 24, 2023</p>
</div>
<div class="flex gap-1">
<button class="p-2.5 rounded-full hover:bg-surface-variant text-on-surface-variant transition-colors">
<span class="material-symbols-outlined text-xl">edit</span>
</button>
<button class="p-2.5 rounded-full hover:bg-surface-variant text-on-surface-variant transition-colors">
<span class="material-symbols-outlined text-xl">download</span>
</button>
<button class="p-2.5 rounded-full hover:bg-surface-variant text-on-surface-variant transition-colors">
<span class="material-symbols-outlined text-xl">more_vert</span>
</button>
</div>
</div>
<div class="flex items-center gap-2 pt-2 border-t border-outline-variant/10">
<div class="flex -space-x-2">
<div class="w-8 h-8 rounded-full bg-tertiary-container border-2 border-surface-container-lowest"></div>
<div class="w-8 h-8 rounded-full bg-primary-container border-2 border-surface-container-lowest"></div>
</div>
<span class="text-xs font-bold text-on-surface-variant">Shared with 4 recruiters</span>
</div>
</div>
<!-- Resume Card 2 -->
<div class="bg-surface-container-lowest p-6 rounded-lg shadow-xl shadow-surface-dim/40 border border-outline-variant/10 flex flex-col gap-6 group hover:-translate-y-2 transition-transform">
<div class="relative w-full aspect-[4/3] bg-surface-container rounded-md overflow-hidden border border-outline-variant/20">
<img alt="Minimalist resume design with coral highlights" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0ipruZoNOJnd-3gIUbjz4JNouJRstbO2EJdxvq36Jx3c1ZlXUVmuxDI7pfPa3wrTaieps44bZrcO8H9aNGlYLLZkTc7OZc1muXYbL-33MmC1K0kIMvoBp-qG5qx-1RfOT3oCocaI9tPB3ZzLkiMcnC_Tz3ZQITpJJY2N6VKUqyOHEztHy1_b4pl5SOycz9I5qdMX3wE1XBjZdRDPr50lsQpUvhxEQkwkJ1PyvnH48cVyKc8MUdO93BMR5B60psSo6D0qNMGX1xBBy"/>
<div class="absolute top-4 right-4 bg-primary-fixed text-on-primary-fixed px-3 py-1.5 rounded-full text-xs font-black shadow-lg">
                        74% STRENGTH
                    </div>
</div>
<div class="flex justify-between items-start">
<div>
<h3 class="text-xl font-extrabold text-on-surface leading-tight">Chief Nap Officer</h3>
<p class="text-sm text-on-surface-variant font-medium mt-1">Modified: Sep 12, 2023</p>
</div>
<div class="flex gap-1">
<button class="p-2.5 rounded-full hover:bg-surface-variant text-on-surface-variant transition-colors">
<span class="material-symbols-outlined text-xl">edit</span>
</button>
<button class="p-2.5 rounded-full hover:bg-surface-variant text-on-surface-variant transition-colors">
<span class="material-symbols-outlined text-xl">download</span>
</button>
<button class="p-2.5 rounded-full hover:bg-surface-variant text-on-surface-variant transition-colors">
<span class="material-symbols-outlined text-xl">more_vert</span>
</button>
</div>
</div>
<div class="flex items-center gap-2 pt-2 border-t border-outline-variant/10">
<span class="bg-surface-container-highest px-3 py-1 rounded-full text-[10px] font-black uppercase text-on-surface-variant">Draft</span>
<span class="text-xs font-bold text-on-surface-variant ml-auto italic">Created Jan 05</span>
</div>
</div>
<!-- Resume Card 3 -->
<div class="bg-surface-container-lowest p-6 rounded-lg shadow-xl shadow-surface-dim/40 border border-outline-variant/10 flex flex-col gap-6 group hover:-translate-y-2 transition-transform">
<div class="relative w-full aspect-[4/3] bg-surface-container rounded-md overflow-hidden border border-outline-variant/20">
<img alt="Modern resume template featuring dark mode aesthetic" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvG3nnMv5Syl0bzgFd7mzwFVEUIZaOwdeWIlf7HgmV2YRBRAbokXqU2hfnR0tXkau0iNSpo2XJQ-BvTtZm97pc7Un4UEC0YEqIyJX8YGInZjwUzFXAaFCK-F7siDCBKzaRjRxB1XZ-NI6iNffz_XtXitWzy5m8nWToIgjGij6PeIZbb0oS6AIWgYSwChMgLuB2Bf9DkmyYYQ4_fK56v7iRHAg9_bZ19LMWqNbXjHSV2tkPMSGlV1h24gNOGCGSS_m4RNdhnKdHlgZy"/>
<div class="absolute top-4 right-4 bg-secondary-container text-on-secondary-container px-3 py-1.5 rounded-full text-xs font-black shadow-lg">
                        82% STRENGTH
                    </div>
</div>
<div class="flex justify-between items-start">
<div>
<h3 class="text-xl font-extrabold text-on-surface leading-tight">Freelance Yarn Designer</h3>
<p class="text-sm text-on-surface-variant font-medium mt-1">Modified: Aug 30, 2023</p>
</div>
<div class="flex gap-1">
<button class="p-2.5 rounded-full hover:bg-surface-variant text-on-surface-variant transition-colors">
<span class="material-symbols-outlined text-xl">edit</span>
</button>
<button class="p-2.5 rounded-full hover:bg-surface-variant text-on-surface-variant transition-colors">
<span class="material-symbols-outlined text-xl">download</span>
</button>
<button class="p-2.5 rounded-full hover:bg-surface-variant text-on-surface-variant transition-colors">
<span class="material-symbols-outlined text-xl">more_vert</span>
</button>
</div>
</div>
<div class="flex items-center gap-2 pt-2 border-t border-outline-variant/10">
<span class="material-symbols-outlined text-tertiary text-lg">check_circle</span>
<span class="text-xs font-bold text-on-surface-variant">Optimized for LinkedIn</span>
</div>
</div>
</div>
<!-- Subtle Footer/Pagination -->
<div class="mt-12 flex items-center justify-between bg-surface-container-low p-6 rounded-lg border border-outline-variant/10">
<div class="flex items-center gap-4">
<span class="text-sm font-bold text-on-surface-variant">Showing 1-3 of 12 resumes</span>
</div>
<div class="flex items-center gap-2">
<button class="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-highest text-on-surface-variant cursor-not-allowed opacity-50">
<span class="material-symbols-outlined">chevron_left</span>
</button>
<button class="w-10 h-10 flex items-center justify-center rounded-full bg-primary text-on-primary font-bold shadow-md">1</button>
<button class="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-lowest text-on-surface font-bold hover:bg-surface-variant transition-colors">2</button>
<button class="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-lowest text-on-surface font-bold hover:bg-surface-variant transition-colors">3</button>
<button class="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-lowest text-on-surface-variant hover:bg-surface-variant transition-colors">
<span class="material-symbols-outlined">chevron_right</span>
</button>
</div>
</div>
</main>
<!-- Floating Action for Mobile -->
<button class="md:hidden fixed bottom-8 right-8 w-16 h-16 rounded-full bg-primary text-on-primary shadow-2xl flex items-center justify-center z-50 active:scale-90 transition-transform">
<span class="material-symbols-outlined text-3xl">add</span>
</button>
</body></html>
```

## File: stitch_meowfolio_landing_page/pick_your_template_pre_auth.html
```html
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MeowFolio - Choose Your Template</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;family=Inter:wght@400;500;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "surface-container-lowest": "#ffffff",
                        "surface-container-highest": "#e6e2dc",
                        "inverse-primary": "#ffb59d",
                        "secondary": "#655781",
                        "outline-variant": "#dcc1b8",
                        "inverse-on-surface": "#f4f0ea",
                        "on-secondary-fixed-variant": "#4d4068",
                        "primary-fixed-dim": "#ffb59d",
                        "on-primary-container": "#6c1e02",
                        "on-error": "#ffffff",
                        "primary-fixed": "#ffdbd0",
                        "on-secondary-container": "#62547e",
                        "tertiary-fixed-dim": "#a4d1b6",
                        "surface-variant": "#e6e2dc",
                        "on-tertiary-fixed-variant": "#254f3a",
                        "surface-container-high": "#ebe8e2",
                        "secondary-fixed": "#eaddff",
                        "primary-container": "#f4845f",
                        "on-secondary-fixed": "#21143a",
                        "on-tertiary": "#ffffff",
                        "on-primary-fixed": "#390b00",
                        "error": "#ba1a1a",
                        "error-container": "#ffdad6",
                        "tertiary": "#3d6751",
                        "surface-bright": "#fdf9f3",
                        "inverse-surface": "#31302d",
                        "background": "#fdf9f3",
                        "secondary-fixed-dim": "#d0bfef",
                        "on-primary-fixed-variant": "#7e2b0d",
                        "surface-container": "#f1ede7",
                        "on-background": "#1c1c18",
                        "tertiary-container": "#81ad94",
                        "surface-tint": "#9d4223",
                        "surface-container-low": "#f7f3ed",
                        "primary": "#9d4223",
                        "surface": "#fdf9f3",
                        "on-surface": "#1c1c18",
                        "tertiary-fixed": "#bfedd1",
                        "on-primary": "#ffffff",
                        "on-surface-variant": "#56423c",
                        "on-error-container": "#93000a",
                        "outline": "#89726b",
                        "surface-dim": "#dddad4",
                        "on-tertiary-container": "#17412d",
                        "on-tertiary-fixed": "#002113",
                        "secondary-container": "#deccfd",
                        "on-secondary": "#ffffff"
                    },
                    fontFamily: {
                        "headline": ["Plus Jakarta Sans"],
                        "body": ["Inter"],
                        "label": ["Plus Jakarta Sans"]
                    },
                    borderRadius: {"DEFAULT": "1rem", "lg": "2rem", "xl": "3rem", "full": "9999px"},
                },
            },
        }
    </script>
<style>
        body { font-family: 'Inter', sans-serif; background-color: #fdf9f3; color: #1c1c18; }
        .headline { font-family: 'Plus Jakarta Sans', sans-serif; }
        .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }
        .glass-card { background: rgba(230, 226, 220, 0.6); backdrop-filter: blur(20px); }
        .skeleton-line { background: #e6e2dc; border-radius: 4px; }
    </style>
</head>
<body class="bg-surface">
<!-- TopNavBar -->
<nav class="sticky top-0 z-50 bg-surface-container-high/80 backdrop-blur-md px-6 py-4 flex items-center justify-between border-b border-outline-variant/20">
<div class="flex items-center gap-2">
<div class="w-10 h-10 bg-primary-container rounded-lg flex items-center justify-center text-on-primary-container">
<span class="material-symbols-outlined">pets</span>
</div>
<span class="headline text-2xl font-extrabold tracking-tight text-on-surface">MeowFolio</span>
</div>
<div class="flex items-center gap-4">
<button class="px-6 py-2 rounded-full font-label font-bold text-on-surface hover:bg-surface-container-highest transition-colors">Log in</button>
<button class="bg-primary text-on-primary px-6 py-2 rounded-full font-label font-bold shadow-lg shadow-primary/10 hover:shadow-primary/20 transition-all">Download</button>
<span class="material-symbols-outlined text-on-surface-variant text-3xl">account_circle</span>
</div>
</nav>
<!-- Main Content Area -->
<main class="max-w-7xl mx-auto px-6 py-12">
<!-- Progress Stepper -->
<div class="mb-16 max-w-2xl mx-auto">
<div class="flex items-center justify-between relative">
<div class="absolute top-1/2 left-0 w-full h-1 bg-surface-container-highest -translate-y-1/2 z-0 rounded-full"></div>
<div class="absolute top-1/2 left-0 w-1/3 h-1 bg-primary -translate-y-1/2 z-0 rounded-full transition-all duration-500"></div>
<div class="z-10 flex flex-col items-center gap-2">
<div class="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold">1</div>
<span class="font-label text-sm font-bold text-primary">Templates</span>
</div>
<div class="z-10 flex flex-col items-center gap-2">
<div class="w-10 h-10 rounded-full bg-surface-container-highest text-on-surface-variant flex items-center justify-center font-bold">2</div>
<span class="font-label text-sm font-medium text-on-surface-variant">Editor</span>
</div>
<div class="z-10 flex flex-col items-center gap-2">
<div class="w-10 h-10 rounded-full bg-surface-container-highest text-on-surface-variant flex items-center justify-center font-bold">3</div>
<span class="font-label text-sm font-medium text-on-surface-variant">Preview</span>
</div>
</div>
</div>
<!-- Header Section -->
<div class="text-center mb-16">
<span class="inline-block px-4 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label text-xs font-bold uppercase tracking-widest mb-4">Step 1: Layout Selection</span>
<h1 class="headline text-5xl md:text-6xl font-extrabold text-on-surface tracking-tight mb-4">Pick your <span class="text-primary italic">vibe.</span></h1>
<p class="text-on-surface-variant text-lg max-w-xl mx-auto">Choose a canvas that tells your story. Our layouts are optimized for readability and ATS scanning.</p>
</div>
<!-- Template Grid -->
<div class="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
<!-- Template Card: Minimal -->
<div class="group flex flex-col gap-6 p-2 rounded-xl transition-all duration-300 hover:-translate-y-2">
<div class="relative aspect-[3/4] bg-surface-container-lowest rounded-xl shadow-xl shadow-on-surface/5 border border-outline-variant/10 overflow-hidden p-8 flex flex-col gap-6">
<!-- Skeleton UI for Minimal -->
<div class="flex flex-col items-center gap-2 mb-4">
<div class="w-16 h-16 rounded-full bg-surface-container-highest"></div>
<div class="w-32 h-4 skeleton-line"></div>
<div class="w-20 h-2 skeleton-line opacity-60"></div>
</div>
<div class="space-y-3">
<div class="w-full h-3 skeleton-line"></div>
<div class="w-full h-3 skeleton-line"></div>
<div class="w-4/5 h-3 skeleton-line"></div>
</div>
<div class="mt-4 space-y-4">
<div class="w-1/3 h-4 skeleton-line bg-secondary-container/50"></div>
<div class="flex gap-2">
<div class="w-full h-12 skeleton-line opacity-40"></div>
</div>
</div>
<!-- Overlay Label -->
<div class="absolute top-4 right-4 px-3 py-1 rounded-full bg-surface-container-highest text-on-surface-variant text-[10px] font-bold uppercase tracking-wider">Classic</div>
</div>
<div class="px-4">
<h3 class="headline text-2xl font-bold text-on-surface">Minimal</h3>
<p class="text-on-surface-variant text-sm mt-1 mb-6">Best for 1st years &amp; entry-level roles looking for a clean, focused narrative.</p>
<button class="w-full py-4 rounded-xl bg-surface-container-highest text-on-surface font-label font-bold hover:bg-primary hover:text-on-primary transition-all flex items-center justify-center gap-2 group-hover:shadow-lg group-hover:shadow-primary/20">
                        Use this template
                        <span class="material-symbols-outlined text-xl">arrow_forward</span>
</button>
</div>
</div>
<!-- Template Card: Compact (Featured) -->
<div class="group flex flex-col gap-6 p-2 rounded-xl transition-all duration-300 hover:-translate-y-2 scale-105">
<div class="relative aspect-[3/4] bg-surface-container-lowest rounded-xl shadow-2xl shadow-primary/10 border-2 border-primary overflow-hidden p-8 flex flex-col gap-6">
<!-- Skeleton UI for Compact -->
<div class="flex justify-between items-start mb-4">
<div class="space-y-2">
<div class="w-40 h-5 skeleton-line bg-primary/20"></div>
<div class="w-24 h-3 skeleton-line opacity-60"></div>
</div>
<div class="w-12 h-12 rounded-lg bg-surface-container-highest"></div>
</div>
<div class="grid grid-cols-2 gap-4">
<div class="space-y-2">
<div class="w-full h-2 skeleton-line"></div>
<div class="w-full h-2 skeleton-line"></div>
<div class="w-full h-2 skeleton-line"></div>
</div>
<div class="space-y-2">
<div class="w-full h-2 skeleton-line"></div>
<div class="w-full h-2 skeleton-line"></div>
<div class="w-full h-2 skeleton-line"></div>
</div>
</div>
<div class="mt-2 space-y-3">
<div class="w-1/2 h-4 skeleton-line bg-secondary-container/50"></div>
<div class="w-full h-20 skeleton-line opacity-40"></div>
</div>
<!-- Floating Badge -->
<div class="absolute -top-1 -right-1">
<div class="bg-primary text-on-primary px-4 py-2 rounded-bl-xl font-label text-xs font-black uppercase tracking-tighter">Most Popular</div>
</div>
</div>
<div class="px-4">
<h3 class="headline text-2xl font-bold text-on-surface flex items-center gap-2">
                        Compact
                        <span class="material-symbols-outlined text-primary fill-1" style="font-variation-settings: 'FILL' 1;">stars</span>
</h3>
<p class="text-on-surface-variant text-sm mt-1 mb-6">Optimized for professionals with 2-5 years of experience. Dense but breathable.</p>
<button class="w-full py-4 rounded-xl bg-primary text-on-primary font-label font-bold shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.97] transition-all flex items-center justify-center gap-2">
                        Use this template
                        <span class="material-symbols-outlined text-xl">arrow_forward</span>
</button>
</div>
</div>
<!-- Template Card: Two-Column -->
<div class="group flex flex-col gap-6 p-2 rounded-xl transition-all duration-300 hover:-translate-y-2">
<div class="relative aspect-[3/4] bg-surface-container-lowest rounded-xl shadow-xl shadow-on-surface/5 border border-outline-variant/10 overflow-hidden flex">
<!-- Sidebar Skeleton -->
<div class="w-1/3 bg-surface-container-low p-6 flex flex-col gap-6 border-r border-outline-variant/10">
<div class="w-12 h-12 rounded-full bg-surface-container-highest"></div>
<div class="space-y-2">
<div class="w-full h-2 skeleton-line"></div>
<div class="w-2/3 h-2 skeleton-line"></div>
</div>
<div class="mt-auto space-y-2">
<div class="w-full h-2 skeleton-line opacity-40"></div>
<div class="w-full h-2 skeleton-line opacity-40"></div>
</div>
</div>
<!-- Main Body Skeleton -->
<div class="flex-1 p-6 space-y-6">
<div class="space-y-2">
<div class="w-2/3 h-4 skeleton-line"></div>
<div class="w-1/2 h-2 skeleton-line opacity-60"></div>
</div>
<div class="space-y-3">
<div class="w-full h-24 skeleton-line opacity-30"></div>
<div class="w-full h-24 skeleton-line opacity-30"></div>
</div>
</div>
<!-- Overlay Label -->
<div class="absolute top-4 right-4 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-bold uppercase tracking-wider">Technical</div>
</div>
<div class="px-4">
<h3 class="headline text-2xl font-bold text-on-surface">Two-Column</h3>
<p class="text-on-surface-variant text-sm mt-1 mb-6">Best for CS/IT and creative roles. Separate your skills from your stories effectively.</p>
<button class="w-full py-4 rounded-xl bg-surface-container-highest text-on-surface font-label font-bold hover:bg-primary hover:text-on-primary transition-all flex items-center justify-center gap-2 group-hover:shadow-lg group-hover:shadow-primary/20">
                        Use this template
                        <span class="material-symbols-outlined text-xl">arrow_forward</span>
</button>
</div>
</div>
</div>
<!-- Secondary Navigation Info -->
<div class="mt-24 p-12 bg-surface-container-low rounded-xl flex flex-col md:flex-row items-center justify-between gap-8 border border-outline-variant/10">
<div class="max-w-md">
<h4 class="headline text-2xl font-bold text-on-surface mb-2">Not sure which to choose?</h4>
<p class="text-on-surface-variant">Don't worry, you can switch templates at any time during the editing process without losing your data.</p>
</div>
<div class="flex gap-4">
<button class="px-8 py-3 rounded-full border border-outline font-label font-bold text-on-surface hover:bg-surface-container-highest transition-colors">View Demo</button>
<button class="px-8 py-3 rounded-full bg-secondary text-on-secondary font-label font-bold shadow-lg shadow-secondary/20 hover:scale-105 transition-all">Quick Start</button>
</div>
</div>
</main>
<!-- SideNavBar (Hidden on this Linear Flow Screen as per protocol) -->
<!-- BottomNavBar (Hidden on this Linear Flow Screen as per protocol) -->
<!-- Global Styling for the "Pillowy" surface feel -->
<div class="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
<div class="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary-container/10 blur-[120px] rounded-full"></div>
<div class="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary-container/10 blur-[120px] rounded-full"></div>
</div>
</body></html>
```

## File: stitch_meowfolio_landing_page/resume_editor_pre_auth.html
```html
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;family=Inter:wght@300;400;500;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              "surface-container-lowest": "#ffffff",
              "surface-container-highest": "#e6e2dc",
              "inverse-primary": "#ffb59d",
              "secondary": "#655781",
              "outline-variant": "#dcc1b8",
              "inverse-on-surface": "#f4f0ea",
              "on-secondary-fixed-variant": "#4d4068",
              "primary-fixed-dim": "#ffb59d",
              "on-primary-container": "#6c1e02",
              "on-error": "#ffffff",
              "primary-fixed": "#ffdbd0",
              "on-secondary-container": "#62547e",
              "tertiary-fixed-dim": "#a4d1b6",
              "surface-variant": "#e6e2dc",
              "on-tertiary-fixed-variant": "#254f3a",
              "surface-container-high": "#ebe8e2",
              "secondary-fixed": "#eaddff",
              "primary-container": "#f4845f",
              "on-secondary-fixed": "#21143a",
              "on-tertiary": "#ffffff",
              "on-primary-fixed": "#390b00",
              "error": "#ba1a1a",
              "error-container": "#ffdad6",
              "tertiary": "#3d6751",
              "surface-bright": "#fdf9f3",
              "inverse-surface": "#31302d",
              "background": "#fdf9f3",
              "secondary-fixed-dim": "#d0bfef",
              "on-primary-fixed-variant": "#7e2b0d",
              "surface-container": "#f1ede7",
              "on-background": "#1c1c18",
              "tertiary-container": "#81ad94",
              "surface-tint": "#9d4223",
              "surface-container-low": "#f7f3ed",
              "primary": "#9d4223",
              "surface": "#fdf9f3",
              "on-surface": "#1c1c18",
              "tertiary-fixed": "#bfedd1",
              "on-primary": "#ffffff",
              "on-surface-variant": "#56423c",
              "on-error-container": "#93000a",
              "outline": "#89726b",
              "surface-dim": "#dddad4",
              "on-tertiary-container": "#17412d",
              "on-tertiary-fixed": "#002113",
              "secondary-container": "#deccfd",
              "on-secondary": "#ffffff"
            },
            fontFamily: {
              "headline": ["Plus Jakarta Sans"],
              "body": ["Inter"],
              "label": ["Plus Jakarta Sans"]
            },
            borderRadius: {"DEFAULT": "1rem", "lg": "2rem", "xl": "3rem", "full": "9999px"},
          },
        },
      }
    </script>
<style>
        body { font-family: 'Inter', sans-serif; background-color: #fdf9f3; }
        .font-headline { font-family: 'Plus Jakarta Sans', sans-serif; }
        .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }
        .glass-effect { backdrop-filter: blur(20px); background: rgba(230, 226, 220, 0.6); }
        .resume-page { box-shadow: 0 10px 40px rgba(0,0,0,0.05); aspect-ratio: 1 / 1.414; }
        /* Hide scrollbar for clean editorial look */
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
    </style>
</head>
<body class="bg-background text-on-surface h-screen flex flex-col overflow-hidden">
<!-- TopNavBar -->
<nav class="h-16 px-8 flex items-center justify-between bg-surface border-b border-outline-variant/20 z-50">
<div class="flex items-center gap-4">
<div class="w-10 h-10 bg-primary-container rounded-full flex items-center justify-center">
<span class="material-symbols-outlined text-on-primary-container" style="font-variation-settings: 'FILL' 1;">pets</span>
</div>
<span class="font-headline font-extrabold text-xl tracking-tight text-primary">MeowFolio</span>
</div>
<div class="flex items-center gap-6">
<div class="flex items-center gap-2 px-4 py-1.5 bg-tertiary-fixed rounded-full border border-tertiary-container/30">
<span class="material-symbols-outlined text-on-tertiary-fixed text-sm">verified</span>
<span class="text-xs font-label font-bold text-on-tertiary-fixed">ATS Score: 85</span>
</div>
<div class="flex items-center gap-2 px-4 py-1.5 bg-secondary-container rounded-full">
<span class="material-symbols-outlined text-on-secondary-container text-sm">target</span>
<span class="text-xs font-label font-bold text-on-secondary-container">JD Match: High</span>
</div>
<button class="flex items-center gap-2 px-4 py-2 text-on-surface-variant font-label font-semibold hover:bg-surface-container-high transition-colors rounded-xl">
<span class="material-symbols-outlined text-lg">palette</span>
                Customize
            </button>
<div class="relative group">
<button class="bg-primary text-on-primary px-6 py-2 rounded-full font-label font-bold flex items-center gap-2 hover:shadow-lg transition-all active:scale-95">
<span class="material-symbols-outlined text-lg">download</span>
                    Download
                </button>
<!-- Tooltip Overlay -->
<div class="absolute top-full right-0 mt-3 w-56 opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-300 translate-y-2 group-hover:translate-y-0">
<div class="bg-inverse-surface text-inverse-on-surface p-4 rounded-2xl shadow-2xl text-xs font-medium relative">
<div class="absolute -top-1 right-8 w-3 h-3 bg-inverse-surface rotate-45"></div>
                        Sign up to download your PDF! 🐾
                    </div>
</div>
</div>
<span class="material-symbols-outlined text-on-surface-variant cursor-pointer text-2xl">account_circle</span>
</div>
</nav>
<div class="flex flex-1 overflow-hidden">
<!-- Left Panel: Sidebar & Editor -->
<aside class="w-[400px] border-r border-outline-variant/20 flex flex-col bg-surface-container-low shrink-0">
<!-- Sidebar Header -->
<div class="p-6 border-b border-outline-variant/10">
<h1 class="font-headline text-2xl font-bold text-on-surface">Resume Editor</h1>
<p class="text-on-surface-variant text-sm font-medium">Kawaii Edition</p>
</div>
<!-- Scrollable Editor Sections -->
<div class="flex-1 overflow-y-auto no-scrollbar p-6 space-y-4">
<!-- Section: Personal Details -->
<div class="bg-surface-container-lowest rounded-2xl overflow-hidden border border-outline-variant/10 transition-all hover:shadow-sm">
<button class="w-full px-5 py-4 flex items-center justify-between text-on-surface font-headline font-bold">
<div class="flex items-center gap-3">
<span class="material-symbols-outlined text-primary" style="font-variation-settings: 'FILL' 1;">person</span>
                            Personal Details
                        </div>
<span class="material-symbols-outlined text-on-surface-variant">expand_less</span>
</button>
<div class="px-5 pb-5 space-y-4">
<div class="space-y-1">
<label class="text-[10px] font-label font-bold uppercase tracking-wider text-on-surface-variant">Full Name</label>
<input class="w-full bg-surface-container rounded-xl border-none focus:ring-2 focus:ring-primary-fixed text-sm px-4 py-2.5" type="text" value="Alex Meowington"/>
</div>
<div class="space-y-1">
<label class="text-[10px] font-label font-bold uppercase tracking-wider text-on-surface-variant">Email</label>
<input class="w-full bg-surface-container rounded-xl border-none focus:ring-2 focus:ring-primary-fixed text-sm px-4 py-2.5" type="email" value="alex@meowfolio.design"/>
</div>
</div>
</div>
<!-- Section: Professional Summary -->
<div class="bg-surface-container-lowest rounded-2xl overflow-hidden border border-outline-variant/10">
<button class="w-full px-5 py-4 flex items-center justify-between text-on-surface font-headline font-bold">
<div class="flex items-center gap-3">
<span class="material-symbols-outlined text-secondary" style="font-variation-settings: 'FILL' 1;">description</span>
                            Professional Summary
                        </div>
<span class="material-symbols-outlined text-on-surface-variant">expand_more</span>
</button>
</div>
<!-- Section: Experience -->
<div class="bg-surface-container-lowest rounded-2xl overflow-hidden border border-outline-variant/10">
<button class="w-full px-5 py-4 flex items-center justify-between text-on-surface font-headline font-bold">
<div class="flex items-center gap-3">
<span class="material-symbols-outlined text-tertiary" style="font-variation-settings: 'FILL' 1;">work</span>
                            Experience
                        </div>
<span class="material-symbols-outlined text-on-surface-variant">expand_more</span>
</button>
</div>
<!-- Section: Education -->
<div class="bg-surface-container-lowest rounded-2xl overflow-hidden border border-outline-variant/10">
<button class="w-full px-5 py-4 flex items-center justify-between text-on-surface font-headline font-bold">
<div class="flex items-center gap-3">
<span class="material-symbols-outlined text-primary-container" style="font-variation-settings: 'FILL' 1;">school</span>
                            Education
                        </div>
<span class="material-symbols-outlined text-on-surface-variant">expand_more</span>
</button>
</div>
<!-- Section: Skills -->
<div class="bg-surface-container-lowest rounded-2xl overflow-hidden border border-outline-variant/10">
<button class="w-full px-5 py-4 flex items-center justify-between text-on-surface font-headline font-bold">
<div class="flex items-center gap-3">
<span class="material-symbols-outlined text-secondary-fixed-dim" style="font-variation-settings: 'FILL' 1;">grade</span>
                            Skills
                        </div>
<span class="material-symbols-outlined text-on-surface-variant">expand_more</span>
</button>
</div>
<!-- Bento-style Tips / Mochii -->
<div class="relative mt-8 p-6 bg-primary-fixed rounded-3xl border border-primary/10 overflow-hidden">
<div class="absolute -right-4 -top-4 w-24 h-24 bg-primary-container/20 rounded-full blur-2xl"></div>
<div class="flex items-start gap-4 relative z-10">
<div class="w-12 h-12 bg-surface-container-lowest rounded-2xl flex items-center justify-center shrink-0 shadow-sm">
<span class="material-symbols-outlined text-primary text-3xl" style="font-variation-settings: 'FILL' 1;">pets</span>
</div>
<div class="space-y-1">
<h4 class="font-headline font-bold text-on-primary-fixed text-sm">Mochii says...</h4>
<p class="text-xs text-on-primary-fixed-variant leading-relaxed">"Adding a strong summary can boost your ATS score by 15%! Try to include keywords from the JD."</p>
</div>
</div>
</div>
</div>
</aside>
<!-- Right Panel: Resume Preview -->
<main class="flex-1 bg-surface-container-highest p-12 overflow-y-auto flex flex-col items-center">
<!-- Controls Overlay -->
<div class="mb-8 flex gap-4">
<div class="bg-surface-container-lowest p-1.5 rounded-full flex gap-1 shadow-sm">
<button class="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center">
<span class="material-symbols-outlined">zoom_in</span>
</button>
<button class="w-10 h-10 rounded-full hover:bg-surface-container transition-colors flex items-center justify-center text-on-surface-variant">
<span class="material-symbols-outlined">zoom_out</span>
</button>
</div>
<div class="bg-surface-container-lowest p-1.5 rounded-full flex gap-1 shadow-sm">
<button class="px-4 py-2 text-xs font-bold rounded-full bg-surface-container text-on-surface-variant">1 / 1</button>
</div>
</div>
<!-- Resume Canvas (LaTeX Style) -->
<div class="resume-page w-full max-w-[800px] bg-white p-[1in] font-serif text-[#1c1c18] relative">
<!-- LaTeX Header -->
<div class="text-center border-b-[1.5px] border-black pb-4 mb-6">
<h1 class="text-3xl font-light uppercase tracking-[0.15em] mb-2">Alex Meowington</h1>
<div class="flex justify-center gap-4 text-[10px] tracking-wide font-medium">
<span>alex@meowfolio.design</span>
<span>•</span>
<span>linkedin.com/in/meowington</span>
<span>•</span>
<span>(555) 000-MEOW</span>
</div>
</div>
<!-- LaTeX Sections -->
<div class="space-y-6 text-[11px] leading-relaxed text-justify">
<!-- Section: Summary -->
<div>
<h2 class="font-bold border-b border-gray-300 pb-1 mb-2 uppercase tracking-widest text-[10px]">Professional Summary</h2>
<p>Results-driven Senior Product Designer with 8+ years of experience in creating user-centric digital experiences. Proven track record of improving user engagement by 40% through rigorous data-driven design and tactile UI paradigms. Expert in cross-functional collaboration and design systems leadership.</p>
</div>
<!-- Section: Education -->
<div>
<h2 class="font-bold border-b border-gray-300 pb-1 mb-2 uppercase tracking-widest text-[10px]">Education</h2>
<div class="flex justify-between items-baseline">
<span class="font-bold">University of Catnip</span>
<span>May 2018</span>
</div>
<div class="flex justify-between items-baseline italic mb-1">
<span>M.S. in Interaction Design</span>
<span>Meow City, CA</span>
</div>
<ul class="list-disc ml-4 space-y-0.5">
<li>Thesis: "The Cognitive Impact of Kawaii UI Elements on Productivity"</li>
<li>GPA: 4.0 / 4.0</li>
</ul>
</div>
<!-- Section: Experience -->
<div>
<h2 class="font-bold border-b border-gray-300 pb-1 mb-2 uppercase tracking-widest text-[10px]">Professional Experience</h2>
<div class="mb-4">
<div class="flex justify-between items-baseline font-bold">
<span>MeowFolio Inc.</span>
<span>Jan 2021 – Present</span>
</div>
<div class="flex justify-between items-baseline italic mb-2">
<span>Lead UI Designer</span>
<span>Remote</span>
</div>
<ul class="list-disc ml-4 space-y-1">
<li>Spearheaded the redesign of the core resume builder, resulting in a 25% increase in conversion rates from free to premium tiers within the first quarter.</li>
<li>Developed and maintained a comprehensive design system (The Tactile Dreamscape) supporting over 50 unique components across mobile and web platforms.</li>
<li>Collaborated with engineering teams to implement high-performance LaTeX-to-PDF rendering pipelines.</li>
</ul>
</div>
<div>
<div class="flex justify-between items-baseline font-bold">
<span>Purrfect Agency</span>
<span>Jun 2018 – Dec 2020</span>
</div>
<div class="flex justify-between items-baseline italic mb-2">
<span>Visual Designer</span>
<span>San Francisco, CA</span>
</div>
<ul class="list-disc ml-4 space-y-1">
<li>Delivered high-fidelity mockups and prototypes for Fortune 500 clients, maintaining a 98% client satisfaction rate.</li>
<li>Facilitated weekly design sprints and user testing sessions to iterate on complex B2B dashboard workflows.</li>
</ul>
</div>
</div>
<!-- Section: Skills -->
<div>
<h2 class="font-bold border-b border-gray-300 pb-1 mb-2 uppercase tracking-widest text-[10px]">Technical Skills</h2>
<div class="space-y-1">
<p><span class="font-bold">Design:</span> Figma, Adobe Creative Cloud, Motion Design, Prototyping, Accessibility (WCAG 2.1)</p>
<p><span class="font-bold">Development:</span> HTML/CSS, Tailwind CSS, JavaScript (React), Git, LaTeX</p>
</div>
</div>
</div>
</div>
<!-- Bottom Space padding -->
<div class="h-24 shrink-0 w-full"></div>
</main>
</div>
<!-- BottomNavBar -->
<div class="fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-1 p-2 bg-surface-container-highest/60 glass-effect rounded-full shadow-2xl border border-white/40 z-50">
<button class="flex items-center gap-2 px-6 py-3 rounded-full text-on-surface-variant font-label font-bold transition-all hover:bg-surface-container">
<span class="material-symbols-outlined text-xl">dashboard</span>
            Templates
        </button>
<button class="flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label font-bold shadow-lg shadow-primary/20">
<span class="material-symbols-outlined text-xl" style="font-variation-settings: 'FILL' 1;">edit_note</span>
            Editor
        </button>
<button class="flex items-center gap-2 px-6 py-3 rounded-full text-on-surface-variant font-label font-bold transition-all hover:bg-surface-container">
<span class="material-symbols-outlined text-xl">visibility</span>
            Preview
        </button>
</div>
</body></html>
```
