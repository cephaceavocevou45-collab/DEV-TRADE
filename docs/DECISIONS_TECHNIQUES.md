# Décisions ouvertes — DEV TRADE

Aucun choix ci-dessous n'autorise une dépense ou un engagement fournisseur.

| ID | Décision | Situation et conséquence | Décideur |
|---|---|---|---|
| 01 | Racine du code | Introuvable dans l'espace audité ; nécessaire avant implémentation | Propriétaire |
| 02 | Périmètre/priorité V1 | Proposition du PDF non approuvée ; définit charge et calendrier | Propriétaire |
| 03 | Stack et hébergement | Après audit équipe, dépôt, sécurité et coûts | Propriétaire sur recommandation |
| 04 | Marchés, sous-produits, pays | Spot/dérivés et instruments prioritaires à préciser | Propriétaire |
| 05 | Comptes et devises | Multiplicité, devises prises en charge et référence consolidée | Propriétaire |
| 06 | Positions partielles | Modèle trade/fills, calcul PnL et stats | Propriétaire avec expertise métier |
| 07 | Formules statistiques | Frais, conversions, dépôts, expectancy, R/R, drawdown | Propriétaire |
| 08 | Méthode de trading | Nom et règles réelles à fournir ; ne pas inventer | Propriétaire |
| 09 | Brokers/imports prioritaires | APIs et formats à vérifier avant promesse | Propriétaire puis vérification technique |
| 10 | IA/rétention | Fournisseur, modèle, coût, quotas, consentement et conservation | Propriétaire |
| 11 | Offres et paiement | Pays, devises, prix, essai, quotas, PSP/récurrence | Propriétaire |
| 12 | Langues et administration | Langues, rôles support/admin et accès aux données | Propriétaire |
| 13 | Conformité | Juridictions et obligations avec conseil qualifié | Propriétaire |
| 14 | Sécurité/exploitation | MFA, RPO/RTO, support, incident, maintenance | Propriétaire |
| 15 | Équipe, budget, calendrier | Nécessaires à une estimation et engagement réalistes | Propriétaire |

## Choix provisoires du socle local

| Domaine | Choix en place | Limite |
|---|---|---|
| Serveur | Node.js natif, API HTTP sans framework | Local seulement, runtime Node 24.23 installé |
| Base | SQLite intégrée `node:sqlite` | Pas de haute disponibilité ni multi-instance production |
| Frontend | PWA HTML/CSS/JS natifs sans dépendances | React/TypeScript initialement recommandés mais npm registry inaccessible durant l'initialisation |
| Auth | scrypt salé, cookie opaque HttpOnly/SameSite Strict | Vérification e-mail, récupération, MFA et audit complet manquent |
| PnL | Décimal stocké texte et BigInt 8 décimales | Modèle simple entrée/sortie, pas de conversion Forex/fills |
| Git | Nouveau dépôt local sans remote | Aucun push distant |

Le cadrage non coûteux peut avancer. Ne pas figer fournisseur, prix, abonnement, méthode, promettre connecteur ou publier/déployer sans décision explicite lorsqu'elle engage le projet.
