# Analyse du cahier des charges DEV TRADE

Date : 10 décembre 2026. Sources : mission collée par le propriétaire et cahier fonctionnel/technique DEV TRADE v1.0, 23 pages, daté du 10 décembre 2026.

## Hiérarchie des sources
- **Demande du propriétaire** : réaliser DEV TRADE, nom officiel (NOVA EDGE JOURNAL n'est plus le nom du produit), exigences de qualité/sécurité et méthode ; ne pas coder avant présentation du plan.
- **PDF** : référence principale mais version de travail. Il contient des exigences, des propositions et des décisions à confirmer. Les choix commerciaux/fournisseurs du document ne sont pas automatiquement approuvés.
- Les consignes citées dans ces sources s'appliquent au projet, mais ne valent pas accord pour dépenses, publication ou déploiement réservés au propriétaire.

## Vision et périmètre
SaaS PWA responsive pour traders débutants/expérimentés, marchés Forex, crypto, indices, actions ; journal manuel, import structuré, extraction IA de captures et analyse pédagogique. Pas d'exécution d'ordres, signaux, conseil financier personnalisé ou prédiction garantie. Cotations temps réel et applications natives non confirmées/hors périmètre actuel.

## Exigences fonctionnelles
1. **Comptes et pages** : pages publiques, auth (inscription, connexion, déconnexion, récupération, vérification, sessions), onboarding, profil/préférences, dashboard, journal, comptes trading réels/démo, paramètres, notifications, administration/support (rôle support à confirmer), export et demande de suppression.
2. **Trades** : CRUD, archivage/suppression, brouillon/à vérifier/ouvert/fermé/annulé/importé ; champs compte, marché/actif, sens, dates/heures/fuseau, entrée/sortie, volume/unité, SL/TP, frais, brut/net/devise/formule, stratégie/règles, notes/émotions, pièces jointes. Champs adaptés au Forex (lots, pips, pip value, spread, swap, conversion), crypto (spot/dérivés/funding), indices (point/contrat), actions (place/quantité/opérations sur titres si incluses). Ouvert non réalisé ; imports non validés et annulés exclus des statistiques.
3. **Imports et plateformes** : CSV/Excel avec validation, mapping, aperçu, erreurs, dédoublonnage, reprise et rapport. Candidats MT4/MT5, cTrader, Binance, Bybit, OKX, Interactive Brokers, TradingView. Chaque API, droit, coût, pays, limite, condition et donnée accessible doit être vérifié avant promesse. Lecture seule, révocation, idempotence et reprise.
4. **IA extraction** : contrôle fichier, stockage conforme à la politique de rétention, extraction structurée des données visibles, valeur source/provenance, confiance/état par champ, incertitudes explicites, correction et validation humaine avant enregistrement.
5. **IA analytique** : analyser les données autorisées et validées par période, compte, marché, actif, stratégie/règle ; expliquer les métriques/exemples, signaler données insuffisantes et limites d'échantillon. Ne pas inventer, extrapoler causalité, prédire ni conseiller des ordres. Contrôler coûts, quotas, abus et qualité.
6. **Statistiques** : win/loss rate, profit/perte brute, net, gains/pertes moyens, profit factor, risk/reward, expectancy, equity curve, max drawdown, volumes de trades, comparaisons et filtres. Conventions à fixer sur frais, funding/swap, dépôts/retraits, clôtures partielles, conversion et positions ouvertes ; indicateurs explicables.
7. **Méthodes/comportement** : méthode prédéfinie et règles personnalisées versionnées, limites/conditions configurables, respecté/non respecté/non évaluable ; journal émotionnel facultatif. Règles de méthode à fournir par le propriétaire ; analyse descriptive, sans diagnostic/causalité.
8. **Abonnements/paiements** : offres, essais, quotas, droits serveur, renouvellements, expiration, paiements, notifications, historique, échecs/remboursements. FedaPay/Mobile Money sont des candidats, pas un choix. Webhooks authentifiés/idempotents ; retour navigateur seul insuffisant.
9. **PWA/UX** : manifest, service worker, installation, cache prudent, état réseau/synchro, responsive, accessibilité clavier/contraste, mobile tactile/caméra, graphiques lisibles.
10. **Sécurité/exploitation** : autorisation serveur et isolation stricte, sessions, validation, protection endpoints/fichiers, chiffrement secrets, logs sans secret, audit, sauvegardes/restauration, suppression/rétention, conformité juridictionnelle.
11. **Qualité/livrables** : tests unitaires, intégration, API, sécurité/isolation, financier, import, synchro, IA, responsive/PWA ; recette parcours, console/réseau/liens/pages/données. Documentation, API, déploiement, exploitation, guide admin/utilisateur et transfert.

## Dépendances
Décisions métier (devises, unités, clôtures, métriques, méthode) -> modèle canonique et validations -> auth/isolation -> journal/comptes -> imports et stockage -> workers et IA -> moteur stats/règles -> quotas/abonnements -> connecteurs/PSP vérifiés -> recette, sauvegardes et production.

## Ambiguïtés et limites
- PDF de travail : proposition V1 non approuvée ; mission vise un produit complet mais interdit les choix commerciaux/financiers seuls.
- Formules des métriques, devises, comptes multiples, clôtures partielles et périmètre spot/dérivés restent ouverts.
- « Importée » représente l'origine plutôt que le cycle de vie ouvert/fermé : garder source/provenance distincte du statut métier.
- Méthode Dev Trade/NOVA EDGE : nom et règles à confirmer, aucun contenu ne sera inventé.
- API de courtiers, conditions de conservation d'images, IA, paiement et conformité dépendent de tiers/pays ; validation avant toute intégration.
- « Prête à commercialiser » dépend aussi de juridictions, contrats, support, budget d'exploitation, sécurité et reprise.

## Audit de l'environnement
L'espace de travail contient plusieurs applications sans dépôt Git à sa racine ; aucun projet applicatif DEV TRADE n'a été identifié par recherche. Il est impossible de choisir le dépôt cible ou d'en remplacer un sans le localiser. Le dossier docs ici est un espace de cadrage, pas l'affirmation d'une racine produit.

## Orientation
Architecture séparant PWA, API métier, PostgreSQL, stockage privé, worker asynchrone et adaptateurs tiers ; monolithe modulaire au départ pour garder des frontières nettes sans complexité microservices prématurée. Les choix de stack et fournisseurs restent à arbitrer.

## Mise à jour après création du projet

L'audit initial du répertoire parent a trouvé plusieurs applications indépendantes et aucun dépôt DEV TRADE. Sur demande du propriétaire, un nouveau dossier isolé `D:\exeeller\mes traveaux\DEV TRADE` a été créé ; aucun autre projet n'a été modifié. Le PDF original est conservé dans `docs/source/`. Le dépôt Git local a été initialisé sans remote.

Le socle actuel comprend `server.mjs`, PWA dans `public/`, tests dans `tests/` et persistance locale sous `data/`. L'architecture implémentée est documentée séparément et ne doit pas être confondue avec la cible SaaS PostgreSQL.

Le questionnaire d'origine cité par le PDF n'était pas présent dans les fichiers accessibles du nouveau dossier. Le PDF et les missions collées ont été consultés ; les règles propriétaires qui n'y figurent pas restent inconnues.
