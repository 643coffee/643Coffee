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
