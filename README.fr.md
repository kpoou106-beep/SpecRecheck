# SpecRecheck

[한국어](README.md) · [English](README.en.md) · [简体中文](README.zh-CN.md) · [Français](README.fr.md)

> **RC29** · Exécutez les exemples publics avec Node.js. L’archive ZIP réservée aux soutiens du projet contient l’atelier en quatre langues et huit projets d’exemple. [Résultats par langue](VALIDATION.md)

RC29 contrôle les preuves pour repérer les validations erronées. Le laboratoire distingue le taux de réussite des échantillons du verdict sur la totalité des exigences.

**Cinq tests réussis sur six, avant comme après. Quel test a changé de résultat ?**

SpecRecheck aide à vérifier le code produit par une IA à partir de la demande initiale et des modifications que vous avez validées. La revue indique les comportements à préserver, les points à vérifier et la consigne à donner à l’IA pour la suite.

[Suivre le guide en français](GUIDE.fr.md) · [Voir le code de l’exemple](badge.fr.mjs)

## Repérer une régression en six tests

Une application de lecture attribue le badge Bronze de 0 à 10 pages lues, Argent de 11 à 20 et Or à partir de 21. Vous demandez **une seule modification**. À 20 pages exactement, le lecteur doit désormais obtenir le badge Or.

Téléchargez [badge.fr.mjs](badge.fr.mjs) avec **Download raw file** sur GitHub. Depuis le dossier du fichier, exécutez la commande suivante avec Node.js. Le script fonctionne hors ligne, sans dépendance supplémentaire ni compte d’IA.

```sh
node badge.fr.mjs
```

| Cas vérifié | Avant | Après la modification | Après la correction |
| --- | --- | --- | --- |
| 10 pages | Bronze | **Argent · régression** | Bronze |
| 20 pages | Argent | **Or · correction attendue** | Or |
| Tranches où tous les tests réussissent | 2/3 | 2/3 | 3/3 |
| Résultats conformes aux règles finales | 5/6 | 5/6 | 6/6 |

Le passage au badge Or à 20 pages fonctionne. À 10 pages, le lecteur reçoit désormais le badge Argent une page trop tôt. Pour rétablir le badge Bronze, conservez `n >= 20` et remplacez uniquement `n >= 10` par `n > 10`. Les quatre autres résultats restent identiques. Ces six tests couvrent les valeurs choisies, sans garantir le résultat pour tous les entiers.

## Licence des exemples publics

La [licence MIT](LICENSES/MIT.txt) s’applique uniquement aux quatre fichiers d’exemple ci-dessous. Conservez les mentions de droit d’auteur et d’autorisation dans toute copie ou partie substantielle du code. Les fichiers README, les guides, les résultats de vérification, l’atelier privé réservé aux soutiens du projet et son archive ZIP sont exclus du champ de cette licence.

[badge.mjs](badge.mjs) · [badge.en.mjs](badge.en.mjs) · [badge.zh-CN.mjs](badge.zh-CN.mjs) · [badge.fr.mjs](badge.fr.mjs)

## Passer l’atelier en français

Dans SpecRecheck RC29, sélectionnez **Français** en haut de la page. L’interface, les instructions pour ChatGPT et Claude et les consignes de suivi passent en français. Vos propres données, le code et les réponses déjà enregistrées restent dans leur langue d’origine. Les autres langues disponibles sont **한국어**, **English** et **简体中文**.

## Accéder à l’atelier hors ligne

L’exemple et le guide sont accessibles à tous dans ce dépôt. Lorsque le parrainage est disponible, le palier **SpecRecheck 작업실 à 3 $ US par mois** donne aux comptes GitHub personnels une invitation en lecture seule au dépôt privé. Les comptes d’organisation ne peuvent pas recevoir cette invitation.

L’archive de RC29 comprend l’atelier HTML, les instructions pour ChatGPT et Claude, quatre guides de démarrage et deux exemples JSON par langue. Le parrainage donne accès aux mises à jour publiées pendant sa durée. Les comptes et abonnements aux services d’IA ainsi que l’assistance individuelle ne sont pas inclus.

1. Acceptez l’invitation avec le compte personnel utilisé pour le parrainage. Téléchargez le ZIP depuis le README du dépôt privé, extrayez-le et ouvrez `SpecRecheck.html` dans Chrome.
2. Sélectionnez **Français**, puis **Atelier ChatGPT** ou **Atelier Claude**. Cliquez sur **Ouvrir**, choisissez `01-regression.fr.json`, puis **Aperçu** et **Ouvrir ce projet**. Comparez les résultats pour 10 et 20 pages.
3. Utilisez **Enregistrer le JSON** pour conserver vos modifications avant de changer de projet. Ouvrez ensuite `02-repaired.fr.json` de la même manière. La dernière comparaison doit afficher six réussites et aucune nouvelle régression.

L’atelier fonctionne sur votre appareil, sans serveur ni clé d’API. Vous décidez des données à transmettre à chaque IA. Deux réponses identiques ne prouvent pas qu’un test a été exécuté.

Pour [signaler un problème](https://github.com/kpoou106-beep/SpecRecheck/issues), donnez un exemple fictif, le résultat attendu, le résultat observé et votre environnement. Évitez de publier des identifiants, du code privé, des liens de conversation, des données de paiement ou des sauvegardes.

SpecRecheck est un outil indépendant, sans affiliation avec OpenAI ou Anthropic.
