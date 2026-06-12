# Plan de Construction — AgriLink Pro (ProducTrade Cameroun)

## Contexte
Plateforme web B2B complète connectant producteurs agricoles camerounais avec distributeurs/grossistes.
Le document source de l'utilisateur contient une spécification exhaustive avec 12 modules, 14 filières,
3 profils utilisateurs, et une feuille de route sur 3 ans.

## Compétence Applicable
`vibecoding-webapp-swarm` — Mode A (multi-agent) car c'est une tâche principale sophistiquée.

## Contraintes Techniques
- **Frontend uniquement** (sandbox ne supporte pas de backend full-stack)
- React SPA + TypeScript + Tailwind CSS + shadcn/ui
- Données mockées réalistes (15+ producteurs, 10+ distributeurs, 20+ produits, 5+ commandes)
- HashRouter pour le routing client-side
- Mobile-first responsive design

## Étapes d'Exécution

### Phase 1 — Plan & Init (Main Agent)
- [x] Lire SKILL.md de vibecoding-webapp-swarm
- [x] Lire SKILL.md de webapp-building-swarm
- [x] Lire le document utilisateur complet
- [x] Écrire plan.md
- [ ] Initialiser le projet avec init-webapp.sh
- [ ] Rassembler les données de test réalistes dans info.md

### Phase 2 — Design (Pro_Designer Subagent)
- [ ] Créer le designer avec le system prompt exact
- [ ] Designer lit design-guide.md + user request + info.md
- [ ] Produire design.md (global) + per-page designs dans /mnt/agents/output/design/

### Phase 3 — Read Design & Delegate (Main Agent)
- [ ] Lire design.md global
- [ ] Décider du regroupement des pages (3-6 agents parallèles)
- [ ] Créer branche scaffold

### Phase 4 — Scaffold (Subagent)
- [ ] Setup worktree scaffold
- [ ] Implémenter landing page complète
- [ ] Créer Navbar, Footer, Layout partagés
- [ ] Configurer Tailwind theme, Google Fonts, routes
- [ ] Générer les assets média (images Unsplash pour produits agricoles)
- [ ] Commit

### Phase 5 — Merge Scaffold & Create Branches (Main Agent)
- [ ] Merge scaffold → master
- [ ] Créer les branches page (group1, group2, group3, etc.)

### Phase 6 — Parallel Subagents (Implémentation Pages)
Groupes proposés (à affiner selon design.md) :
- **Auth & Profiles** : Login, Register (3 profils), Forgot Password
- **Producteur Dashboard** : Dashboard, Catalogue CRUD, Commandes reçues, Messagerie
- **Distributeur Dashboard** : Dashboard, Recherche/Marketplace, Panier, Commandes, Favoris
- **Admin Dashboard** : Analytics global, Modération, Validation KYC, Configuration
- **Shared Features** : Messagerie, Cartographie Leaflet, Paiement Simulation, Contrats

### Phase 7 — Merge, Build & Deploy (Main Agent)
- [ ] Merge toutes les branches
- [ ] Câbler les routes dans App.tsx
- [ ] Build & fix erreurs
- [ ] Déployer

## Livrables Attendus
- Application web déployée fonctionnelle
- Landing page marketing
- Système d'authentification complet (3 rôles)
- Dashboards opérationnels (Producteur, Distributeur, Admin)
- Marketplace avec recherche et filtres
- Système de commande complet
- Messagerie temps réel (simulation)
- Gestion financière avec simulation paiement
- Cartographie Leaflet
- Données de test réalistes pré-chargées
