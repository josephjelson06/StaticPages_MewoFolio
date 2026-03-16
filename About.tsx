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
