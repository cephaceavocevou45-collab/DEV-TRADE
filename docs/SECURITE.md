# Sécurité

## Contrôles présents

Scrypt avec sel individuel pour mots de passe ; cookie de session HttpOnly, SameSite Strict, expiration ; seuls les hashes des tokens de session sont persistés ; filtrage `user_id` à chaque requête sur trades, comptes et stratégies ; contrôles serveur des références ; limite de taille JSON ; limitation basique des échecs de connexion par adresse IP ; vérification d'origine sur requêtes mutantes authentifiées ; CSP, `nosniff`, anti-frame et referrer policy pour fichiers statiques ; service worker exclut toutes les routes API ; erreurs serveur génériques.

## Limites/risques bloquant la production

Pas d'HTTPS derrière reverse proxy configuré, vérification e-mail, réinitialisation, MFA, rate limit distribué, stockage/scan de pièces jointes, chiffrement de base SQLite, contrôle de session renouvellement/révocation globale, rôles administratifs, journaux d'audit métier, sauvegarde testée, monitoring ou pentest. Les sessions locales ne sont pas destinées à une exploitation multi-serveur. La suppression et les backups ont besoin d'une politique de rétention confirmée.

L'extraction IA demande un consentement par image, une clé de fournisseur uniquement côté serveur, validation du type MIME/signature, limite 3 Mo, image non conservée par DEV TRADE et brouillon structuré purgé à 24 h. Le hash SHA-256 de provenance et le fournisseur/consentement sont conservés avec le brouillon. Quota local : 10 analyses par heure/utilisateur. Le fournisseur externe peut traiter/conserver l'image selon ses conditions, qui doivent être vérifiées avant activation.

Avant production : menaces, revue code/dépendances/runtime, configuration TLS/proxy, secrets/KMS, PostgreSQL avec isolation, stockage objet privé, scan fichiers, limites d'usage, logs sans données sensibles, réponse aux incidents, tests IDOR/CSRF/XSS, restauration documentée, rétention et revue juridique par pays. Ne jamais mettre clés broker/PSP/IA côté frontend.
