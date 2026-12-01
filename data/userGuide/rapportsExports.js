export default {
    id: "RAPPORTS_EXPORTS",
    title: "Trésorerie, Stocks & Audits Comptables",
    category: "TipTacCaisse",
    iconName: "Archive",
    color: "text-slate-700",
    articles: [
        {
            id: "recapitulatif-financier-reglements",
            title: "1. Récapitulatif Financier, Ventilation Règlements et Historique N-1",
            meta: {
                roles: ["Manager", "Admin"],
                path: "Statistiques → Récapitulatif Financier"
            },
            blocks: [
                {
                    type: "intro",
                    text: "La vision macro-économique complète de votre établissement : explorez votre activité par **Année → Mois → Jour** en croisant performances commerciales et ventilation exacte des paiements."
                },
                {
                    type: "section",
                    title: "Arborescence chronologique & traitement des acomptes"
                },
                {
                    type: "list",
                    items: [
                        { label: "Granularité dépliable :", text: "Cliquez sur [BTN: +] pour déplier Année → Mois → Jour, ou basculez en 1 clic avec [BTN: ▼ Tout développer] / [BTN: ▲ Réduire tout] (impression auto en A4 Paysage)." },
                        { label: "Indicateurs & règlements :", text: "**CA HT**, **Évol. N-1**, **Marge €**, **CA TTC**, **Tickets**, **Panier Moyen** et ventilation stricte (**CB, Espèces, Chèques, Avoirs, Cartes Cadeaux, Fidélité, Web**)." },
                        { label: "Rigueur comptable acomptes :", text: "Le **CA HT** et la **Marge €** reflètent l'activité réelle hors avances clients ([KEY: 419110]) et indemnités ([KEY: 758000]), tandis que le **CA TTC** et les colonnes règlements retracent fidèlement chaque flux encaissé ou remboursé." }
                    ]
                },
                {
                    type: "callout",
                    variant: "tip",
                    title: "Import de votre historique N-1 avec simulateur de TVA",
                    text: "Venant d'un ancien logiciel ? Importez votre fichier tableur pour activer immédiatement les comparatifs N-1. Si votre ancien export ne contenait que le TTC, le **curseur de TVA moyenne (0 % à 20 %)** recalcule dynamiquement l'estimation HT sans altérer vos écritures réelles."
                }
            ]
        },
        {
            id: "tresorerie-livre-caisse-mouvements",
            title: "2. Livre de Caisse Espèces, Trésorerie & Mouvements Manuels (OD)",
            meta: {
                roles: ["Manager", "Admin"],
                path: "Statistiques → Trésorerie & Livre de Caisse"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Suivez au centime près la position physique de vos espèces et réconciliez automatiquement chaque fermeture de session poste par poste, sans écart fantôme."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Coins",
                            badge: "Onglet 1",
                            title: "Livre de Caisse Espèces (Équilibré)",
                            text: "4 cartes de synthèse (**Report à Nouveau**, **Total Entrées**, **Total Sorties & Banque**, **Solde Tiroir + Écarts cumulés**) et journal continu avec calcul exact du solde à la fermeture de chaque session (y compris à cheval sur minuit ou en multi-postes)."
                        },
                        {
                            icon: "Sliders",
                            badge: "Onglet 2",
                            title: "Mouvements Manuels & Audit (OD)",
                            text: "Isole les opérations hors ventes (**Apports**, **Dépôts Banque/Coffre**, **Frais**) avec classement **Top 5 des motifs de sortie** et bouton [BTN: Afficher ouvertures 0€] pour inclure ou masquer les ouvertures flash."
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "info",
                    title: "Export CSV comptable toujours croissant",
                    text: "Quel que soit votre tri à l'écran, [BTN: Export CSV] exporte toujours le Livre de Caisse en ordre chronologique croissant depuis le report initial afin que la colonne **Solde Tiroir €** s'additionne exactement ligne par ligne."
                }
            ]
        },
        {
            id: "suivi-avoirs-dette-client",
            title: "3. Suivi des Avoirs, Titres Cadeaux et Encours de Dette Client",
            meta: {
                path: "Statistiques → Suivi des Avoirs"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Mesurez votre passif client (avoirs retours, cartes cadeaux, bons de fidélité en circulation) et compensez facilement la trésorerie inter-magasins en réseau."
                },
                {
                    type: "list",
                    items: [
                        { label: "3 indicateurs clés :", text: "**Total Émis (Période)**, **Encours Actif (Dette Client)** restant dû et **Taux d'utilisation (%)**." },
                        { label: "Parcours multi-sites :", text: "Indique le magasin émetteur ([ICON: Store | 14 | text-blue-600]) et le magasin consommateur ([ICON: MapPin | 14 | text-red-600]) pour les compensations de fin de mois." },
                        { label: "Échéances & ticket source :", text: "Badges [KEY: Bientôt] (< 15 jours) et [KEY: Expiré], plus accès direct au justificatif d'origine en cliquant sur [BTN: Ticket N°...]." }
                    ]
                }
            ]
        },
        {
            id: "valorisation-stocks-alertes-penuries",
            title: "4. Valorisation des Stocks, Répartition par Rayon et Pénuries",
            meta: {
                path: "Statistiques → Valorisation Stocks"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Quantifiez instantanément la trésorerie immobilisée en réserve et en magasin, et repérez les urgences de réassort avant la rupture."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Box",
                            title: "Double valorisation & rayons",
                            text: "**Valeur Stock (Achat HT)** (Qté × PA HT), **CA Potentiel (Vente TTC)** et ventilation par rayon avec volume d'unités et **Marge Potentielle**."
                        },
                        {
                            icon: "AlertTriangle",
                            title: "Filtres pénuries & non gérés",
                            text: "Basculez entre [BTN: Tout], [BTN: Alertes] (≤ stock min) et [BTN: Ruptures] (≤ 0), avec option [BTN: Inclure non gérés] si besoin."
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "warning",
                    title: "Exclusion comptable des fiches Maîtres",
                    text: "Pour garantir une valorisation exacte sans double comptage, le calcul et l'export CSV excluent automatiquement les dossiers parents (Produits Maîtres) pour ne compter que les variantes physiques."
                }
            ]
        },
        {
            id: "anomalies-inventaire-stocks-negatifs",
            title: "5. Anomalies d'Inventaire et Stocks Négatifs",
            meta: {
                path: "Statistiques → Anomalies d'Inventaire"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Isolez tous les articles passés en stock négatif (oubli de réception, conflit Web, démarque non saisie) et régularisez-les sans quitter l'écran."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "RefreshCcw",
                            title: "Remise à zéro en 1 clic",
                            text: "L'icône de rotation réaligne immédiatement le stock à `0` tout en consignant un mouvement d'ajustement tracé dans l'audit logistique."
                        },
                        {
                            icon: "Settings",
                            title: "Fiche article & exports",
                            text: "Ouvrez directement la fiche produit pour vérifier les mouvements ou lancer un réassort, et exportez l'état du déficit HT en **PDF A4** ou **CSV**."
                        }
                    ]
                }
            ]
        },
        {
            id: "stocks-dormants-faible-rotation",
            title: "6. Stocks Dormants, Faible Rotation et Gel du Réassort",
            meta: {
                path: "Statistiques → Faible Rotation & Stocks Dormants"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Repérez le capital immobilisé qui ne tourne plus, bloquez les commandes automatiques fournisseurs en 1 clic et préparez vos opérations de déstockage."
                },
                {
                    type: "list",
                    items: [
                        { label: "Filtres combinés :", text: "**Période** ([BTN: 3 mois] / [BTN: 6 mois] / [BTN: 12 mois] / [BTN: 24 mois]), **Taux d'écoulement** ([BTN: 0 %], [BTN: ≤ 10 %], [BTN: ≤ 25 %]) et **Statut réassort**." },
                        { label: "Chiffrage du capital dormant :", text: "Affiche stock actuel, ventes sur la période, % d'écoulement et **Valeur Immo. HT**." },
                        { label: "Actions immédiates :", text: "Basculez [ICON: Ban | 14 | text-red-600] **Geler / Débloquer le réassort** pour stopper les commandes auto, ou ouvrez la fiche produit pour lancer une promotion." }
                    ]
                }
            ]
        },
        {
            id: "audit-securite-exceptions-caisse",
            title: "7. Audit de Sécurité et Journal des Exceptions Caisse",
            meta: {
                roles: ["Manager", "Admin"],
                path: "Statistiques → Audit & Sécurité"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Supervisez toutes les opérations dérogatoires effectuées sur vos terminaux et ouvrez en 1 clic la copie certifiée du ticket source."
                },
                {
                    type: "list",
                    items: [
                        { label: "3 KPIs de vigilance :", text: "**Total Remises Forcées (€)**, **Volume des Retours (€)** et **Indice de vigilance** (nombre total d'exceptions)." },
                        { label: "5 filtres par nature :", text: "[BTN: Remises] (ligne, 100 % offert, prix forcé, remise globale), [BTN: Retours], [BTN: Points] (avec motif obligatoire), [BTN: Corrections] (moyen de paiement NF525) et [BTN: Affectations] (rattachement client a posteriori)." },
                        { label: "Inspection du ticket :", text: "Chaque ligne consigne l'horodatage à la seconde, le collaborateur, le client et l'impact financier ; cliquez sur [BTN: N° Ticket] pour inspecter la vente complète." }
                    ]
                }
            ]
        },
        {
            id: "audit-lignes-paniers-antifraude",
            title: "8. Audit Anti-Fraude des Lignes & Paniers (Boîte Noire)",
            meta: {
                roles: ["Manager", "Admin"],
                path: "Statistiques → Audit des Lignes & Paniers"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Le cœur du dispositif anti-coulage : retrace seconde par seconde toutes les retouches, suppressions et annulations effectuées sur les paniers en cours de saisie."
                },
                {
                    type: "widget",
                    name: "pos-audit-risks",
                    caption: "Le moteur évalue automatiquement chaque événement et chaque session selon son contexte (avant ou après ouverture du paiement)."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Layers",
                            title: "Mode Accordéon (Sessions) & Mode Liste",
                            text: "Regroupe par session de panier (UUID) avec badge de risque global et perte cumulée, ou affiche toutes les lignes à plat avec tri par vendeur, action ou montant."
                        },
                        {
                            icon: "Eye",
                            title: "Boîte Noire & filtre Suspicions Fortes",
                            text: "[BTN: Voir la séquence globale] rejoue chronologiquement toute la session (ajouts, retouches, paiements). [BTN: Suspicions Fortes] isole instantanément les risques élevés (Rouge)."
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "info",
                    title: "Actions Caisse & Codes Promo",
                    text: "Les événements [KEY: Action Caisse] et [KEY: Code Promo] figurent dans le journal pour une traçabilité complète, mais un article offert via une action caisse autorisée ne génère pas de fausse alerte anti-fraude."
                }
            ]
        }
    ]
};
