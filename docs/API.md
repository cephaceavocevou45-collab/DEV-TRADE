# API HTTP — socle local

Base locale : `http://127.0.0.1:4173/api`. Les réponses JSON sensibles sont no-store. Les mutations requièrent session et origine même hôte.

| Méthode / route | Auth | Fonction |
|---|---|---|
| POST `/register` | Non | Crée utilisateur, compte démo initial et session |
| POST `/login`, POST `/logout`, GET `/me` | Voir route | Authentification/session |
| GET/POST `/accounts` | Oui | Lister/créer comptes |
| GET/POST `/strategies` | Oui | Lister/créer stratégies |
| GET/POST `/trades` | Oui | Lister/créer trades |
| PUT/DELETE `/trades/:id` | Oui | Modifier/supprimer un trade appartenant à l'utilisateur |
| GET `/stats?days=all|7|30|90|365&account_id=…&market=…&strategy_id=…` | Oui | Métriques réalisées filtrées; résultats consolidés neutralisés si plusieurs devises |
| POST `/import/preview`, POST `/import/commit`, GET `/imports` | Oui | Prévisualisation, confirmation et historique d'import CSV |
| GET `/export` | Oui | Export JSON des trades (interface produit télécharge CSV) |
| GET `/ai/status` | Oui | État explicite non configuré / métriques uniquement |
| POST `/ai/analyze` | Oui + consentement | Envoie jusqu'à 200 trades clôturés filtrés au fournisseur; exige au moins 3 trades et limite locale à 10 analyses/heure |
| POST `/ai/extract` | Oui + consentement | Envoie image PNG/JPEG/WebP <= 3 Mo au fournisseur configuré ; renvoie brouillon et confiance par champ |
| POST `/ai/confirm` | Oui | Accepte corrections utilisateur et crée le trade ; brouillon mono-usage expirant après 24 h |
| GET `/health` | Non | Santé locale sans secrets |
| DELETE `/account` | Oui | Suppression en cascade du compte utilisateur |

Contrat provisoire, pas de versionnement API ni OpenAPI généré. Les montants PnL de l'API sont renvoyés en chaînes décimales à huit chiffres ; ratios et taux sont numériques. Pour plusieurs devises, les sommes globales retournent `null` et les valeurs sont séparées dans `by_currency`. Les formats CSV restent rudimentaires : en-têtes normalisés, virgule, colonnes instrument/market/side/status/opened_at/entry_price/quantity ; clôtures exigent closed_at/exit_price. Les conversions ne sont pas réalisées.
