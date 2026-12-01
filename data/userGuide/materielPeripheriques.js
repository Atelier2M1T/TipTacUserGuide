export default {
    id: "MATERIEL_PERIPHERIQUES",
    title: "Matériel, Imprimantes, TPE & Balance",
    category: "TipTacCaisse",
    iconName: "Monitor",
    color: "text-indigo-700",
    articles: [
        {
            id: "parc-informatique-slots-materiel",
            title: "1. Parc informatique, slots multi-caisses, HWID et Écran Client",
            meta: {
                roles: ["Admin"],
                path: "Paramètres → Parc Informatique"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Le module « Parc Informatique » supervise l'ensemble des caisses autorisées dans le magasin et centralise le paramétrage matériel propre à chaque poste (imprimante, écran client, TPE, balance)."
                },
                {
                    type: "section",
                    title: "Slots matériels, poste Serveur et identifiant HWID"
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Server",
                            title: "Quotas & types de slots",
                            text: "Chaque terminal occupe un slot numéroté (ex. *2 / 3 Terminaux Actifs*) :",
                            bullets: [
                                "**Slot n°1 (Serveur)** : héberge la base locale (badge ambre, protégé contre la révocation).",
                                "**Emplacements libres** : prêts à accueillir un nouveau poste au premier démarrage.",
                                "**Automate Web (Slot 99)** : slot virtuel gratuit dédié aux commandes e-commerce."
                            ]
                        },
                        {
                            icon: "Lock",
                            title: "Empreinte matérielle (HWID) NF525",
                            text: "Au premier démarrage, l'identifiant matériel unique (**HWID**) de l'ordinateur est lié de façon inaltérable à son slot. Aucun poste tiers ne peut émettre de tickets sous son identité."
                        }
                    ]
                },
                {
                    type: "section",
                    title: "Écran Client Déporté par poste, changement d'IP et révocation"
                },
                {
                    type: "list",
                    items: [
                        { label: "Écran Client par poste :", text: "Activez ou désactivez le second écran sur chaque terminal, choisissez le moniteur cible ([KEY: AUTO] ou écran spécifique) et son mode d'affichage ([KEY: Plein écran] ou fenêtré). L'habillage visuel (thème, QR Code, carrousel) se règle dans *Interfaces et Écrans*." },
                        { label: "Changement d'IP du serveur :", text: "Sur une caisse secondaire, saisissez la nouvelle adresse IP locale dans **Connexion au Serveur** puis cliquez sur [BTN: Appliquer] : la passerelle se reconfigure sans réinstaller l'app." },
                        { label: "Remplacement / Révocation :", text: "En cas de panne d'un poste secondaire, cliquez sur [BTN: Révoquer ce terminal] pour libérer son slot immédiatement. Pour ajouter des caisses, utilisez [BTN: Gérer mon Abonnement (Stripe)]." }
                    ]
                }
            ]
        },
        {
            id: "imprimantes-tickets-escpos-pilotes",
            title: "2. Imprimantes thermiques, formats et moteur ESC/POS",
            meta: {
                roles: ["Manager", "Admin"],
                path: "Paramètres → Tickets & Impression • Parc Informatique"
            },
            blocks: [
                {
                    type: "intro",
                    text: "TipTac pilote la quasi-totalité des imprimantes thermiques du marché (Epson, Star Micronics, Citizen, Munbyn ou génériques) en USB Windows comme en Réseau IP."
                },
                {
                    type: "section",
                    title: "Les 3 moteurs de rendu d'impression thermique"
                },
                {
                    type: "cards",
                    columns: 3,
                    items: [
                        {
                            icon: "Printer",
                            badge: "Par défaut",
                            title: "1. HTML Standard",
                            text: "S'appuie sur le pilote Windows standard pour un rendu régulier des textes et logos sans configuration complexe."
                        },
                        {
                            icon: "Sliders",
                            badge: "Sur mesure",
                            title: "2. HTML Expert",
                            text: "Réglage fin de la police, taille (9 à 13 px), largeur utile (64 à 80 mm), marges latérales et interligne (*Compact* ou *Aéré*)."
                        },
                        {
                            icon: "Zap",
                            badge: "Haute vitesse",
                            title: "3. ESC/POS Brut",
                            text: "Envoi binaire direct sans dialogue Windows : impression instantanée, noir profond, coupe complète ou partielle et logo natif (`GS_V0`)."
                        }
                    ]
                },
                {
                    type: "section",
                    title: "Assignation par poste, simulateur et mentions NF525"
                },
                {
                    type: "list",
                    items: [
                        { label: "Assignation dans Parc Informatique :", text: "Port **USB (Nom Windows)** ou **Réseau IP** (ex. `192.168.1.50`), marque (*Epson / Générique* ou *Star Micronics*), largeur **80 mm** ou **58 mm**, et page de code européenne **16 (0x10)** pour les accents français et le symbole €." },
                        { label: "Simulateur en direct :", text: "Prévisualisez le logo en en-tête et votre message de bas de ticket, puis cliquez sur [BTN: Tester l'impression] pour valider l'alignement." },
                        { label: "Anatomie légale NF525 :", text: "Chaque reçu intègre automatiquement l'horodatage à la seconde, le numéro séquentiel, la ventilation TVA par taux, les éco-participations, le code-barres retour 10 chiffres (CODE128) et l'empreinte SHA-256." }
                    ]
                }
            ]
        },
        {
            id: "liaison-monetique-tpe-banque",
            title: "3. Liaison TPE (Protocole Concert), Balance connectée et IBAN",
            meta: {
                roles: ["Admin"],
                path: "Paramètres → Banque & TPE • Parc Informatique (par poste)"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Supprimez les erreurs de ressaisie au comptoir en connectant directement votre TPE bancaire (Protocole Concert) et votre balance poids/prix (Protocole Dialog 06) sur chaque poste."
                },
                {
                    type: "section",
                    title: "Liaison Caisse–TPE (Protocole Concert)"
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Wifi",
                            badge: "Recommandé",
                            title: "Connexion Réseau IP (Ethernet / Wi-Fi)",
                            text: "Renseignez l'**Adresse IP du TPE** (ex. `192.168.1.50`) et le **Port** (par défaut [KEY: 8888]). Assurez-vous auprès de votre mainteneur que le TPE est bien en mode **Concert Caisse Actif**."
                        },
                        {
                            icon: "Usb",
                            title: "Connexion Filaire Série (USB / COM)",
                            text: "Indiquez le port série Windows attribué par le pilote (ex. [KEY: COM1], [KEY: COM3]) et la vitesse (par défaut `9600` bauds)."
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "tip",
                    title: "Procédure de secours TPE & IBAN sur factures",
                    text: "En cas de coupure réseau ou de timeout TPE, TipTac propose [BTN: Réessayer l'envoi TPE] ou [BTN: Saisie CB Manuelle] (tracé dans la session). Vos coordonnées **IBAN / BIC** saisies dans *Banque & TPE* s'impriment automatiquement sur tous vos devis et factures A4."
                },
                {
                    type: "section",
                    title: "Balance poids/prix connectée (Protocole Dialog 06) & Tares"
                },
                {
                    type: "cards",
                    columns: 3,
                    items: [
                        {
                            icon: "Usb",
                            title: "USB / Série COM",
                            text: "Port COM, vitesse (`9600` bauds), bits de données (`8`) et parité (`none`) pour les balances de comptoir filaires."
                        },
                        {
                            icon: "Wifi",
                            title: "Réseau IP",
                            text: "Adresse IP de la balance et port (par défaut [KEY: 8000]) en protocole [KEY: DIALOG_06]."
                        },
                        {
                            icon: "Sliders",
                            title: "Simulateur & Tares",
                            text: "Mode **Simulateur** intégré pour former les équipes sans matériel, et liste de **tares prédéfinies** personnalisables (*Sachet S 5g*, *Sachet L 10g*, *Barquette 25g*, *Bocal client 150g*…)."
                        }
                    ]
                }
            ]
        },
        {
            id: "studio-etiquettes-affiches-plv",
            title: "4. Studio d'édition : Étiquettes linéaires, affiches PLV et fiches conseils",
            meta: {
                path: "Catalogue / Configuration → Étiquettes & Affiches"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Un studio complet de mise en page pour imprimer vos étiquettes de gondole (planches A4 ou rouleaux thermiques), vos affiches promotionnelles A4 et vos fiches conseils botaniques."
                },
                {
                    type: "section",
                    title: "Les 3 modes d'édition & supports pris en charge"
                },
                {
                    type: "cards",
                    columns: 3,
                    items: [
                        {
                            icon: "Tag",
                            title: "1. Petits Formats (Linéaire)",
                            text: "Planches Avery (3×7 L7160, 3×8 L7159, 2×4 L7165), rouleaux thermiques (60×40, 50×30, 40×20 mm) ou gabarits sur-mesure au 0,1 mm près avec traits de coupe."
                        },
                        {
                            icon: "FileText",
                            title: "2. Affiches A4 (PLV)",
                            text: "Portrait ou Paysage, prix géant, logo magasin, couleur de thème, bandeau promo et mode botanique à 5 pictogrammes (soleil, arrosage, gel, floraison, taille)."
                        },
                        {
                            icon: "Leaf",
                            badge: "Option VegApp",
                            title: "3. Fiches Conseils",
                            text: "4 gabarits reliés au dictionnaire horticole : [KEY: SIMPLE], [KEY: NORMAL], [KEY: DETAIL] et [KEY: TECH] (pH, rusticité, tableau agronomique)."
                        }
                    ]
                },
                {
                    type: "section",
                    title: "Styles d'étiquettes, filtres de masse & file « Prix Modifiés »"
                },
                {
                    type: "list",
                    items: [
                        { label: "4 mises en page linéaires :", text: "[KEY: Classique (STD)], [KEY: Légal (DETAIL)] (calcul auto du prix au kg/L), [KEY: Promotion (PROMO)] (prix barré / remise) et [KEY: Stock (MINI)] (sans prix, pour la réserve)." },
                        { label: "Injection de masse ([BTN: Filtres]) :", text: "Filtrez par fournisseur, famille, catégorie, emplacement, date de modification ou promos actives, avec l'option **Qté étiquettes = Stock Actuel** (idéal après réception)." },
                        { label: "File automatique [BTN: Prix Modifiés] :", text: "Chaque changement de tarif alimente un compteur orange en tête du studio : 1 clic imprime exactement les étiquettes de rayon à remplacer puis purge la file." }
                    ]
                }
            ]
        },
        {
            id: "synchronisation-cloud-maintenance-flux",
            title: "5. Synchronisation Cloud, politique réseau et maintenance des flux",
            meta: {
                roles: ["Admin"],
                plan: "Forfait CONNECT ou supérieur",
                path: "Paramètres → Synchronisation Cloud"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Supervisez les échanges entre votre caisse locale hors-ligne et TipTac Cloud, et disposez d'outils de resynchronisation ciblée en cas de coupure Internet prolongée."
                },
                {
                    type: "section",
                    title: "Diffusion Web & politique catalogue du réseau"
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Globe",
                            title: "Canal Web piloté par le siège",
                            text: "Affiche le mode actif de votre point de vente : **E-commerce Complet** (expédition + retrait), **Click & Collect**, **Catalogue Vitrine** ou **Site Désactivé**."
                        },
                        {
                            icon: "RefreshCcw",
                            title: "Politique catalogue & prix nationaux",
                            text: "Activez la **mise à jour automatique des articles** en tâche de fond et, pour les réseaux centralisés, **Appliquer les Prix du réseau** (alignement sur la grille master)."
                        }
                    ]
                },
                {
                    type: "section",
                    title: "Maintenance ciblée après panne Internet & procédures critiques"
                },
                {
                    type: "steps",
                    items: [
                        {
                            title: "Resynchronisation manuelle par période",
                            text: "Sélectionnez une plage de dates ([KEY: Du ... au ...]) puis renvoyez sélectivement : [BTN: Tickets & CA], [BTN: Clôtures (Z)], [BTN: Catalogue], [BTN: Structure], [BTN: Écraser les stocks du Cloud] ou [BTN: Pousser / Rapatrier] les clients."
                        },
                        {
                            title: "Premier passage au Cloud (Migration Big Bang)",
                            text: "Lors d'une montée en gamme depuis Starter vers un forfait Cloud, injecte en un bloc l'intégralité de votre historique local sur les serveurs TipTac."
                        },
                        {
                            title: "Assimilation d'Urgence (Zone Rouge)",
                            text: "Procédure exceptionnelle en cas de divergence grave après déconnexion prolongée : réaligne autoritairement le catalogue local et les tarifs sur le serveur central."
                        }
                    ]
                }
            ]
        }
    ]
};
