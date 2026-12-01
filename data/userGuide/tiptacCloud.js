export default {
    id: "TIPTAC_CLOUD",
    title: "Console Réseau & Multi-Sites (TipTac Cloud)",
    category: "TipTacCloud",
    iconName: "Cloud",
    color: "text-indigo-600",
    articles: [
        {
            id: "cloud-architecture-perimetre-reseau",
            title: "1. Navigation multi-magasins et sélecteur Global vs Magasin",
            meta: {
                roles: ["Admin"],
                path: "Portail Web TipTac Cloud → Sélecteur de périmètre supérieur"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Pilotez l'ensemble de vos points de vente depuis n'importe quel navigateur grâce au moteur analytique BigQuery capable d'agréger des millions de lignes de tickets en quelques secondes."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Globe",
                            badge: "PLAN NETWORK",
                            title: "Vue « Réseau (Tous) » (GLOBAL)",
                            text: "Consolide en direct CA, marges, stocks et annuaire clients sur tous vos magasins physiques et votre boutique en ligne."
                        },
                        {
                            icon: "Store",
                            title: "Vue « Magasin individuel »",
                            text: "Isole un établissement précis (tableaux de bord, stocks, journaux et comparatifs). Consultable sur mobile via le panneau de filtres glissant."
                        }
                    ]
                }
            ]
        },
        {
            id: "cloud-catalogue-master-stocks-multi-sites",
            title: "2. Catalogue Master, stocks multi-sites et diffusion centrale",
            meta: {
                path: "TipTac Cloud → Catalogue"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Le Catalogue Cloud est votre Référentiel Maître : il alimente le site e-commerce, affiche le stock consolidé et site par site au survol, et diffuse les fiches vers vos caisses locales."
                },
                {
                    type: "list",
                    items: [
                        { label: "Assimilation automatique :", text: "Les caisses téléchargent en arrière-plan les nouveaux articles, photos WebP et descriptions dès qu'Internet est disponible." },
                        { label: "Tarification nationale :", text: "Si activée dans vos règles réseau, les prix modifiés sur le Cloud s'appliquent automatiquement sur tous les magasins. Voir [LINK: CATALOGUE_PIM | Catalogue Articles & Variantes]." }
                    ]
                }
            ]
        },
        {
            id: "cloud-claviers-caisse-maquettes-reseau",
            title: "3. Claviers de caisse centraux, verrouillage siège et dérogations",
            meta: {
                path: "TipTac Cloud → Clavier de Caisse"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Harmonisez vos comptoirs en créant des maquettes maîtres partagées avec **Verrouillage Siège** (cadenas empêchant toute altération locale) et option *Autoriser les onglets locaux* pour les produits de saison."
                },
                {
                    type: "callout",
                    variant: "info",
                    title: "Dérogations par magasin & Actions Caisse (⚡)",
                    text: "Attribuez une disposition sur mesure à un site spécifique ou importez celle d'un magasin pilote via [BTN: Importer de la caisse]. Les touches **Actions Caisse (⚡)** étant locales à chaque magasin, elles sont automatiquement exclues lors d'une copie inter-sites. Voir [LINK: CAISSE_AVANCEE#personnalisation-clavier-tactile | Clavier tactile]."
                }
            ]
        },
        {
            id: "cloud-hub-comptable-liasses-fiscales",
            title: "4. Hub Comptable Cloud : Liasses mensuelles et visionneuse directe",
            meta: {
                path: "TipTac Cloud → Hub Comptable"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Récupérez en 1 clic les archives mensuelles certifiées NF525 de chaque magasin (`FEC`, Bande de contrôle, Journal de caisse, Grand Livre des Z, registres B2B) via [BTN: Télécharger liasse]."
                },
                {
                    type: "paragraph",
                    text: "La **visionneuse intégrée** permet d'inspecter directement sans décompresser : Synthèse financière, Journal des Ventes (`VT`), onglet **Facturation & Règlements B2B**, Démarque comptable et État des stocks valorisé ([LINK: LEGAL_COMPTA | Légal & Compta])."
                }
            ]
        },
        {
            id: "cloud-modules-partages-caisse",
            title: "5. Modules partagés, ergonomie mobile et consultation logistique",
            meta: {
                path: "TipTac Cloud → Navigation principale"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Sur PC/Mac, tous les ateliers (Clavier, E-mailing, Site Web) sont ouverts ; sur smartphone, l'interface se concentre sur le pilotage, le CRM et les statistiques temps réel."
                },
                {
                    type: "callout",
                    variant: "warning",
                    title: "Logistique & Stocks en Lecture Seule sur le Cloud",
                    text: "Par sécurité NF525, les modules Démarque, Inventaires, Transferts et Réceptions sont en **Lecture Seule** sur le Cloud : toute variation physique de stock s'opère en magasin sur la caisse ou via [LINK: TIPTAC_COMPANION | TipTac Companion]."
                },
                {
                    type: "list",
                    items: [
                        { label: "Guides détaillés des modules partagés :", text: "[LINK: CLIENTS_CRM | CRM & Fidélité] • [LINK: FACTURATION_B2B | Facturation B2B] • [LINK: MARKETING_PROMOTIONS | Marketing & Promos] (offres réseau & suivi BigQuery multi-sites) • [LINK: CATALOGUE_PIM | Catalogue] • [LINK: ACHATS_FOURNISSEURS | Achats] • [LINK: LOGISTIQUE_STOCKS | Logistique] • [LINK: ANALYTICS_REPORTING#suivi-devis-commandes-acomptes | Devis & Acomptes] • [LINK: WEBSETTINGS_MANAGER | Site Web] • [LINK: RAPPORTS_EXPORTS#audit-lignes-paniers-antifraude | Audit Anti-Fraude]." }
                    ]
                }
            ]
        },
        {
            id: "cloud-installation-mobile-pwa",
            title: "6. Installer TipTac Cloud sur smartphone (PWA Android & iOS)",
            meta: {
                path: "Navigateur mobile (Chrome sur Android • Safari sur iPhone/iPad)"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Installez TipTac Cloud en plein écran sur l'écran d'accueil de votre téléphone (sans passer par un store) avec déverrouillage biométrique (Face ID / empreinte)."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Smartphone",
                            badge: "Android",
                            title: "Google Chrome",
                            text: "Ouvrez votre portail Cloud → menu `⋮` en haut à droite → [BTN: Installer l'application] (ou *Ajouter à l'écran d'accueil*) → [BTN: Installer]."
                        },
                        {
                            icon: "Smartphone",
                            badge: "iPhone / iPad",
                            title: "Safari (obligatoire sur iOS)",
                            text: "Ouvrez dans **Safari** → bouton [BTN: Partage] en bas → [BTN: Sur l'écran d'accueil] → [BTN: Ajouter]."
                        }
                    ]
                }
            ]
        },
        {
            id: "cloud-audit-paniers-antifraude",
            title: "7. Audit Anti-Fraude multi-sites et boîte noire à distance",
            meta: {
                path: "TipTac Cloud → Audit des Lignes & Paniers"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Supervisez toutes les retouches, remises, Actions Caisse, Codes Promo et vidages de paniers de votre réseau avec remontée toutes les **5 minutes**."
                },
                {
                    type: "paragraph",
                    text: "Filtrez par **magasin**, **vendeur** (multi-sites) ou **poste**, ouvrez la **boîte noire séquentielle** à la seconde près et cliquez sur [BTN: Ticket N°...] pour télécharger depuis BigQuery la copie certifiée du ticket final (moyens de paiement inclus)."
                }
            ]
        },
        {
            id: "cloud-facturation-encours-b2b",
            title: "8. Facturation & Encours B2B sur Cloud (Multi-sites, Relances & Ordres)",
            meta: {
                plan: "Forfait CONNECT ou supérieur",
                path: "TipTac Cloud → Facturation & Encours B2B"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Consolidez les encours B2B de tout votre réseau face au plafond global, téléchargez les PDF originaux / Factur-X JSON, relancez par lot (jusqu'à 25 factures via Brevo) et envoyez des ordres sécurisés vers vos caisses."
                },
                {
                    type: "cards",
                    columns: 3,
                    items: [
                        {
                            icon: "CreditCard",
                            badge: "PAYMENT_INTENT",
                            title: "1. Règlement Back-Office",
                            text: "Enregistrez virement, chèque, prélèvement ou carte pro (espèces/CB comptoir réservés au magasin) : la caisse applique le lettrage sans doublon."
                        },
                        {
                            icon: "FileText",
                            badge: "DRAFT_REQUEST",
                            title: "2. Demande de brouillon",
                            text: "Crée un brouillon de facture B2B sur une période ; par conformité NF525, l'émission définitive (`FAC-YYYY-XXXX`) reste exécutée sur la caisse."
                        },
                        {
                            icon: "Sliders",
                            badge: "CLIENT_B2B_PARAMS",
                            title: "3. Paramètres B2B client",
                            text: "Modifiez plafond global, blocage, échéances ou tarif depuis la fiche Cloud : les caisses se synchronisent automatiquement (suivi dans l'onglet [BTN: Ordres Caisse])."
                        }
                    ]
                }
            ]
        }
    ]
};
