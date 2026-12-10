# Architecture technique DEV TRADE

## Architecture en place (socle local)

- Frontend PWA autonome en HTML/CSS/JavaScript natifs, sans dépendances CDN. Choix temporaire : les essais npm ont échoué par accès bloqué au cache/registraire dans cet environnement. Le cadrage initial React/TypeScript/Vite reste une évolution possible, mais cette application ne prétend pas utiliser React.
- API métier HTTP Node.js natif (`server.mjs`), même origine et sans dépendances runtime tierces.
- SQLite intégrée à Node (`node:sqlite`) pour stockage persistant local, schéma créé de façon idempotente au démarrage, clé étrangère et WAL.
- PWA : manifeste et service worker qui ne met en cache que les ressources statiques ; routes API et données privées sont exclues du cache.
- Un adaptateur optionnel compatible Responses API est prêt et exige endpoint, clé et modèle configurés côté serveur ; il reste désactivé si une variable manque. Aucun courtier ou PSP n'est connecté. Le serveur écoute sur `127.0.0.1` par défaut et convient au développement local seulement.

## Cible Cloudflare en préparation

Une cible distincte est ajoutée dans `cloudflare/worker.mjs` avec API Fetch, sessions et stockage D1 asynchrone; `wrangler.jsonc` configure le Worker et les actifs `public/`. Le schéma SQL D1 est versionné dans `cloudflare/migrations/`. Le mot de passe cloud utilise PBKDF2 Web Crypto, distinct du format local scrypt. La cible reprend les parcours principaux du journal, mais pas les intégrations IA, pièces jointes, brokers ou paiements. L'identifiant D1 et la migration distante restent à configurer; aucun déploiement n'a été exécuté.

## Architecture cible après cadrage d'exploitation

PWA -> API HTTPS versionnée -> PostgreSQL managé et stockage objet privé ; workers asynchrones pour imports et IA ; adaptateurs remplaçables pour IA, paiement, notifications et courtiers. Garder le backend en monolithe modulaire tant que les besoins n'imposent pas la séparation en services.

SQLite permet d'exécuter et valider le socle local dans l'environnement actuel. La bascule PostgreSQL est nécessaire avant déploiement SaaS multi-instance, sauvegardes gérées, opérations analytiques à grande échelle ou exigences de haute disponibilité. La migration n'est pas encore faite.

## Modèle de données actuel

`users`, `sessions`, `accounts`, `strategies`, `trades`, `imports`, `attachments`. Les tables possèdent un identifiant et leurs données privées sont filtrées par `user_id`. Les prix et quantités sont stockés sous forme de chaînes décimales, le PnL est calculé sur une échelle fixe de 8 décimales. Une entrée et une sortie clôturée produisent `(sortie - entrée) × sens × quantité × multiplicateur - frais`. Ce modèle ne couvre pas encore les spécificités de conversion Forex, funding, swap, frais par exécution ou clôtures partielles.

## Sécurité en place et limites

Les mots de passe sont dérivés avec scrypt et sel aléatoire ; les sessions utilisent des tokens opaques dont seule l'empreinte est persistée, un cookie HttpOnly/SameSite Strict et expiration ; accès aux données filtré par l'utilisateur ; limites de taille des requêtes ; limitation basique des tentatives de connexion ; contrôle d'origine sur mutations authentifiées ; fichiers statiques avec CSP, anti-framing, `nosniff` et politique referrer ; aucun secret requis ni commité.

À compléter avant production : HTTPS, secrets/gestion de clés, vérification d'e-mail et récupération de mot de passe, MFA, stockage fichiers objet privé/antivirus, chiffrement au repos, rate limits distribués, audit sécurité indépendant, autorisations admin, sauvegarde/restauration, journaux structurés, surveillance, politique de conservation/suppression et revue légale locale. SQLite locale ne constitue pas un service multi-tenant prêt à commercialiser.

## Hypothèses techniques ouvertes

Choix hébergement, PostgreSQL, stockage, queue, observabilité, fournisseur IA et PSP restent à valider en fonction des pays, frais, équipe et exigences juridiques. Les références API sont indicatives et doivent être revalidées au moment de chaque implémentation.

## Connecteurs étudiés

La faisabilité officielle initiale, les scopes disponibles et les limites de chaque candidat figurent dans `INTEGRATIONS_EXTERNES.md`. Aucune fonction de trading n'est exposée par les adaptateurs du socle ; aucun candidat n'est connecté.
