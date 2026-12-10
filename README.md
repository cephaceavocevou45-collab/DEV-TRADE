# DEV TRADE

Socle PWA local de journal de trading. Présentement : inscription/connexion, comptes de trading, stratégies, journal manuel, calcul PnL simple, import/export CSV et statistiques de base. Le produit n'est pas prêt pour production.

## Démarrage

Prérequis : Node.js >= 22.13.

```powershell
npm.cmd run check
npm.cmd test
npm.cmd start
```

Ouvrir `http://127.0.0.1:4173`. Les données persistent dans `data/dev-trade.sqlite` (non versionné). Voir les guides dans `docs/`.

L'API et la PWA n'utilisent pas de dépendances externes ; les paquets npm n'ont pas pu être téléchargés dans cet environnement. L'extraction et l'assistant analytique IA nécessitent une clé fournisseur dans `.env` et le consentement explicite de l'utilisateur avant envoi. Les paiements et brokers ne sont pas configurés. Ne pas exposer le serveur sur Internet.
