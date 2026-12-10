# Avancement DEV TRADE

Dernière mise à jour : 10 décembre 2026

## État

- [x] Dossier indépendant DEV TRADE créé ; aucun autre projet modifié.
- [x] PDF original conservé dans `docs/source/` ; six documents initiaux préservés.
- [x] Dépôt Git versionné sur GitHub (`main`) avec workflow Actions de tests à chaque push.
- [x] API Node native, schéma SQLite local, inscription/connexion/session.
- [x] Comptes, stratégies, trades manuels CRUD, calcul simple net/brut.
- [x] Import CSV avec aperçu/confirmation, export CSV et historique import minimal.
- [x] Adaptateur optionnel d'extraction IA et assistant analytique pédagogique par endpoint configurable, consentement explicite, quotas locaux et confirmation humaine pour les trades extraits ; fournisseur absent par défaut.
- [x] Indicateurs de base, PWA responsive, service worker ressources statiques.
- [x] Vérification API initiale des candidats d'intégration documentée.
- [x] Assistant analytique optionnel : partage explicite de trades filtrés, minimum 3 trades, observations avec preuves/limites, quota local.
- [x] Cible Cloudflare préparée séparément : Worker + migration D1 + configuration Wrangler; serveur SQLite local préservé.
- [x] Dernier passage tests : 9 réussis, 0 échec ; contrôles Worker/D1 simulés localement; aucune base distante ni aucun déploiement créé.
- [ ] Périmètre financier complet, fills/clôtures partielles, onboarding et auth e-mail/MFA.
- [ ] Fournisseur IA réel à configurer; extraction et assistant IA restent à valider avec un vrai compte; stockage/scan de pièces jointes.
- [ ] Connecteurs brokers, paiement, abonnements, notifications et administration.
- [ ] Configurer l'identifiant de la base D1 réelle, tester Wrangler et exécuter la migration distante avant déploiement.
- [ ] Portage Cloudflare de l'extraction et de l'assistant IA, stockage de pièces jointes, broker/PSP, infrastructure de production, sauvegardes restaurables, monitoring et audit sécurité.

## Documents

Les livrables initiaux et les documents complémentaires se trouvent dans ce dossier `docs/`, incluant modèle de données, API, sécurité, plan de test, guides, rapport et étude d'intégrations. Le cahier original n'a pas été remplacé.

## Prochaines étapes

Continuer le cœur métier : modèle de fills/clôtures partielles, conventions financières par marché, corrections/mapping CSV, filtres d'analyse et meilleurs tests. Les règles propriétaire et coûts externes doivent rester configurables.

## Risques / limites

Cette version est un socle local, pas un SaaS prêt à exposer. Elle ne gère pas les conversions multi-devises, formules exactes Forex/derivés, méthode propriétaire, vérification/récupération e-mail, MFA, stockage pièces jointes, intégrations IA/brokers/PSP, rôles admin, PostgreSQL ou déploiement. Le registre npm n'était pas accessible, d'où l'interface sans React/TypeScript malgré la recommandation initiale.
