# 🛡️ TrustflowIA V1

> La première IA française qui détecte, conteste et élimine les faux avis sur Google My Business.

**Stack** : Next.js 14 · TypeScript · Tailwind · Supabase · Stripe · Claude (Anthropic)

---

## 🚀 Déploiement en 3 étapes

### 1️⃣ Push sur GitHub

```bash
cd trustflowia-v1
git init
git add .
git commit -m "🎉 TrustflowIA V1 - Initial commit"
git branch -M main
git remote add origin https://github.com/TON-USERNAME/trustflowia.git
git push -u origin main
```

### 2️⃣ Déployer sur Vercel

1. Va sur [vercel.com/new](https://vercel.com/new)
2. Importe ton repo `trustflowia`
3. Framework détecté : **Next.js** ✅
4. Clique **Deploy** (ne configure pas encore les env vars)

Ton site est en ligne ! 🎉 Il tourne en **mode démo** avec les données mock.

### 3️⃣ Configurer les services (pour la prod)

Copie `.env.example` en `.env.local` puis remplis chaque clé depuis les services ci-dessous.
Ajoute ensuite ces mêmes variables dans **Vercel → Settings → Environment Variables**.

---

## 🔑 Configuration des services

### Supabase (Base de données + Auth)

1. Crée un projet sur [supabase.com](https://supabase.com)
2. Va dans **SQL Editor** → exécute le contenu de `supabase/schema.sql`
3. Récupère dans **Settings → API** :
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`

### Anthropic Claude (IA de contestation)

1. Crée un compte sur [console.anthropic.com](https://console.anthropic.com)
2. **API Keys** → crée une clé
3. Ajoute du crédit (5-10€ suffisent pour commencer)
4. Variable : `ANTHROPIC_API_KEY`

### Stripe (Paiements)

1. [dashboard.stripe.com](https://dashboard.stripe.com) → mode **Test** pour commencer
2. Crée **2 produits** :
   - **TrustflowIA Starter** : 49€/mois récurrent → récupère `price_xxxxx`
   - **TrustflowIA Pro** : 59€/mois récurrent → récupère `price_xxxxx`
3. Variables :
   - `STRIPE_SECRET_KEY` (Developers → API keys)
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
   - `STRIPE_PRICE_ID_STARTER`
   - `STRIPE_PRICE_ID_PRO`
4. **Webhook** (après déploiement Vercel) :
   - URL : `https://ton-domaine.vercel.app/api/stripe/webhook`
   - Events : `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`, `invoice.payment_failed`
   - Copie le secret → `STRIPE_WEBHOOK_SECRET`

### Google My Business OAuth

1. [console.cloud.google.com](https://console.cloud.google.com) → crée un projet
2. **APIs & Services → Library** → active :
   - Google My Business API
   - Business Profile APIs (My Business Account Management, Business Information, etc.)
3. **Credentials → OAuth 2.0 Client ID** (type Web) :
   - Authorized redirect URI : `https://ton-domaine.vercel.app/api/auth/google/callback`
   - Aussi : `http://localhost:3000/api/auth/google/callback` pour le dev
4. Variables :
   - `GOOGLE_CLIENT_ID`
   - `GOOGLE_CLIENT_SECRET`
   - `GOOGLE_REDIRECT_URI`

⚠️ **L'API Google Business** nécessite une **approbation manuelle** de Google (~7 jours). En attendant, le mode démo fonctionne avec les données mock.

---

## 💻 Développement local

```bash
npm install
cp .env.example .env.local
# Remplis .env.local avec tes clés
npm run dev
```

Ouvre [http://localhost:3000](http://localhost:3000) 🚀

---

## 📁 Structure du projet

```
trustflowia-v1/
├── app/
│   ├── page.tsx                     # Landing page glassmorphism
│   ├── layout.tsx                   # Layout racine
│   ├── globals.css                  # Styles globaux + utilitaires
│   ├── pricing/page.tsx             # Page tarifs (49€ / 59€)
│   ├── dashboard/page.tsx           # Dashboard gestion avis
│   ├── onboarding/page.tsx          # Onboarding OAuth Google
│   └── api/
│       ├── ai/analyze/              # Analyse IA d'un avis
│       ├── stripe/
│       │   ├── checkout/            # Création session Stripe
│       │   ├── webhook/             # Webhook Stripe
│       │   └── portal/              # Portail client Stripe
│       ├── auth/google/             # OAuth Google (init + callback)
│       ├── gmb/
│       │   ├── locations/           # Liste fiches GMB
│       │   ├── reviews/             # Liste avis d'une fiche
│       │   └── reply/               # Publier une réponse
│       └── reviews/
│           ├── list/                # Liste avis
│           └── contest/             # Contester un avis
├── components/
│   └── ReviewDetailModal.tsx        # Modal détail + analyse IA
├── lib/
│   ├── supabase/                    # Client & server Supabase
│   ├── stripe.ts                    # Client Stripe + plans
│   ├── anthropic.ts                 # Client Claude + prompts
│   ├── utils.ts                     # Utilitaires
│   └── mock-data.ts                 # Données démo
├── types/
│   └── review.ts                    # Types Review
├── supabase/
│   └── schema.sql                   # Schéma DB complet
├── .env.example                     # Variables d'environnement
├── tailwind.config.ts               # Thème custom (ink + trust + lime)
├── next.config.js
└── package.json
```

---

## ✨ Fonctionnalités V1

- ✅ **Landing page glassmorphism** avec animation et preview dashboard
- ✅ **Pricing page** Stripe checkout (49€ Starter / 59€ Pro, essai 7j)
- ✅ **Dashboard** complet avec stats, filtres, recherche, modal détail
- ✅ **Analyse IA Claude** des avis selon les règles Google
- ✅ **Brouillons de contestation** générés automatiquement
- ✅ **Réponses publiques suggérées** pour les avis positifs
- ✅ **Onboarding OAuth Google** en 4 étapes
- ✅ **Webhooks Stripe** pour la gestion des abonnements
- ✅ **Schéma Supabase** complet avec RLS
- ✅ **Mode démo** fonctionnel sans configuration (mock data)
- ✅ **Design responsive** mobile + desktop
- ✅ **TypeScript strict** partout

---

## 🎨 Design system

- **Typographie** : Instrument Serif (display) + Geist (sans) + JetBrains Mono
- **Couleurs** : Ink (fond sombre) · Trust (bleu) · Lime (accent) · Amber/Coral (alertes)
- **Effets** : Glassmorphism, mesh gradients, noise texture, grid lines

---

## 📈 Roadmap V2

- [ ] Authentification Supabase complète (magic link + Google)
- [ ] Envoi automatique des contestations via l'API Google
- [ ] Notifications email + SMS (Twilio)
- [ ] Support multi-plateformes (TripAdvisor, Facebook, Trustpilot)
- [ ] Dashboard analytics avancé (graphiques, exports)
- [ ] Réponses automatiques aux 5★
- [ ] API publique pour intégrations

---

## 📝 Licence

© 2026 TrustflowIA — Tous droits réservés.

**Built with Claude 4.7 · Powered by Anthropic**
