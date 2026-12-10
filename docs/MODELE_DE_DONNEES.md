# Modèle de données

## Implémenté (SQLite)

- **users** : identifiant, e-mail unique, hash scrypt salé, nom, date de création.
- **sessions** : empreinte SHA-256 du token, utilisateur, expiration.
- **accounts** : propriétaire, nom, plateforme descriptive, type Démo/Réel, devise, capital initial.
- **strategies** : propriétaire, nom, description.
- **trades** : propriétaire, compte/stratégie, marché, instrument, côté, statut, dates, prix, quantité, multiplicateur, frais, devise, PnL brut/net, SL/TP, notes.
- **imports** : propriétaire, nom de fichier, état, compte de lignes.
- **attachments** : table réservée, mais endpoints/flux d'upload non encore réalisés.

Toutes les sommes sont stockées sous forme de texte décimal (8 décimales maximum dans les entrées). Le PnL unitaire et les agrégats monétaires sont calculés en BigInt échelle 1e8 puis renvoyés comme chaînes décimales ; les ratios sont numériques. Les métriques ne s'additionnent pas entre devises. Le modèle ne prétend pas gérer les conversions ou tous les contrats d'actifs.

## Cible de modèle

Trade + TradeFill/PositionLeg pour clôtures partielles ; Fee (commission, swap, funding) ; instrument/contrat avec règles de calcul et précision ; devise et FX conversion explicitement sourcées ; import rows et correspondance idempotente ; attachment privé ; AIJob/AIResult avec confiance par champ et validation utilisateur ; Strategy/RuleVersion ; plans/subscriptions/payment events ; audit events ; notifications ; demandes d'export/suppression.

Avant migration PostgreSQL, définir l'identité de position, clé externe, clôtures partielles, conversion Forex, frais inclus, equity incluant dépôts/retraits et politique de suppression/sauvegarde. Ne pas faire évoluer une ancienne base destructivement.
