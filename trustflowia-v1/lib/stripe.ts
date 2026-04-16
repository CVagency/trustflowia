import Stripe from 'stripe';

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-12-18.acacia',
  typescript: true,
});

export const PLANS = {
  starter: {
    name: 'Starter',
    price: 49,
    priceId: process.env.STRIPE_PRICE_ID_STARTER!,
    features: [
      '1 fiche Google My Business',
      "Jusqu'à 100 avis/mois",
      'IA de contestation illimitée',
      'Notifications temps réel',
      'Dashboard analytique',
      'Support email',
    ],
  },
  pro: {
    name: 'Pro',
    price: 59,
    priceId: process.env.STRIPE_PRICE_ID_PRO!,
    features: [
      '5 fiches Google My Business',
      'Avis illimités',
      'IA de contestation illimitée',
      'Notifications temps réel + SMS',
      'Dashboard + exports CSV',
      'Réponses automatiques aux 5★',
      'Support prioritaire',
    ],
    popular: true,
  },
} as const;

export type PlanKey = keyof typeof PLANS;
