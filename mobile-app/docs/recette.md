# Recette future : intégration sécurisée (non exécutée)

Aucun projet Supabase créé, aucune migration appliquée, aucune notification ni transaction réelle.

## Environnement
- Utiliser un projet de recette isolé, sans données personnelles de production, si un emplacement gratuit est disponible et approuvé. Ne pas changer le projet actuel.
- Fournir uniquement URL et clé publique de recette ; jamais service_role, clés SumUp privées ou identifiants APNs/FCM dans le client.
- Répliquer les contrats publics nécessaires, contrôler autorisations, RLS, validation serveur des tarifs/options/créneaux et prévention des doublons.

## Paiement
- Autoriser uniquement un checkout retourné par le serveur de recette, vérifier l'URL, ouvrir Browser et consulter le statut au retour (appStateChange/browserFinished).
- L'identifiant de paiement doit être opaque et limité ; ne jamais déduire un paiement d'une redirection. Reprise, annulation et remboursement vérifiés côté serveur.
- Cas de recette : annulation, retour sans paiement, double clic, réseau coupé, paiement réussi, statut retardé.

## Notifications
- APNs/FCM et consentement explicite ; enregistrer un jeton de notification uniquement après association vérifiée à une commande.
- Désinscription, invalidation des jetons, expiration et protection RLS. Message générique, pas de nom ni téléphone. Un seul envoi par transition confirmée.
- Garder le canal Web Push administrateur indépendant.

## Fidélité
Règle provisoire de démonstration : 10 tampons, une récompense fictive. Les règles commerciales (produits, montant, expiration, conditions) sont à valider avant activation.
- En réel : compte ou identifiant client sécurisé ; journal immuable de crédits/débits côté serveur, contrainte unique par commande/événement éligible, attribution après paiement et retrait confirmés, correction des remboursements, échange transactionnel non rejouable, accès limité au titulaire et au personnel autorisé.
- Aucun tampon de démo importable en production, aucun point calculé par le client accepté comme preuve.
