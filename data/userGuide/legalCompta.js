export default {
    id: "LEGAL_COMPTA",
    title: "Légal, Compta & Contrôle DGFIP",
    category: "TipTacCaisse",
    iconName: "Shield",
    color: "text-blue-800",
    articles: [
        {
            id: "hub-expert-comptable",
            title: "1. Hub Expert-Comptable (Exports mensuels & Plan Comptable)",
            meta: {
                roles: ["Admin", "Manager avec permission"],
                path: "Back-Office → Légal & Compta → Hub Expert-Comptable"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Sélectionnez le mois calendaire (ex. `2026-04`) pour télécharger en 1 clic les 4 fichiers comptables prêts pour votre cabinet, ou transmettez la liasse mensuelle directement vers TipTac Cloud."
                },
                {
                    type: "section",
                    title: "Les 4 exports mensuels du Hub"
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "TrendingUp",
                            badge: "Journal VT + FA/BQ",
                            title: "1. Journal des Ventes & Liasse B2B",
                            text: "Recettes HT (`707000`, `701000`, `706000`), acomptes (`419110`), avoirs/cartes cadeaux (`419100`, `488700`), ventes B2B à facturer (`418100`), TVA par taux (`445712`, `445711`, `445715`, `445718`), encaissements (`512000`, `531000`, `511200`, `512001`) et arrondis/indemnités (`658000` / `758000`). Inclut les journaux B2B **FA / BQ** et les registres CSV B2B."
                        },
                        {
                            icon: "DollarSign",
                            badge: "Journal OD",
                            title: "2. Journal de Caisse (OD)",
                            text: "Historique chronologique de tous les mouvements hors ventes : apports de monnaie, achats de fournitures, prélèvements direction et dépôts d'espèces en banque."
                        },
                        {
                            icon: "TrendingDown",
                            title: "3. Démarque Comptable Réelle",
                            text: "Isole strictement les pertes, casses, vols et périmés valorisés au **Prix d'Achat HT réel** (en excluant les erreurs de saisie) pour la déduction comptable."
                        },
                        {
                            icon: "Box",
                            title: "4. État des Stocks Valorisé",
                            text: "Photographie comptable à l'instant T (`Quantité × PA HT`), excluant automatiquement les articles non gérés et les fiches dossiers parentes (Maîtres)."
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "tip",
                    title: "Transmission Cloud vers le siège ([PLAN: CONNECT+])",
                    text: "Le bouton [BTN: Pousser vers le Cloud] compile la liasse mensuelle complète et la dépose directement dans l'espace du siège. En cas de facturation B2B tardive sur un mois déjà exporté, la liasse est automatiquement marquée à régénérer."
                }
            ]
        },
        {
            id: "historique-z-nf525",
            title: "2. Historique des Clôtures Z et réédition de duplicatas",
            meta: {
                path: "Back-Office → Légal & Compta → Clôtures Journalières (Z)"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Consultez l'ensemble des clôtures Z scellées depuis le premier jour d'activité, vérifiez instantanément les badges d'écart (vert ou rouge) et rééditez des duplicatas certifiés."
                },
                {
                    type: "callout",
                    variant: "tip",
                    title: "Accès direct au Ticket X en cours",
                    text: "En haut à droite de l'écran, [BTN: Éditer Ticket X (en cours)] permet de consulter ou imprimer la situation provisoire de la journée sans la clôturer ([LINK: SESSIONS_CLOTURES#ticket-x-lecture-intermediaire | Voir Ticket X])."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Printer",
                            title: "Duplicata thermique ([BTN: Visualiser])",
                            text: "Affiche le détail complet du Z (TVA, paiements, dépôts, mouvements de tiroir) et permet un retirage thermique portant obligatoirement la mention `*** DUPLICATA ***`."
                        },
                        {
                            icon: "FileText",
                            title: "Rapport d'archive A4 ([BTN: EXPORT A4])",
                            text: "Met en page la clôture en 4 blocs (CA & TVA, Flux caisse, Modes de règlement, Contrôle tiroirs par poste) avec signature SHA-256, prêt pour archivage classeur ou PDF."
                        }
                    ]
                }
            ]
        },
        {
            id: "archives-periodiques",
            title: "3. Archives Fiscales et scellement périodique (Mensuel / Annuel)",
            meta: {
                roles: ["Admin", "ou permission Archives Fiscales"],
                path: "Back-Office → Légal & Compta → Archives Fiscales"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Conformément à l'article 88 de la loi de finances et à NF525, TipTac détecte automatiquement les mois et exercices clos en attente de scellement cryptographique."
                },
                {
                    type: "steps",
                    items: [
                        {
                            title: "Repérer les périodes échues",
                            text: "La tuile orange [BTN: Clôture Mensuelle] et la tuile rouge [BTN: Clôture Annuelle] affichent un compteur des périodes en attente (ou passent en vert [BTN: TOUT EST À JOUR])."
                        },
                        {
                            title: "Sceller dans l'ordre chronologique strict",
                            text: "Cliquez sur la période la plus ancienne (ex. [BTN: CLÔTURER AVRIL 2026]) puis confirmez l'action irréversible : TipTac compile les Z de la période et inscrit le sceau dans le registre."
                        },
                        {
                            title: "Exporter le Registre des Archives Légales",
                            text: "Cliquez sur [BTN: Télécharger le Registre (.CSV)] pour obtenir la liste complète des sceaux (période, CA TTC, empreinte NF525, Cumul Perpétuel) pour vos auditeurs."
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "warning",
                    title: "Chronologie verrouillée",
                    text: "Il est strictement impossible de clôturer un mois en cours avant son dernier jour d'exploitation, ni de sauter un mois antérieur non scellé."
                }
            ]
        },
        {
            id: "controle-dgfip",
            title: "4. Contrôle Fiscal DGFIP et fichiers d'audit inaltérables",
            meta: {
                roles: ["Admin", "ou permission Contrôle DGFIP"],
                path: "Back-Office → Légal & Compta → Contrôle Fiscal DGFIP"
            },
            blocks: [
                {
                    type: "callout",
                    variant: "warning",
                    title: "Zone réservée aux contrôles fiscaux et auditeurs",
                    text: "Ces 3 archives brutes et inaltérables répondent aux exigences du Livre des Procédures Fiscales (LPF). Pour votre comptabilité courante mensuelle, utilisez plutôt le **Hub Expert-Comptable**."
                },
                {
                    type: "cards",
                    columns: 3,
                    items: [
                        {
                            icon: "FileText",
                            badge: "{SIREN}FEC{AAAAMMJJ}.txt",
                            title: "1. Fichier FEC Officiel",
                            text: "Format texte tabulé (TSV) normé DGFIP : journaux `VT` (ventes/Z), `FA` (factures B2B avec comptes auxiliaires `411...`) et `BQ` (règlements Back-Office), équilibrés au centime."
                        },
                        {
                            icon: "Lock",
                            badge: "Bande_Controle_Tickets.csv",
                            title: "2. Bande de Contrôle",
                            text: "Audit exhaustif ticket par ticket et ligne par ligne : horodatage à la seconde, vendeur, TVA, remises ligne et prorata remises panier, paiements et signature SHA-256 de chaque ticket."
                        },
                        {
                            icon: "Shield",
                            badge: "Grand_Livre_Clotures.csv",
                            title: "3. Grand Livre des Z",
                            text: "Historique complet des clôtures Z du mois : CA HT/TTC, ventilation des paiements, contrôle physique tiroir (théorique, réel, écart), **Cumul Perpétuel TTC** et signature SHA-256."
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "tip",
                    title: "Vérification cryptographique instantanée",
                    text: "Les empreintes SHA-256 chaînées permettent à un vérificateur DGFIP de prouver immédiatement sur son outil d'audit qu'aucune vente ni clôture n'a été modifiée, supprimée ou insérée a posteriori."
                }
            ]
        }
    ]
};
