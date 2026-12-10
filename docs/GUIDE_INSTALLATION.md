# Installation locale

## Prérequis

Node.js >= 22.13. La version présente à l'audit est 24.23.0. Aucune dépendance npm externe n'est requise. Le module intégré `node:sqlite` sert à la base locale.

## Démarrer

Dans PowerShell depuis `D:\exeeller\mes traveaux\DEV TRADE` :

```powershell
npm.cmd run check
npm.cmd test
npm.cmd start
```

Ouvrir `http://127.0.0.1:4173`. Créer un compte avec un mot de passe de 12 caractères minimum. Les données persistent dans `data/dev-trade.sqlite`. Ne supprimez pas ce fichier si les données doivent être conservées. `PORT` et `DATA_DIR` peuvent être définis pour les environnements de test ; ne pas exposer le serveur sans durcissement sécurité.

Le téléchargement/import de CSV est disponible dans Journal. L'adaptateur d'extraction accepte un endpoint compatible Responses API (image + sortie structurée). Copiez `.env.example` vers `.env`, puis configurez `AI_PROVIDER_URL`, `AI_API_KEY` et `AI_MODEL` pour l'activer ; la clé reste côté serveur. Ces variables ne sont pas fournies. L'endpoint/modèle doivent accepter image et JSON Schema. L'image est envoyée seulement après consentement explicite. Ce guide ne décrit pas un déploiement public.
