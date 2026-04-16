'use client';

import { useState } from 'react';
import { X, Star, Sparkles, Send, AlertTriangle, CheckCircle2, Loader2, Copy, Check } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import type { Review } from '@/types/review';

export default function ReviewDetailModal({
  review,
  onClose,
}: {
  review: Review;
  onClose: () => void;
}) {
  const [analysis, setAnalysis] = useState(review.aiAnalysis || null);
  const [analyzing, setAnalyzing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function runAnalysis() {
    setAnalyzing(true);
    setError(null);
    try {
      const res = await fetch('/api/ai/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reviewText: review.text,
          reviewRating: review.rating,
          reviewerName: review.author,
          businessName: review.businessName,
        }),
      });
      if (!res.ok) throw new Error('Analyse échouée');
      const data = await res.json();
      setAnalysis(data);
    } catch (e: any) {
      setError(e.message || 'Une erreur est survenue');
    } finally {
      setAnalyzing(false);
    }
  }

  function copyDraft() {
    if (!analysis) return;
    navigator.clipboard.writeText(analysis.contestDraft);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 md:items-center md:p-6">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-ink-950/80 backdrop-blur-sm"
      />
      <div className="glass-strong relative z-10 flex h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl md:h-auto md:max-h-[85vh] md:rounded-3xl">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-white/5 p-6">
          <div>
            <div className="text-xs uppercase tracking-wider text-white/40">
              Avis · {review.platform}
            </div>
            <div className="mt-1 text-sm text-white/60">
              {formatDate(review.createdAt)} · {review.businessName}
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-full border border-white/10 bg-white/5 p-2 text-white/70 hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content scrollable */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Review */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-white/20 to-white/5 font-medium">
                {review.author.charAt(0)}
              </div>
              <div>
                <div className="font-medium">{review.author}</div>
                <div className="flex mt-0.5">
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
              </div>
            </div>
            <p className="mt-4 leading-relaxed text-white/80">{review.text}</p>
          </div>

          {/* AI Analysis */}
          {!analysis && !analyzing && (
            <button
              onClick={runAnalysis}
              className="btn-primary mt-6 w-full justify-center"
            >
              <Sparkles className="h-4 w-4" />
              Analyser cet avis avec l'IA
            </button>
          )}

          {analyzing && (
            <div className="mt-6 flex items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-8 text-white/70">
              <Loader2 className="h-5 w-5 animate-spin text-trust-400" />
              Claude analyse cet avis selon les règles Google...
            </div>
          )}

          {error && (
            <div className="mt-6 rounded-2xl border border-accent-coral/30 bg-accent-coral/10 p-4 text-sm text-accent-coral">
              {error}
            </div>
          )}

          {analysis && (
            <div className="mt-6 space-y-4">
              {/* Verdict */}
              <div
                className={`rounded-2xl border p-5 ${
                  analysis.isContestable
                    ? 'border-accent-coral/30 bg-accent-coral/5'
                    : 'border-accent-lime/30 bg-accent-lime/5'
                }`}
              >
                <div className="flex items-start gap-4">
                  {analysis.isContestable ? (
                    <AlertTriangle className="h-6 w-6 shrink-0 text-accent-coral" />
                  ) : (
                    <CheckCircle2 className="h-6 w-6 shrink-0 text-accent-lime" />
                  )}
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <h3 className="font-medium">
                        {analysis.isContestable ? 'Avis contestable' : 'Avis légitime'}
                      </h3>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                          analysis.isContestable
                            ? 'bg-accent-coral/20 text-accent-coral'
                            : 'bg-accent-lime/20 text-accent-lime'
                        }`}
                      >
                        {analysis.confidence}% de confiance
                      </span>
                    </div>
                    {analysis.violationType && (
                      <div className="mt-1 text-xs uppercase tracking-wider text-white/50">
                        Violation : {analysis.violationType}
                      </div>
                    )}
                    <p className="mt-3 text-sm text-white/70">{analysis.reasoning}</p>
                  </div>
                </div>
              </div>

              {/* Action : Brouillon de contestation */}
              {analysis.isContestable && (
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                  <div className="mb-3 flex items-center justify-between">
                    <h4 className="text-sm font-medium">Brouillon de signalement Google</h4>
                    <button
                      onClick={copyDraft}
                      className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs hover:bg-white/10"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-accent-lime" />
                          Copié
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copier
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-sm leading-relaxed text-white/70 whitespace-pre-wrap">
                    {analysis.contestDraft}
                  </p>
                  <button className="btn-primary mt-4 w-full justify-center">
                    <Send className="h-4 w-4" />
                    Envoyer à Google
                  </button>
                </div>
              )}

              {/* Action : Réponse publique */}
              {analysis.suggestedReply && (
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                  <h4 className="mb-3 text-sm font-medium">Réponse publique suggérée</h4>
                  <p className="text-sm leading-relaxed text-white/70 whitespace-pre-wrap">
                    {analysis.suggestedReply}
                  </p>
                  <button className="btn-ghost mt-4 w-full justify-center">
                    <Send className="h-4 w-4" />
                    Publier cette réponse
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
