# Cible Cloudflare Workers + D1

Cette configuration est une cible séparée du serveur local (`server.mjs` + SQLite). Le Worker est défini dans `cloudflare/worker.mjs`, les actifs web restent dans `public/` et le schéma D1 versionné se trouve dans `cloudflare/migrations/`.

La migration `0002_auth_attempts.sql` crée de façon idempotente la table utilisée pour limiter les tentatives de connexion, y compris sur une base où la première migration avait déjà été appliquée.

## État et périmètre

- L'inscription, les sessions, comptes, stratégies, journal, statistiques, import/export CSV et suppression de compte utilisent D1.
- Les mots de passe créés sur Cloudflare utilisent PBKDF2 via Web Crypto. Le hachage scrypt du serveur local n'est pas réutilisable tel quel.
- La base Cloudflare est indépendante de `data/dev-trade.sqlite`; les utilisateurs, mots de passe et trades du serveur local ne sont pas transférés automatiquement.
- Les intégrations IA, extraction d'image, brokers et paiements sont explicitement indisponibles dans cette cible.
- Aucun déploiement ni création de base distante n'a été effectué par ce dépôt.

## Préparation d'une base

1. Créer une base D1 nommée `dev-trade` dans le tableau de bord Cloudflare ou avec `npx wrangler d1 create dev-trade`. La base actuellement créée porte l'ID `5b3f144d-b42a-4b9f-b1b0-f1114cce97da`.
2. Lier la base `dev-trade` créée à ce projet avec son `database_id` configuré dans `wrangler.jsonc`.
3. Vérifier localement avec `npm.cmd run cf:migrate:local`, puis `npm.cmd run cf:dev`.
4. Avant le premier déploiement, créer la base distante et appliquer le schéma avec `npm.cmd run cf:migrate:remote`.
5. Vérifier les tests et la configuration; le déploiement n'est pas déclenché automatiquement par ce guide.

Pour le formulaire Cloudflare lié au dépôt GitHub, la commande de build peut rester vide. La commande `npx wrangler deploy` convient une fois l'identifiant D1 renseigné et la migration distante appliquée. Le dépôt contient déjà `wrangler.jsonc`, qui relie les routes `/api/*` au Worker et les autres chemins aux actifs `public/`.

Laisser **désactivés les builds d'aperçu** dans l'assistant Cloudflare tant qu'une deuxième base D1 de staging n'est pas créée et déclarée pour les previews. La configuration actuelle ne contient que la liaison de production; Cloudflare indique que des previews partageant le même identifiant D1 partagent également les données. Ne jamais relier un environnement d'aperçu à la base de production.

## Points à valider avant production

Ajouter et tester le portage des fonctions IA avec des secrets Cloudflare, les quotas persistants, l'authentification e-mail/MFA, les pièces jointes, l'audit, les sauvegardes et la restauration. Tester les migrations sur une base dédiée avant toute donnée réelle. Configurer un domaine, les alertes et les politiques d'accès; aucun paramètre de facturation ni secret fournisseur n'est inclus.
