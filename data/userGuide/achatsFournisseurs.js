export default {
    id: "ACHATS_FOURNISSEURS",
    title: "Achats, Fournisseurs & Réceptions",
    category: "TipTacCaisse",
    iconName: "Truck",
    color: "text-teal-600",
    articles: [
        {
            id: "annuaire-fournisseurs-conditions-achat",
            title: "1. Annuaire des Fournisseurs, contacts et conditions logistiques",
            meta: {
                roles: ["Manager", "Admin", "ou permission Fournisseurs"],
                path: "Back-Office → Catalogue & Articles → Annuaire Fournisseurs"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Centralisez vos partenaires commerciaux, leurs conditions d'achat (franco, minimum, frais d'approche, délais), leur catalogue d'articles lié et leur historique de commandes."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Store",
                            title: "Identité, contacts & seuils",
                            text: "Raison sociale, code trigramme (ex. `DUP`), SIRET, nom du commercial, téléphone/e-mail, **Franco de port (€)**, **Minimum de commande (€)**, **Délai moyen (jours)** et **Frais d'approche (%)** (intégrés au calcul de marge)."
                        },
                        {
                            icon: "Package",
                            title: "3 onglets par fiche fournisseur",
                            text: "**Logistique & Contact**, **Base Articles liée** (filtres *Actifs, Réassort bloqué, En rupture, Publiés Web* + raccourci stock [BTN: +]) et **Historique Achats**."
                        }
                    ]
                }
            ]
        },
        {
            id: "redaction-commande-achat-reassort",
            title: "2. Bon de Commande, colisage (PCB/MOQ) et Auto-Réassort",
            meta: {
                roles: ["Manager", "Admin", "ou permission Commandes Fournisseurs"],
                path: "Catalogue → Commandes d'Achat → [BTN: Nouvelle Commande]"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Préparez vos réapprovisionnements en respectant automatiquement les colisages (PCB), minimums produits (MOQ), seuils de commande et objectifs de franco de port."
                },
                {
                    type: "cards",
                    columns: 3,
                    items: [
                        {
                            icon: "Search",
                            title: "3 méthodes d'ajout",
                            text: "Recherche rapide, **Tiroir Catalogue** dépliable (variantes incluses) ou [BTN: Auto-Réassort] qui injecte en 1 clic tous les articles sous leur seuil d'alerte."
                        },
                        {
                            icon: "Package",
                            title: "PCB & MOQ stricts",
                            text: "Les boutons [BTN: +] / [BTN: -] progressent par multiples de PCB (et une saisie manuelle arrondit au multiple le plus proche). Le MOQ empêche toute quantité inférieure."
                        },
                        {
                            icon: "TrendingUp",
                            title: "Jauges Minimum & Franco",
                            text: "Calculent en direct le reste à commander jusqu'à **ATTEINT !** (minimum) et **FRANCO DÉBLOQUÉ !** (+ total HT avec frais d'approche)."
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "info",
                    title: "Cycle Brouillon → Envoyée",
                    text: "Dès le 1ᵉʳ article ajouté, le fournisseur est verrouillé. Sauvegardez en [BTN: Brouillon] pour reprendre plus tard, ou cliquez sur [BTN: Marquer Envoyée] pour attribuer le n° officiel (`CMD-10042`) et passer en attente de livraison."
                }
            ]
        },
        {
            id: "edition-documents-bon-commande-pointage-a4",
            title: "3. Édition A4 : Bon de Commande officiel et Fiche de Pointage",
            meta: {
                path: "Commandes d'Achat → Icône imprimante / enveloppe"
            },
            blocks: [
                {
                    type: "intro",
                    text: "À partir d'une même commande, TipTac édite deux documents A4 adaptés à leur destinataire — imprimables en PDF ou envoyés directement par e-mail au grossiste."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "FileText",
                            badge: "Pour le fournisseur",
                            title: "[BTN: Bon de Commande]",
                            text: "En-tête entreprise (SIRET, TVA), bloc destinataire + **Réf. Client**, réf. interne & fournisseur, quantités, PU HT, Total HT, code-barres CODE128 et cadre *Cachet & Signature*."
                        },
                        {
                            icon: "ClipboardList",
                            badge: "Pour la réserve",
                            title: "[BTN: Fiche de Pointage]",
                            text: "**Masquage total des prix**, code-barres scannable par ligne, colonnes *Qté Attendue* / *Pointage Réel*, zone *Anomalies de livraison* et *Visa Réceptionnaire*."
                        }
                    ]
                }
            ]
        },
        {
            id: "reception-marchandises-gestion-reliquats",
            title: "4. Réception de marchandises, litiges et reliquats automatiques",
            meta: {
                path: "Commandes d'Achat → Commande [KEY: ENVOYÉE] → Réception"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Valider la réception contrôle physiquement chaque colis, met à jour votre stock en temps réel et génère automatiquement un brouillon de reliquat pour les manquants."
                },
                {
                    type: "steps",
                    items: [
                        {
                            title: "Pointer les quantités reçues",
                            text: "Cliquez sur [BTN: Tout Recevoir] pour une livraison conforme, ou saisissez chaque quantité réelle : **Vert** (conforme), **Orange** (partiel), **Rouge** (0 reçu), **Violet +** (excédent)."
                        },
                        {
                            title: "Arbitrer les manquants (Reliquat auto)",
                            text: "Si un article est incomplet, choisissez **Valider et Générer le Reliquat** (crédite le reçu, clôture la commande et crée un brouillon `RELIQUAT de CMD-XXXX`) ou **Recevoir sans reliquat** (rupture définitive)."
                        },
                        {
                            title: "Entrée en stock & verrouillage comptable",
                            text: "Le stock physique est incrémenté, signé par l'opérateur et la commande passe en [KEY: REÇUE] en **Lecture Seule**."
                        }
                    ]
                }
            ]
        },
        {
            id: "suivi-historique-commandes-indicateurs",
            title: "5. Suivi des commandes, alertes de retard et relance e-mail",
            meta: {
                path: "Catalogue → Commandes d'Achat (Registre)"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Filtrez par statut ([KEY: Brouillons], [KEY: En Attente], [KEY: Reçues]), fournisseur ou numéro, repérez les retards et relancez le grossiste en 1 clic."
                },
                {
                    type: "list",
                    items: [
                        { label: "Alerte retard (> 7 jours ouvrés) :", text: "Une commande envoyée depuis plus de 7 jours ouvrés sans réception s'affiche avec un surlignage ambre **(En retard)**." },
                        { label: "Badges de conformité :", text: "**Vert** (réception parfaite), **Orange** (écart de quantité), **Rouge** (au moins une référence totalement absente)." },
                        { label: "Actions rapides sur ligne :", text: "[BTN: Envoyer par Email] pour relancer en 1 clic sans rouvrir la commande, ou [BTN: Imprimer] pour rééditer le bon A4 / la fiche de pointage." }
                    ]
                }
            ]
        }
    ]
};
