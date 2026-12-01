export default {
    id: "PARAMETRES_MAGASIN",
    title: "Configuration & Règles Magasin",
    category: "TipTacCaisse",
    iconName: "Sliders",
    color: "text-teal-700",
    articles: [
        {
            id: "identite-horaires-visuels",
            title: "1. Identité commerciale, horaires d'ouverture et logos",
            meta: {
                roles: ["Manager", "Admin"],
                path: "Paramètres → Identité & Horaires"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Le module « Identité & Horaires » définit la vitrine institutionnelle de votre commerce. Ces informations alimentent automatiquement vos tickets thermiques, devis, factures A4, e-mails transactionnels et l'écran client déporté."
                },
                {
                    type: "section",
                    title: "Coordonnées publiques & réseaux sociaux"
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Store",
                            title: "Enseigne & adresse postale",
                            text: "Renseignez votre **Nom commercial** (en-tête des reçus), votre **Forme juridique / Dénomination** et votre **Adresse physique**. TipTac formate automatiquement les sauts de ligne pour les tickets 58/80 mm et les factures A4."
                        },
                        {
                            icon: "Globe",
                            title: "Contacts & réseaux sociaux",
                            text: "Votre **téléphone** et votre **e-mail** s'impriment sur les justificatifs. Vos liens **Facebook, Instagram, WhatsApp, TikTok, Pinterest et Messenger** s'injectent automatiquement en pied de vos e-mails clients."
                        }
                    ]
                },
                {
                    type: "section",
                    title: "Gestion différenciée des logos"
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Printer",
                            badge: "350 px",
                            title: "1. Logo Ticket & Facture",
                            text: "Destiné aux imprimantes thermiques et aux documents A4. Importez un JPEG ou PNG : TipTac le redimensionne automatiquement à **350 px de large** pour une impression rapide et nette."
                        },
                        {
                            icon: "Monitor",
                            badge: "800 px PNG",
                            title: "2. Logo Écran Client (TV)",
                            text: "Optimisé en **800 px de large** (PNG à fond transparent recommandé) pour s'intégrer proprement sur l'écran client, quel que soit le thème choisi (*Sombre*, *Clair* ou *Personnalisé*)."
                        }
                    ]
                },
                {
                    type: "section",
                    title: "Planning d'ouverture hebdomadaire et jours exceptionnels"
                },
                {
                    type: "list",
                    items: [
                        { label: "Semaine type (Lundi → Dimanche) :", text: "Cochez les jours ouverts et choisissez **Journée continue** (ex. 09:30–19:00) ou **Coupure midi** (ex. 09:00–12:30 et 14:00–19:00). Les jours décochés affichent automatiquement « Fermé »." },
                        { label: "Jours fériés & ouvertures dérogatoires :", text: "Cliquez sur [BTN: + Ajouter un jour spécifique], choisissez la date et l'intitulé (ex. « 1er Mai »), puis cochez [KEY: Magasin Fermé] ou définissez des horaires exceptionnels." }
                    ]
                },
                {
                    type: "callout",
                    variant: "tip",
                    title: "Sauvegarde instantanée",
                    text: "Dès qu'un champ est modifié, le bouton flottant [BTN: Enregistrer les modifications] s'illumine en vert foncé en haut à droite pour appliquer les changements sur l'ensemble du système."
                }
            ]
        },
        {
            id: "mentions-legales-conformite-nf525",
            title: "2. Mentions légales obligatoires, NF525 et Factur-X",
            meta: {
                roles: ["Admin"],
                path: "Paramètres → Mentions Légales & B2B"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Conformément à la réglementation française NF525 et au Décret 2022-1299, votre établissement doit déclarer ses mentions légales complètes avant de pouvoir ouvrir le Terminal de Vente."
                },
                {
                    type: "section",
                    title: "Les 8 mentions légales d'entreprise obligatoires"
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Building",
                            title: "Identité juridique",
                            text: "Renseignez **Forme juridique** (SAS, SARL, EURL…), **Dénomination officielle**, **Capital social** et **Ville du Greffe** (ex. PARIS, LYON)."
                        },
                        {
                            icon: "ShieldCheck",
                            title: "Identifiants fiscaux contrôlés",
                            text: "**N° SIRET** (14 chiffres), **N° RCS / SIREN** (9 chiffres), **Code NAF / APE** (5 caractères, ex. 4776Z) et **N° TVA Intracommunautaire** (`FR` + 11 caractères auto-formatés en majuscules)."
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "warning",
                    title: "Barrière de sécurité légale",
                    text: "Si le **SIRET**, le **nom commercial** ou l'**adresse** manque, TipTac bloque l'ouverture du Terminal Caisse et des Commandes Web avec un bandeau rouge sur l'accueil jusqu'à régularisation."
                },
                {
                    type: "section",
                    title: "Paramètres de facturation B2B (Décret 2022-1299 & Factur-X)"
                },
                {
                    type: "list",
                    items: [
                        { label: "Coordonnées bancaires (IBAN & BIC) :", text: "Reportées automatiquement sur vos devis, factures B2B ([KEY: FAC-YYYY-XXXX]) et relevés de compte." },
                        { label: "Code Pays ISO (ex. [KEY: FR]) :", text: "Requis par la norme européenne EN 16931 pour la génération des archives Factur-X." },
                        { label: "Option TVA sur les débits :", text: "Interrupteur à activer si votre entreprise relève de ce régime (mention obligatoire sur facture)." },
                        { label: "Pénalités de retard, indemnité 40 € & escompte :", text: "Mentions légales de recouvrement et conditions de règlement appliquées par défaut aux nouveaux comptes Pro." }
                    ]
                }
            ]
        },
        {
            id: "preferences-vente-devis-cadeaux",
            title: "3. Préférences de vente, devis/acomptes, cartes cadeaux et bascule Z",
            meta: {
                roles: ["Manager", "Admin"],
                path: "Paramètres → Préférences de Vente"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Centralisez ici les durées de validité par défaut de vos titres, les règles d'acompte sur devis, la vente de cartes cadeaux et l'heure logique de clôture journalière."
                },
                {
                    type: "section",
                    title: "Validité des documents & titres commerciaux"
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Calendar",
                            title: "Échéances par défaut",
                            text: "Paramétrez chaque durée selon votre politique commerciale :",
                            bullets: [
                                "**Devis** : 30 jours par défaut (calcul auto de la date limite + encadré « Bon pour accord »).",
                                "**Avoirs retours** : 12 mois par défaut.",
                                "**Bons d'achat & fidélité** : 6 mois par défaut.",
                                "**Cartes cadeaux** : 12 mois par défaut."
                            ]
                        },
                        {
                            icon: "Wallet",
                            title: "Acomptes & réservations sur devis",
                            text: "Définissez le comportement pré-rempli en caisse :",
                            bullets: [
                                "**% d'acompte suggéré** (1 à 99 %, ou saisie libre).",
                                "**Durée de réservation par défaut** (en jours).",
                                "**Réserver le stock par défaut** : déduit immédiatement les unités réservées du stock vendable en ligne."
                            ]
                        }
                    ]
                },
                {
                    type: "section",
                    title: "Cartes Cadeaux & Heure de bascule Z"
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Gift",
                            title: "Paramétrage des Cartes Cadeaux",
                            text: "Autorisez ou non le **montant libre** et configurez des **boutons de montants rapides** (ex. [KEY: 20 €], [KEY: 50 €], [KEY: 100 €]). À l'encaissement, un titre thermique sécurisé CODE128 (horaires, montant, date limite contrastée) est imprimé."
                        },
                        {
                            icon: "Clock",
                            badge: "05:00 par défaut",
                            title: "Heure logique de bascule Z",
                            text: "Les ventes encaissées entre minuit et l'heure de bascule (ex. **05:00**) restent comptablement rattachées au service de la veille — indispensable pour les horaires tardifs ou nocturnes."
                        }
                    ]
                }
            ]
        },
        {
            id: "actions-caisse-rapides",
            title: "4. Actions Caisse rapides, remises encadrées et justificatifs papier",
            meta: {
                roles: ["Manager", "Admin"],
                path: "Paramètres → Vente & Expérience → Actions Caisse (tous forfaits)"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Créez des boutons d'action sur mesure utilisables en 1 clic au comptoir (dans la modale [BTN: Actions] ou épinglés sur le clavier tactile), avec des garde-fous précis pour chaque vendeur."
                },
                {
                    type: "section",
                    title: "8 modèles prêts en 1 clic & 3 familles d'actions"
                },
                {
                    type: "cards",
                    columns: 3,
                    items: [
                        {
                            icon: "Percent",
                            title: "Actions sur ligne",
                            text: "Pourcentage, montant fixe, article offert ou note rapide (« Emballage cadeau »). Ciblent la ligne sélectionnée au clic ou la dernière ligne éligible scannée."
                        },
                        {
                            icon: "ShoppingCart",
                            title: "Actions sur panier",
                            text: "Remise fixe (-7 €), pourcentage (-10 %) ou **Arrondi commercial** plafonné. Ventilées automatiquement au prorata de chaque TVA avec plancher à 0,00 €."
                        },
                        {
                            icon: "Zap",
                            title: "Productivité comptoir",
                            text: "**Répéter dernier (+1)** et **Supprimer dernier** pour accélérer la saisie. 8 modèles prêts à l'emploi (*Bon anniversaire -7 €*, *Date courte -30 %*, *Remise personnel*…)."
                        }
                    ]
                },
                {
                    type: "section",
                    title: "Garde-fous et délégation sécurisée aux vendeurs"
                },
                {
                    type: "list",
                    items: [
                        { label: "Autoriser les vendeurs :", text: "Délègue uniquement cette action précise sans donner le droit global de remise libre." },
                        { label: "Justificatif papier à conserver :", text: "Affiche un rappel au comptoir et alimente un compteur [KEY: PAPIER] dédié sur le ticket Z pour pointer les coupons dans le tiroir." },
                        { label: "Restrictions fines :", text: "Limitation par **Famille / Catégorie** (ex. rayon Frais pour *Date courte*), **minimum d'achat**, **max par ticket**, **cumul promos** et **plage de dates**." },
                        { label: "Ordre d'affichage :", text: "Les plus petits numéros apparaissent en premier dans le Back-Office, la modale [LINK: TERMINAL_VENTE#remises-promotions-attente | Actions & Remises] et le [LINK: CAISSE_AVANCEE#personnalisation-clavier-tactile | Clavier tactile]." }
                    ]
                },
                {
                    type: "callout",
                    variant: "info",
                    title: "Portée locale par magasin",
                    text: "Les Actions Caisse étant dédiées aux opérations de comptoir, elles sont configurées indépendamment sur chaque magasin."
                }
            ]
        },
        {
            id: "regles-saisie-listes-codes-barres",
            title: "5. Règles de saisie, listes normalisées, nuancier et préfixe EAN-13",
            meta: {
                roles: ["Manager", "Admin"],
                path: "Paramètres → Règles de Saisie"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Harmonisez votre base articles, accélérez la création de fiches et garantissez le calcul légal des prix au kilo ou au litre sur vos étiquettes de linéaire."
                },
                {
                    type: "section",
                    title: "Préfixe EAN-13 interne & formatage de la casse"
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Barcode",
                            title: "Générateur certifié EAN-13",
                            text: "Renseignez votre **préfixe établissement** (jusqu'à 11 chiffres, ex. `348808`). TipTac génère des codes séquentiels avec clé de contrôle officielle à 13 chiffres pour vos articles sans étiquette."
                        },
                        {
                            icon: "SquarePen",
                            title: "Formatage automatique de casse",
                            text: "Choisissez **Laisser libre**, **TOUT EN MAJUSCULES** ou **Première lettre en majuscule** pour uniformiser automatiquement vos libellés produits et fiches clients."
                        }
                    ]
                },
                {
                    type: "section",
                    title: "Contenants, unités, nuancier et emplacements"
                },
                {
                    type: "list",
                    items: [
                        { label: "Contenants (29) & Unités (14) :", text: "Singulier/pluriel et genre grammatical (ex. « Pot de 3 L ») pour les prix au litre/kilo. Réorganisez l'ordre par **glisser-déposer** ou masquez les valeurs inutilisées." },
                        { label: "Nuancier Matrix PIM (32 couleurs) :", text: "Palette étalonnée (+ option *Mélange* multicolore) pour vos variantes Taille/Couleur, extensible avec vos propres teintes hexadécimales." },
                        { label: "Emplacements & Marques :", text: "Choisissez **Mode Strict** (liste fermée anti-doublons) ou **Mode Libre** (suggestions avec ajout à la volée depuis la fiche produit)." }
                    ]
                }
            ]
        },
        {
            id: "hierarchie-rayons-fiscalite-tva",
            title: "6. Arborescence du catalogue (Rayons, Catégories) et fiscalité TVA",
            meta: {
                roles: ["Manager", "Admin"],
                path: "Paramètres → Rayons & Catégories / Fiscalité Globale"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Vos rayons, catégories et taux de TVA structurent à la fois le calcul automatique de vos prix de vente conseillés, vos statistiques de marge et votre ventilation comptable."
                },
                {
                    type: "section",
                    title: "Rayons (Familles), Catégories et marges cibles"
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Layers",
                            title: "Double colonne Rayons / Catégories",
                            text: "Chaque rayon définit un **taux de TVA par défaut** et un **% de marge cible** (qui calcule automatiquement le prix TTC conseillé dès la saisie du prix d'achat). Les sous-catégories héritent ou surchargent ces valeurs."
                        },
                        {
                            icon: "Percent",
                            title: "Fiscalité globale (Taux de TVA)",
                            text: "Configurez l'intitulé (Normale, Réduite, Super-Réduite), la valeur (20 %, 10 %, 5,5 %, 2,1 %), le **Code Ligne** court imprimé sur ticket (`A`, `B`, `(1)`…) et le taux par défaut."
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "warning",
                    title: "Verrouillage Réseau par le Siège",
                    text: "Dans une enseigne multi-magasins reliée à TipTac Cloud, les rayons, catégories et taux de TVA portent le badge bleu **« Géré par le siège »** et sont verrouillés localement pour préserver l'homogénéité fiscale du réseau."
                }
            ]
        }
    ]
};
