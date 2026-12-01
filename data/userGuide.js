export const USER_GUIDE_MANIFEST = {
    RACCOURCIS: {
        id: "RACCOURCIS",
        title: "Raccourcis Clavier",
        category: "TipTacCaisse",
        iconName: "Zap",
        color: "text-amber-500",
        load: () => import('./userGuide/raccourcis.js')
    },
    ONBOARDING: {
        id: "ONBOARDING",
        title: "Démarrage, Licence & Réseau",
        category: "TipTacCaisse",
        iconName: "Server",
        color: "text-teal-600",
        load: () => import('./userGuide/onboarding.js')
    },
    TERMINAL_VENTE: {
        id: "TERMINAL_VENTE",
        title: "Vendre au Comptoir (Caisse)",
        category: "TipTacCaisse",
        iconName: "ShoppingCart",
        color: "text-amber-600",
        load: () => import('./userGuide/terminalVente.js')
    },
    CAISSE_AVANCEE: {
        id: "CAISSE_AVANCEE",
        title: "Devis, Retours, Clavier & Audit",
        category: "TipTacCaisse",
        iconName: "ClipboardList",
        color: "text-teal-700",
        load: () => import('./userGuide/caisseAvancee.js')
    },
    SESSIONS_CLOTURES: {
        id: "SESSIONS_CLOTURES",
        title: "Sessions, Tiroir & Clôtures Z",
        category: "TipTacCaisse",
        iconName: "Archive",
        color: "text-purple-600",
        load: () => import('./userGuide/sessionsClotures.js')
    },
    LEGAL_COMPTA: {
        id: "LEGAL_COMPTA",
        title: "Légal, Compta & Contrôle DGFIP",
        category: "TipTacCaisse",
        iconName: "Shield",
        color: "text-blue-800",
        load: () => import('./userGuide/legalCompta.js')
    },
    ADMINISTRATION_LOGICIEL: {
        id: "ADMINISTRATION_LOGICIEL",
        title: "Back-Office & Gestion d'Équipe",
        category: "TipTacCaisse",
        iconName: "Settings",
        color: "text-[#1e4e58]",
        load: () => import('./userGuide/administrationLogiciel.js')
    },
    PARAMETRES_MAGASIN: {
        id: "PARAMETRES_MAGASIN",
        title: "Configuration & Règles Magasin",
        category: "TipTacCaisse",
        iconName: "Sliders",
        color: "text-teal-700",
        load: () => import('./userGuide/parametresMagasin.js')
    },
    MATERIEL_PERIPHERIQUES: {
        id: "MATERIEL_PERIPHERIQUES",
        title: "Matériel, Imprimantes, TPE & Balance",
        category: "TipTacCaisse",
        iconName: "Monitor",
        color: "text-indigo-700",
        load: () => import('./userGuide/materielPeripheriques.js')
    },
    MARKETING_PROMOTIONS: {
        id: "MARKETING_PROMOTIONS",
        title: "Marketing, Promos & Titres Cadeaux",
        category: "TipTacCaisse",
        iconName: "Target",
        color: "text-rose-600",
        load: () => import('./userGuide/marketingPromotions.js')
    },
    CLIENTS_CRM: {
        id: "CLIENTS_CRM",
        title: "Annuaire Clients, CRM & Fidélité",
        category: "TipTacCaisse",
        iconName: "Users",
        color: "text-purple-700",
        load: () => import('./userGuide/clientsCrm.js')
    },
    FACTURATION_B2B: {
        id: "FACTURATION_B2B",
        title: "Facturation B2B, Encours & Factur-X",
        category: "TipTacCaisse",
        iconName: "Briefcase",
        color: "text-indigo-700",
        load: () => import('./userGuide/facturationB2B.js')
    },
    CATALOGUE_PIM: {
        id: "CATALOGUE_PIM",
        title: "Catalogue Articles & Variantes",
        category: "TipTacCaisse",
        iconName: "Box",
        color: "text-amber-700",
        load: () => import('./userGuide/cataloguePim.js')
    },
    ACHATS_FOURNISSEURS: {
        id: "ACHATS_FOURNISSEURS",
        title: "Achats, Fournisseurs & Réceptions",
        category: "TipTacCaisse",
        iconName: "Truck",
        color: "text-blue-700",
        load: () => import('./userGuide/achatsFournisseurs.js')
    },
    LOGISTIQUE_STOCKS: {
        id: "LOGISTIQUE_STOCKS",
        title: "Logistique, Inventaires & Démarque",
        category: "TipTacCaisse",
        iconName: "ClipboardList",
        color: "text-sky-600",
        load: () => import('./userGuide/logistiqueStocks.js')
    },
    ORDER_HUB: {
        id: "ORDER_HUB",
        title: "Commandes Web & Click and Collect",
        category: "TipTacCaisse",
        iconName: "Globe",
        color: "text-indigo-600",
        load: () => import('./userGuide/orderHub.js')
    },
    ANALYTICS_REPORTING: {
        id: "ANALYTICS_REPORTING",
        title: "Tableaux de Bord & Pilotage Commercial",
        category: "TipTacCaisse",
        iconName: "BarChart3",
        color: "text-emerald-700",
        load: () => import('./userGuide/analyticsReporting.js')
    },
    RAPPORTS_EXPORTS: {
        id: "RAPPORTS_EXPORTS",
        title: "Trésorerie, Stocks & Audits Comptables",
        category: "TipTacCaisse",
        iconName: "Archive",
        color: "text-slate-700",
        load: () => import('./userGuide/rapportsExports.js')
    },
    TIPTAC_COMPANION: {
        id: "TIPTAC_COMPANION",
        title: "TipTac Companion (Application)",
        category: "TipTacCompanion",
        iconName: "Smartphone",
        color: "text-sky-500",
        load: () => import('./userGuide/tiptacCompanion.js')
    },
    TIPTAC_CLOUD: {
        id: "TIPTAC_CLOUD",
        title: "TipTac Cloud (Portail Web)",
        category: "TipTacCloud",
        iconName: "Cloud",
        color: "text-indigo-600",
        load: () => import('./userGuide/tiptacCloud.js')
    },
    WEBSETTINGS_MANAGER: {
        id: "WEBSETTINGS_MANAGER",
        title: "Gestion du Site Web & E-Commerce",
        category: "TipTacCloud",
        iconName: "Globe",
        color: "text-[#1e4e58]",
        load: () => import('./userGuide/websettingsManager.js')
    },
    BOUTIQUE_WEB: {
        id: "BOUTIQUE_WEB",
        title: "Site Web (Côté Client)",
        category: "TipTacWebsite",
        iconName: "Globe",
        color: "text-indigo-600",
        load: () => import('./userGuide/boutiqueWeb.js')
    }
};

/**
 * Redirections transparentes suite au découpage des chapitres denses en V2.
 * Préserve 100 % des anciens liens [LINK: CHAPITRE#article] et deep-links des applications hôtes.
 */
export const USER_GUIDE_ARTICLE_REDIRECTS = {
    // Ex-TERMINAL_VENTE → CAISSE_AVANCEE
    'devis-cartes-cadeaux-documents': 'CAISSE_AVANCEE',
    'historique-retours-nf525': 'CAISSE_AVANCEE',
    'personnalisation-clavier-tactile': 'CAISSE_AVANCEE',
    'securite-audit-caisse': 'CAISSE_AVANCEE',

    // Ex-PARAMETRES_MAGASIN → MATERIEL_PERIPHERIQUES
    'parc-informatique-slots-materiel': 'MATERIEL_PERIPHERIQUES',
    'imprimantes-tickets-escpos-pilotes': 'MATERIEL_PERIPHERIQUES',
    'liaison-monetique-tpe-banque': 'MATERIEL_PERIPHERIQUES',
    'studio-etiquettes-affiches-plv': 'MATERIEL_PERIPHERIQUES',
    'synchronisation-cloud-maintenance-flux': 'MATERIEL_PERIPHERIQUES',

    // Ex-ANALYTICS_REPORTING → RAPPORTS_EXPORTS
    'recapitulatif-financier-reglements': 'RAPPORTS_EXPORTS',
    'tresorerie-livre-caisse-mouvements': 'RAPPORTS_EXPORTS',
    'suivi-avoirs-dette-client': 'RAPPORTS_EXPORTS',
    'valorisation-stocks-alertes-penuries': 'RAPPORTS_EXPORTS',
    'anomalies-inventaire-stocks-negatifs': 'RAPPORTS_EXPORTS',
    'stocks-dormants-faible-rotation': 'RAPPORTS_EXPORTS',
    'audit-securite-exceptions-caisse': 'RAPPORTS_EXPORTS',
    'audit-lignes-paniers-antifraude': 'RAPPORTS_EXPORTS'
};

export const resolveGuideTarget = (tab, articleId = null) => {
    if (articleId && USER_GUIDE_ARTICLE_REDIRECTS[articleId]) {
        return { tab: USER_GUIDE_ARTICLE_REDIRECTS[articleId], articleId };
    }
    return { tab, articleId };
};
