# Plan de développement DEV TRADE

Calendrier chiffré à établir après cadrage du périmètre, budget, équipe et fournisseurs.

| Phase | Objectif et livrables | Sortie/validation |
|---|---|---|
| 1. Cadrage/audit | exigences traçables, dépôt cible, décisions métier | V1 et modèle financier validés |
| 2. Architecture/données | choix justifiés, modèle canonique, API, sécurité, migrations | décisions structurantes et coûts validés |
| 3. UX/UI | parcours, wireframes/maquettes desktop-mobile, prototype | revue propriétaire/accessibilité |
| 4. Socle | environnements, auth, permissions, audit, DB, stockage, queue, observabilité | tests d'isolation et déploiement acceptés |
| 5. PWA | shell, pages publiques, navigation, réseau, installabilité | parcours et design acceptés |
| 6. Comptes/journal | CRUD, pièces jointes, états, provenance, calculs | conventions marché/devise confirmées |
| 7. Import/IA extraction | CSV/Excel, mapping, doublons, capture, validation humaine | exemples, coût, rétention, IA approuvés |
| 8. Stats/méthodes | formules explicables, graphiques, règles versionnées | méthode et métriques fournies/validées |
| 9. Assistant analytique | rapports fondés sur données, limites, quotas | politique IA approuvée |
| 10. Connecteurs | accès lecture seule, sync incrémentale et révocation | API/conditions vérifiées un par un |
| 11. Paiement | offres, droits serveur, PSP, webhooks | pays/prix/PSP approuvés |
| 12. Qualité/sécurité | tests, audit, restauration, recette, corrections | critères satisfaits et risques consignés |
| 13. Production | CI/CD, runbooks, supervision, transfert | accord explicite du propriétaire |

Dépendance dominante : identité/modèle -> journal -> import/IA -> stats/règles -> quotas/paiement -> intégrations -> recette/production. Chaque lot fini inclut documentation, tests exécutés, contrôles de sécurité pertinents, absence de faux raccordements ou fausses données et mise à jour d'avancement. Pas de publication ou déploiement sans accord.

## Progression réelle au 10 décembre 2026

Les phases 1 et une partie du socle 4/5/6/7/8 ont commencé : nouvelle racine et dépôt local, PWA locale, API/SQLite, auth basique, comptes/stratégies/trades simples, stats single-currency et import/export CSV. Tests API de base présents. Aucun service externe n'est activé.

Restent à faire : UX publique/onboarding complet ; vérification/récupération de compte ; fichiers ; clôtures partielles/formules marchés complètes ; filtres/rapports avancés ; fournisseur IA ; intégrations ; billing/admin/notifications ; PostgreSQL ; sécurité et recette production. Les étapes continuent sans attendre validation ordinaire ; seules clés/dépenses/contrats/action destructive/production nécessitent le propriétaire.
