# Guide d'administration

Ce socle ne comprend pas de rôle ni console d'administration ; aucune route admin ne permet d'inspecter les comptes privés. L'administration locale se limite au processus Node et à la sauvegarde du fichier SQLite.

Avant d'ajouter des outils d'administration : rôle à privilège minimal, journalisation des accès, séparation des données sensibles, accès support contrôlé, MFA, procédures d'incident et approbation métier. Ne modifiez pas directement la base pendant que le service fonctionne. Aucun compte opérateur par défaut ni mot de passe universel n'est créé.
