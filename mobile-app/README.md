# Contrôle de compilation — 7 décembre 2026

17/17 tests Node.js réussis sur les fichiers vérifiés par SHA Git du commit cda8f0218bd0b8064f58eefe9be862554060e220. Compilation native toujours non exécutée. Le modèle GitHub Actions et sa procédure sont dans docs/compilation-distante.md ; ils sont inactifs et attendent une autorisation explicite de compiler et partager temporairement l'APK de démonstration sur le dépôt public.

---

# V0.3 — fidélité de démonstration et préparation Android

Carte de fidélité fictive, 10 tampons par récompense fictive, attribution au statut prêt, prévention des doublons et remise à zéro locale. 13 assertions sur le modèle de fidélité ont réussi dans le moteur JavaScript ; suite Node ajoutée, non exécutée ici. Pas de fidélité réelle.

Compilation locale manuelle : Node 22+, Android Studio 2025.2.1+, SDK Android configuré. Depuis mobile-app : npm install, npm run assets:prepare, npm run android:debug. Ce script lance les tests, construit le client hors ligne, initialise/synchronise Capacitor et demande un APK debug. Non exécuté jusqu'au bout : SDK absent et accès npm indisponible dans l'environnement de travail. Aucun APK produit. La préparation du logo ne remplace pas la génération des icônes/splash natives. Aucun workflow automatisé, déploiement ou dépense.

Voir docs/recette.md pour les exigences d'intégration sécurisée de Supabase, SumUp, push et fidélité. Sources : https://capacitorjs.com/docs/v8/getting-started/environment-setup ; https://capacitorjs.com/docs/v8/guides/splash-screens-and-icons ; https://www.npmjs.com/package/@capacitor/local-notifications

---

# V0.2 — client de démonstration autonome

Prototype recommandé : catalogue SEED public, logo, favoris locaux, panier et suivi fictifs. Aucun code admin, identifiant serveur ou appel réseau de commande dans le client V0.2. Le catalogue est indicatif, non actualisé ; les options, horaires et capacités ne sont pas simulés. La fidélité réelle reste à définir.

Depuis mobile-app :
```sh
npm install
npm test
npm run build:client
npx cap add android
npx cap sync android
npx cap open android
```
Si android existe, omettre cap add. Sur macOS/Xcode, remplacer android par ios. Le bouton de notification locale nécessite une permission et un appareil compilé ; il n'est pas un push serveur. Le contrôleur de retour SumUp Browser + App est préparé séparément, non importé dans le bundle de démo. Exige backend de recette, statut serveur, essais retour/annulation. 18 assertions JS exécutées sur données source et doubles de test. Test URL et suite Node fournis mais non exécutés dans cet environnement (objet URL indisponible dans le moteur de contrôle) ; aucun build natif ni test physique. Aucun déploiement.

Sources : https://capacitorjs.com/docs/v8/apis/browser ; https://capacitorjs.com/docs/v8/apis/app ; https://capacitorjs.com/docs/v8/apis/local-notifications

---

# 643 Coffee & Co — prototype mobile (7 décembre 2026)

**Non publiable en l'état.** Base technique Capacitor 8. Branche mobile-app, isolée de main. Identifiant provisoire. Ne pas utiliser pour des commandes, paiements ou données réelles.

## Préparation locale sur Windows
Installer Git, Node.js 22+ compatible avec Capacitor et Android Studio. Depuis le dossier parent du dépôt :

```powershell
git clone --branch mobile-app https://github.com/643coffee/643Coffee.git 643Coffee-mobile
git clone --branch main https://github.com/643coffee/643Coffee.git 643Coffee-source
cd 643Coffee-mobile/mobile-app
npm install
npm test
npm run prepare:demo -- ../../643Coffee-source
npm run bundle
npx cap add android
npx cap sync android
npx cap open android
```

Le script copie une liste explicite des fichiers publics, refuse un code source incompatible et force demo=true et isAdmin=false dans la copie locale. Il n'écrit pas dans le dépôt source. La politique de sécurité ajoutée à l'écran de commande bloque les connexions réseau et les soumissions de formulaires ; la redirection SumUp est désactivée. Le bouton de partage natif est un premier ajout. Les notifications administrateur ne sont pas incluses. Les liens externes éventuels restent à auditer avant publication. Le code administratif historique est toujours présent dans le HTML copié : ne pas considérer la désactivation de l'interface comme une mesure d'autorisation serveur. Les icônes natives ne sont pas encore générées.

Sur macOS avec Xcode, après les étapes npm : npx cap add ios, npx cap sync ios, npx cap open ios. Ne pas signer ni publier ce prototype avec un identifiant final.

## Conditions avant une version client réelle
- Séparer code client et administration ; conserver le site actuel.
- Supabase : environnement de recette isolé, sans données clients ; audit RPC, tarifs, créneaux, RLS, CORS et permissions. Aucun secret privilégié embarqué.
- SumUp : navigateur natif, retour, vérification serveur, annulation et prévention des doublons. Aucun paiement réel sans validation.
- Notifications clients : consentement, APNs/FCM, association autorisée appareil-commande, révocation, envoi serveur sans coordonnées personnelles ; conserver le canal Web Push de gestion.
- Valeur mobile : partage natif, suivi, notifications, puis favoris ou fidélité si validés. Apple 4.2 exige plus qu'un site emballé.
- Confidentialité : vérifier fournisseurs, transferts, durées de conservation, App Privacy et Data Safety, stockage des jetons et suppression.
- Tests : liens externes, hors ligne, safe areas, navigation arrière, clavier, accessibilité, arrêt/reprise, ouverture/fermeture ; appareils réels et recette uniquement.
- Comptes développeurs, identifiants définitifs, signature, visuels stores et validation avant toute dépense ou publication.

## Limites
Quatre tests unitaires du kit initial sur fixture ont réussi ; installation npm, compilation native et essais physiques non exécutés. Ce kit n'est pas un APK, AAB ni IPA. Aucune acceptation store garantie.

## Sources
- https://capacitorjs.com/docs/v8/getting-started
- https://capacitorjs.com/docs/v8/getting-started/environment-setup
- https://capacitorjs.com/docs/v8/apis/browser
- https://developer.apple.com/app-store/review/guidelines/fr/
