# Structure actuelle et cible du projet

C'est un nouveau projet DEV TRADE indépendant. L'espace ne contenait pas de dépôt Git au premier audit. Structure actuelle légère ; cible indicative :

```text
DEV TRADE/
  server.mjs              # API HTTP, authentification et persistance locale
  public/                 # PWA, styles, scripts et service worker
  data/                   # SQLite locale persistante, à exclure de Git
  tests/                  # tests API de sécurité et métier
  infra/                  # à créer : PostgreSQL, stockage et déploiement
  docs/
    source/               # cahier original conservé
    CAHIER_DES_CHARGES_ANALYSE.md
    CAHIER_DES_CHARGES_FINAL.md
    ARCHITECTURE_TECHNIQUE.md
    STRUCTURE_DU_PROJET.md
    MODELE_DE_DONNEES.md
    API.md
    SECURITE.md
    PLAN_DE_TESTS.md
    GUIDE_INSTALLATION.md
    GUIDE_UTILISATEUR.md
    GUIDE_ADMINISTRATION.md
    DEPLOIEMENT_PRODUCTION.md
    DECISIONS_TECHNIQUES.md
    AVANCEMENT_PROJET.md
    RAPPORT_FINAL.md
    INTEGRATIONS_EXTERNES.md
```

La PWA actuelle utilise des ressources natives ; l'API est sans framework et SQLite est intégrée au runtime Node. L'évolution vers React/TypeScript, PostgreSQL et workers pourra suivre après rétablissement du registre de paquets et définition de l'hébergement. Les calculs financiers et les adaptateurs tiers devront être isolés. Ne jamais versionner `data/` ni les secrets.
