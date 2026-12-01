export default {
    id: "ANALYTICS_REPORTING",
    title: "Tableaux de Bord & Pilotage Commercial",
    category: "TipTacCaisse",
    iconName: "BarChart3",
    color: "text-emerald-700",
    articles: [
        {
            id: "moteur-reporting-exports-normes",
            title: "1. Moteur de Reporting, Impression PDF et Exports CSV Normés",
            meta: {
                roles: ["Manager", "Admin"],
                path: "Statistiques & Reporting • Barre d'en-tête commune"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Tous les écrans statistiques de TipTac partagent un socle d'impression A4 et d'export CSV normé garantissant des documents propres et conformes NF525 pour votre gestion et votre cabinet comptable."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Download",
                            title: "[BTN: Export CSV] enrichi",
                            text: "Compile le tableau affiché avec un en-tête institutionnel (raison sociale, ville, SIRET, date d'extraction) et un nom de fichier horodaté (ex. `recapitulatif_financier_2026-07-05_14h41.csv`)."
                        },
                        {
                            icon: "Printer",
                            title: "[BTN: Imprimer / PDF] (A4)",
                            text: "Masque automatiquement les filtres et boutons d'interface pour produire un document A4 net (bascule auto en Paysage sur les tableaux larges) avec logo, mentions légales complètes et mention **Conforme aux normes NF525**."
                        }
                    ]
                }
            ]
        },
        {
            id: "affluence-frequentation-horaire",
            title: "2. Affluence Horaire (7h–21h), Jours de la Semaine et Planning",
            meta: {
                path: "Statistiques → Affluence Magasin"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Mesurez la cadence de passages en caisse heure par heure et jour par jour pour dimensionner au plus juste la présence de vos équipes aux heures de pointe."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Clock",
                            title: "Histogramme horaire comparatif (7h–21h)",
                            text: "Superpose l'activité de la période active (barres turquoise) face à **N-1** (barres grises). Le survol d'une tranche horaire (ex. 11h–12h) affiche le volume exact de tickets et son évolution."
                        },
                        {
                            icon: "Calendar",
                            title: "7 cartes journalières & filtrage ciblé",
                            text: "Affiche le nombre moyen de tickets, l'évolution N-1 et le panier moyen du Lundi au Dimanche. **Cliquez sur un jour** (ex. Samedi) pour isoler sa courbe horaire ; cliquez sur [BTN: ✕ Voir tout] pour réinitialiser."
                        }
                    ]
                }
            ]
        },
        {
            id: "marges-rentabilite-pareto",
            title: "3. Marges, Rentabilité par Rayon et Loi de Pareto (80/20)",
            meta: {
                path: "Statistiques → Marges & Rentabilité / Performances Rayons"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Mesurez le bénéfice net réel généré par votre point de vente (CA HT moins Coût d'Achat HT) et repérez les références vitales qui portent votre résultat."
                },
                {
                    type: "cards",
                    columns: 3,
                    items: [
                        {
                            icon: "TrendingUp",
                            title: "3 KPIs de santé",
                            text: "**CA HT Période**, **Bénéfice Net (Marge €)** et **Taux de Marge Moyen (%)** calculés en direct sur la période choisie."
                        },
                        {
                            icon: "Layers",
                            title: "Rayons & Top 50 Produits",
                            text: "Compare vos familles (volumes, CA HT, marge €, taux %) face au **Top 50 Produits** classé par bénéfice décroissant."
                        },
                        {
                            icon: "Star",
                            title: "Principe de Pareto (80/20)",
                            text: "Isole vos **15 articles moteurs** et met en surbrillance la zone critique des **80 % de marge cumulée** pour ne jamais subir de rupture sur vos références stratégiques."
                        }
                    ]
                }
            ]
        },
        {
            id: "comparateur-ab-evenements",
            title: "4. Comparateur A/B Avancé (Strict vs Retail) et Temps Forts",
            meta: {
                path: "Statistiques → Comparateur A/B"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Mesurez l'impact réel d'une opération commerciale, d'une fête ou d'un aléa météo en confrontant deux périodes calendaires jour par jour."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Calendar",
                            title: "Presets d'événements commerciaux",
                            text: "Bibliothèque prête à l'emploi (*Saint-Valentin, Fête des Mères, Pâques, Black Friday, Soldes, Noël, jours fériés…*) qui remplit automatiquement la **Période A (Réf)** et la **Période B (Comp)**."
                        },
                        {
                            icon: "ArrowUpDown",
                            title: "Alignement -1 an (STRICT) vs -364 j (RETAIL)",
                            text: "**-1 an (STRICT)** compare date pour date ; **-364 j (RETAIL)** (52 semaines) aligne exactement les jours de la semaine (ex. samedi contre samedi) pour une analyse non faussée."
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "tip",
                    title: "Lecture jour par jour",
                    text: "Cliquez sur [BTN: COMPARER] pour afficher les deltas sur le **CA HT**, les **Ventes** et le **Panier Moyen**, l'histogramme double indexé (J1, J2, J3…) avec bascule métrique et le tableau détaillé."
                }
            ]
        },
        {
            id: "crm-analytique-palmares-fidelite",
            title: "5. CRM Analytique, Palmarès Clients et Journal de Fidélité",
            meta: {
                path: "Statistiques → Analyse Clients / Historique Fidélité"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Évaluez le taux d'identification au comptoir, le surcroît de panier généré par vos clients fidèles et détectez automatiquement les bons clients à relancer."
                },
                {
                    type: "list",
                    items: [
                        { label: "KPIs CRM :", text: "**Taux d'identification (% du CA)**, **Impact Panier Moyen** (identifié vs anonyme), **Recrutement** de nouveaux comptes et **Points en circulation** (passif fidélité)." },
                        { label: "Palmarès Top 50 Clients :", text: "Classement par CA cumulé (Particulier / Pro), visites, panier moyen et solde de points avec coordonnées cliquables." },
                        { label: "Journal d'audit Fidélité :", text: "Trace chaque crédit/débit de points par motif (vente, cagnotte, retour, ajustement manuel) et par canal ([KEY: Ce Magasin], [KEY: Site Web], [KEY: Réseau])." }
                    ]
                },
                {
                    type: "callout",
                    variant: "warning",
                    title: "Alerte Risque de Perte (90 jours)",
                    text: "Si un client du palmarès n'est pas passé depuis plus de **90 jours**, le badge rouge **Risque Perte** s'affiche pour vous permettre de le relancer rapidement (SMS / offre de reconquête)."
                }
            ]
        },
        {
            id: "performances-equipe-indice-vente",
            title: "6. Performances de l'Équipe, Part de CA et Indice de Vente",
            meta: {
                path: "Statistiques → Performances Équipe"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Chaque collaborateur dispose d'une carte synthétique basée exclusivement sur les tickets validés et scellés NF525 pour un pilotage équitable des objectifs et primes."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Users",
                            title: "Contribution commerciale",
                            text: "**Chiffre d'Affaires TTC**, **Part CA (%)** dans le total magasin, volume de **Tickets** finalisés et **Panier Moyen**."
                        },
                        {
                            icon: "TrendingUp",
                            title: "Indice de vente (Articles / ticket)",
                            text: "Jauge visuelle mesurant le nombre moyen d'articles par ticket — l'indicateur clé de la vente additionnelle et du conseil au comptoir."
                        }
                    ]
                }
            ]
        },
        {
            id: "ecommerce-demandes-demarque-reporting",
            title: "7. Audit E-Commerce, Demandes Clients et Démarque de Stock",
            meta: {
                path: "Statistiques → WebReport / Demandes Clients / Démarque"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Trois vues opérationnelles pour piloter votre logistique Click & Collect, transformer les recherches clients en ventes et chiffrer vos pertes de stock."
                },
                {
                    type: "cards",
                    columns: 3,
                    items: [
                        {
                            icon: "Globe",
                            badge: "Plan Commerce",
                            title: "E-Commerce & Chrono Prépa",
                            text: "CA Web, panier en ligne, **Chrono Préparation** (minutes entre commande et statut *Prête*), reste à encaisser au retrait et répartition Drive vs Livraison."
                        },
                        {
                            icon: "ClipboardList",
                            title: "Demandes Clients en caisse",
                            text: "Registre des articles réclamés mais absents : quantité, budget, échéance, coordonnées client et actions rapides [BTN: Commandée], [BTN: Traitée] ou création fiche catalogue."
                        },
                        {
                            icon: "TrendingDown",
                            title: "Audit Démarque & Casse",
                            text: "Sorties hors-vente ([KEY: CASSE], [KEY: VOL], [KEY: PÉRIMÉ], [KEY: ERREUR]) valorisées au **Prix d'Achat HT** (symbole `≈` si estimé sur marge rayon ; erreurs barrées)."
                        }
                    ]
                }
            ]
        },
        {
            id: "suivi-devis-commandes-acomptes",
            title: "8. Suivi des Devis, Commandes, Acomptes (419110) et Réservations",
            meta: {
                plan: "Disponible dès Starter (et multi-sites sur Cloud)",
                path: "Statistiques → Devis & Acomptes"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Pilotez au quotidien l'ensemble de vos devis, commandes clients avec acomptes, sommes restant dues et marchandises réservées en magasin."
                },
                {
                    type: "section",
                    title: "4 KPIs de suivi & filtres par statut"
                },
                {
                    type: "list",
                    items: [
                        { label: "4 indicateurs clés :", text: "**Commandes en cours**, **Acomptes détenus (419110)**, **Solde restant à encaisser** et **Réservations stock actives** (unités bloquées hors stock Web)." },
                        { label: "Filtres & recherche transversale :", text: "Onglets avec compteurs ([BTN: Tous], [BTN: Commandes], [BTN: Devis], [BTN: Soldées], [BTN: Remboursées], [BTN: Abandons], [BTN: Annulés]) + recherche par n° `DEV-...`, client, vendeur ou libellé d'article." },
                        { label: "Alertes & inspection :", text: "Badges [KEY: Stock réservé] et alerte rouge [KEY: Expiré] si la date limite de retrait est dépassée. Clic sur l'œil pour ouvrir la chronologie des mouvements ([BTN: Ticket #...] cliquable) ou réimprimer le devis A4." }
                    ]
                }
            ]
        }
    ]
};
