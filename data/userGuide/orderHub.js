export default {
    id: "ORDER_HUB",
    title: "Commandes Web & Click and Collect",
    category: "TipTacCaisse",
    iconName: "Globe",
    color: "text-indigo-600",
    articles: [
        {
            id: "orderhub-reception-audit-nouvelles",
            title: "1. Réception des commandes Web, audit et acceptation",
            meta: {
                roles: ["Permission Commandes Web"],
                plan: "Forfait COMMERCE ou supérieur",
                path: "Hub / Cockpit Caisse → OrderHub (4 onglets)"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Les commandes transitent sur 4 onglets de gauche à droite : **Nouvelles** (compteur rouge) → **En Prépa** → **Prêtes** → **Départs** (transporteurs), avec badge de remise (*Retrait Magasin, Domicile, Point Relais, Dépôt Partenaire*)."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "AlertTriangle",
                            title: "Audit automatique de conformité",
                            text: "Un encart orange signale toute particularité financière avant ramassage (article à `0 €`, règlement intégral en avoirs/points, codes promo) et indique si la commande est **PAYÉE** en ligne ou en **ATTENTE PAIEMENT**."
                        },
                        {
                            icon: "CheckCircle",
                            title: "Accepter ou Refuser",
                            text: "[BTN: Lancer la préparation] verrouille la commande à votre nom dans *En Prépa*. [BTN: Refuser] demande un motif (ex. article indisponible) et notifie automatiquement le client par e-mail."
                        }
                    ]
                }
            ]
        },
        {
            id: "orderhub-pointage-ramassage-articles",
            title: "2. Ramassage des articles, pointage douchette et manquants",
            meta: {
                path: "OrderHub → Onglet En Prépa"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Prélevez vos articles en rayon avec jauge de progression en direct, pointage manuel (`+`/`-` ou pavé numérique) ou **douchette active en continu** (signal sonore + passage automatique en vert **Vérifié**)."
                },
                {
                    type: "callout",
                    variant: "warning",
                    title: "Validation partielle & recalcul automatique",
                    text: "Si un article est introuvable ou abîmé, laissez sa quantité pointée inférieure puis cliquez sur [BTN: Valider (Incomplet)] : TipTac déclare les manquants en rupture, **recalcule automatiquement le montant à la baisse** et prévient le client par e-mail."
                }
            ]
        },
        {
            id: "orderhub-cloture-stockage-documents",
            title: "3. Emplacement de stockage, BL A4 et ticket de préparation",
            meta: {
                path: "OrderHub → [BTN: Mettre en Stock (Prête)]"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Lors de la mise en stock, saisissez l'emplacement physique du sac (ex. `BAC A2`, `CHAMBRE FROIDE`) : la commande passe en **PRÊTE**, le client est averti par e-mail et l'emplacement s'affiche en très gros pour retrouver le colis en 2 secondes."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "FileText",
                            title: "[BTN: Imprimer A4] (BL)",
                            text: "Bon de livraison pleine page avec coordonnées client, détail articles, instructions de livraison et code-barres de la commande."
                        },
                        {
                            icon: "Printer",
                            title: "[BTN: Imprimer Ticket] (80 mm)",
                            text: "Ticket thermique avec cases à cocher, code-barres de reprise rapide et bandeau contrasté blanc sur noir `STOCKÉ EN : BAC A2`."
                        }
                    ]
                }
            ]
        },
        {
            id: "orderhub-remise-client-encaissement",
            title: "4. Remise au client (Click & Collect) et encaissement",
            meta: {
                roles: ["Permission Encaisser"],
                path: "OrderHub → Onglet Prêtes"
            },
            blocks: [
                {
                    type: "intro",
                    text: "À l'arrivée du client, retrouvez sa commande par nom ou par scan du ticket : l'action s'adapte automatiquement au statut de règlement."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "CheckCircle",
                            badge: "PAYÉ en ligne",
                            title: "Bouton Vert [BTN: Remettre]",
                            text: "Bascule la commande en caisse, solde et scelle instantanément le ticket fiscal dans le CA du jour et passe la commande au statut définitif **LIVRÉE**."
                        },
                        {
                            icon: "Coins",
                            badge: "ATTENTE PAIEMENT",
                            title: "Bouton Orange [BTN: Encaisser]",
                            text: "Importe le panier, le client, les acomptes et frais de port dans le terminal pour percevoir le règlement (TPE, espèces, chèque) puis passe la commande en **LIVRÉE**."
                        }
                    ]
                }
            ]
        },
        {
            id: "orderhub-expeditions-bordereaux-rafale",
            title: "5. Expéditions transporteurs : Mode Rafale et bordereaux",
            meta: {
                path: "OrderHub → [BTN: Départ Transporteur (Mode Rafale)] → Onglet Départs"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Regroupez vos colis par transporteur lors de l'enlèvement chauffeur, éditez le bordereau de remise à faire signer et facturez tout le lot en un clic."
                },
                {
                    type: "steps",
                    items: [
                        {
                            title: "Créer le lot en Mode Rafale",
                            text: "Filtrez par transporteur (*Colissimo*, *Mondial Relay*… — mélange interdit), cochez les colis remis au chauffeur puis cliquez sur [BTN: Générer Bordereau] (`BATCH-1234`)."
                        },
                        {
                            title: "Imprimer le bordereau & [BTN: Expédier & Facturer]",
                            text: "Dans l'onglet **Départs**, imprimez le *Bordereau de Remise* pour signature chauffeur, puis cliquez sur [BTN: Expédier & Facturer] pour encaisser tout le lot, passer en **EXPÉDIÉE** et envoyer les e-mails avec suivi aux clients."
                        }
                    ]
                }
            ]
        }
    ]
};
