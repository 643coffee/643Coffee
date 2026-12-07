# Compilation distante de l'APK — procédure non activée

Le 7 décembre 2026, 17/17 tests Node.js ont réussi dans un environnement local Node 22.16.0. Les sept fichiers source/test utilisés ont des SHA Git identiques à ceux de la branche mobile-app au commit cda8f0218bd0b8064f58eefe9be862554060e220. Ce contrôle ne teste ni le SDK, ni le WebView natif, ni les plugins sur smartphone.

## Blocage
Le SDK Android n'est pas installé localement et le registre npm est inaccessible (EAI_AGAIN). Aucun APK n'a été généré. La compilation GitHub Actions sur runner standard Linux x64 est une option gratuite pour ce dépôt public, sous réserve de disponibilité des Actions et de leurs règles de stockage.

## Activation uniquement après accord
Le fichier android-demo.workflow.yml est volontairement hors de .github/workflows : aucun workflow actif, aucune exécution automatique, aucun APK partagé. Après accord pour compiler sur le dépôt public et rendre le binaire de démonstration temporairement téléchargeable par les lecteurs GitHub, copier le modèle dans .github/workflows/643-android-demo.yml sur la branche mobile-app uniquement. Le push du fichier lui-même déclenche la compilation ; aucun calendrier et aucun déclenchement sur les autres changements de code. Ne pas fusionner dans main.

Le job utilise les permissions GitHub en lecture seule, aucun secret de production, Node 22, JDK 21, SDK 36. Il installe les dépendances, lance les tests et construit l'APK debug hors ligne. Il doit produire uniquement l'APK de démo et son empreinte SHA-256, avec une rétention d'un jour. Si le lockfile n'existe pas, le premier build n'est pas totalement reproductible : récupérer puis valider le lockfile pour les futurs builds. Ne jamais utiliser un fichier debug pour la distribution sur les stores.

Vérifier après exécution : statut du job, test et build réussis, existence de l'APK et SHA-256. Tester ensuite sur un appareil Android. Le fichier n'est pas un AAB ni une application iOS. Aucune commande réelle, aucune notification serveur, aucune fidélité réelle.

## Références officielles
- https://docs.github.com/en/actions/concepts/billing-and-usage
- https://docs.github.com/en/actions/how-tos/manage-workflow-runs/download-workflow-artifacts
- https://capacitorjs.com/docs/v8/getting-started/environment-setup
- https://capacitorjs.com/docs/v8/android/setting-target-sdk
