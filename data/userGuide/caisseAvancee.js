export default {
    id: "CAISSE_AVANCEE",
    title: "Devis, Retours, Clavier & Audit",
    category: "TipTacCaisse",
    iconName: "ClipboardList",
    color: "text-teal-700",
    articles: [
        {
            id: "devis-cartes-cadeaux-documents",
            title: "1. Devis, commandes avec acompte, cartes cadeaux et justificatifs",
            meta: {
                path: "Cockpit Caisse → [BTN: Devis] • Écran de fin de vente"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Du devis A4 signé jusqu'à la commande avec acompte ventilé multi-TVA, la vente de cartes cadeaux ou l'envoi dématérialisé du ticket, le terminal couvre tout le cycle documentaire."
                },
                {
                    type: "section",
                    title: "Mode Devis : Devis direct ou Commande avec acompte"
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "FileText",
                            badge: "DEV-xxx",
                            title: "[BTN: DEVIS (Direct)]",
                            text: "Enregistre le panier sans encaissement et édite un devis A4 normé (coordonnées, tableau de TVA, date de validité, encadré « Bon pour accord »). Rechargeable en 1 clic au comptoir."
                        },
                        {
                            icon: "Wallet",
                            badge: "CMD-xxx",
                            title: "[BTN: ACOMPTE (Commande / Résa)]",
                            text: "Transforme le panier en commande client ferme avec suivi d'acompte (client obligatoire), choix rapide [BTN: 10%] [BTN: 20%] [BTN: 30%] [BTN: 50%] ou montant libre, et calcul instantané du reste à payer."
                        }
                    ]
                },
                {
                    type: "steps",
                    items: [
                        {
                            title: "Facture d'acompte certifiée (Compte 419110)",
                            text: "Conformément à l'art. 269 du CGI, TipTac ventile automatiquement l'acompte au prorata de chaque taux de TVA de la commande (ex. 20 % et 10 %) sur le compte [KEY: 419110]. Les points de fidélité ne sont crédités qu'au règlement de la facture de solde."
                        },
                        {
                            title: "Réservation de stock & date limite de retrait",
                            text: "Activez [BTN: Réserver le stock en magasin] pour bloquer physiquement les articles disponibles (immédiatement déduits du stock Web). Les articles hors stock restent marqués « sur commande »."
                        },
                        {
                            title: "Reprise en caisse pour encaissement du solde",
                            text: "Lors du retrait, TipTac recharge le panier verrouillé, injecte les lignes négatives [KEY: Déduction acompte versé] ([KEY: 419110]) et ne demande que le solde. Le règlement édite la **Facture de solde**, libère la réservation et décrémente définitivement le stock."
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "warning",
                    title: "Intégrité lors de la reprise d'une commande",
                    text: "Pendant la reprise d'un devis ou d'une commande en caisse, les lignes, le client et le bouton [BTN: Devis] sont verrouillés pour préserver la ventilation de TVA par taux. Pour réajuster une commande non soldée, videz le panier en cours."
                },
                {
                    type: "section",
                    title: "Cartes Cadeaux, Click & Collect et formats de justificatifs"
                },
                {
                    type: "cards",
                    columns: 3,
                    items: [
                        {
                            icon: "Gift",
                            title: "Cartes Cadeaux",
                            text: "L'encaissement d'un article Carte Cadeau imprime un bon thermique sécurisé (montant facial, date limite, code-barres CODE128 reconnu sur tout le réseau)."
                        },
                        {
                            icon: "Globe",
                            title: "Click & Collect Web",
                            text: "Importez une commande Web préparée dans le panier : TipTac déduit les paiements Web et calcule automatiquement l'avoir ou le remboursement partiel en cas de manquant."
                        },
                        {
                            icon: "Printer",
                            title: "3 formats en fin de vente",
                            text: "**Ticket thermique** haute vitesse, **Facture A4 / PDF** (avec IBAN & TVA) ou **Envoi par e-mail** ([BTN: Par Email]) si l'adresse du client est renseignée."
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "tip",
                    title: "Code-barres retour rapide à 10 chiffres (CODE128)",
                    text: "Chaque ticket physique imprimé porte en pied un code-barres unique à 10 chiffres : bippez-le simplement à la douchette pour rouvrir instantanément la vente d'origine lors d'un retour."
                }
            ]
        },
        {
            id: "historique-retours-nf525",
            title: "2. Historique des ventes, retours, devis/commandes et NF525",
            meta: {
                path: "Cockpit Caisse → [BTN: Ventes] (touche [KEY: Fin])"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Le Centre de Contrôle des ventes rassemble toutes les transactions scellées (conformes NF525), la gestion des retours au prorata, les duplicatas certifiés et le suivi complet des devis et commandes."
                },
                {
                    type: "section",
                    title: "Recherche multicritères, retours au prorata et duplicatas"
                },
                {
                    type: "cards",
                    columns: 3,
                    items: [
                        {
                            icon: "Search",
                            title: "Recherche instantanée",
                            text: "Filtrez par dates, client, numéro séquentiel, montant au centime près, mode de règlement — ou scannez directement le code-barres du ticket."
                        },
                        {
                            icon: "RotateCcw",
                            title: "Retours au prorata exact",
                            text: "TipTac calcule les quantités encore retournables et répercute au prorata les remises globales et l'éco-participation d'origine pour rembourser le montant net réellement perçu."
                        },
                        {
                            icon: "ShieldCheck",
                            title: "Duplicatas NF525",
                            text: "Chaque réimpression thermique ou A4 porte la mention indélébile « Duplicata », la signature cryptographique NF525 et son horodatage certifié."
                        }
                    ]
                },
                {
                    type: "section",
                    title: "Onglet « Devis & Commandes » : suivi, acompte et annulation"
                },
                {
                    type: "paragraph",
                    text: "Filtrez les dossiers par statut ([BTN: Tous], [BTN: En cours], [BTN: Devis], [BTN: Commandes], [BTN: Soldées], [BTN: Annulées / Abandon]) et suivez le **Total document**, les **Acomptes versés**, le **Reste à payer** et la date d'échéance. Depuis un dossier ouvert, vous pouvez cliquer sur [BTN: ENCAISSER EN CAISSE] / [BTN: SOLDER EN CAISSE], encaisser un [BTN: + ACOMPTE], activer/libérer la réservation de stock ou annuler le dossier."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "RotateCcw",
                            badge: "Remboursement",
                            title: "1. Annulée (remboursée)",
                            text: "Restitue l'intégralité des sommes versées (Avoir, CB, Espèces ou Chèque), émet un **Avoir d'acompte** certifié, annule la TVA ([KEY: 419110]) et libère le stock réservé. Si l'acompte incluait un moyen non remboursable en numéraire (avoir, bon, fidélité, TR, ANCV), le remboursement est verrouillé en **Avoir client**."
                        },
                        {
                            icon: "AlertTriangle",
                            badge: "Désistement",
                            title: "2. Abandonnée (acompte conservé)",
                            text: "Aucune sortie de caisse : TipTac émet un **Justificatif d'abandon à 0,00 € TTC**, solde l'avance ([KEY: 419110]), reverse la TVA collectée, constate une indemnité hors TVA (compte [KEY: 758000] à 0 %) et libère le stock."
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "warning",
                    title: "Correction de moyen de paiement ([PERM: Manager]) et tickets d'acompte",
                    text: "Tant que la clôture Z du jour n'est pas passée, un manager peut rectifier un moyen de paiement (ex. Espèces → CB). NF525 interdisant toute altération, TipTac génère un ticket miroir **[ANNUL. PAIEMENT]** puis une nouvelle vente rectifiée. Les tickets liés au cycle d'acompte (*Facture d'acompte*, *Facture de solde*, *Avoir d'acompte*, *Abandon*) sont verrouillés contre cette rectification ; sur une facture de solde, seuls les articles physiques restent retournables."
                }
            ]
        },
        {
            id: "personnalisation-clavier-tactile",
            title: "3. Clavier tactile de vente, personnalisation et mode édition",
            meta: {
                roles: ["Permission Édition Clavier"],
                path: "Clavier tactile POS → Icône crayon en haut à droite"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Le clavier tactile constitue votre poste de pilotage quotidien : lecture instantanée du stock, des promos et des variantes en mode vente, et studio complet de personnalisation en mode édition."
                },
                {
                    type: "section",
                    title: "Mode Vente vs Mode Édition (repères visuels & barre d'outils)",
                    subtitle: "Basculez entre Mode Vente et Mode Édition pour explorer les repères de chaque touche et les outils d'administration."
                },
                {
                    type: "widget",
                    name: "pos-touch-keyboard",
                    caption: "En mode édition, un liseré orange de 4 px entoure la grille. Les onglets portant un cadenas sont verrouillés par le Siège."
                },
                {
                    type: "section",
                    title: "Onglets, sous-grilles et onglets masqués"
                },
                {
                    type: "list",
                    items: [
                        { label: "Géométrie par onglet :", text: "De **2×2 jusqu'à 15×15 cases** selon la densité voulue, avec réorganisation des onglets par glisser-déposer horizontal." },
                        { label: "Sous-grilles automatiques :", text: "Toucher un rayon, une catégorie, une sélection multiple ou un Produit Maître déploie une sous-grille dédiée avec le bouton noir [BTN: Retour] fixe en case 1." },
                        { label: "Onglets masqués intelligents :", text: "Invisibles dans la barre supérieure et ouverts via une touche passerelle ; dès qu'un article est ajouté, le clavier revient automatiquement sur l'onglet d'origine." }
                    ]
                },
                {
                    type: "section",
                    title: "Les 4 types d'action configurables sur une touche"
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Box",
                            badge: "1. PRODUIT",
                            title: "Article unique ou sélection multiple",
                            text: "Cliquez sur [BTN: Lier direct] pour un article, ou cochez plusieurs références puis [BTN: Créer le dossier] pour créer instantanément une touche de regroupement sans modifier le catalogue."
                        },
                        {
                            icon: "Layers",
                            badge: "2. DOSSIER",
                            title: "Rayons & Catégories",
                            text: "Liez une famille entière ou une sous-catégorie pour ouvrir automatiquement tous les articles rattachés dans une sous-grille."
                        },
                        {
                            icon: "ArrowRight",
                            badge: "3. NAVIGATION",
                            title: "Passerelle vers un autre onglet",
                            text: "Bascule en 1 appui vers un autre onglet (y compris un onglet masqué)."
                        },
                        {
                            icon: "Zap",
                            badge: "4. ACTION CAISSE",
                            title: "Raccourci d'action commerciale",
                            text: "Épingle une [LINK: PARAMETRES_MAGASIN#actions-caisse-rapides | Action Caisse rapide] (icône éclair ⚡, sans badge de prix)."
                        }
                    ]
                },
                {
                    type: "section",
                    title: "Studio visuel, déplacement par appui long & sauvegarde Cloud"
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "SquarePen",
                            title: "Onglet « Rapide »",
                            text: "Libellé d'affichage (sans altérer le ticket), police (12 / 16 / 20 px), styles & alignement, **contraste Auto noir/blanc** et nuancier de 45 teintes (avec mode Teinte translucide)."
                        },
                        {
                            icon: "ImageIcon",
                            title: "Onglet « Avancé »",
                            text: "[BTN: Photo Article] en 1 clic, import PC (recadré et compressé automatiquement en 400×400 px), option image plein fond avec bandeau flouté, ou bibliothèque d'icônes vectorielles (S / M / L / XL)."
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "tip",
                    title: "Appui long (500 ms), duplication & diffusion multi-caisses",
                    text: "Maintenez une touche **500 ms** en mode édition pour la déplacer directement : si la case cible est occupée, TipTac propose d'**Intervertir**, **Écraser** ou **Annuler**. Utilisez **Dupliquer** pour cloner une mise en forme, et les boutons Cloud ([ICON: Upload | 14 | text-emerald-600] / [ICON: Download | 14 | text-indigo-700]) pour synchroniser vos claviers entre plusieurs caisses."
                }
            ]
        },
        {
            id: "securite-audit-caisse",
            title: "4. Sécurité, Audit des retouches et Abandon de panier",
            meta: {
                path: "Journal d'Audit Anti-Fraude • Contrôle temps réel en caisse"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Toute action qui réduit le total d'un panier (suppression d'article, remise manuelle, baisse de prix/quantité, Action Caisse ou Code Promo) est consignée dans le journal d'Audit Anti-Fraude avec son contexte et son impact financier."
                },
                {
                    type: "section",
                    title: "Classification automatique par niveau de risque"
                },
                {
                    type: "widget",
                    name: "pos-audit-risks",
                    caption: "Le contexte temporel (avant vs après ouverture de l'écran d'encaissement) détermine automatiquement la gravité de l'événement."
                },
                {
                    type: "section",
                    title: "Vidage sécurisé & protection contre l'abandon de caisse"
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Trash2",
                            title: "Vidage du panier (Corbeille)",
                            text: "Propose d'abord des alternatives douces ([BTN: Mettre en attente], [BTN: Créer un Devis]). Si le vidage est confirmé, un **motif obligatoire** (Erreur de saisie, Abandon client, Paiement refusé…) et la composition exacte du panier sont envoyés dans l'audit."
                        },
                        {
                            icon: "ShieldAlert",
                            title: "Sortie avec panier ouvert",
                            text: "Tenter de quitter la caisse avec des articles non encaissés ouvre la modale bloquante **« Panier non encaissé ! »** : [BTN: Mettre en attente & Quitter] (recommandé), [BTN: Abandonner & Quitter...] (motif écrit obligatoire) ou [BTN: Rester en caisse]."
                        }
                    ]
                }
            ]
        }
    ]
};
