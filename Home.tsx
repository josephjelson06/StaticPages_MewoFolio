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
