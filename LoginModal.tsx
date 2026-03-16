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
