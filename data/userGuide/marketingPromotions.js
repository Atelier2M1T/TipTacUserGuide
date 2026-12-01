export default {
    id: "MARKETING_PROMOTIONS",
    title: "Marketing, Promos & Titres Cadeaux",
    category: "TipTacCaisse",
    iconName: "Target",
    color: "text-rose-600",
    articles: [
        {
            id: "gestion-offres-promotions",
            title: "1. Moteur d'Offres Commerciales, Codes Promo et IA",
            meta: {
                roles: ["Manager", "Admin"],
                plan: "Forfait CONNECT ou supérieur",
                path: "Back-Office → Marketing & Promos → Promotions"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Programmez et pilotez vos offres magasin, Web ou omnicanales depuis un annuaire filtrable sur 6 onglets ([BTN: Toutes], [BTN: Actives], [BTN: Planifiées], [BTN: Désactivées], [BTN: Expirées], [BTN: Archives]) avec filtres par canal, ciblage, mécanique (et magasin sur Cloud) et interrupteur d'activation directe — ou laissez la barre IA configurer le formulaire en une phrase."
                },
                {
                    type: "section",
                    title: "Suivi des performances et rentabilité des promotions ([BTN: Bilan])"
                },
                {
                    type: "list",
                    items: [
                        { label: "Vue 30 jours auto & colonne Performances :", text: "À l'ouverture du module, la période commune bascule automatiquement sur les **30 derniers jours** (puis restaure votre période précédente à la sortie) pour afficher un bandeau de synthèse et les performances par ligne." },
                        { label: "Tiroir détaillé [BTN: Bilan & Performances] :", text: "Mesure **utilisations, quantités, clients uniques, CA net promo TTC, coût des remises et marge nette HT**, l'**Effet Halo** (panier moyen avec promo + CA généré sur articles hors promo), l'**Impact Avant / Pendant** et le taux de retour des bons différés (Caisse vs Web / multi-sites Cloud)." }
                    ]
                },
                {
                    type: "callout",
                    variant: "tip",
                    title: "Configuration assistée par IA",
                    text: "Tapez en langage naturel *« Fais 20 % sur le rayon Outillage ce week-end »* : l'assistant nomme l'offre, sélectionne la famille, paramètre le taux, les dates et les jours actifs automatiquement."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Globe",
                            title: "Canaux & Codes Promo",
                            text: "**Omnicanal** (caisse + site), **Magasin Seul** (auto au scan ou via Code Promo dans [BTN: Actions]) ou **Web Seul** (avec code restrictif ex. `HIVER2026`)."
                        },
                        {
                            icon: "Target",
                            title: "Ciblage & Priorités",
                            text: "Global (`P-5`), Famille (`P-20`), Catégorie (`P-30`), Fournisseur (`P-40`), Sélection d'articles (`P-50`) ou Panier Global (`P-60`). Options : période, **Happy Hour**, jours actifs, *Réservé fidélité* et *Promo cumulable*."
                        }
                    ]
                }
            ]
        },
        {
            id: "mecaniques-commerciales-calcul",
            title: "2. Mécaniques Promotionnelles et Calculs en Caisse",
            meta: {
                path: "Promotions → Nouvelle Opération → Type de mécanique"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Le moteur évalue le panier en direct à chaque scan et ventile toujours les réductions au prorata exact des lignes pour une conformité TVA irréprochable."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Percent",
                            badge: "1. Remises directes",
                            title: "Pourcentage, Montant fixe & Prix cassé",
                            text: "Remise `%` (dès 1 ou N unités), remise `€` fixe par article, ou **Prix Fixe Imposé** (ex. passe l'article à 9,99 €)."
                        },
                        {
                            icon: "Layers",
                            badge: "2. Volumes & Lots",
                            title: "BXGY, Lots, Nᵉ à -X % & Dégressif",
                            text: "**N achetés = X offerts** (déduit les moins chers au prorata), **Prix par lot** (« 3 pour 15 € »), **Nᵉ à -X %** et **Prix dégressif** selon la quantité."
                        },
                        {
                            icon: "Gift",
                            badge: "3. Fidélité & Différé",
                            title: "Points ×N, Cashback & Bon différé",
                            text: "**Multiplicateur de points**, **Cashback** (bon d'achat imprimé en fin de ticket — même sans client sauf option obligatoire — ou converti en points) et **Bon d'achat différé (€)** ciblé avec dates et rayon de validité."
                        },
                        {
                            icon: "ShoppingBag",
                            badge: "4. Panier & Web",
                            title: "Paliers, Tranches & Port offert",
                            text: "Remise panier **STRICT** (-10 € dès 100 €) ou **TRANCHE** (-10 € par tranche de 50 €), et **Frais de port offerts** sur la boutique Web dès un seuil."
                        }
                    ]
                }
            ]
        },
        {
            id: "generateur-bons-titres-cadeaux",
            title: "3. Générateur de Bons d'Achat, Titres Cadeaux et Avoirs",
            meta: {
                path: "Marketing / Clients → Bons d'Achat → Onglet [BTN: Générateur]"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Émettez des titres de paiement sécurisés à code-barres CODE128 (anonymes ou nominatifs), imprimables en ticket thermique 80 mm ou en bon cadeau A4 personnalisé."
                },
                {
                    type: "list",
                    items: [
                        { label: "Valeur & restrictions :", text: "Montant facial, dates de début/fin, restriction **Famille / Catégorie**, **Minimum d'achat**, *Exclure les articles en promo* et *Usage unique strict* (sans reliquat)." },
                        { label: "Anonyme vs Nominatif :", text: "**Mode Anonyme** (quantité en rafale pour jeux-concours/événements) ou **Mode Nominatif** (lié aux fiches clients cochées, bloqué sur tout autre compte en caisse)." },
                        { label: "Double format d'impression :", text: "**Thermique 80 mm** (logo, valeur, restrictions, CODE128) ou **A4 pleine page** avec filigrane de sécurité et message de courtoisie personnalisé." }
                    ]
                }
            ]
        },
        {
            id: "suivi-rachat-titres-email",
            title: "4. Suivi des Encours, Taux de Rachat et Envoi par E-mail",
            meta: {
                path: "Bons d'Achat → Onglet [BTN: Historique]"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Pilotez la rentabilité de vos bons émis (**Volume Émis**, **Taux de Rachat %**, **CA Absorbé €**) et agissez en masse sur vos titres en circulation."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Tag",
                            title: "Filtres & statuts en direct",
                            text: "Filtrez par origine ([BTN: Tous], [BTN: Manuels], [BTN: Cashback]) et repérez les statuts : **ACTIF** (vert), **J-X AVANT EXPIRATION** (alerte < 7 j), **UTILISÉ** (gris) ou **EXPIRÉ / ANNULÉ** (rouge)."
                        },
                        {
                            icon: "Mail",
                            title: "Envoi groupé & Révocation",
                            text: "Cochez plusieurs lignes pour expédier les bons dématérialisés via **Brevo** ([BTN: Envoyer par email]) ou annuler définitivement une série perdue/litigieuse ([BTN: Révoquer] → solde à 0 €)."
                        }
                    ]
                }
            ]
        },
        {
            id: "studio-emailing-drag-and-drop",
            title: "5. Éditeur de Campagnes E-mail par Glisser-Déposer",
            meta: {
                plan: "Forfait COMMERCE ou supérieur",
                path: "Marketing & Promos → Campagnes E-mail"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Composez des newsletters professionnelles par glisser-déposer grâce aux 8 blocs modulaires, aux variables dynamiques cliquables et à la liaison directe avec vos promotions de caisse."
                },
                {
                    type: "list",
                    items: [
                        { label: "8 blocs modulaires :", text: "*Logo Magasin*, *Titre*, *Paragraphe*, *Image / Bannière* (avec bouton superposé), *Combo Image / Texte*, *Bouton d'action*, *Réseaux Sociaux* et **Catalogue Produit**." },
                        { label: "Bloc Catalogue intelligent :", text: "Jusqu'à **12 produits** (mode Détaillé ou Compact) avec détection automatique des promotions actives en caisse (prix barré + badge rouge `-20 %` ou `2+1`)." },
                        { label: "Variables cliquables & conformité :", text: "`{{prenom}}`, `{{enseigne}}`, `{{adresse}}`, `{{telephone}}`, `{{horaires}}`, `{{horaires_speciaux}}` et réseaux sociaux. Mentions légales et lien de désinscription injectés automatiquement en pied de page." }
                    ]
                }
            ]
        },
        {
            id: "campagnes-sms-segmentation-routage",
            title: "6. Campagnes SMS, Segmentation CRM et Suivi de Distribution",
            meta: {
                plan: "Forfait COMMERCE ou supérieur",
                path: "Marketing & Promos → [BTN: Diffuseur SMS] & Historique"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Ciblez finement votre fichier clients (Opt-in obligatoire) et envoyez des SMS directs avec simulateur smartphone, calcul des segments et suivi des performances."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Phone",
                            title: "Simulateur SMS & contrôle crédits",
                            text: "Aperçu en direct avec `{{prenom}}` et mention légale auto `STOP au 36000`. Calcule caractères, **segments** (160 car. puis 153) et coût en crédits Brevo (blocage si solde insuffisant)."
                        },
                        {
                            icon: "Users",
                            title: "Segmentation CRM & Statistiques",
                            text: "Croisez **Opt-in**, Particulier/B2B, civilité, département, mois anniversaire, tranche d'âge, solde de points et récence d'achat (< 30 j ou inactifs > 90 j / 1 an). Suivi *Distribués, Ouvertures %, Clics, Rejets* + planification e-mail et brouillons."
                        }
                    ]
                }
            ]
        },
        {
            id: "configuration-brevo-modeles-transactionnels",
            title: "7. Serveur d'Expédition (Brevo) et 11 Modèles Transactionnels",
            meta: {
                roles: ["Admin"],
                path: "Configuration → E-mails & Envois • Modèles d'e-mails"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Connectez votre compte **Brevo** pour garantir la délivrabilité de vos tickets numériques, factures, notifications Click & Collect et campagnes marketing."
                },
                {
                    type: "list",
                    items: [
                        { label: "Paramétrage Brevo :", text: "Renseignez votre **Clé API v3** (`xkeysib-...`), votre **e-mail vérifié**, votre **nom d'expéditeur SMS** (11 car. max sans espace) et cliquez sur [BTN: Héberger mon logo] pour publier votre logo sur le Cloud." },
                        { label: "11 modèles personnalisables :", text: "**Documents** (*Ticket, Facture, Devis, Bon/Carte*) et **Commandes Web** (*Confirmation, Reçu Paiement, Validée, Prête, Expédiée, Annulée, Demande d'avis*), partageant un **pied de page universel** configurable avec vos [LINK: PARAMETRES_MAGASIN#mentions-legales-conformite-nf525 | Mentions légales]." }
                    ]
                },
                {
                    type: "callout",
                    variant: "warning",
                    title: "Blocs Systèmes Obligatoires protégés",
                    text: "Les blocs légaux (récapitulatif panier, ventilation TVA, code-barres carte cadeau) peuvent être déplacés dans la mise en page mais ne peuvent jamais être supprimés."
                }
            ]
        }
    ]
};
