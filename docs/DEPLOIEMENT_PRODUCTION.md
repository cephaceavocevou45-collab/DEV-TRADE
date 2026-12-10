# Préparation au déploiement production

## État

Pas déployé. Le serveur écoute uniquement `127.0.0.1`, utilise SQLite fichier et n'a ni reverse proxy TLS, ni secrets fournisseurs, ni système de sauvegarde/alertes. La version actuelle est une base de développement local, pas prête pour une mise en production publique.

## Travaux requis

- Choisir juridictions, hébergement, RPO/RTO, budget et politique de maintenance.
- Migrer PostgreSQL, migrations versionnées, environnements distincts, sauvegardes automatisées et restauration testée.
- TLS, reverse proxy avec configuration proxy sûre, cookie Secure, gestion/secrets KMS, rate limits, e-mail et MFA.
- Stockage objet privé, scan fichiers, politiques de rétention/suppression et exports.
- Fournisseurs IA/PSP/brokers approuvés ; webhooks signés/idempotents ; paiement sandbox avant tout test live.
- Observabilité, alarmes, journal d'audit, pentest, tests de charge, procédures incidents.
- Revue juridique/contractuelle et décision expresse du propriétaire avant publication.

Lancer `npm.cmd start` en local seulement. Aucune instruction ne transforme automatiquement cette application en production et aucune transaction réelle ne doit être effectuée.
