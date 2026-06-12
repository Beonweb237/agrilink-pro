# Plan de correction des liens

## Problèmes identifiés

### Liens morts (href="#")
- Footer : 12 liens sur 12 sont des `href="#"`
- Home Features : 4 liens "En savoir plus" → `#`
- Footer réseaux sociaux → `#`

### Redirections incorrectes
- Navbar "Producteurs" → `/marketplace` (devrait être `/producteurs`)
- Navbar "Tarifs" → `/#pricing` (devrait être `/tarifs`)
- Navbar "Contact" → `/#contact` (devrait être `/contact`)

## Actions

1. **Créer 3 nouvelles pages** (subagents parallèles) :
   - `/producteurs` — Annuaire des 15 producteurs avec cartes détaillées
   - `/tarifs` — Plans tarifaires complets (Gratuit, Pro, Expert, Institution)
   - `/contact` — Page contact avec formulaire + coordonnées + FAQ

2. **Corriger Navbar** — liens vers les vraies routes

3. **Corriger Footer** — tous les liens fonctionnels

4. **Corriger Home.tsx** — "En savoir plus" vers les bonnes pages

5. **Mettre à jour App.tsx** — ajouter les 3 nouvelles routes

6. **Builder + Déployer**
