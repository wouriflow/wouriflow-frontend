# WouriFlow — Frontend (`wouriflow-frontend`)

Interface web responsive (desktop & mobile `360px+`, PWA) de la plateforme **WouriFlow** pour la gestion interne des dossiers de transit.

## Stack technique

- **React** + **TypeScript** (strict, `~5.9.3`)
- **Vite `8.4.6`** (avec proxy dev vers le backend Spring Boot)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router** (`react-router-dom`)
- **TanStack Query** (`@tanstack/react-query`)
- **i18n FR/EN** (`i18next` + `react-i18next`)
- **Icônes** : `lucide-react`
- **PWA** : `vite-plugin-pwa` (manifest + service worker auto-mis à jour)
- **Contrat API** : `openapi-typescript` (génération depuis OpenAPI backend)

## Prérequis

- **Node.js `22`** (LTS) — version figée dans `.nvmrc`
- **nvm** recommandé pour basculer automatiquement sur la bonne version dans l'équipe

## Démarrage rapide (local)

```bash
# 1. Activer Node 22
nvm use

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement
npm run dev
```

Ouvre ensuite `http://localhost:5173`.

> **Backend requis pour le diagnostic `/actuator/health`** : assure-toi que `wouriflow-backend` tourne sur `http://localhost:8080`. Le proxy Vite redirige automatiquement `/api` et `/actuator` vers le backend (aucun problème CORS en dev).

### Variables d'environnement

Copie `.env.example` vers `.env` uniquement si tu as besoin de surcharger l'URL de l'API (ex. environnement de recette/prod) :

```env
VITE_API_BASE_URL=
```

Laisse cette variable vide en développement local pour passer par le proxy Vite. **Ne commite jamais `.env`.**

## Scripts disponibles

| Commande | Description |
|---|---|
| `npm run dev` | Démarre le serveur Vite sur `http://localhost:5173` |
| `npm run typecheck` | Vérifie le typage TypeScript (`tsc --noEmit`) |
| `npm run build` | Compile TypeScript et génère le bundle de production + PWA dans `dist/` |
| `npm run preview` | Sert localement le build de production (`dist/`) |
| `npm run gen:api` | Régénère `src/types/api.d.ts` depuis `http://localhost:8080/v3/api-docs` |

## Architecture interne (par module métier)

La structure reflète exactement les modules de `wouriflow-backend` :

```text
src/
├── main.tsx                # Point d'entrée React
├── index.css               # Import Tailwind CSS v4
├── app/                    # Bootstrap : App.tsx, providers.tsx, router.tsx, i18n.ts
├── components/             # Composants UI génériques (sans logique métier)
├── features/               # 1 dossier = 1 module métier (miroir backend)
│   ├── health/             # Diagnostic initial (/actuator/health)
│   ├── auth/               # M1  (EF-01..05) : connexion, session, rôles, guards
│   ├── clients/            # M2  (EF-07..08) : fiches clients, recherche
│   ├── dossiers/           # M3 & M5 : dossiers, conteneurs, statuts, checklist
│   ├── documents/          # M4  (EF-16..22, 52) : pièces, doublons, lien magique
│   ├── ai/                 # IA-01 & IA-03 : revue extraction & contrôle croisé
│   ├── alerts/             # M6  (EF-30..31) : radar surestaries & alertes
│   ├── dashboard/          # M9  (EF-45) : tableau de bord agence
│   └── settings/           # M10 (EF-43, 48, 49) : paramétrage & journal d'audit
├── lib/                    # Utilitaires transverses (http.ts, formats FCFA/dates, compression)
├── locales/                # Traductions fr.json et en.json
└── types/                  # Types partagés (api.d.ts généré par OpenAPI)
```

Convention interne d'une feature :

```text
features/<module>/
├── api.ts          # Appels REST via apiFetch (typés avec src/types/api.d.ts)
├── queries.ts      # Hooks TanStack Query (useXxx, mutations, invalidation cache)
├── components/     # Composants spécifiques au module
└── pages/          # Pages branchées dans src/app/router.tsx
```

## Règles d'équipe

- **UI générique** : `src/components/` ne contient ni appel API ni logique métier.
- **Cloisonnement** : une `feature` n'importe pas les composants internes d'une autre `feature` (si un élément est partagé, il remonte dans `components/` ou `lib/`).
- **État serveur** : passe systématiquement par **TanStack Query** (pas de `useEffect` + `useState` pour charger des données API).
- **i18n FR/EN** : aucun texte visible en dur dans les composants — ajoute les clés dans `src/locales/fr.json` **et** `src/locales/en.json`.
- **Mobile-first (`360px+`) & frugalité réseau (`ENF-11`)** : teste les écrans en vue mobile, compresse les photos côté client avant upload et pagine les listes.
- **Contrat API** : après chaque évolution d'endpoint côté backend, lance `npm run gen:api` pour garder les types alignés.
- **Git** : `main` (production) ← PR depuis `develop` (intégration) ← PR depuis les branches `feat/...`, `fix/...` ou `chore/...` créées depuis `develop`.
