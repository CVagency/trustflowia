'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Star,
  Search,
  Bell,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  MessageSquare,
  Filter,
  Sparkles,
  Settings,
  LogOut,
  Home,
  FileText,
  Users,
  Zap,
} from 'lucide-react';
import { MOCK_REVIEWS, MOCK_STATS } from '@/lib/mock-data';
import { formatRelativeTime } from '@/lib/utils';
import ReviewDetailModal from '@/components/ReviewDetailModal';
import type { Review } from '@/types/review';

export default function DashboardPage() {
  const [filter, setFilter] = useState<'all' | 'pending' | 'contested' | 'replied'>('all');
  const [selected, setSelected] = useState<Review | null>(null);
  const [search, setSearch] = useState('');

  const filteredReviews = MOCK_REVIEWS.filter((r) => {
    if (filter !== 'all' && r.status !== filter) return false;
    if (search && !r.text.toLowerCase().includes(search.toLowerCase()) && !r.author.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="relative min-h-screen bg-ink-950">
      <div className="pointer-events-none fixed inset-0 bg-mesh-trust opacity-40" />
      <div className="pointer-events-none fixed inset-0 grid-lines opacity-20" />

      <div className="relative flex min-h-screen">
        {/* Sidebar */}
        <aside className="hidden w-64 shrink-0 border-r border-white/5 bg-ink-900/50 backdrop-blur lg:flex lg:flex-col">
          <div className="flex h-16 items-center gap-2 border-b border-white/5 px-6">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent-lime to-trust-400 text-ink-950">
              <ShieldCheck className="h-4 w-4" strokeWidth={2.5} />
            </div>
            <span className="font-display text-xl italic">TrustflowIA</span>
          </div>

          <nav className="flex-1 space-y-1 p-4">
            {[
              { icon: Home, label: 'Vue d\'ensemble', active: true },
              { icon: MessageSquare, label: 'Avis', badge: MOCK_STATS.pendingReviews },
              { icon: FileText, label: 'Contestations' },
              { icon: TrendingUp, label: 'Statistiques' },
              { icon: Users, label: 'Fiches GMB' },
              { icon: Zap, label: 'Automatisations' },
            ].map((item) => (
              <a
                key={item.label}
                href="#"
                className={`flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                  item.active
                    ? 'bg-white/10 text-white'
                    : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </div>
                {item.badge && (
                  <span className="rounded-full bg-accent-coral px-2 py-0.5 text-[10px] font-semibold text-white">
                    {item.badge}
                  </span>
                )}
              </a>
            ))}
          </nav>

          <div className="border-t border-white/5 p-4">
            <div className="glass rounded-xl p-4">
              <div className="text-xs text-white/60">Plan actuel</div>
              <div className="mt-1 font-medium">Pro · 59€/mois</div>
              <Link href="/pricing" className="mt-3 block text-xs text-trust-400 hover:text-trust-300">
                Gérer l'abonnement →
              </Link>
            </div>
            <div className="mt-4 flex items-center gap-2 px-2">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-trust-400 to-accent-lime" />
              <div className="flex-1">
                <div className="text-xs font-medium">Corentin</div>
                <div className="text-[10px] text-white/40">CVagency</div>
              </div>
              <button className="text-white/40 hover:text-white">
                <Settings className="h-4 w-4" />
              </button>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 overflow-x-hidden">
          {/* Top bar */}
          <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/5 bg-ink-950/80 px-6 backdrop-blur-xl">
            <div className="flex flex-1 items-center gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
                <input
                  type="text"
                  placeholder="Rechercher un avis, un auteur..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-full border border-white/10 bg-white/5 py-2 pl-10 pr-4 text-sm placeholder:text-white/30 focus:border-trust-400/50 focus:outline-none focus:ring-2 focus:ring-trust-400/20"
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="relative rounded-full border border-white/10 bg-white/5 p-2.5 text-white/70 hover:bg-white/10">
                <Bell className="h-4 w-4" />
                <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-accent-coral" />
              </button>
              <button className="rounded-full border border-white/10 bg-white/5 p-2.5 text-white/70 hover:bg-white/10 lg:hidden">
                <Settings className="h-4 w-4" />
              </button>
            </div>
          </header>

          {/* Content */}
          <div className="mx-auto max-w-7xl p-6 md:p-8">
            {/* Greeting */}
            <div className="mb-8">
              <h1 className="font-display text-4xl md:text-5xl">
                Bonjour Corentin. <em className="italic text-accent-lime">3 avis</em> nécessitent votre attention.
              </h1>
              <p className="mt-2 text-white/60">Voici un aperçu de votre e-réputation aujourd'hui.</p>
            </div>

            {/* Stats */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard
                label="Avis total"
                value={MOCK_STATS.totalReviews.toString()}
                trend={`+${MOCK_STATS.reviewsThisMonth} ce mois`}
                icon={<MessageSquare className="h-5 w-5" />}
                color="trust"
              />
              <StatCard
                label="Note moyenne"
                value={MOCK_STATS.averageRating.toFixed(1)}
                trend="+0.4 vs mois dernier"
                icon={<Star className="h-5 w-5" />}
                color="amber"
                hasStars
              />
              <StatCard
                label="En attente"
                value={MOCK_STATS.pendingReviews.toString()}
                trend="Action requise"
                icon={<AlertTriangle className="h-5 w-5" />}
                color="coral"
              />
              <StatCard
                label="Contestations réussies"
                value={`${MOCK_STATS.contestSuccessRate}%`}
                trend={`${MOCK_STATS.contestedReviews} en cours`}
                icon={<CheckCircle2 className="h-5 w-5" />}
                color="lime"
              />
            </div>

            {/* Filters */}
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 text-white/50 text-sm">
                <Filter className="h-4 w-4" />
                Filtrer
              </div>
              {[
                { key: 'all', label: 'Tous' },
                { key: 'pending', label: 'En attente' },
                { key: 'contested', label: 'Contestés' },
                { key: 'replied', label: 'Répondus' },
              ].map((f) => (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key as typeof filter)}
                  className={`rounded-full px-4 py-1.5 text-sm transition-all ${
                    filter === f.key
                      ? 'bg-white text-ink-950 font-medium'
                      : 'border border-white/10 text-white/70 hover:bg-white/5'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Reviews list */}
            <div className="mt-6 space-y-3">
              {filteredReviews.length === 0 ? (
                <div className="glass rounded-2xl p-12 text-center">
                  <div className="text-white/40">Aucun avis ne correspond à votre recherche.</div>
                </div>
              ) : (
                filteredReviews.map((review) => (
                  <ReviewCard
                    key={review.id}
                    review={review}
                    onClick={() => setSelected(review)}
                  />
                ))
              )}
            </div>
          </div>
        </main>
      </div>

      {selected && (
        <ReviewDetailModal review={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}

function StatCard({
  label,
  value,
  trend,
  icon,
  color,
  hasStars,
}: {
  label: string;
  value: string;
  trend: string;
  icon: React.ReactNode;
  color: 'trust' | 'amber' | 'coral' | 'lime';
  hasStars?: boolean;
}) {
  const colorClasses = {
    trust: 'from-trust-500/20 to-trust-400/5 text-trust-400',
    amber: 'from-accent-amber/20 to-accent-amber/5 text-accent-amber',
    coral: 'from-accent-coral/20 to-accent-coral/5 text-accent-coral',
    lime: 'from-accent-lime/20 to-accent-lime/5 text-accent-lime',
  };

  return (
    <div className="glass rounded-2xl p-6">
      <div className="flex items-start justify-between">
        <div className="text-sm text-white/60">{label}</div>
        <div className={`rounded-lg bg-gradient-to-br p-2 ${colorClasses[color]}`}>
          {icon}
        </div>
      </div>
      <div className="mt-4 flex items-baseline gap-2">
        <span className="font-display text-4xl">{value}</span>
        {hasStars && (
          <div className="flex">
            {[1, 2, 3, 4].map((i) => (
              <Star key={i} className="h-3 w-3 fill-accent-amber text-accent-amber" />
            ))}
            <Star className="h-3 w-3 fill-white/20 text-white/20" />
          </div>
        )}
      </div>
      <div className={`mt-2 text-xs ${colorClasses[color].split(' ').pop()}`}>{trend}</div>
    </div>
  );
}

function ReviewCard({ review, onClick }: { review: Review; onClick: () => void }) {
  const statusConfig = {
    pending: { label: 'En attente', color: 'border-accent-amber/30 bg-accent-amber/10 text-accent-amber' },
    contested: { label: 'Contesté', color: 'border-accent-coral/30 bg-accent-coral/10 text-accent-coral' },
    replied: { label: 'Répondu', color: 'border-accent-lime/30 bg-accent-lime/10 text-accent-lime' },
    removed: { label: 'Supprimé', color: 'border-white/20 bg-white/5 text-white/60' },
  }[review.status];

  return (
    <button
      onClick={onClick}
      className="glass block w-full rounded-2xl p-5 text-left transition-all hover:border-white/20 hover:bg-white/[0.04]"
    >
      <div className="flex items-start gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-white/20 to-white/5 text-sm font-medium">
          {review.author.charAt(0)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-medium">{review.author}</span>
            <div className="flex">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  className={`h-3.5 w-3.5 ${
                    i <= review.rating
                      ? 'fill-accent-amber text-accent-amber'
                      : 'fill-white/10 text-white/10'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-white/40">{formatRelativeTime(review.createdAt)}</span>
            <span className={`rounded-full border px-2.5 py-0.5 text-[10px] uppercase tracking-wider ${statusConfig.color}`}>
              {statusConfig.label}
            </span>
          </div>
          <p className="mt-2 text-sm text-white/70 line-clamp-2">{review.text}</p>
        </div>
        {review.rating <= 2 && review.status === 'pending' && (
          <div className="shrink-0 rounded-lg border border-trust-400/30 bg-trust-400/10 px-3 py-1.5">
            <div className="flex items-center gap-1.5 text-xs text-trust-400">
              <Sparkles className="h-3 w-3" />
              Analyser IA
            </div>
          </div>
        )}
      </div>
    </button>
  );
}
