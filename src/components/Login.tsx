import { useState } from 'react';
import { supabase } from '../lib/supabaseClient';

const GOOGLE_ICON = (
  <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.27H12v4.51h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.56c2.08-1.92 3.28-4.74 3.28-8.32z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.76c-.98.66-2.23 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.11a6.6 6.6 0 0 1 0-4.22V7.05H2.18a11 11 0 0 0 0 9.9l3.66-2.84z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.05l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"
    />
  </svg>
);

export default function Login() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleGoogleLogin() {
    setError(null);
    setLoading(true);
    const { error: oauthError } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: 'https://xtensiblewebapp.com',
      },
    });
    if (oauthError) {
      setError(oauthError.message);
      setLoading(false);
    }
    // On success the browser redirects to Google → production domain.
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950">
      {/* Aurora background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-32 h-[36rem] w-[36rem] rounded-full bg-brand-600/30 blur-3xl animate-aurora" />
        <div className="absolute top-1/3 -right-40 h-[34rem] w-[34rem] rounded-full bg-emerald-500/20 blur-3xl animate-aurora [animation-delay:-6s]" />
        <div className="absolute -bottom-48 left-1/4 h-[38rem] w-[38rem] rounded-full bg-sky-500/20 blur-3xl animate-aurora [animation-delay:-12s]" />
      </div>

      <main className="relative z-10 flex min-h-screen items-center justify-center px-6">
        <div className="w-full max-w-md animate-fade-in-up">
          {/* Glass card */}
          <div className="rounded-3xl border border-white/15 bg-white/10 p-8 shadow-2xl shadow-slate-950/40 backdrop-blur-2xl sm:p-10">
            <div className="mb-8 text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-700 shadow-lg shadow-brand-900/40">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M12 2l2.39 4.84 5.35.78-3.87 3.77.91 5.33L12 14.2l-4.78 2.52.91-5.33-3.87-3.77 5.35-.78L12 2z"
                    fill="white"
                  />
                </svg>
              </div>
              <h1 className="text-3xl font-semibold tracking-tight text-white">
                Angels &amp; Saints
              </h1>
              <p className="mt-2 text-sm text-slate-300">
                Sign in to continue to your dashboard.
              </p>
            </div>

            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={loading}
              className="group flex w-full items-center justify-center gap-3 rounded-xl bg-white px-5 py-3.5 text-sm font-medium text-slate-700 shadow-lg shadow-slate-950/30 transition-all duration-200 hover:bg-slate-50 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? (
                <svg
                  className="h-5 w-5 animate-spin text-brand-600"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    className="opacity-25"
                  />
                  <path
                    fill="currentColor"
                    d="M4 12a8 8 0 0 1 8-8V0C5.37 0 0 5.37 0 12h4z"
                  />
                </svg>
              ) : (
                GOOGLE_ICON
              )}
              <span>
                {loading ? 'Redirecting to Google…' : 'Continue with Google'}
              </span>
            </button>

            {error && (
              <p
                role="alert"
                className="mt-4 rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-2.5 text-center text-sm text-red-200"
              >
                {error}
              </p>
            )}

            <p className="mt-6 text-center text-xs text-slate-400">
              By continuing, you agree to our Terms &amp; Privacy Policy.
            </p>
          </div>

          <p className="mt-6 text-center text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Xtensible Web &amp; App
          </p>
        </div>
      </main>
    </div>
  );
}
