# 📋 Système de Gestion de Tâches - BLJ Services

## 🎯 Vue d'ensemble

Système de gestion de projet Kanban intelligent pour piloter la production de l'agence BLJ Services. Inspiré de Trello avec un système de "Traffic Light" (feux de signalisation) pour le suivi temporel des tâches.

## 🏗️ Architecture

### Structure du Board

Le board est divisé en **4 colonnes** :

1. **Backlog / Unassigned** - Nouvelles demandes et tâches non attribuées
2. **Zone Achraf** - Tâches du Lead Dev/Architecte
3. **Zone Ahmed** - Tâches du collaborateur 2
4. **Zone Simox** - Tâches du collaborateur 3

### Système de Couleurs Intelligent 🚦

Chaque tâche affiche une **bordure colorée** qui change automatiquement selon le temps écoulé :

- **🟢 VERT (Healthy)** : Temps écoulé < 50% du délai total
- **🟠 ORANGE (Warning)** : Temps écoulé ≥ 50% mais pas encore en retard
- **🔴 ROUGE (Overdue)** : Date actuelle > Date de fin (en retard)
- **⚪ GRIS (No Deadline)** : Aucune date de fin définie

### Calcul du Statut Temporel

```typescript
Temps écoulé = Date actuelle - Date de création
Temps total = Date de fin - Date de création
Pourcentage = (Temps écoulé / Temps total) × 100

Si pourcentage < 50% → 🟢 VERT
Si pourcentage ≥ 50% et pas en retard → 🟠 ORANGE
Si date actuelle > date de fin → 🔴 ROUGE
Si pas de date de fin → ⚪ GRIS
```

## 📊 Fonctionnalités

### Création de Tâche

Chaque tâche contient :

- **Titre** (requis)
- **Description** (optionnel)
- **Projet associé** (optionnel)
- **Assigné à** (Achraf, Ahmed, Simox, ou Non assigné)
- **Statut** : Pas commencé → En cours → Terminé → Validé
- **Priorité** : 🔥 Haute / ⚡ Moyenne / 💚 Basse
- **Date de fin** (optionnel - peut être "Skip")
- **Tags** (optionnel)

### Drag & Drop

- Glisser une tâche d'une colonne à une autre pour **réassigner automatiquement**
- Animation fluide avec overlay pendant le déplacement
- Toast de confirmation après chaque déplacement

### Détails de Tâche

Cliquer sur une tâche pour :

- Voir tous les détails
- Modifier les informations
- Changer le statut
- Supprimer la tâche

## 🎨 Design

### Style

- **Thème sombre** professionnel (Look Agence 2026)
- **Minimalisme immersif**
- **Animations fluides** avec Framer Motion
- **Bordures colorées dynamiques** selon le statut temporel

### Composants

```
src/
├── app/admin/tasks/
│   └── page.tsx                    # Page principale Kanban
├── components/admin/tasks/
│   ├── TaskCard.tsx                # Carte de tâche avec couleurs
│   ├── TaskColumn.tsx              # Colonne droppable
│   ├── SortableTaskCard.tsx        # Carte draggable
│   ├── CreateTaskModal.tsx         # Modal de création
│   └── TaskDetailsModal.tsx        # Modal de détails/édition
├── lib/
│   ├── store/taskStore.ts          # Store Zustand
│   ├── types/tasks.ts              # Types TypeScript
│   ├── utils/taskUtils.ts          # Utilitaires (calculs, couleurs)
│   └── mockData/tasks.ts           # Données de test
```

## 🔧 Stack Technique

- **Frontend** : React/Next.js 16
- **State Management** : Zustand (avec persist)
- **Drag & Drop** : @dnd-kit/core + @dnd-kit/sortable
- **Styling** : Tailwind CSS
- **UI Components** : shadcn/ui
- **Animations** : Framer Motion
- **Date Handling** : date-fns
- **Notifications** : Sonner

## 🚀 Utilisation

### Créer une Tâche

1. Cliquer sur **"+ Nouvelle Tâche"**
2. Remplir le formulaire
3. Choisir l'assignation (ou laisser en Backlog)
4. Définir la priorité
5. (Optionnel) Définir une date de fin ou cliquer "Ignorer"
6. Cliquer **"Créer la tâche"**

### Réassigner une Tâche

1. **Glisser-déposer** la carte vers une autre colonne
2. La tâche est automatiquement réassignée
3. Toast de confirmation s'affiche

### Modifier une Tâche

1. Cliquer sur la carte de tâche
2. Cliquer sur **"Modifier"**
3. Changer les informations
4. Cliquer **"Sauvegarder"**

### Changer le Statut

1. Ouvrir les détails de la tâche
2. Cliquer sur **"Modifier"**
3. Changer le statut dans le dropdown
4. Sauvegarder

## 📈 Améliorations Futures

### Phase 2 (Backend Integration)

- [ ] Connexion à l'API Laravel
- [ ] Synchronisation en temps réel
- [ ] Historique des modifications
- [ ] Commentaires sur les tâches

### Phase 3 (Fonctionnalités Avancées)

- [ ] **Notifications automatiques** quand une tâche passe au rouge
- [ ] **Mode "Urgent"** pour forcer une tâche en rouge
- [ ] **Statistiques de performance** par membre
- [ ] **Graphiques hebdomadaires** (taux de respect des délais)
- [ ] **Filtres avancés** (par projet, priorité, statut)
- [ ] **Recherche** de tâches
- [ ] **Export** des tâches (CSV, PDF)
- [ ] **Webhooks** pour intégrations externes

### Phase 4 (Collaboration)

- [ ] **Assignation multiple** (plusieurs personnes sur une tâche)
- [ ] **Sous-tâches** (checklist)
- [ ] **Pièces jointes** (fichiers, images)
- [ ] **Mentions** (@achraf, @ahmed, @simox)
- [ ] **Activité en temps réel** (qui travaille sur quoi)

## 🎓 Exemples de Cas d'Usage

### Cas 1 : Nouveau Projet Client

1. Créer une tâche "Architecture projet X" → Assigner à Achraf
2. Créer une tâche "API Backend" → Laisser en Backlog
3. Créer une tâche "Intégration Frontend" → Laisser en Backlog
4. Achraf glisse "API Backend" vers Ahmed
5. Achraf glisse "Intégration Frontend" vers Simox

### Cas 2 : Tâche Urgente

1. Créer une tâche avec priorité 🔥 Haute
2. Définir une date de fin très proche (ex: demain)
3. La tâche sera automatiquement 🟠 Orange ou 🔴 Rouge
4. Assigner immédiatement à la bonne personne

### Cas 3 : Tâche Exploratoire

1. Créer une tâche sans date de fin (cliquer "Ignorer")
2. La tâche reste ⚪ Grise (pas de pression temporelle)
3. Utile pour R&D, veille technologique, etc.

## 💡 Conseils d'Utilisation

1. **Utilisez les priorités** pour distinguer l'urgent de l'important
2. **Définissez des deadlines réalistes** pour profiter du système de couleurs
3. **Mettez à jour les statuts régulièrement** pour suivre l'avancement
4. **Utilisez le Backlog** comme point d'entrée pour toutes les nouvelles tâches
5. **Glissez-déposez** plutôt que de modifier manuellement l'assignation

## 🐛 Dépannage

### Les couleurs ne se mettent pas à jour

- Les couleurs sont recalculées en temps réel à chaque render
- Rafraîchir la page si nécessaire

### Le drag & drop ne fonctionne pas

- Vérifier que @dnd-kit est bien installé
- Vérifier la console pour les erreurs

### Les tâches ne persistent pas

- Le store utilise localStorage (zustand persist)
- Vérifier que le localStorage n'est pas désactivé

## 📝 Notes Techniques

### Persistance des Données

Actuellement, les tâches sont stockées dans **localStorage** via Zustand persist. Cela signifie :

- ✅ Les données persistent entre les sessions
- ✅ Pas besoin de backend pour tester
- ⚠️ Les données sont locales au navigateur
- ⚠️ Pas de synchronisation entre utilisateurs

### Performance

- Le calcul du statut temporel est **memoized** avec `useMemo`
- Le drag & drop utilise des **sensors optimisés**
- Les colonnes utilisent **SortableContext** pour de meilleures performances

---

**Développé avec ❤️ par BLJ Services**
