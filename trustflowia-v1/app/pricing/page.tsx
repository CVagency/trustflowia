'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ShieldCheck, Check, ArrowRight, Sparkles } from 'lucide-react';

const PLANS = [
  {
    key: 'starter',
    name: 'Starter',
    price: 49,
    tagline: 'Pour les indépendants et petits commerces',
    features: [
      '1 fiche Google My Business',
      "Jusqu'à 100 avis/mois",
      'IA de contestation illimitée',
      'Notifications temps réel',
      'Dashboard analytique',
      'Support email',
    ],
    cta: "Démarrer l'essai",
  },
  {
    key: 'pro',
    name: 'Pro',
    price: 59,
    tagline: 'Pour les multi-établissements et agences',
    features: [
      '5 fiches Google My Business',
      'Avis illimités',
      'IA de contestation illimitée',
      'Notifications temps réel + SMS',
      'Dashboard + exports CSV',
      'Réponses automatiques aux 5★',
      'Support prioritaire',
    ],
    cta: "Démarrer l'essai",
    popular: true,
  },
];

export default function PricingPage() {
  const [loading, setLoading] = useState<string | null>(null);

  async function handleCheckout(planKey: string) {
    setLoading(planKey);
    try {
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan: planKey }),
      });
      const { url } = await res.json();
      if (url) window.location.href = url;
    } catch (err) {
      console.error(err);
      setLoading(null);
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-ink-950">
      <div className="pointer-events-none fixed inset-0 bg-mesh-trust opacity-80" />
      <div className="pointer-events-none fixed inset-0 grid-lines opacity-40" />
      <div className="pointer-events-none fixed inset-0 bg-grain opacity-30 mix-blend-overlay" />

      {/* Nav */}
      <nav className="relative z-50 mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent-lime to-trust-400 text-ink-950">
            <ShieldCheck className="h-5 w-5" strokeWidth={2.5} />
          </div>
          <span className="font-display text-2xl italic tracking-tight">
            Trustflow<span className="text-accent-lime">IA</span>
          </span>
        </Link>
        <Link href="/dashboard" className="text-sm text-white/70 hover:text-white">
          Connexion
        </Link>
      </nav>

      {/* Header */}
      <section className="relative z-10 mx-auto max-w-4xl px-6 pt-16 pb-12 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5">
          <Sparkles className="h-3.5 w-3.5 text-accent-lime" />
          <span className="text-xs text-white/80">7 jours d'essai gratuit · Sans carte</span>
        </div>
        <h1 className="font-display text-5xl leading-tight tracking-tight md:text-7xl">
          Un tarif honnête
          <br />
          <em className="italic text-accent-lime">pour une réputation protégée.</em>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-white/60">
          Pas de commission sur les contestations. Pas de frais cachés. Annulez à tout moment.
        </p>
      </section>

      {/* Pricing grid */}
      <section className="relative z-10 mx-auto grid max-w-5xl gap-6 px-6 pb-32 md:grid-cols-2">
        {PLANS.map((plan) => (
          <div
            key={plan.key}
            className={`relative overflow-hidden rounded-3xl p-8 md:p-10 ${
              plan.popular
                ? 'glass-strong border-2 border-accent-lime/40'
                : 'glass border-white/10'
            }`}
          >
            {plan.popular && (
              <>
                <div className="absolute -top-24 -right-24 h-48 w-48 rounded-full bg-accent-lime/20 blur-3xl" />
                <div className="absolute top-6 right-6 rounded-full bg-accent-lime px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-ink-950">
                  Le plus choisi
                </div>
              </>
            )}

            <div className="relative">
              <h3 className="font-display text-3xl italic">{plan.name}</h3>
              <p className="mt-2 text-sm text-white/50">{plan.tagline}</p>

              <div className="mt-8 flex items-baseline gap-2">
                <span className="font-display text-6xl">{plan.price}€</span>
                <span className="text-white/50">/mois HT</span>
              </div>

              <button
                onClick={() => handleCheckout(plan.key)}
                disabled={loading === plan.key}
                className={`mt-8 flex w-full items-center justify-center gap-2 rounded-full py-3.5 font-medium transition-all disabled:opacity-50 ${
                  plan.popular
                    ? 'btn-primary'
                    : 'bg-white/5 text-white border border-white/15 hover:bg-white/10'
                }`}
              >
                {loading === plan.key ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Chargement...
                  </>
                ) : (
                  <>
                    {plan.cta}
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>

              <ul className="mt-10 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <div className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                      plan.popular ? 'bg-accent-lime text-ink-950' : 'bg-white/10 text-white/80'
                    }`}>
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </div>
                    <span className="text-white/80">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>

      {/* FAQ rapide */}
      <section className="relative z-10 mx-auto max-w-3xl px-6 pb-32">
        <h2 className="text-center font-display text-3xl md:text-4xl">Questions fréquentes</h2>
        <div className="mt-12 space-y-4">
          {[
            {
              q: "Comment fonctionne l'essai gratuit ?",
              a: "7 jours complets, sans carte bancaire. Vous accédez à toutes les fonctionnalités du plan choisi. Sans engagement, annulez en un clic.",
            },
            {
              q: 'Puis-je changer de plan plus tard ?',
              a: "Oui, à tout moment depuis votre dashboard. Les changements sont proratisés automatiquement.",
            },
            {
              q: "L'IA fonctionne-t-elle en français ?",
              a: "Entièrement. Contestations, réponses et analyses sont rédigées en français professionnel adapté au contexte juridique Google.",
            },
            {
              q: 'Quel est le taux de succès réel ?',
              a: "73% en moyenne sur les 90 derniers jours, sur plus de 12 000 avis analysés. Le taux varie selon le type de violation détectée.",
            },
          ].map((item) => (
            <div key={item.q} className="glass rounded-2xl p-6">
              <h3 className="font-medium">{item.q}</h3>
              <p className="mt-2 text-sm text-white/60">{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
