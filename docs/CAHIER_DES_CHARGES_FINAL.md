# Cahier des charges consolidé — DEV TRADE

**Statut :** cadrage évolutif, non prêt à signer comme contrat. Le cahier source original est conservé dans `source/Cahier_des_charges_Dev_Trade_V1.pdf`. Les exigences fonctionnelles exhaustives sont détaillées dans `CAHIER_DES_CHARGES_ANALYSE.md`.

## Exigences confirmées par le propriétaire

DEV TRADE est une PWA SaaS pour journaling et analyse d'activités de trading sur Forex, crypto, indices et actions. Les modes manuels et assistés par IA sont demandés. Sécurité, données isolées, calculs vérifiables, expérience responsive, tests, documentation et absence de connexions fictives sont prioritaires. L'IA ne passe pas d'ordre et une extraction ne peut être enregistrée qu'après validation humaine. Aucune publication, opération financière réelle ou connexion externe fictive.

## Exigences fonctionnelles du PDF source

Auth, onboarding, profil, comptes de trading, dashboard, journal, pièces jointes, imports CSV/Excel avec aperçu et dédoublonnage, extraction et assistant IA, statistiques/rapports, méthodes/règles versionnées, abonnements, paiements/webhooks, notifications, administration, export/suppression, PWA/accessibilité, intégrations selon API officielles, sécurité et recette. Voir l'analyse initiale pour les champs et critères détaillés.

## Hypothèses de réalisation actuelle

Le socle local utilise Node.js natif, SQLite intégrée et une PWA sans dépendances externe. Pas de tarif, méthode propriétaire, conversion FX, règles de risque, connecteur, fournisseur IA ou paiement choisi. Les métriques d'équité sont réalisées en devise unique seulement. Une position clôturée suit le modèle simple entrée/sortie, quantité × multiplicateur, moins frais. Les champs ne couvrent pas encore tous les marchés.

## Définition « prêt pour lancement contrôlé »

Migration PostgreSQL, environnements séparés, sauvegardes restaurables, HTTPS, authentification complète, stockage fichiers sécurisé, audit externe, permissions admin, règles financières/méthode validées, fournisseurs et pays approuvés, tests complets, monitoring, runbooks et décision de lancement du propriétaire restent requis. Le socle actuel n'est pas un SaaS commercialisable.
