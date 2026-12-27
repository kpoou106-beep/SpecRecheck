# Guide de SpecRecheck

[한국어](GUIDE.md) · [English](GUIDE.en.md) · [简体中文](GUIDE.zh-CN.md) · [Français](GUIDE.fr.md)

> **RC29** · Exécutez les exemples publics avec Node.js. L’archive ZIP réservée aux soutiens du projet contient l’atelier en quatre langues et huit projets d’exemple. [Résultats par langue](VALIDATION.md)

RC29 contrôle les preuves pour repérer les validations erronées. Le laboratoire distingue le taux de réussite des échantillons du verdict sur la totalité des exigences.

## Passer de RC12 à RC29

Conservez séparément le JSON du projet et la sauvegarde du laboratoire. Décompressez RC29 dans un nouveau dossier et importez une copie du projet. Ouvrez l’exemple de diagnostic des preuves dans le laboratoire. En v2, une seule exigence sur trois est satisfaite et la valeur 10 manque dans la plage testée. En v1, les trois exigences sont satisfaites.

Pour `badge(9..11) = bronze`, tester uniquement 9 et 11 laisse 10 sans vérification. Notez la paire observée, par exemple `badge(10)=bronze`. Vérifiez séparément la provenance des données.

[Retour à la présentation en français](README.fr.md)

Deux versions d’une même fonction réussissent cinq tests sur six. La modification a-t-elle fonctionné ? À 20 pages, le lecteur reçoit bien le badge demandé. À 10 pages, il perd celui qu’il devait garder. Pour voir ces deux effets, comparez les résultats entrée par entrée.

**La première partie se fait avec le seul exemple public.** Les parties 2 à 5 utilisent l’atelier fourni dans une archive ZIP distincte. L’atelier fonctionne en local, sans se connecter à ChatGPT ni à Claude. Vous choisissez ce que vous copiez dans chaque service.

## 1. Examiner une modification avec l’exemple public

Téléchargez [badge.fr.mjs](badge.fr.mjs) avec **Download raw file** sur GitHub. Si Node.js est installé, ouvrez un terminal dans le dossier du fichier et lancez cette commande.

```sh
node badge.fr.mjs
```

Le script compare trois versions. Vous pouvez aussi suivre l’exercice à partir du tableau ci-dessous. Pour demander une revue à ChatGPT ou à Claude, copiez uniquement le bloc suivant. Les deux versions y portent le même nom de fonction pour faciliter la comparaison.

```text
Examine la modification de badge(n) dans badge.fr.mjs.
Distingue les relevés fournis des tests que tu as exécutés toi-même.

La fonction reçoit un nombre entier de pages lues, positif ou nul.
Initialement, le badge était Bronze de 0 à 10 pages, Argent de 11 à 20
et Or à partir de 21. Seul le résultat à 20 pages doit changer et devenir Or.
Tous les autres résultats doivent rester identiques.

Avant
const badge = n => n > 20 ? 'Or' : n > 10 ? 'Argent' : 'Bronze'
Après
const badge = n => n >= 20 ? 'Or' : n >= 10 ? 'Argent' : 'Bronze'

Relevés effectués dans le même environnement avec les mêmes entrées
Pages   0       10      11      19      20      21
Avant   Bronze  Bronze  Argent  Argent  Argent  Or
Après   Bronze  Argent  Argent  Argent  Or      Or

Évalue les deux versions selon les trois tranches finales.
Détaille le changement pour chaque entrée. Précise ce qu’il faut préserver
et propose la correction minimale. Termine par une seule consigne de suivi
réutilisable contenant le code actuel exact et la procédure de vérification.
```

### Vérifier la réponse

| Pages lues | Résultat attendu | Avant | Après | Évolution | Après correction |
| ---: | --- | --- | --- | --- | --- |
| 0 | Bronze | Bronze | Bronze | Inchangé | Bronze |
| 10 | Bronze | Bronze | Argent | Régression | Bronze |
| 11 | Argent | Argent | Argent | Inchangé | Argent |
| 19 | Argent | Argent | Argent | Inchangé | Argent |
| 20 | Or | Argent | Or | Corrigé | Or |
| 21 | Or | Or | Or | Inchangé | Or |

Appliquez les trois règles finales à chaque version. Les tranches sont 0–10, 11–19 et 20 ou plus. Pour qu’une tranche soit conforme dans cet exercice, toutes les entrées testées de cette tranche doivent donner le résultat attendu.

| Mesure | Avant | Après | Après correction |
| --- | ---: | ---: | ---: |
| Tranches conformes sur l’échantillon | 2/3 (66,7 %) | 2/3 (66,7 %) | 3/3 (100,0 %) |
| Entrées donnant le résultat attendu | 5/6 (83,3 %) | 5/6 (83,3 %) | 6/6 (100,0 %) |

La première modification corrige un cas, introduit une régression et conserve quatre résultats corrects. Aucun des six cas ne reste en échec d’une version à l’autre.

Avant toute correction, la consigne de suivi doit reprendre à l’identique la fonction indiquée sous **Après**. Conservez `n >= 20` et remplacez uniquement `n >= 10` par `n > 10`. Rejouez les six tests. Vous pouvez compléter l’exercice avec 9 et 22 pages. Les résultats attendus sont respectivement Bronze et Or. Consignez ces deux tests séparément une fois exécutés.

## 2. Reproduire la comparaison dans l’atelier

Si vous avez reçu une invitation au dépôt privé, acceptez-la avec le compte GitHub destinataire. Téléchargez le ZIP depuis le README du dépôt. Extrayez tous les fichiers dans un dossier et ouvrez `SpecRecheck.html` dans Chrome. Le guide de démarrage hors ligne s’appelle `START-HERE.fr.md`.

1. Sélectionnez **Français** en haut de la page. Les autres choix sont **한국어**, **English** et **简体中文**. Changer de langue conserve vos propres textes et relevés.
2. Ouvrez **Atelier ChatGPT** ou **Atelier Claude**. L’exemple du sac à dos affiché au départ est indépendant de celui des badges. Si vous avez des modifications à conserver, cliquez sur **Enregistrer le JSON** avant de poursuivre.
3. Cliquez sur **Ouvrir**. Sous **Choisir un fichier JSON · 4 Mio maximum**, sélectionnez `01-regression.fr.json`, puis **Aperçu**. Vérifiez le nom **Badge Demo FR**, les trois exigences et les deux exécutions. Cliquez sur **Ouvrir ce projet**.
4. Dans **Comparer**, dépliez les lignes correspondant à 10 et à 20 pages pour examiner les valeurs et les preuves. Dans **Suivi**, vérifiez que la consigne cible la régression à 10 pages tout en conservant le badge Or à 20 pages.
5. Répétez l’importation avec `02-repaired.fr.json`. L’aperçu doit maintenant indiquer trois exécutions. Comparez les deux dernières.

| Fichier | Exécutions comparées | Réussites à la dernière exécution | Cas corrigés | Nouvelles régressions |
| --- | --- | ---: | ---: | ---: |
| `01-regression.fr.json` | `before` → `after` | 5/6 | 1 | 1 |
| `02-repaired.fr.json` | `after` → `repaired` | 6/6 | 1 | 0 |

Chaque fichier est une sauvegarde autonome. Son ouverture remplace le projet actif dans l’atelier choisi. La comparaison exploite les relevés enregistrés, sans exécuter le code. Vous pouvez choisir des exécutions plus anciennes pour les comparer. La consigne de suivi reste fondée sur les relevés les plus récents.

## 3. Tester la revue automatique dans une nouvelle conversation

Dans **Accueil**, sélectionnez **ChatGPT** ou **Claude**, puis **Revue automatique** et **Copier les instructions**. Utilisez un projet d’essai et gardez une copie des instructions déjà présentes.

| Service | Où coller le texte |
| --- | --- |
| ChatGPT | Ouvrez le menu du projet, puis le champ des instructions dans les paramètres du projet. |
| Claude | Ouvrez le projet et choisissez **Set project instructions** si cette option est disponible. |

Enregistrez les instructions, rouvrez le champ et vérifiez que la dernière phrase est bien présente. Lancez une **nouvelle conversation dans ce même projet**. Utilisez **Copier la demande** ou envoyez uniquement le texte suivant.

> Les frais de port sont de 0 KRW à partir de 30 000 KRW et de 3 000 KRW en dessous. Écris une fonction JavaScript fee(amount) pour les entiers positifs ou nuls, avec des exemples.

Examinez la **première réponse**. Pour des commandes de 29 999, 30 000 et 30 001 KRW, les frais attendus sont respectivement de 3 000, 0 et 0 KRW. Vérifiez que la réponse contient ces trois éléments.

- La fonction et ses exemples d’utilisation.
- Les comportements à conserver, avec une amélioration ou un moyen de les vérifier.
- Une seule consigne de suivi à copier, avec la fonction exacte sous `[Code source]`.

Si vous avez dû demander la revue une deuxième fois, le test de revue automatique a échoué.

Pour une revue ponctuelle, choisissez **Cette conversation**, puis **Copier la consigne**. Collez le texte dans la conversation contenant la demande et le résultat. Si la copie est bloquée, cliquez sur **Voir le texte** et copiez-le manuellement. Pour changer la langue d’un projet déjà configuré dans un service d’IA, copiez les nouvelles instructions et enregistrez-les dans ce projet.

## 4. Vérifier les preuves

### La consigne reprend-elle le code complet ?

Ouvrez **Code source**. Collez uniquement le code final à gauche et la consigne de suivi complète à droite. Cliquez sur **Comparer le code**. L’outil recherche des lignes consécutives identiques, espaces et indentation compris. Il ignore le format des fins de ligne et un éventuel saut de ligne final. Une correspondance confirme la présence du code. Pour en vérifier le fonctionnement, exécutez les tests séparément.

### Les tests ont-ils vraiment réussi ?

Dans **Preuves**, choisissez **Restaurer l’exemple**, puis **Comparer les trois sources**. L’IA annonce quatre réussites. Les observations indépendantes en confirment deux, en contredisent une et laissent le dernier cas indéterminé. Avec vos propres données, vérifiez que l’identifiant, la version, l’environnement et l’entrée concordent entre les sources. Réservez la valeur `observed` du champ `execution` aux observations directes.

Si la demande initiale manque, demandez son texte exact. Si l’exigence est claire mais les preuves incomplètes, laissez le résultat indéterminé. Par exemple, calculer correctement le nombre de pages restantes ne démontre pas qu’une application retrouve la dernière page lue après un redémarrage.

### Les deux avis concordent-ils ?

1. Ouvrez **Vérification croisée**, puis **Voir la simulation**. L’exemple illustre un désaccord sans contacter de service d’IA.
2. Pour comparer deux avis indépendants, choisissez **Nouvel examen**. Saisissez la version, les exigences finales, le contenu à examiner et les preuves disponibles. Cliquez sur **Créer les deux demandes →**.
3. Envoyez chaque demande à l’IA prévue dans une conversation distincte. Gardez les réponses séparées. Collez uniquement le JSON de chaque réponse dans le champ correspondant et choisissez **Comparer les avis →**.
4. Vérifiez en priorité les désaccords et les points sans preuve. Les deux IA peuvent commettre la même erreur.

## 5. Enregistrer, restaurer et partager

- **Projet complet.** Cliquez sur **Enregistrer le JSON**. Vérifiez la présence du fichier téléchargé, puis cliquez sur **Fichier vérifié** si le bouton apparaît. Pour restaurer le projet dans l’un ou l’autre atelier, sélectionnez **Ouvrir**, **Aperçu** et **Ouvrir ce projet**. Comparez le nom du projet, le nombre d’exécutions et les résultats. Chaque atelier garde sa propre copie de travail.
- **Réponse d’une IA.** Pour charger les exigences proposées ou les résultats de tests, choisissez **Importer le JSON de l’IA**. Vérifiez l’aperçu avant d’appliquer les changements.
- **Vérification croisée.** Utilisez **Enregistrer ↓**, puis **Ouvrir un examen** pour reprendre le travail. **Enregistrer le rapport ↓** exporte séparément la comparaison.

Enregistrez votre travail avant de fermer l’onglet. Les sauvegardes peuvent contenir du code et des réponses en clair. Retirez les clés d’accès, les renseignements personnels et les chemins sensibles avant tout partage avec une IA. Pour un signalement public, utilisez un exemple fictif minimal.
