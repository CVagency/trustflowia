import Link from 'next/link';
import {
  ShieldCheck,
  Sparkles,
  Zap,
  TrendingUp,
  Bot,
  Star,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';

export default function LandingPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-ink-950">
      {/* Background ambient */}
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
        <div className="hidden items-center gap-8 md:flex">
          <a href="#features" className="text-sm text-white/70 hover:text-white">Fonctionnalités</a>
          <a href="#how" className="text-sm text-white/70 hover:text-white">Comment ça marche</a>
          <Link href="/pricing" className="text-sm text-white/70 hover:text-white">Tarifs</Link>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/dashboard" className="text-sm text-white/70 hover:text-white">
            Connexion
          </Link>
          <Link href="/pricing" className="btn-primary text-sm !px-4 !py-2">
            Commencer
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 pt-16 pb-32 md:pt-24">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur">
            <span className="flex h-2 w-2">
              <span className="absolute inline-flex h-2 w-2 animate-ping rounded-full bg-accent-lime opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-lime" />
            </span>
            <span className="text-xs font-medium text-white/80">
              Nouveau · Propulsé par Claude 4.7
            </span>
          </div>

          <h1 className="font-display text-5xl leading-[1.05] tracking-tight md:text-7xl lg:text-[5.5rem]">
            Vos avis mentent.
            <br />
            <span className="italic text-accent-lime">Notre IA</span>{' '}
            <span className="shimmer-text">les démasque.</span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-lg text-white/60 md:text-xl">
            TrustflowIA détecte les faux avis, les signalements abusifs et les concurrents
            déguisés sur Google. Contestation automatique, preuves à l'appui.{' '}
            <span className="text-white/90">73% de succès en moyenne.</span>
          </p>

          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/pricing" className="btn-primary group">
              Essayer gratuitement 7 jours
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="#how" className="btn-ghost">
              Voir la démo
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs text-white/40">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-accent-lime" />
              Sans carte bancaire
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-accent-lime" />
              Installation en 2 minutes
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-accent-lime" />
              Annulation à tout moment
            </span>
          </div>
        </div>

        {/* Hero preview glass card */}
        <div className="relative mx-auto mt-24 max-w-5xl">
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-accent-lime/30 via-trust-400/30 to-trust-600/30 blur-2xl" />
          <div className="glass-strong relative rounded-3xl p-8 md:p-10">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-white/10" />
                  <span className="h-3 w-3 rounded-full bg-white/10" />
                  <span className="h-3 w-3 rounded-full bg-white/10" />
                </div>
                <span className="text-xs text-white/40 font-mono">trustflowia.app/dashboard</span>
              </div>
              <span className="text-xs text-white/40">Live demo</span>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <StatTile label="Avis détectés" value="247" trend="+18%" />
              <StatTile label="Contestations réussies" value="73%" trend="+12%" color="lime" />
              <StatTile label="Note moyenne" value="4.3" trend="+0.4" hasStars />
            </div>

            <div className="mt-6 space-y-3">
              <FakeReviewCard
                author="Marc D."
                rating={1}
                text="Pire expérience de ma vie. Le gérant est un escroc..."
                verdict="contestable"
                violation="Diffamation"
                confidence={94}
              />
              <FakeReviewCard
                author="Sophie L."
                rating={5}
                text="Une adresse incontournable ! Service attentionné..."
                verdict="legit"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats band */}
      <section className="relative z-10 border-y border-white/5 bg-white/[0.02]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-12 md:grid-cols-4">
          {[
            { value: '12K+', label: 'Avis analysés' },
            { value: '73%', label: 'Taux de succès' },
            { value: '<2min', label: 'Installation' },
            { value: '4.9/5', label: 'Satisfaction client' },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-4xl md:text-5xl">{s.value}</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-white/40">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative z-10 mx-auto max-w-7xl px-6 py-32">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs uppercase tracking-[0.25em] text-trust-400">Fonctionnalités</span>
          <h2 className="mt-4 font-display text-4xl md:text-6xl">
            Une IA entraînée sur <em className="italic">les règles</em> de Google.
          </h2>
          <p className="mt-6 text-white/60">
            Chaque avis est analysé contre la politique officielle Google My Business.
            Contestations automatiques, preuves structurées, résultats mesurables.
          </p>
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <FeatureCard
            icon={<Bot className="h-6 w-6" />}
            title="Analyse IA en temps réel"
            description="Chaque nouvel avis est disséqué en quelques secondes. Diffamation, spam, conflit d'intérêts — notre IA repère tout."
          />
          <FeatureCard
            icon={<Zap className="h-6 w-6" />}
            title="Contestation automatique"
            description="Brouillons de signalement rédigés automatiquement avec les règles Google citées. Un clic, c'est envoyé."
          />
          <FeatureCard
            icon={<TrendingUp className="h-6 w-6" />}
            title="Dashboard analytique"
            description="Note moyenne, tendances, taux de contestation réussies. Tous les KPI de votre e-réputation en un écran."
          />
          <FeatureCard
            icon={<Sparkles className="h-6 w-6" />}
            title="Réponses automatiques"
            description="Les avis 5★ reçoivent une réponse personnalisée en quelques secondes. Vous restez focus, l'IA entretient la relation."
          />
          <FeatureCard
            icon={<ShieldCheck className="h-6 w-6" />}
            title="Connexion Google officielle"
            description="Intégration OAuth Google My Business. Aucun scraping, aucune faille. Totalement conforme RGPD."
          />
          <FeatureCard
            icon={<AlertTriangle className="h-6 w-6" />}
            title="Alertes instantanées"
            description="Un avis 1★ suspect ? Notification SMS immédiate. Agissez avant que le mal ne soit fait."
          />
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="relative z-10 border-t border-white/5 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-6 py-32">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs uppercase tracking-[0.25em] text-trust-400">Processus</span>
            <h2 className="mt-4 font-display text-4xl md:text-6xl">
              Trois étapes. <em className="italic">Zéro effort.</em>
            </h2>
          </div>

          <div className="mt-20 grid gap-8 md:grid-cols-3">
            {[
              {
                step: '01',
                title: 'Connectez votre Google My Business',
                description: 'OAuth en un clic. Vos fiches apparaissent instantanément dans le dashboard.',
              },
              {
                step: '02',
                title: "L'IA scanne vos avis en continu",
                description: 'Chaque nouvel avis est analysé. Verdict argumenté en moins de 10 secondes.',
              },
              {
                step: '03',
                title: 'Vous validez, on conteste',
                description: 'Un coup d\'œil au brouillon, un clic, et le signalement part chez Google.',
              },
            ].map((s, i) => (
              <div key={s.step} className="glass rounded-2xl p-8">
                <div className="font-display text-5xl italic text-accent-lime/50">{s.step}</div>
                <h3 className="mt-4 text-xl font-medium">{s.title}</h3>
                <p className="mt-3 text-white/60">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="relative z-10 mx-auto max-w-5xl px-6 py-32">
        <div className="glass-strong relative overflow-hidden rounded-3xl p-12 text-center md:p-20">
          <div className="absolute -top-40 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-accent-lime/20 blur-3xl" />
          <div className="relative">
            <h2 className="font-display text-4xl md:text-6xl">
              Votre réputation vaut mieux <br />
              <em className="italic text-accent-lime">qu'un faux avis.</em>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-white/60">
              Rejoignez les professionnels qui reprennent le contrôle de leur image en ligne.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/pricing" className="btn-primary group">
                Démarrer l'essai gratuit
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/pricing" className="btn-ghost">
                Voir les tarifs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-accent-lime to-trust-400 text-ink-950">
                <ShieldCheck className="h-4 w-4" strokeWidth={2.5} />
              </div>
              <span className="font-display text-lg italic">TrustflowIA</span>
            </div>
            <div className="flex items-center gap-6 text-xs text-white/40">
              <a href="#" className="hover:text-white">Mentions légales</a>
              <a href="#" className="hover:text-white">CGU</a>
              <a href="#" className="hover:text-white">Confidentialité</a>
              <a href="#" className="hover:text-white">Contact</a>
            </div>
            <div className="text-xs text-white/40">© 2026 TrustflowIA</div>
          </div>
        </div>
      </footer>
    </main>
  );
}

function StatTile({
  label,
  value,
  trend,
  color = 'trust',
  hasStars,
}: {
  label: string;
  value: string;
  trend?: string;
  color?: 'trust' | 'lime';
  hasStars?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-5">
      <div className="text-xs uppercase tracking-wider text-white/40">{label}</div>
      <div className="mt-2 flex items-baseline gap-2">
        <span className="font-display text-3xl">{value}</span>
        {hasStars && (
          <div className="flex">
            {[1, 2, 3, 4].map((i) => (
              <Star key={i} className="h-3 w-3 fill-accent-amber text-accent-amber" />
            ))}
            <Star className="h-3 w-3 fill-white/20 text-white/20" />
          </div>
        )}
      </div>
      {trend && (
        <div className={`mt-1 text-xs ${color === 'lime' ? 'text-accent-lime' : 'text-trust-400'}`}>
          ↑ {trend} ce mois
        </div>
      )}
    </div>
  );
}

function FakeReviewCard({
  author,
  rating,
  text,
  verdict,
  violation,
  confidence,
}: {
  author: string;
  rating: number;
  text: string;
  verdict: 'contestable' | 'legit';
  violation?: string;
  confidence?: number;
}) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-xl border border-white/5 bg-white/[0.02] p-4">
      <div className="flex-1">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-xs font-medium">
            {author.charAt(0)}
          </div>
          <span className="text-sm font-medium">{author}</span>
          <div className="flex">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star
                key={i}
                className={`h-3 w-3 ${
                  i <= rating ? 'fill-accent-amber text-accent-amber' : 'fill-white/10 text-white/10'
                }`}
              />
            ))}
          </div>
        </div>
        <p className="mt-2 text-sm text-white/70">{text}</p>
      </div>
      {verdict === 'contestable' ? (
        <div className="shrink-0 rounded-lg border border-accent-coral/30 bg-accent-coral/10 px-3 py-2 text-right">
          <div className="text-[10px] uppercase tracking-wider text-accent-coral">
            Contestable · {confidence}%
          </div>
          <div className="mt-0.5 text-xs font-medium text-white">{violation}</div>
        </div>
      ) : (
        <div className="shrink-0 rounded-lg border border-accent-lime/30 bg-accent-lime/10 px-3 py-2">
          <div className="text-[10px] uppercase tracking-wider text-accent-lime">Légitime</div>
        </div>
      )}
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] p-8 transition-all hover:border-white/15 hover:bg-white/[0.04]">
      <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-trust-500/10 blur-3xl transition-opacity group-hover:opacity-100" />
      <div className="relative">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-white/10 to-white/5 text-accent-lime">
          {icon}
        </div>
        <h3 className="mt-6 text-xl font-medium">{title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-white/60">{description}</p>
      </div>
    </div>
  );
}
