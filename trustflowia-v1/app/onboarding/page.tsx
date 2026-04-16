'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  ChevronRight,
  CheckCircle2,
  Building2,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

const STEPS = [
  { key: 'welcome', label: 'Bienvenue' },
  { key: 'connect', label: 'Connexion Google' },
  { key: 'select', label: 'Sélection fiche' },
  { key: 'done', label: 'Configuration' },
];

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);

  function handleGoogleConnect() {
    setLoading(true);
    // Redirige vers l'endpoint OAuth Google
    window.location.href = '/api/auth/google';
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-ink-950">
      <div className="pointer-events-none fixed inset-0 bg-mesh-trust opacity-60" />
      <div className="pointer-events-none fixed inset-0 grid-lines opacity-30" />

      {/* Nav */}
      <nav className="relative z-50 mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent-lime to-trust-400 text-ink-950">
            <ShieldCheck className="h-5 w-5" strokeWidth={2.5} />
          </div>
          <span className="font-display text-2xl italic tracking-tight">
            Trustflow<span className="text-accent-lime">IA</span>
          </span>
        </Link>
        <div className="text-sm text-white/50">Étape {step + 1} sur {STEPS.length}</div>
      </nav>

      {/* Progress */}
      <div className="relative z-10 mx-auto max-w-2xl px-6">
        <div className="flex items-center gap-2">
          {STEPS.map((s, i) => (
            <div key={s.key} className="flex flex-1 items-center gap-2">
              <div className={`h-1 flex-1 rounded-full transition-all ${
                i <= step ? 'bg-accent-lime' : 'bg-white/10'
              }`} />
            </div>
          ))}
        </div>
        <div className="mt-2 flex justify-between text-[10px] uppercase tracking-wider text-white/40">
          {STEPS.map((s, i) => (
            <span key={s.key} className={i === step ? 'text-white' : ''}>
              {s.label}
            </span>
          ))}
        </div>
      </div>

      {/* Step content */}
      <section className="relative z-10 mx-auto max-w-2xl px-6 py-16">
        {step === 0 && (
          <div className="glass-strong rounded-3xl p-10 text-center">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-lime to-trust-400 text-ink-950">
              <Sparkles className="h-8 w-8" strokeWidth={2} />
            </div>
            <h1 className="mt-6 font-display text-4xl md:text-5xl">
              Bienvenue sur <em className="italic text-accent-lime">TrustflowIA</em>
            </h1>
            <p className="mx-auto mt-4 max-w-md text-white/60">
              En 2 minutes, vous allez connecter votre Google My Business et laisser notre IA
              veiller sur votre réputation 24/7.
            </p>

            <div className="mt-10 space-y-3 text-left">
              {[
                'Connexion sécurisée OAuth Google',
                'Analyse automatique de vos avis existants',
                'Notifications instantanées pour les nouveaux avis',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-accent-lime" />
                  <span className="text-sm text-white/80">{item}</span>
                </div>
              ))}
            </div>

            <button onClick={() => setStep(1)} className="btn-primary mt-10 w-full justify-center">
              Commencer
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {step === 1 && (
          <div className="glass-strong rounded-3xl p-10 text-center">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-ink-950">
              <GoogleLogo />
            </div>
            <h1 className="mt-6 font-display text-4xl">Connectez votre compte Google</h1>
            <p className="mx-auto mt-4 max-w-md text-white/60">
              TrustflowIA a besoin d'accéder à votre fiche Google My Business pour lire, analyser
              et répondre à vos avis.
            </p>

            <div className="my-8 space-y-2 rounded-2xl border border-white/5 bg-white/[0.02] p-5 text-left">
              <div className="text-xs uppercase tracking-wider text-white/40">Permissions demandées</div>
              {[
                'Lire vos fiches Google My Business',
                'Lire les avis clients',
                'Publier des réponses aux avis (avec votre validation)',
              ].map((perm) => (
                <div key={perm} className="flex items-start gap-2 text-sm text-white/80">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-accent-lime mt-0.5" />
                  {perm}
                </div>
              ))}
            </div>

            <button
              onClick={handleGoogleConnect}
              disabled={loading}
              className="flex w-full items-center justify-center gap-3 rounded-full bg-white py-3.5 font-medium text-ink-950 transition-all hover:bg-white/90 disabled:opacity-50"
            >
              {loading ? (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink-950/30 border-t-ink-950" />
              ) : (
                <GoogleLogo />
              )}
              Continuer avec Google
            </button>

            <button onClick={() => setStep(0)} className="mt-4 text-xs text-white/40 hover:text-white/60">
              Retour
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="glass-strong rounded-3xl p-10">
            <h1 className="font-display text-4xl">Sélectionnez vos fiches</h1>
            <p className="mt-3 text-white/60">
              Choisissez les établissements que vous souhaitez surveiller avec TrustflowIA.
            </p>

            <div className="mt-8 space-y-3">
              {[
                { name: 'Restaurant Le Gourmet', address: '12 rue des Arts, Paris', reviews: 247, rating: 4.3 },
                { name: 'Café des Artistes', address: '45 av. Montaigne, Paris', reviews: 89, rating: 4.6 },
                { name: 'Boutique Saint-Germain', address: '3 bd Saint-Germain, Paris', reviews: 34, rating: 3.8 },
              ].map((biz, i) => (
                <label
                  key={biz.name}
                  className="flex cursor-pointer items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition-all hover:border-white/20"
                >
                  <input
                    type="checkbox"
                    defaultChecked={i === 0}
                    className="h-5 w-5 rounded border-white/20 bg-white/5 accent-accent-lime"
                  />
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-trust-400/20 to-accent-lime/20">
                    <Building2 className="h-5 w-5 text-accent-lime" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium">{biz.name}</div>
                    <div className="text-sm text-white/50">{biz.address}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium">⭐ {biz.rating}</div>
                    <div className="text-xs text-white/40">{biz.reviews} avis</div>
                  </div>
                </label>
              ))}
            </div>

            <button onClick={() => setStep(3)} className="btn-primary mt-8 w-full justify-center">
              Continuer
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="glass-strong rounded-3xl p-10 text-center">
            <div className="relative mx-auto inline-flex h-20 w-20 items-center justify-center">
              <div className="absolute inset-0 animate-pulse-glow rounded-full bg-accent-lime/30 blur-xl" />
              <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-lime to-trust-400 text-ink-950">
                <CheckCircle2 className="h-8 w-8" strokeWidth={2} />
              </div>
            </div>
            <h1 className="mt-6 font-display text-4xl">Tout est prêt !</h1>
            <p className="mx-auto mt-4 max-w-md text-white/60">
              Votre fiche est connectée et notre IA analyse déjà vos avis existants.
              Vous recevrez une notification dès qu'un avis nécessite votre attention.
            </p>

            <Link href="/dashboard" className="btn-primary mt-10 w-full justify-center">
              Accéder à mon dashboard
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}

function GoogleLogo() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}
