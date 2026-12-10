# Plan et rapport de tests

## Commandes exécutées

- `npm.cmd run check` : vérifie la syntaxe Node du serveur et du script navigateur.
- `npm.cmd test` : tests API Node.js natifs avec base temporaire, serveur isolé et suppression des fixtures à la fin.

## Tests automatisés actuels

1. Inscription et cookie, création compte/stratégie/trade, PnL brut/net, métriques, import CSV preview/commit, isolation de deux utilisateurs, refus IDOR et déconnexion.
2. Rejet de valeurs financières/devise mal formées.
3. Modification invalide sans perte de données et absence d'agrégation de devises ; PWA, manifest, service worker et CSP.
4. IA mock local : consentement obligatoire, endpoint serveur authentifié sans révéler la clé, draft non définitif et confirmation mono-usage.

## Résultat du dernier passage

Réussi : 9 tests, 0 échec ; syntaxe locale et Worker valides. Les trois tests Cloudflare utilisent un mock D1 reposant sur SQLite intégré (actifs/health, inscription/journal/statistiques/isolation, refus cross-origin). Les tests IA passent par mock local ; aucune requête fournisseur ou Cloudflare réelle n'a été effectuée.

## Couverture à ajouter

Modification invalide sans perte du trade, comptes multidevises, date/fuseau, positions ouvertes exclues, imports malformés/doublons/rollback, brute-force distribué, CSP/SameSite sous proxy TLS, navigation UI réelle, accessibilité, viewport mobiles, installation PWA/service worker, audit sécurité, sauvegarde/restauration, futur stockage pièce jointe et fournisseur IA. Aucun test de navigateur ni test de production n'a été exécuté.
