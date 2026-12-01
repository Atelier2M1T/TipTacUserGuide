export default {
    id: "CLIENTS_CRM",
    title: "Annuaire Clients, CRM & Fidélité",
    category: "TipTacCaisse",
    iconName: "Users",
    color: "text-purple-700",
    articles: [
        {
            id: "annuaire-consultation-colonnes",
            title: "1. Consultation de l'annuaire, recherche et colonnes sur mesure",
            meta: {
                path: "Back-Office → Clients & Fidélité → Annuaire Clients"
            },
            blocks: [
                {
                    type: "intro",
                    text: "L'Annuaire Clients centralise tous vos comptes Particuliers et Entreprises B2B créés sur vos caisses ou sur votre boutique en ligne."
                },
                {
                    type: "cards",
                    columns: 3,
                    items: [
                        {
                            icon: "Search",
                            title: "Recherche instantanée",
                            text: "Filtre à la frappe par nom, prénom, raison sociale, téléphone mobile ou adresse e-mail sans appuyer sur Entrée."
                        },
                        {
                            icon: "Sliders",
                            title: "Colonnes mémorisées",
                            text: "Via [BTN: Affichage], choisissez vos colonnes (*Type, Identité, Contact, Ville, Naissance, Fidélité, Dernier Achat, Opt-in*). Préférences enregistrées par poste."
                        },
                        {
                            icon: "RefreshCcw",
                            badge: "PLAN NETWORK",
                            title: "Synchro Cloud réseau",
                            text: "Actualise en 1 clic les nouvelles fiches créées sur vos autres magasins et réconcilie les soldes de points de fidélité réseau."
                        }
                    ]
                }
            ]
        },
        {
            id: "creation-edition-fiches-rgpd",
            title: "2. Création de fiche, formatage auto, doublons et RGPD",
            meta: {
                path: "Annuaire Clients → [BTN: Nouveau Client] • ou scan carte en caisse"
            },
            blocks: [
                {
                    type: "intro",
                    text: "TipTac sécurise la qualité de votre base dès la saisie : distinction Particulier / B2B, formatage automatique, dictionnaire INSEE hors-ligne et détection de doublons en temps réel."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "User",
                            title: "Mode Particulier",
                            text: "Civilité (`M.`, `Mme`, `M. & Mme`), Nom (auto MAJUSCULES), Prénom (majuscule initiale) et Date de naissance (anti-homonymes et offres anniversaires)."
                        },
                        {
                            icon: "Briefcase",
                            title: "Mode Professionnel (B2B)",
                            text: "Raison sociale obligatoire, SIRET (14 chiffres), SIREN (9 chiffres), TVA intra, code auxiliaire (`411...`), adresse de livraison distincte, e-mail facturation, plafond d'encours et tarif B2B ([LINK: FACTURATION_B2B#b2b-comptes-pro-plafonds-tarifs | Voir B2B])."
                        }
                    ]
                },
                {
                    type: "list",
                    items: [
                        { label: "Formatage & contact minimal :", text: "Téléphone normalisé sur 10 chiffres par paires (`06 12 34 56 78`), e-mail nettoyé en minuscules ; au moins un contact (**Téléphone, E-mail ou Adresse**) est obligatoire." },
                        { label: "Détecteur de doublons & Base INSEE hors-ligne :", text: "Alerte orange immédiate si un mobile ou e-mail existe déjà sur une autre fiche. Saisir un code postal français à 5 chiffres propose la liste officielle des communes INSEE même sans Internet." },
                        { label: "Profils & Remise Fixe (%) :", text: "Associez un profil (*Standard, VIP, CE, Revendeur, Association*) et une **Remise Fixe permanente** (verrouillée par permission de remise)." }
                    ]
                },
                {
                    type: "callout",
                    variant: "warning",
                    title: "Droit à l'oubli (RGPD) & blocage légal B2B (10 ans)",
                    text: "Le bouton [BTN: Anonymiser] efface définitivement les données nominatives tout en gardant les tickets scellés NF525. L'anonymisation est automatiquement bloquée si le client possède un encours B2B non nul ou une facture/avoir B2B émis depuis moins de **10 ans**."
                }
            ]
        },
        {
            id: "dossier-achats-sav-kpis",
            title: "3. Dossier Client : Achats, reprise SAV, fidélité et statistiques",
            meta: {
                path: "Fiche Client → [BTN: Historique] (3 onglets)"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Consultez en un clin d'œil toute la vie commerciale d'un client, reprenez un article au prix net exact payé à l'époque ou réimprimez un duplicata / facture A4."
                },
                {
                    type: "cards",
                    columns: 3,
                    items: [
                        {
                            icon: "ShoppingBag",
                            badge: "Onglet 1",
                            title: "Achats & Reprise SAV",
                            text: "Filtre [BTN: 3 Mois] / [BTN: 1 An] / [BTN: Tout] et recherche produit. Depuis la caisse, [BTN: Reprendre] réinjecte l'article en négatif au prix exact payé (remise proratisée). Boutons [BTN: Duplicata] et [BTN: Facture]."
                        },
                        {
                            icon: "Star",
                            badge: "Onglet 2",
                            title: "Avoirs & Points de fidélité",
                            text: "Affiche les bons/avoirs actifs (solde + échéance) et le journal des mouvements de points avec leur origine ([KEY: Ce Magasin], [KEY: Site Web], [KEY: Autre Magasin])."
                        },
                        {
                            icon: "BarChart3",
                            badge: "Onglet 3",
                            title: "Synthèse de Valeur",
                            text: "4 KPIs instantanés : **CA cumulé TTC**, **Panier Moyen**, **Passages Caisse** et **Dernière Visite**."
                        }
                    ]
                }
            ]
        },
        {
            id: "fusion-fiches-doublons",
            title: "4. Nettoyage de la base : Fusion de fiches doublons",
            meta: {
                path: "Annuaire Clients → [BTN: Fusion]"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Réunissez deux fiches créées en double au comptoir en conservant 100 % des achats, factures, avoirs et points cumulés."
                },
                {
                    type: "steps",
                    items: [
                        { title: "Sélectionner la Fiche Cible (Conservée)", text: "Choisissez la fiche la plus complète qui restera active dans l'annuaire." },
                        { title: "Sélectionner la Fiche Source (Absorbée)", text: "Sélectionnez le doublon à masquer (la fiche cible est automatiquement exclue de la recherche)." },
                        { title: "Confirmer le bilan de transfert", text: "Vérifiez le face-à-face et cliquez sur [BTN: Confirmer la fusion] : achats, factures, avoirs et points sont transférés et cumulés sur la fiche conservée." }
                    ]
                },
                {
                    type: "callout",
                    variant: "warning",
                    title: "Garde-fou comptable B2B",
                    text: "La fusion bloque l'absorption d'une fiche source qui détient des encours, factures, avoirs ou règlements B2B : conservez toujours la fiche portant l'historique B2B comme **Fiche Cible**."
                }
            ]
        },
        {
            id: "moteur-regles-fidelite",
            title: "5. Moteur de Fidélité : Barème, 3 modes et exclusions",
            meta: {
                plan: "Forfait CONNECT ou supérieur",
                path: "Paramètres → Fidélité"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Configurez votre taux d'acquisition (par défaut `1 € = 1 Pt`), votre seuil de déclenchement (ex. `200 pts = 5,00 €`), la validité des bons (ex. `6 mois`), la **Prime de Bienvenue** et vos règles d'exclusion."
                },
                {
                    type: "widget",
                    name: "pos-vouchers-loyalty",
                    caption: "Comparez les 3 modes de distribution disponibles au comptoir (Bon papier, Palier virtuel direct ou Cagnotte libre €)."
                },
                {
                    type: "callout",
                    variant: "tip",
                    title: "Protection de vos marges",
                    text: "Activez **Exclure les articles déjà remisés** pour éviter de créditer des points sur des produits en promo, ou cochez [BTN: Exclure de la fidélité] individuellement sur une fiche produit."
                }
            ]
        },
        {
            id: "ajustement-points-conformite",
            title: "6. Ajustement manuel des points et traçabilité NF525",
            meta: {
                roles: ["Manager", "Admin avec permission Fidélité"],
                path: "Fiche Client → Icône crayon sur le solde de points"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Pour régulariser un solde (oubli de carte, geste commercial ou correction), choisissez [BTN: Créditer] ou [BTN: Déduire], indiquez le nombre de points et sélectionnez obligatoirement un motif sécurisé."
                },
                {
                    type: "callout",
                    variant: "warning",
                    title: "Audit inaltérable NF525",
                    text: "Aucun ajustement manuel n'est possible sans motif sélectionné : chaque opération est horodatée, signée par le responsable et consignée dans le registre d'audit de sécurité."
                }
            ]
        },
        {
            id: "import-smart-sync-excel",
            title: "7. Importation Smart Sync et export Excel de la Base Clients",
            meta: {
                path: "Clients & Fidélité → Import / Export"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Chargez un fichier `.xlsx` ou `.csv` avec auto-mapping des colonnes et mise à jour anti-doublon intelligente, ou téléchargez une sauvegarde complète de votre annuaire."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Upload",
                            title: "Smart Sync anti-doublon",
                            text: "Associe automatiquement vos en-têtes (Nom, Prénom, Société, SIRET, Mobile, E-mail, CP, Points, Code-barres…). Met à jour uniquement les champs modifiés sur les fiches déjà connues sans altérer leur historique d'achats."
                        },
                        {
                            icon: "Download",
                            title: "Export tableur complet",
                            text: "Extrait l'intégralité de vos fiches (coordonnées, soldes de points, opt-in marketing, dates de naissance) pour vos sauvegardes ou analyses."
                        }
                    ]
                }
            ]
        },
        {
            id: "migration-base-pos",
            title: "8. Migration depuis un ancien logiciel (Sas local Clients)",
            meta: {
                path: "Clients → [BTN: Migration Base POS] (sélecteur [BTN: Clients] / [BTN: Articles])"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Préparez l'historique de votre ancien logiciel (Euresto, Clyo, Zelty, RoverCash…) dans un sas tampon strictement local : seuls les clients qui repassent en magasin sont validés et transférés vers TipTac."
                },
                {
                    type: "steps",
                    items: [
                        {
                            title: "Étape 1 — Chargement multi-fichiers & jointure",
                            text: "Importez un ou plusieurs tableurs (`.xlsx`, `.xls`, `.csv`). L'assistant gère les colonnes homonymes et relie automatiquement les tables séparées (ex. Identité + Points) sur le numéro de carte."
                        },
                        {
                            title: "Étape 2 — Exclusion des cartes inactives & mapping",
                            text: "Filtrez automatiquement les cartes désactivées ou obsolètes puis associez uniquement les colonnes utiles."
                        },
                        {
                            title: "Étape 3 — Nettoyage, aperçu & injection",
                            text: "Nettoyage des numéros de carte factices, séparation Nom/Prénom, harmonisation des civilités, fusion mobile/fixe et normalisation CP 5 chiffres. Suivez les compteurs *En attente / Migrés / Fusionnés* et purgez en fin de transition."
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "tip",
                    title: "Bascule progressive au comptoir & Sas Articles",
                    text: "Voir [LINK: TERMINAL_VENTE#crm-fidelite-qualite | Fiche client en caisse] pour la validation au scan de l'ancienne carte, et [LINK: CATALOGUE_PIM#migration-base-articles-pos | Sas de Migration Articles] pour le catalogue."
                }
            ]
        }
    ]
};
