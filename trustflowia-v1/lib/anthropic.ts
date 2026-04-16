import Anthropic from '@anthropic-ai/sdk';

export const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

export const CLAUDE_MODEL = 'claude-sonnet-4-20250514';

export interface ReviewContext {
  reviewText: string;
  reviewRating: number;
  reviewerName: string;
  businessName: string;
  businessType?: string;
  businessContext?: string;
}

/**
 * Analyse un avis et détermine s'il est contestable selon les règles Google.
 * Retourne un verdict + justification + brouillon de signalement.
 */
export async function analyzeReview(ctx: ReviewContext) {
  const systemPrompt = `Tu es un expert en gestion de réputation en ligne et en règles de modération Google My Business.

Tu analyses les avis clients pour déterminer s'ils enfreignent les règles Google, notamment :
- Contenu diffamatoire, propos injurieux ou discriminatoires
- Conflit d'intérêts (concurrent, ancien employé mécontent)
- Faux avis (personne n'ayant jamais été cliente)
- Spam, promotion, liens externes
- Hors-sujet (ne concerne pas l'expérience du service)
- Informations personnelles identifiables tierces
- Contenu inapproprié ou illégal

Tu réponds UNIQUEMENT en JSON valide, sans markdown, sans backticks.`;

  const userPrompt = `Analyse cet avis et retourne un JSON avec cette structure exacte :
{
  "isContestable": boolean,
  "confidence": number (0-100),
  "violationType": string | null (ex: "diffamation", "hors-sujet", "faux-avis", "spam", "conflit-interet", "contenu-inapproprie"),
  "reasoning": string (explication en français, 2-3 phrases),
  "contestDraft": string (brouillon de signalement professionnel à Google, en français, 3-4 phrases argumentées citant les règles enfreintes),
  "suggestedReply": string (si non contestable, proposer une réponse publique professionnelle en français pour limiter l'impact)
}

AVIS À ANALYSER :
- Entreprise : ${ctx.businessName}${ctx.businessType ? ` (${ctx.businessType})` : ''}
- Auteur : ${ctx.reviewerName}
- Note : ${ctx.reviewRating}/5
- Contenu : "${ctx.reviewText}"
${ctx.businessContext ? `\nContexte additionnel sur l'entreprise : ${ctx.businessContext}` : ''}`;

  const response = await anthropic.messages.create({
    model: CLAUDE_MODEL,
    max_tokens: 1500,
    system: systemPrompt,
    messages: [{ role: 'user', content: userPrompt }],
  });

  const textBlock = response.content.find((b) => b.type === 'text');
  if (!textBlock || textBlock.type !== 'text') {
    throw new Error('No text response from Claude');
  }

  const cleaned = textBlock.text.replace(/```json|```/g, '').trim();
  return JSON.parse(cleaned) as {
    isContestable: boolean;
    confidence: number;
    violationType: string | null;
    reasoning: string;
    contestDraft: string;
    suggestedReply: string;
  };
}

/**
 * Génère une réponse publique professionnelle pour un avis positif (4-5★)
 */
export async function generatePositiveReply(ctx: ReviewContext) {
  const response = await anthropic.messages.create({
    model: CLAUDE_MODEL,
    max_tokens: 500,
    messages: [
      {
        role: 'user',
        content: `Rédige une réponse publique courte (2-3 phrases max), chaleureuse et personnalisée en français pour cet avis positif sur ${ctx.businessName}.
Auteur : ${ctx.reviewerName}
Note : ${ctx.reviewRating}/5
Avis : "${ctx.reviewText}"

Réponds UNIQUEMENT avec le texte de la réponse, sans préambule.`,
      },
    ],
  });

  const textBlock = response.content.find((b) => b.type === 'text');
  return textBlock?.type === 'text' ? textBlock.text.trim() : '';
}
