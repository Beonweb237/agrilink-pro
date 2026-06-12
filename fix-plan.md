# Plan de correction des incohérences de liens

## Problèmes identifiés

### 1. ProducerDashboard.tsx - Lien login cassé
- `href="#/login"` en `<a>` → Doit être `<Link to="/login">`

### 2. Contact.tsx - Liens sociaux morts (href="#")
- 4 icônes sociaux avec href="#" → Mettre des vraies URLs externes

### 3. Marketplace.tsx - Lien produit en `<a>` au lieu de `<Link>`
- `<a href={`/marketplace/${product.id}`}>` → `<Link to={`/marketplace/${product.id}`}>`
- Cause un rechargement complet de la page

### 4. ProducerCard.tsx - Boutons sans action
- "Voir le profil" et "Contacter" sont des `<button>` sans onClick/Link
- "Voir le profil" → `/producteurs` ou `/marketplace?producer=...`
- "Contacter" → `/messages`

### 5. DashboardShell.tsx / Sidebar.tsx - Query params tabs non gérés
- Les sidebars utilisent `?tab=xxx` mais les dashboards ne lisent pas les query params
- Les liens doivent utiliser le state local ou des routes différentes

### 6. Home.tsx - Feature links vers pages protégées
- `/orders`, `/wallet`, `/dashboard/producer` nécessitent auth
- Solution: liens conditionnels ou page intermédiaire

### 7. DistributorDashboard.tsx - Lien marketplace avec query param
- `to={`/marketplace?producer=${producer.id}`}` → le marketplace ne filtre pas par producer
- Solution: lier vers la fiche producteur ou le marketplace général

## Corrections à appliquer

1. [ ] ProducerDashboard.tsx - Remplacer `<a href="#/login">` par `<Link to="/login">`
2. [ ] Contact.tsx - Remplacer href="#" par vraies URLs sociales
3. [ ] Marketplace.tsx - Remplacer `<a>` par `<Link>` pour les produits
4. [ ] ProducerCard.tsx - Transformer boutons en liens fonctionnels
5. [ ] DashboardShell.tsx - Corriger les liens d'onglet (sans query params)
6. [ ] Sidebar.tsx - Corriger les liens d'onglet (sans query params) 
7. [ ] Home.tsx - Adapter les feature links
8. [ ] DistributorDashboard.tsx - Corriger le lien marketplace producteur
