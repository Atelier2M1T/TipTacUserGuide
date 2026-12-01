export default {
    id: "LOGISTIQUE_STOCKS",
    title: "Logistique, Inventaires & Démarque",
    category: "TipTacCaisse",
    iconName: "ClipboardList",
    color: "text-sky-600",
    articles: [
        {
            id: "demarque-casse-pertes",
            title: "1. Saisie de démarque, motifs réglementaires et valorisation",
            meta: {
                roles: ["Manager", "Admin", "ou permission Démarque"],
                path: "Cockpit Caisse ou Stocks → [BTN: Saisie Démarque]"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Sortez immédiatement toute marchandise cassée, volée ou périmée avec un motif réglementaire afin de valoriser vos pertes au Prix d'Achat HT pour votre bilan comptable."
                },
                {
                    type: "list",
                    items: [
                        { label: "8 motifs légaux tracés :", text: "[KEY: CASSE MAGASIN], [KEY: LITIGE LIVRAISON], [KEY: VOL], [KEY: PÉRIMÉ / DÉPÉRI], [KEY: USAGE INTERNE], [KEY: ERREUR SAISIE] (neutralisée des pertes financières) et [KEY: AUTRE]." },
                        { label: "Valorisation réelle vs estimée (`≈`) :", text: "Calculée au **PA HT réel**. Si le PA HT est à `0 €`, TipTac déduit la TVA et la marge théorique du rayon depuis le PV TTC (marqué `≈` dans les rapports). Export CSV disponible dans *Audit Démarque*." }
                    ]
                },
                {
                    type: "callout",
                    variant: "warning",
                    title: "Garde-fou anti-stock négatif",
                    text: "Sur un article géré en stock, impossible de déclarer une démarque supérieure au stock disponible. Sur un dossier Maître, TipTac vous demande de pointer la déclinaison exacte concernée."
                }
            ]
        },
        {
            id: "scan-and-go-logistique-douchette",
            title: "2. Scan & Go Logistique : Saisies de masse à la douchette",
            meta: {
                path: "Catalogue / Stocks → [BTN: Scan & Go]"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Transformez votre poste en terminal de scan en rafale sans souris : bippez vos cartons ou vos articles abîmés, ajustez si besoin les quantités puis validez tout le lot en une seule transaction."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Plus",
                            badge: "Mode 1",
                            title: "Entrée en stock Rapide",
                            text: "Idéal pour un arrivage direct ou une production d'atelier : chaque coup de douchette ajoute `+1` à l'article (modifiable au clavier ou via `+`/`-`)."
                        },
                        {
                            icon: "TrendingDown",
                            badge: "Mode 2 • Permission",
                            title: "Déclarer Démarque en lot",
                            text: "Choisissez un motif commun en en-tête (*Casse*, *Périmé*) et bippez tout un chariot d'articles abîmés avant de cliquer sur [BTN: Valider le lot]."
                        }
                    ]
                }
            ]
        },
        {
            id: "inventaires-physiques-comptages-tournants",
            title: "3. Inventaires physiques, bilans annuels et détection des manquants",
            meta: {
                path: "Back-Office → Stocks & Inventaires → [BTN: Nouvelle Session]"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Réalisez des **Inventaires Partiels (tournants)** par zone ou un **Bilan Annuel** complet, mesurez vos écarts en direct (**Théorique HT**, **Physique HT**, **Démarque/Surplus HT**) et figez vos stocks pour les commissaires aux comptes."
                },
                {
                    type: "steps",
                    items: [
                        {
                            title: "Compter rapidement en rayon",
                            text: "Scan continu à la douchette (`+1`), **multiplicateur clavier** avant scan (ex. tapez [KEY: 10*] ou [KEY: 10X] puis bippez = `+10` unités), ou recherche textuelle manuelle."
                        },
                        {
                            title: "Détecter les manquants non scannés",
                            text: "Cliquez sur [BTN: Détecter Manquants] (en précisant le rayon en mode Partiel) pour passer automatiquement à `0` tous les articles disparus non bipés."
                        },
                        {
                            title: "Clôturer, figer et exporter",
                            text: "[BTN: Clôturer et Figer] met à jour tous les stocks, consigne les écarts (`Validation Inventaire #ID`), verrouille la session et permet l'export CSV complet."
                        }
                    ]
                }
            ]
        },
        {
            id: "consolidation-inventaires-tablettes",
            title: "4. Consolidation multi-zones et importation des tablettes mobiles",
            meta: {
                plan: "Tablettes mobiles dès le forfait COMMERCE",
                path: "Inventaires → [BTN: Réceptionner Tablettes] • [BTN: Générer la synthèse locale]"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Rapatriez les lots comptés sur smartphones/tablettes ([LINK: TIPTAC_COMPANION#companion-inventaire-zones | TipTac Companion]) et fusionnez plusieurs sessions de zones en un bilan annuel consolidé."
                },
                {
                    type: "list",
                    items: [
                        { label: "Rapatriement mobile :", text: "[BTN: Réceptionner Tablettes] télécharge les lots Cloud validés (`Mobile — Zone / Équipier / État`)." },
                        { label: "Consolidation multi-zones :", text: "Cochez plusieurs sessions clôturées puis cliquez sur [BTN: Générer la synthèse locale] : si un produit a été compté dans deux zones (ex. 5 en allée + 20 en réserve), TipTac additionne `25` face au théorique global et édite l'[BTN: Exporter CSV Comptable]." }
                    ]
                }
            ]
        },
        {
            id: "inventaire-bascule-stocks-orphelins",
            title: "5. Inventaire de bascule et régularisation des stocks orphelins",
            meta: {
                path: "Catalogue → Bandeau orange → [BTN: Régulariser]"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Lorsqu'un article simple possédant du stock est transformé en Dossier Parent (localement ou depuis le Siège Cloud), son ancien stock devient « orphelin » : l'assistant de bascule vous guide pour le ventiler sur chaque déclinaison."
                },
                {
                    type: "paragraph",
                    text: "Saisissez le stock physique réel sur chacune des nouvelles variantes (S, M, L…) puis cliquez sur [BTN: Terminer] : TipTac purge définitivement le stock orphelin du parent, crédite les variantes et trace l'opération sous le motif [KEY: RESTRUCTURATION]."
                }
            ]
        },
        {
            id: "sorties-b2b-externes-bl-a4",
            title: "6. Sorties B2B & Externes, cessions et Bon de Livraison A4",
            meta: {
                path: "Back-Office → Stocks & Logistique → Sorties B2B & Externes"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Sortez proprement les marchandises hors caisse : **Cession interne** (prêt, démonstration — valorisée au PA HT) ou **Bon de livraison à facturer (`BL_A_FACTURER`)** rattaché à un client Pro (avec masquage strict de vos PA HT sur le BL A4)."
                },
                {
                    type: "list",
                    items: [
                        { label: "Composition souple :", text: "Scan douchette, **quantités décimales**, articles non gérés / lignes libres, bouclier anti-dépassement de stock et contrôle du plafond d'encours B2B. Bouton [BTN: Colis Tablettes] pour rapatrier les sorties mobiles." },
                        { label: "Cycle & annulation :", text: "Numéro `B2B-YYYYMMDD-XXXX`, édition [BTN: Imprimer A4], annulation possible (avec retour en stock tracé) tant que le BL n'est pas facturé. Voir [LINK: FACTURATION_B2B#b2b-bl-externes-facturables | Facturation des BL]." }
                    ]
                }
            ]
        },
        {
            id: "transferts-reseau-multi-magasins",
            title: "7. Transferts réseau inter-magasins, pointage et litiges",
            meta: {
                plan: "Réseau multi-magasins (Forfait NETWORK+)",
                path: "Back-Office → Stocks & Logistique → Transferts Réseau"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Faites circuler vos stocks entre magasins du réseau avec suivi **EN TRANSIT → LIVRÉ** et gestion comptable propre des manquants."
                },
                {
                    type: "steps",
                    items: [
                        {
                            title: "Expédier un colis ([BTN: Nouveau Colis])",
                            text: "Choisissez le magasin destinataire, scannez les articles puis cliquez sur [BTN: Sceller et Expédier] : le stock local est décrémenté, la référence `TR-YYYYMMDD-XXXX` est créée et le site destinataire est notifié."
                        },
                        {
                            title: "Réceptionner & pointer ([BTN: Inspecter & Pointer])",
                            text: "Pointez chaque quantité reçue face à l'attendu. En cas de manquant (ex. 8 reçus sur 10), seules les 8 pièces réelles entrent en stock et les 2 manquantes sont consignées sous [KEY: LITIGE_TRANSFERT] sans fausser votre inventaire."
                        }
                    ]
                }
            ]
        },
        {
            id: "audit-mouvements-event-sourcing",
            title: "8. Registre des mouvements de stock (Event Sourcing)",
            meta: {
                path: "Back-Office → Stocks & Logistique → Registre Mouvements"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Chaque variation de stock physique est consignée dans un grand livre inaltérable, horodaté à la seconde, valorisé en HT et signé par l'opérateur."
                },
                {
                    type: "list",
                    items: [
                        { label: "Les 8 flux filtrables :", text: "[KEY: VENTE] (bleu), [KEY: RETOUR] (vert), [KEY: RECEPTION] (violet), [KEY: DEMARQUE] (rouge), [KEY: INVENTAIRE] (gris), [KEY: EXPEDITION] (orange), [KEY: SORTIE_B2B] (cyan) et [KEY: MANUEL] (jaune)." },
                        { label: "Recherche & Export CSV :", text: "Filtrez par période, article ou n° de document (ticket, commande, BL) et cliquez sur [BTN: Exporter CSV] pour vos audits." }
                    ]
                }
            ]
        },
        {
            id: "fluidite-vente-anomalies-stock",
            title: "9. Fluidité d'encaissement et traçabilité des ventes sans stock",
            meta: {
                path: "Terminal Caisse → Suivi à froid dans [LINK: RAPPORTS_EXPORTS#anomalies-inventaire-stocks-negatifs | Anomalies d'Inventaire]"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Pour ne jamais bloquer la file d'attente quand un client tient un produit en main, un signal sonore discret prévient d'un stock à zéro/négatif tout en laissant conclure la vente."
                },
                {
                    type: "paragraph",
                    text: "L'écart est instantanément journalisé et remonte dans [LINK: RAPPORTS_EXPORTS#anomalies-inventaire-stocks-negatifs | Anomalies d'Inventaire] afin que le responsable puisse vérifier et régulariser le stock à froid, sans pression au comptoir."
                }
            ]
        }
    ]
};
