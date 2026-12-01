export default {
    id: "BOUTIQUE_WEB",
    title: "Le Site Web Côté Client (E-Commerce)",
    category: "TipTacWebsite",
    iconName: "Globe",
    color: "text-indigo-600",
    articles: [
        {
            id: "vitrine-catalogue-et-fiches-produits",
            title: "1. Navigation au catalogue et fiches articles",
            meta: {
                path: "Boutique publique TipTac (pilotée depuis TipTac Cloud)"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Découvrez le parcours vu par vos acheteurs en ligne : en-tête avec sélecteur de magasin, recherche tolérante aux fautes, Mega Menu illustré et fiches produits synchronisées avec vos stocks."
                },
                {
                    type: "list",
                    items: [
                        { label: "Pastilles de déclinaisons :", text: "Tailles, litrages et couleurs cliquables avec grisement automatique des variantes en rupture." },
                        { label: "Conformité DGCCRF & Cross-Selling :", text: "Affichage légal du prix au kg/L et de l'éco-participation, plus carrousel *Recommandé avec votre commande* (IA ou manuel)." }
                    ]
                }
            ]
        },
        {
            id: "tunnel-achat-livraison-retrait",
            title: "2. Tunnel de commande : Panier, franco et modes de retrait",
            meta: {
                path: "Boutique publique → Tiroir Panier → Choix du retrait"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Le tiroir panier intègre la saisie de **Code Promo** et une **jauge verte de Franco de port** pour encourager le client à compléter son panier, suivie des 4 modes de remise activés sur le Cloud."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Store",
                            title: "Retrait Magasin & Dépôts Partenaires",
                            text: "Choix du jour et du créneau disponible (masquage auto des créneaux complets et fermetures exceptionnelles), ou retrait chez un commerçant partenaire selon vos jours de navette."
                        },
                        {
                            icon: "Truck",
                            title: "Domicile & Points Relais",
                            text: "Tarif calculé en direct selon votre grille (poids/montant) ou sélection sur **carte géographique interactive** pour les points relais nationaux."
                        }
                    ]
                }
            ]
        },
        {
            id: "reglement-fidelite-compte-client",
            title: "3. Paiement en ligne, cagnotte fidélité et espace client",
            meta: {
                path: "Boutique publique → Paiement & Mon Compte"
            },
            blocks: [
                {
                    type: "intro",
                    text: "L'acheteur finalise par **paiement sécurisé en ligne** (Stripe, Apple Pay, Monetico) ou **au retrait** (si autorisé), après acceptation obligatoire des CGV — avec déduction possible de sa cagnotte fidélité en paiement CB en ligne."
                },
                {
                    type: "callout",
                    variant: "tip",
                    title: "Espace client unifié (E-mail ou Connexion Google)",
                    text: "Le client retrouve en un seul endroit son solde de **cagnotte & avoirs**, le suivi et les **factures A4** de ses commandes Web, ainsi que tous ses **tickets de caisse magasin** pour un suivi de garantie sans papier."
                }
            ]
        }
    ]
};
