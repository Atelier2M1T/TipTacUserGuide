export default {
    id: "TIPTAC_COMPANION",
    title: "Application Mobile TipTac Companion",
    category: "TipTacCompanion",
    iconName: "Smartphone",
    color: "text-sky-500",
    articles: [
        {
            id: "companion-appairage-connexion-pin",
            title: "1. Appairage du terminal, sélection d'équipe et code PIN",
            meta: {
                plan: "Forfait CONNECT+ (modules avancés selon Commerce / Network)",
                path: "Smartphone / Tablette iOS & Android → TipTac Companion"
            },
            blocks: [
                {
                    type: "intro",
                    text: "TipTac Companion déporte la consultation catalogue, le studio photo, le picking Click & Collect, les réceptions, les inventaires et les démarques directement dans vos rayons."
                },
                {
                    type: "steps",
                    items: [
                        {
                            title: "Appairage initial au magasin",
                            text: "Connectez-vous une seule fois avec votre **E-mail Administrateur** et **Mot de passe TipTac Cloud**, puis choisissez le magasin rattaché. *(Appui long 3 s sur le nom du magasin en haut d'accueil pour désappairer.)*"
                        },
                        {
                            title: "Sélection du collaborateur & PIN (4 à 8 chiffres)",
                            text: "Touchez votre carte (liste synchronisée en direct avec la caisse) et saisissez votre PIN : validation immédiate au dernier chiffre. Touchez le cadenas rouge [ICON: Lock | 13 | text-red-500] en fin d'opération pour verrouiller."
                        },
                        {
                            title: "Navigation rapide par glissement (Swipe)",
                            text: "Un glissement du doigt de gauche à droite rouvre le Hub d'applications depuis n'importe quel écran."
                        }
                    ]
                }
            ]
        },
        {
            id: "companion-catalogue-stocks-direct-botanique",
            title: "2. Catalogue mobile, stocks en direct et fiches botaniques",
            meta: {
                roles: ["Permission Catalogue"],
                path: "Companion → Catalogue PIM"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Renseignez un client en rayon sans retourner à la caisse : recherche instantanée locale, scan caméra haptique, stock temps réel et fiches conseils botaniques."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Barcode",
                            title: "Recherche locale & Scan caméra",
                            text: "Recherche tolérante aux fautes ou scan caméra [ICON: Barcode | 14 | text-amber-500] avec vibration haptique (sélection automatique de variante sur dossier Maître). Icône [ICON: RefreshCcw | 13 | text-teal-600] pour synchroniser les nouveautés."
                        },
                        {
                            icon: "Leaf",
                            badge: "Option VegApp",
                            title: "Stock en direct & Fiche Botanique",
                            text: "Affiche PV TTC, stock temps réel (vert, rouge rupture, ou `∞` non géré), emplacement rayon, conditionnement, et onglet **Fiche Botanique** (5 macarons : *Rusticité, Exposition, Cycle, Floraison, Dimensions* + entretien/toxicité)."
                        }
                    ]
                }
            ]
        },
        {
            id: "companion-studio-photo-missions",
            title: "3. Studio Photo nomade et missions d'illustration",
            meta: {
                roles: ["Manager", "Admin"],
                path: "Companion → Studio Photo"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Photographiez vos articles directement en rayon avec cadrage carré 1:1, compression WebP automatique et publication immédiate sur la caisse et le Cloud."
                },
                {
                    type: "list",
                    items: [
                        { label: "Missions & ciblage :", text: "Jauge d'avancement (ex. `68 % — 412 / 605 illustrés`), filtres *À Photographier / Déjà illustrés*, *Famille*, *En Stock* et accès direct au scanner caméra." },
                        { label: "Cadrage 1:1 & WebP 1024×1024 :", text: "Prise de vue multi-clichés ou import galerie, recadrage carré strict compressé en **WebP 1024×1024 (80 %)**, téléversé sur le Cloud et gestion/suppression depuis la galerie en ligne." }
                    ]
                }
            ]
        },
        {
            id: "companion-preparation-commandes-web-picking",
            title: "4. Préparation des commandes Web (Picking) & Mode Rafale",
            meta: {
                roles: ["Permission Picking"],
                plan: "Forfait COMMERCE ou supérieur",
                path: "Companion → Commandes (Nouvelles / Pointage / Prêtes)"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Préparez vos commandes *Retrait Magasin*, *Dépôt Partenaire*, *Point Relais* et *Domicile* directement dans les allées avec verrouillage anti-collision entre équipiers."
                },
                {
                    type: "steps",
                    items: [
                        {
                            title: "Audit & Acceptation",
                            text: "Contrôlez statut paiement (`PAYÉ` vs `ATTENTE PAIEMENT`) et anomalies éventuelles, puis touchez [BTN: Accepter] (verrouillé à votre nom) ou [BTN: Refuser] avec motif."
                        },
                        {
                            title: "Smart Scan caméra & Emplacement bac",
                            text: "Bippez chaque article à la caméra (ou `+`/`-`), gérez les variantes, puis saisissez l'**emplacement de stockage** (`BAC A2`, `CHAMBRE FROIDE`) pour passer en **PRÊTE** et avertir le client."
                        },
                        {
                            title: "Mode Rafale Transporteur",
                            text: "Dans *Prêtes*, filtrez par transporteur (mélange interdit), cochez les colis et générez le bordereau (`BATCH-4581`) à scanner sur la caisse pour l'auto-facturation."
                        }
                    ]
                }
            ]
        },
        {
            id: "companion-receptions-commandes-entrees-libres",
            title: "5. Réception fournisseurs et entrées directes sur quai",
            meta: {
                roles: ["Permission Inventaire", "Manager"],
                path: "Companion → Réceptions"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Pointez vos livraisons au déchargement sans fiche papier, en **Pointage Commande** (rapprochement bon `CMD-XXXX`) ou en **Entrée Libre** (arrivages directs / dépannage)."
                },
                {
                    type: "paragraph",
                    text: "Scannez à la caméra ou saisissez au pavé tactile (*Qté Attendue* vs *Qté Reçue*, alerte violette en cas d'excédent). En cas de manquants, activez l'interrupteur de **reliquat automatique** puis touchez [BTN: Transmettre à la Caisse] : la caisse incrémente le stock et crée le brouillon de reliquat sans ressaisie."
                }
            ]
        },
        {
            id: "companion-inventaires-comptage-zones-etats",
            title: "6. Inventaires mobiles par zone, qualification d'état & bascule",
            meta: {
                roles: ["Permission Inventaire"],
                path: "Companion → Inventaires"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Multipliez les équipiers en parallèle par zone (*ALLÉE_B, SERRE_CHAUDE, RÉSERVE_1*) avec brouillon local persistant (zéro perte même hors Wi-Fi ou coupure batterie)."
                },
                {
                    type: "list",
                    items: [
                        { label: "Qualification d'état :", text: "Sur chaque ligne, qualifiez la marchandise en **BON** (vert), **DÉTÉRIORÉ** (orange) ou **PÉRIMÉ** (rouge) pour guider la démarque ou les promos." },
                        { label: "Transmission & bascule orphelins :", text: "Touchez [BTN: Envoyer (Wifi)] pour retrouver le lot dans *Réceptionner Tablettes* sur la caisse. Si un bandeau *Action Requise* apparaît, [BTN: Régulariser] permet de ventiler un stock orphelin directement en rayon." }
                    ]
                }
            ]
        },
        {
            id: "companion-demarques-pertes-rafale",
            title: "7. Déclaration nomade des démarques (Individuelle ou Rafale)",
            meta: {
                roles: ["Permission Démarque"],
                path: "Companion → Démarques"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Déclarez casse, vol ou péremption au moment exact du constat en **Saisie Individuelle** ou en **Mode Rafale (Lot)** avec motif commun, et consultez vos **50 dernières démarques** via l'icône historique."
                },
                {
                    type: "callout",
                    variant: "warning",
                    title: "Garde-fou PA HT inconnu",
                    text: "Si l'article a un prix d'achat à `0,00 €`, l'application impose la saisie du **PV TTC habituel** afin que la caisse puisse estimer la perte financière via la marge théorique du rayon."
                }
            ]
        },
        {
            id: "companion-transferts-expeditions-b2b",
            title: "8. Préparation des transferts réseau et sorties B2B",
            meta: {
                roles: ["Droits Logistiques", "Manager"],
                path: "Companion → Transferts"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Composez un carton en **Transfert Réseau** (vers un autre site) ou en **Sortie Externe B2B** avec contrôle anti-dépassement du stock physique en temps réel."
                },
                {
                    type: "paragraph",
                    text: "Touchez [BTN: Sceller l'expédition], choisissez le magasin destinataire ou la raison sociale client, puis [BTN: Envoyer (Wifi)] : il ne reste qu'à valider le lot sur la caisse principale pour décompter les stocks et imprimer le bon A4."
                }
            ]
        },
        {
            id: "companion-file-attente-etiquettes",
            title: "9. File d'attente d'étiquettes linéaires et d'affiches A4",
            meta: {
                path: "Companion → Étiquettes"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Lors de vos rondes en rayon, scannez tout produit dont l'étiquette manque ou n'est plus à jour, choisissez **Petit Format** ou **Affiche A4** et le nombre d'exemplaires, puis touchez [BTN: Envoyer à la caisse]."
                },
                {
                    type: "paragraph",
                    text: "Le studio d'étiquettes de la caisse affiche immédiatement un badge de file d'attente pour lancer l'impression groupée en 1 clic sans aucune ressaisie."
                }
            ]
        }
    ]
};
