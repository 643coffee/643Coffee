# Compilation iOS de démonstration — 7 décembre 2026

Compilation ponctuelle sur un runner macos-26 standard du dépôt public, sans compte Apple ni signature de distribution. Le workflow teste le client V0.3 hors ligne et génère deux bundles .app compressés : simulateur Xcode et appareil iOS non signé. Aucun fichier ne peut être installé directement sur un iPhone sans signature et profil autorisé. Aucun secret Apple, aucune commande, notification serveur ou transaction réelle. Rétention de l'artefact : un jour.

Le résultat doit être vérifié dans GitHub Actions. Aucun lancement sur simulateur physique ou virtuel ni test iPhone n'est couvert par la compilation seule. La version n'est ni un IPA signé, ni une version TestFlight, ni une soumission App Store.

Pour tester sur un iPhone : Mac avec Xcode et compte Apple personnel (limitations de la Personal Team, profils de sept jours), ou adhésion Apple Developer Program et distribution TestFlight. L'inscription payante, la signature et la publication exigent une validation distincte. Ne pas déposer de certificat ou secret dans ce dépôt public.

Sources : https://capacitorjs.com/docs/v8/getting-started/environment-setup ; https://developer.apple.com/help/account/basics/about-your-developer-account/ ; https://developer.apple.com/help/account/membership/programs-overview ; https://docs.github.com/en/actions/reference/runners/github-hosted-runners
