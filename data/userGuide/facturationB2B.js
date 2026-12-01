export default {
    id: "FACTURATION_B2B",
    title: "Facturation B2B, Encours & Factur-X",
    category: "TipTacCaisse",
    iconName: "Briefcase",
    color: "text-indigo-700",
    articles: [
        {
            id: "b2b-comptes-pro-plafonds-tarifs",
            title: "1. Comptes Professionnels, plafonds d'encours et tarification B2B",
            meta: {
                roles: ["Permission Gestion crédit & comptes B2B"],
                path: "[LINK: CLIENTS_CRM#creation-edition-fiches-rgpd | Annuaire Clients] → Onglet Professionnel"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Transformez vos fiches clients Pro en comptes à terme dotés d'un plafond d'encours consolidé, d'une tarification dédiée et d'une facturation conforme **Factur-X (EN 16931)** et **Décret 2022-1299**."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Building",
                            title: "Identité légale & Crédit B2B",
                            text: "Renseignez **Raison Sociale**, **SIRET (14)**, **SIREN (9)**, **TVA intra**, **Code auxiliaire** (`411...`), **E-mail facturation** et **Adresse de livraison distincte** (chantier/dépôt).",
                            bullets: [
                                "[BTN: Autoriser le paiement en compte] + **Plafond d'encours (€)** (consolidé réseau dès [PLAN: CONNECT]).",
                                "[BTN: Compte bloqué] avec motif journalisé, délai (`0/30/45/60 j`), mode (`COMPTANT`, `NET`, `FIN_DE_MOIS`, `LE_10`) et fréquence (`MENSUELLE`, `QUINZAINE`, `IMMEDIATE`)."
                            ]
                        },
                        {
                            icon: "Calculator",
                            title: "Les 2 modes de tarification B2B",
                            text: "Choisissez le régime tarifaire adapté à chaque client professionnel :",
                            bullets: [
                                "**`PRIX_VENTE_REMISE`** : remise fixe % sur PV TTC avec arbitrage « le meilleur l'emporte » face aux promos rayon.",
                                "**`PA_HT_COEFF`** : calcul automatique `PA HT × Coefficient` (ex. `× 1,25`) avec alerte immédiate si PA manquant ou risque de revente à perte."
                            ]
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "warning",
                    title: "Protections légales RGPD (10 ans) & blocage de fusion",
                    text: "L'anonymisation est bloquée si le client possède un encours non nul ou une facture/avoir B2B de moins de **10 ans** (art. L123-22). L'outil [BTN: Fusion] bloque l'absorption d'une fiche source portant un historique B2B."
                }
            ]
        },
        {
            id: "b2b-ventes-en-compte-comptoir",
            title: "2. Ventes « En compte » au comptoir et déblocage plafond Manager",
            meta: {
                path: "Terminal Caisse → Encaissement → [BTN: En Compte]"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Le bouton [BTN: En Compte] s'active dès qu'un client Pro habilité et non bloqué est rattaché au panier. TipTac contrôle en temps réel son encours total (factures ouvertes + tickets/BL à facturer + panier en cours)."
                },
                {
                    type: "callout",
                    variant: "warning",
                    title: "Règles strictes au comptoir",
                    text: "**Pas de paiement mixte** (le ticket passe en totalité sur l'encours), **aucun point fidélité** généré, et tout **retour** sur un ticket `EN_COMPTE` se fait exclusivement en `EN_COMPTE` (jamais en espèces ni en CB)."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Lock",
                            title: "Déblocage plafond par PIN Manager",
                            text: "En cas de dépassement de plafond, un responsable muni de [PERM: Déblocage plafond B2B] saisit son PIN et un motif explicite (consignés dans l'audit anti-fraude)."
                        },
                        {
                            icon: "FileText",
                            title: "Justificatif non acquitté",
                            text: "La caisse imprime un justificatif de passage / BL non acquitté sans mouvement dans le tiroir espèces ni dans la télécollecte TPE."
                        }
                    ]
                }
            ]
        },
        {
            id: "b2b-bl-externes-facturables",
            title: "3. Bons de livraison externes facturables et cessions internes",
            meta: {
                path: "[LINK: LOGISTIQUE_STOCKS#sorties-b2b-externes-bl-a4 | Logistique → Sorties B2B & Externes]"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Expédiez de la marchandise depuis la réserve ou facturez des prestations sur Bon de Livraison A4, avec quantités décimales (`2,50 m²`, `12,75 kg`) et lignes libres hors catalogue."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Truck",
                            badge: "CESSION_INTERNE",
                            title: "1. Cession Interne",
                            text: "Prêts, démonstrations ou cessions internes : valorisé au **PA HT** sur le bon interne, sans impact sur l'encours client."
                        },
                        {
                            icon: "FileText",
                            badge: "BL_A_FACTURER",
                            title: "2. BL à facturer (B2B)",
                            text: "Décrémente le stock (`SORTIE_B2B`), s'ajoute à l'encours non facturé (contrôle plafond) et **masque strictement vos PA HT** sur le BL A4 remis au client."
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "info",
                    title: "Annulation avant facturation uniquement",
                    text: "Tant qu'un BL n'est pas intégré dans une facture émise, il peut être annulé (restitution de stock tracée). Une fois facturé, seul un **Avoir B2B** peut le corriger."
                }
            ]
        },
        {
            id: "b2b-tableau-bord-factures-facturx",
            title: "4. Encours, Balance âgée, Facturation B2B & Factur-X",
            meta: {
                roles: ["Permission Facturation B2B"],
                path: "Back-Office → Facturation B2B & Encours"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Pilotez vos créances (Non échu, Échu, En attente de facturation et **Balance Âgée** : `1–30 j`, `31–60 j`, `61–90 j`, `> 90 j`) et émettez vos factures/avoirs inaltérables prêts pour Factur-X."
                },
                {
                    type: "steps",
                    items: [
                        {
                            title: "1. Brouillon (Unitaire ou Génération par lot)",
                            text: "Regroupez en 1 clic les tickets `EN_COMPTE` et `BL_A_FACTURER` d'une période (ex. fin de mois). Modifiable ou supprimable tant qu'il reste à l'état [KEY: BROUILLON]."
                        },
                        {
                            title: "2. Émission atomique inaltérable ([KEY: FAC-YYYY-XXXX])",
                            text: "[BTN: Émettre la facture] attribue un numéro séquentiel continu, génère le scellement cryptographique, le `facturx_json` (EN 16931), les mentions du Décret 2022-1299 et fige un **PDF A4 original** en lecture seule."
                        },
                        {
                            title: "3. Avoir B2B ([KEY: AVO-YYYY-XXXX]) & Duplicata ACQUITTÉE",
                            text: "Créez un avoir total ou partiel qui vient en déduction du reste à payer. Une fois la facture soldée, tout duplicata téléchargé porte le tampon **ACQUITTÉE**. Envoi par e-mail unitaire ou par lot."
                        }
                    ]
                }
            ]
        },
        {
            id: "b2b-reglements-lettrage-releve",
            title: "5. Règlements (Back-Office & Comptoir), lettrage et Relevé",
            meta: {
                roles: ["Permission Règlements B2B"],
                path: "Back-Office → Facturation B2B • Caisse → Règlement Facture"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Encaissez les factures B2B par virement/chèque en Back-Office (Journal `BQ`) ou directement au comptoir (`REGLEMENT_FACTURE` en CB/espèces/chèque, exclu du CA du jour), avec lettrage multi-factures."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "CheckCircle",
                            title: "Lettrage multi-factures & centimes",
                            text: "Ventilez un virement sur plusieurs factures (auto du plus ancien au plus récent ou manuel) : statut `EMISE` → `PARTIELLEMENT_PAYEE` → `PAYEE`. Gestion propre des écarts de quelques centimes."
                        },
                        {
                            icon: "FileText",
                            title: "Relevé de compte client (PDF A4)",
                            text: "Depuis la fiche client B2B, [BTN: Relevé de compte] édite son grand-livre chronologique (factures, avoirs, règlements, solde progressif et balance âgée)."
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "warning",
                    title: "Rejet d'impayé : jamais de suppression",
                    text: "Un règlement validé n'est jamais effacé : utilisez [BTN: Annuler / Rejeter] avec motif obligatoire pour générer une contre-passation horodatée et rouvrir le solde des factures lettrées."
                }
            ]
        },
        {
            id: "b2b-comptabilite-fec-liasse",
            title: "6. Comptabilité B2B (418100 / 411000), Z, FEC et liaison Cloud",
            meta: {
                path: "[LINK: LEGAL_COMPTA#hub-expert-comptable | Hub Expert-Comptable] • Clôture Z"
            },
            blocks: [
                {
                    type: "intro",
                    text: "TipTac relie automatiquement ventes en compte, factures B2B, règlements et exports DGFIP sans aucun double comptage de chiffre d'affaires."
                },
                {
                    type: "list",
                    items: [
                        { label: "Vente comptoir (`EN_COMPTE`) — Journal [KEY: VT] :", text: "CA HT + TVA comptabilisés au jour de vente en contrepartie du compte d'attente **`418100`** (Clients — factures à établir). Intégré au CA du Z mais hors tiroir/TPE." },
                        { label: "Émission Facture / Avoir — Journal [KEY: FA] :", text: "Solde `418100` vers **`411000`** (ou compte auxiliaire client) et comptabilise le CA/TVA des `BL_A_FACTURER` repris." },
                        { label: "Règlement — Journal [KEY: BQ] / Comptoir :", text: "Crédite `411000` contre `512000`/`511200`. Au comptoir (`REGLEMENT_FACTURE`), entre dans le contrôle tiroir/TPE du Z mais est exclu du CA du jour." },
                        { label: "FEC & Liasse mensuelle :", text: "Le **FEC** embarque `VT`, `FA` et `BQ` ; la liasse inclut `Registre_Factures_B2B` et `Reglements_B2B` (marquage auto à régénérer en cas de facturation tardive). Pilotage multi-sites disponible sur [LINK: TIPTAC_CLOUD#cloud-facturation-encours-b2b | TipTac Cloud]." }
                    ]
                }
            ]
        }
    ]
};
