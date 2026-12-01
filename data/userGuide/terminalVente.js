export default {
    id: "TERMINAL_VENTE",
    title: "Vendre au Comptoir (Caisse)",
    category: "TipTacCaisse",
    iconName: "ShoppingCart",
    color: "text-amber-600",
    articles: [
        {
            id: "ergonomie-dispositions",
            title: "1. Ergonomie du terminal, dispositions, écran client et Copilote POS",
            meta: {
                roles: ["Manager", "Admin"],
                path: "[LINK: PARAMETRES_MAGASIN#identite-horaires-visuels | Configuration Magasin] → Interfaces et Écrans"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Le terminal de vente TipTac s'adapte à la configuration physique de votre comptoir, à la diagonale de votre écran tactile et au rythme de votre activité commerciale — sans redémarrage."
                },
                {
                    type: "section",
                    title: "6 dispositions d'écran et inversion Gaucher / Droitier",
                    subtitle: "Cliquez sur une disposition ou basculez en mode Gaucher pour visualiser instantanément l'organisation de l'écran."
                },
                {
                    type: "widget",
                    name: "pos-layouts",
                    caption: "Aperçu interactif — les 6 agencements et l'inversion miroir s'appliquent à chaud depuis les paramètres d'interface."
                },
                {
                    type: "callout",
                    variant: "tip",
                    title: "Où changer la disposition ?",
                    text: "Rendez-vous dans [LINK: PARAMETRES_MAGASIN#identite-horaires-visuels | Configuration Magasin & Matériel], onglet **Interfaces et Écrans**. L'inversion Gaucher / Droitier bascule le panier, les totaux et le cockpit en miroir en un clic."
                },
                {
                    type: "section",
                    title: "Densité d'affichage du panier",
                    subtitle: "Adaptez la hauteur des lignes entre confort de lecture et capacité d'affichage sur écran tactile 15 pouces."
                },
                {
                    type: "widget",
                    name: "pos-cart-density",
                    caption: "Basculez entre Confortable et Compact (36 px) pour comparer le nombre d'articles visibles sans défilement."
                },
                {
                    type: "section",
                    title: "Afficheur et Écran Client Déporté (Double Écran TV)",
                    subtitle: "Thème Sombre, Clair ou Personnalisé, ratio réglable (60/40, 55/45 ou 50/50), carrousel promotionnel, QR Code et confidentialité RGPD."
                },
                {
                    type: "widget",
                    name: "pos-customer-display",
                    caption: "Testez les 3 états, les 3 thèmes (Sombre, Clair, Personnalisé) et l'affichage du QR Code sur l'écran client."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Crown",
                            badge: "Volet gauche",
                            title: "Accueil, Carrousel, QR Code & Fidélité",
                            text: "Personnalisable en thème **Sombre TipTac**, **Clair épuré** ou **Couleurs personnalisées** (accent + mise en avant) :",
                            bullets: [
                                "**En veille** : horaires du magasin, appel fidélité, promos actives, **carrousel jusqu'à 6 visuels** (3 à 30 s) et **QR Code** (avis Google, site web…).",
                                "**Client identifié** : confidentialité réglable (*Nom complet*, *Initiales* ou *Masqué*), solde fidélité (Palier ou Cagnotte) masquable à la demande.",
                                "**Remerciement** : message de fin de vente personnalisable (0 à 30 s) avec option QR Code."
                            ]
                        },
                        {
                            icon: "ShoppingCart",
                            badge: "Volet droit",
                            title: "Panier interactif & Économies",
                            text: "Défile automatiquement au fil du scan (taille de police *Compact*, *Normal* ou *Large*) et valorise chaque avantage :",
                            bullets: [
                                "**Promotions** : prix barré, cadeaux offerts et macarons de points bonus.",
                                "**Économies** : remises fidélité / pro et bandeau « Vous économisez au total : X € ».",
                                "**Total dynamique** : vert foncé en vente, orange contrasté pour un avoir ou un retour."
                            ]
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "info",
                    title: "Mode Règlement en direct",
                    text: "Dès l'ouverture de la fenêtre d'encaissement sur la caisse, l'écran client passe en surimpression floutée : il décompte au centime près les règlements mixtes déjà perçus (acomptes, bons d'achat, carte bancaire) et isole en très gros caractères le **Reste à payer**."
                },
                {
                    type: "section",
                    title: "Copilote Comptoir intégré (Aide contextuelle F1 & Appui long)",
                    subtitle: "Une aide non bloquante accessible directement en pleine vente pour former rapidement vos équipes."
                },
                {
                    type: "cards",
                    columns: 3,
                    items: [
                        {
                            icon: "HelpCircle",
                            title: "Appui long (2 s)",
                            text: "Maintenez le doigt ou la souris 2 secondes sur n'importe lequel des 34 boutons du terminal pour ouvrir sa fiche explicative instantanée."
                        },
                        {
                            icon: "Target",
                            title: "Parcours Spotlight",
                            text: "18 procédures quotidiennes guidées hors-ligne qui illuminent directement les boutons à toucher sur votre vrai écran de caisse."
                        },
                        {
                            icon: "Zap",
                            badge: "CONNECT+",
                            title: "Assistant IA comptoir",
                            text: "Appuyez sur [KEY: F1] (ou l'icône Assistant en haut) pour poser une question en langage naturel sans quitter votre panier."
                        }
                    ]
                },
                {
                    type: "section",
                    title: "Réglages de performances et de confort",
                    subtitle: "Garantissez une réactivité immédiate, y compris sur des terminaux de caisse plus anciens."
                },
                {
                    type: "widget",
                    name: "pos-performance-toggles",
                    caption: "Activez ou désactivez librement les bips sonores (douchette, pavé) et les animations visuelles."
                }
            ]
        },
        {
            id: "saisie-articles-prix-libre",
            title: "2. Saisie des articles, balance, prix libres et fiches conseils",
            meta: {
                path: "Écran de Caisse (POS) • Douchette, clavier tactile, balance & pavé numérique"
            },
            blocks: [
                {
                    type: "intro",
                    text: "L'enregistrement des ventes conjugue rapidité d'exécution et souplesse face à tous les cas du comptoir : codes-barres, ventes multiples, vente au poids, prix libres, variantes ou demandes produits."
                },
                {
                    type: "section",
                    title: "Scan permanent à la douchette & ventes multiples"
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Barcode",
                            title: "Scan continu en tâche de fond",
                            text: "Inutile de cliquer dans un champ de texte : bippez directement le produit. TipTac corrige automatiquement les douchettes configurées en clavier AZERTY français (chiffres avec majuscule et tirets)."
                        },
                        {
                            icon: "Calculator",
                            title: "Ventes multiples au multiplicateur",
                            text: "Pour enregistrer plusieurs unités sans bipper dix fois, tapez la quantité au pavé puis scannez ou touchez l'article (ex. [KEY: 6] puis scan d'une bouteille = 6 unités)."
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "tip",
                    title: "Saisie manuelle de secours & Demande produit client",
                    text: "Si une étiquette est déchirée ou illisible, cliquez sur [BTN: Saisie Code] pour taper l'EAN au clavier. Si un client cherche un article absent ou hors stock, utilisez le bouton de **Demande Produit** du cockpit pour enregistrer son besoin (article, quantité, date souhaitée, budget max et coordonnées pré-remplies)."
                },
                {
                    type: "section",
                    title: "Vente au poids, balance connectée et gestion des tares",
                    subtitle: "Lecture directe du poids stable depuis la balance du poste (ou saisie manuelle de secours) avec déduction automatique de la tare."
                },
                {
                    type: "widget",
                    name: "pos-scale-weight",
                    caption: "Testez les tares prédéfinies (Sans tare, Sachet S/L, Barquette, Bocal client ou Tare libre) : le poids net et le total TTC se mettent à jour instantanément."
                },
                {
                    type: "section",
                    title: "Articles à prix libre (0 €)",
                    subtitle: "Créations florales, arrivages du marché, consignes, rempotage ou vrac : deux méthodes au choix selon votre rythme."
                },
                {
                    type: "widget",
                    name: "pos-price-free-pad",
                    caption: "Cliquez sur chaque scénario pour visualiser la séquence de touches et la ligne ajoutée au panier."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            badge: "Méthode 1",
                            title: "Prix saisi d'avance",
                            text: "Tapez [BTN: Quantité] [KEY: *] [BTN: Prix] (ou juste le prix pour 1 unité), puis touchez la case du produit.",
                            bullets: [
                                "[KEY: 3] [KEY: *] [KEY: 12,50] → **Fleurs coupées** = 3 × 12,50 €",
                                "[KEY: 6,9] → **Divers Animalerie** = 1 × 6,90 €"
                            ]
                        },
                        {
                            badge: "Méthode 2",
                            title: "Prix saisi après",
                            text: "Touchez d'abord la case produit, saisissez le montant (ou Qté * Prix, lettre [KEY: x] acceptée) puis validez avec [ICON: CornerDownLeft | 15].",
                            bullets: [
                                "**Validation auto** dès la 2ᵉ décimale saisie.",
                                "**Dessert** → [KEY: 4,5] → [ICON: CornerDownLeft | 15] = 1 × 4,50 €"
                            ]
                        }
                    ]
                },
                {
                    type: "section",
                    title: "Articles dossiers et déclinaisons (Produits Maîtres)",
                    subtitle: "Tailles, litrages ou couleurs s'ouvrent automatiquement dans une sous-grille dédiée."
                },
                {
                    type: "widget",
                    name: "pos-variants-grid",
                    caption: "La touche Retour reste fixe en première position ; chaque déclinaison affiche son prix et son stock temps réel."
                },
                {
                    type: "section",
                    title: "Fiches conseils, alertes de rupture & édition sur ligne",
                    badge: "Option VegApp pour fiches botaniques"
                },
                {
                    type: "widget",
                    name: "pos-cart-alerts",
                    caption: "Explorez les 3 interactions clés directement disponibles sur les lignes du panier."
                },
                {
                    type: "callout",
                    variant: "warning",
                    title: "Traçabilité des modifications en caisse",
                    text: "Les remises manuelles et les modifications de prix sur des articles à tarif fixe sont **journalisées** et consultables dans l'administration. L'application d'une remise exige une permission dédiée ou le code PIN d'un responsable."
                },
                {
                    type: "section",
                    title: "Bascule progressive d'un article issu d'une migration",
                    subtitle: "Si votre ancien catalogue est chargé dans le [LINK: CATALOGUE_PIM#migration-base-articles-pos | Sas de Migration Articles], les fiches se créent au fil des ventes."
                },
                {
                    type: "steps",
                    items: [
                        {
                            title: "Au scan d'un code-barres",
                            text: "Si le code n'est pas encore dans le catalogue actif, TipTac interroge le sas local (codes principaux et secondaires) et affiche le libellé et le prix importé (ou « Prix libre »)."
                        },
                        {
                            title: "Articles sans code-barres",
                            text: "Dans [BTN: RECHERCHER], dès 2 caractères saisis, une section ambre dédiée remonte les articles en attente avec le badge [KEY: À migrer]. Un clic ouvre la création rapide pré-remplie."
                        },
                        {
                            title: "Validation express en Création Rapide",
                            text: "Vérifiez uniquement la désignation, le prix TTC, la TVA et le classement Famille / Catégorie. Les autres métadonnées (prix d'achat HT, fournisseur, marque, éco-part, code botanique…) sont enregistrées silencieusement. Cliquez sur [BTN: Enregistrer & Encaisser]."
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "tip",
                    title: "Dédoublonnage réseau",
                    text: "Si l'article existe déjà dans le catalogue actif (créé localement ou synchronisé depuis un autre magasin du réseau), il passe directement au panier sans déclencher la migration."
                }
            ]
        },
        {
            id: "crm-fidelite-qualite",
            title: "3. Fiche client, complétude CRM et règles de fidélité",
            meta: {
                path: "Bandeau Client du Terminal • Douchette fidélité ou [BTN: Client]"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Associer un client à son panier alimente son historique d'achats, crédite ses points de fidélité et applique automatiquement ses tarifs négociés (VIP ou Pro)."
                },
                {
                    type: "section",
                    title: "Identification rapide au comptoir"
                },
                {
                    type: "paragraph",
                    text: "Retrouvez un profil en tapant quelques lettres de son nom, son numéro de téléphone ou en scannant directement sa carte de fidélité à la douchette. Si le code scanné n'existe pas encore, TipTac propose immédiatement d'ouvrir la création de fiche avec le numéro de carte déjà pré-rempli."
                },
                {
                    type: "section",
                    title: "Détective de complétude CRM & Verrouillage NF525",
                    subtitle: "Le bandeau supérieur analyse la qualité du profil en direct et sécurise le titulaire sur les opérations sensibles."
                },
                {
                    type: "widget",
                    name: "pos-crm-completeness",
                    caption: "Cliquez sur les 4 niveaux de qualité CRM ou activez le cadenas bleu NF525 pour voir le comportement du bandeau."
                },
                {
                    type: "callout",
                    variant: "warning",
                    title: "Verrouillage de sécurité NF525 (Cadenas bleu)",
                    text: "Lorsqu'une **commande Web (Click & Collect)**, une **ligne de retour** ou un **devis / commande avec acompte** en cours de reprise est chargé dans le panier, le client est scellé par un cadenas bleu (et le bouton [BTN: Devis] est verrouillé lors d'une reprise). Pour changer de titulaire, vous devez obligatoirement annuler ou vider l'opération en cours."
                },
                {
                    type: "section",
                    title: "Bascule progressive d'un client issu d'une migration",
                    subtitle: "Si votre historique client est chargé dans le [LINK: CLIENTS_CRM#migration-base-pos | Sas de Migration Base POS], les fiches sont validées au fil des passages."
                },
                {
                    type: "steps",
                    items: [
                        {
                            title: "Scan de l'ancienne carte ou recherche nominative",
                            text: "Au scan de l'ancienne carte (ou via [BTN: Saisie Code]), TipTac ouvre le formulaire pré-rempli avec les coordonnées et le solde de points. Sans carte, le nom apparaît dans la recherche rapide avec le badge orange [KEY: À migrer]."
                        },
                        {
                            title: "Surbrillance immédiate des champs à compléter",
                            text: "Toutes les données obligatoires manquantes ou mal formatées (date de naissance, civilité, code postal/ville, contact) sont encadrées en rouge pour être complétées en quelques secondes avec le client."
                        },
                        {
                            title: "Arbitrage obligatoire en cas de doublon existant",
                            text: "Si le client possède déjà un compte actif dans le réseau, un bandeau orange demande de trancher : [BTN: Rattacher] (fusionne les points, complète les champs vides et associe la carte physique) ou [BTN: Ignorer (Créer un compte séparé)] uniquement pour un homonyme."
                        }
                    ]
                }
            ]
        },
        {
            id: "remises-promotions-attente",
            title: "4. Moteur de remises, Actions Caisse et mise en attente",
            meta: {
                path: "Cockpit Caisse → [BTN: Actions] & [BTN: Attente] ([KEY: /])"
            },
            blocks: [
                {
                    type: "intro",
                    text: "TipTac évalue le panier en temps réel pour appliquer vos offres commerciales automatiquement, tout en offrant un accès rapide aux gestes commerciaux autorisés et à la mise en attente de tickets."
                },
                {
                    type: "section",
                    title: "Promotions automatiques et arbitrage « Le meilleur l'emporte »"
                },
                {
                    type: "list",
                    items: [
                        { label: "Remises immédiates :", text: "Pourcentage (-15 %) ou montant fixe (-3,00 €) affichés sous la ligne concernée avec l'économie réalisée." },
                        { label: "Prix cassés, lots et BXGY :", text: "Barèmes dégressifs au volume, lots à prix figé (« 3 sacs pour 20 € ») ou offres par lot (« 2 achetés = le 3ᵉ offert », « -50 % sur le 2ᵉ »)." },
                        { label: "Paliers panier & multiplicateurs :", text: "Remises par tranche (« 10 € offerts dès 50 € ») ventilées au prorata sur chaque taux de TVA, bonus de points ou cashback en direct." },
                        { label: "Arbitrage automatique :", text: "Si le client possède une remise permanente (ex. tarif CE -10 %), TipTac compare automatiquement son gain avec le cumul des promos rayon et retient la formule la plus avantageuse, sans sur-cumul." }
                    ]
                },
                {
                    type: "callout",
                    variant: "tip",
                    title: "Configuration des offres",
                    text: "Toutes les règles promotionnelles actives se pilotent depuis [LINK: MARKETING_PROMOTIONS#gestion-offres-promotions | Marketing, Promos & Titres Cadeaux]."
                },
                {
                    type: "section",
                    title: "Bouton [BTN: Actions] : Actions rapides, Codes Promo & Remise globale"
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Zap",
                            title: "Actions Caisse rapides",
                            text: "Déclenchent en 1 clic les boutons préparés par le manager (« Bon anniversaire -7 € », « Date courte -30 % », « Article offert », « Arrondi commercial »). Déverrouillé dès qu'au moins une action est autorisée au vendeur."
                        },
                        {
                            icon: "Target",
                            title: "Ciblage d'une ligne au clic",
                            text: "Cliquez sur une ligne du panier pour la surligner avant de lancer une action ligne ; sans sélection explicite, l'action cible automatiquement la dernière ligne éligible scannée."
                        },
                        {
                            icon: "Tag",
                            title: "Saisie d'un Code Promo",
                            text: "Saisissez un code magasin ou omnicanal (ex. « ANNIV7 ») directement dans la modale pour débloquer l'offre associée sur le ticket."
                        },
                        {
                            icon: "Percent",
                            badge: "Permission / PIN",
                            title: "Remise ligne ou globale (€ / %)",
                            text: "Cliquez sur la colonne Remise d'une ligne ou utilisez la remise globale dans [BTN: Actions] (protégée par permission vendeur ou PIN Manager / Admin)."
                        }
                    ]
                },
                {
                    type: "section",
                    title: "Suspension et reprise de tickets ([BTN: Attente])"
                },
                {
                    type: "paragraph",
                    text: "Appuyez sur [KEY: /] ou [BTN: Attente] pour geler le panier en cours : **articles, client associé, remises (% et €), actions panier et code promo** sont sauvegardés localement. Vous pouvez encaisser les clients suivants immédiatement. Au retour du client, reprenez son panier en 1 clic : si un autre panier était déjà entamé, TipTac le met automatiquement en attente pour ne rien perdre."
                }
            ]
        },
        {
            id: "encaissement-tpe-especes",
            title: "5. Encaissement, liaison TPE Concert, espèces et B2B",
            meta: {
                path: "Cockpit Caisse → [BTN: Encaisser] ([KEY: F12] ou [KEY: +])"
            },
            blocks: [
                {
                    type: "intro",
                    text: "La fenêtre d'encaissement combine raccourcis clavier sans souris, liaison monétique sécurisée, calculateur de monnaie, règlements mixtes et contrôles anti-fraude sur les retours."
                },
                {
                    type: "section",
                    title: "Raccourcis clavier, rendu de monnaie, TPE et Titres sans rendu",
                    subtitle: "Parcourez les 4 onglets ci-dessous pour découvrir les réflexes d'encaissement."
                },
                {
                    type: "widget",
                    name: "pos-payment-shortcuts",
                    caption: "Tous les moyens de paiement (Espèces, CB, Chèque, Avoir, Titre-Restaurant, Chèque Vacances ANCV) peuvent être combinés librement en multi-paiement."
                },
                {
                    type: "callout",
                    variant: "info",
                    title: "Paramétrage de la liaison monétique",
                    text: "Pour connecter votre TPE en protocole Concert (télétransmission du montant et verrouillage anti-double encaissement), consultez [LINK: PARAMETRES_MAGASIN#liaison-monetique-tpe-banque | Liaison Monétique TPE]. En cas d'interruption réseau ou de délai dépassé, TipTac vous guide pour vérifier l'état exact sur le TPE avant toute nouvelle tentative."
                },
                {
                    type: "section",
                    title: "Sécurité des remboursements (Avoirs & Commandes Web)"
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "ShieldAlert",
                            badge: "Anti-fraude",
                            title: "Retour sur bon d'achat / fidélité / TR",
                            text: "Sur un ticket négatif, TipTac analyse l'origine des fonds initiaux : toute part réglée en bon d'achat, points fidélité, Titre-Restaurant ou ANCV bloque la sortie d'espèces ou de CB et impose une restitution en **Avoir client**."
                        },
                        {
                            icon: "Globe",
                            badge: "E-Commerce",
                            title: "Retour en magasin d'une commande Web",
                            text: "La caisse interdit le remboursement direct en numéraire pour éviter les écarts bancaires. Elle réintègre le stock et imprime un feuillet **« ACTION REQUISE : REMBOURSEMENT WEB »** afin que le responsable déclenche le recrédit en ligne (Stripe / Monetico / PayPal)."
                        }
                    ]
                },
                {
                    type: "section",
                    title: "Paiement « En Compte » (B2B) et règlement de factures au comptoir"
                },
                {
                    type: "list",
                    items: [
                        {
                            label: "Vente [BTN: En Compte] :",
                            text: "Disponible pour les clients Pro habilités et non bloqués après contrôle du plafond en temps réel (pas de paiement mixte ni de points fidélité ; retours uniquement en [KEY: EN_COMPTE]). En cas de dépassement, un responsable muni de [PERM: Déblocage plafond B2B] peut débloquer l'opération par PIN. Un justificatif de passage non acquitté est imprimé."
                        },
                        {
                            label: "Règlement d'une facture B2B ([KEY: REGLEMENT_FACTURE]) :",
                            text: "Un client Pro peut régler en caisse (CB, espèces, chèque) une facture [KEY: FAC-YYYY-XXXX] déjà émise. L'encaissement entre dans le tiroir ou le TPE, mais est automatiquement exclu du Chiffre d'Affaires du jour pour éviter tout double comptage."
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "tip",
                    title: "Aller plus loin sur le B2B",
                    text: "Retrouvez tout le détail des plafonds, du lettrage et de Factur-X dans [LINK: FACTURATION_B2B#b2b-ventes-en-compte-comptoir | Facturation B2B & Encours]."
                }
            ]
        },
        {
            id: "avoirs-bons-achat-fidelite",
            title: "6. Utilisation des avoirs, bons d'achat et fidélité",
            meta: {
                path: "Fenêtre d'encaissement → [BTN: BONS / AVOIRS] & [BTN: Palier Fidélité]"
            },
            blocks: [
                {
                    type: "intro",
                    text: "TipTac détecte proactivement les avantages disponibles pour le client identifié et applique des contrôles d'éligibilité stricts contre toute fraude ou erreur d'application."
                },
                {
                    type: "section",
                    title: "Détection proactive & 3 modes de fidélité au comptoir",
                    subtitle: "Paramétrables dans le [LINK: CLIENTS_CRM#moteur-regles-fidelite | Moteur de Règles Fidélité]."
                },
                {
                    type: "widget",
                    name: "pos-vouchers-loyalty",
                    caption: "Cliquez sur les 3 modes pour comparer le fonctionnement en caisse."
                },
                {
                    type: "section",
                    title: "Contrôles d'éligibilité en temps réel"
                },
                {
                    type: "list",
                    items: [
                        { label: "État du titre :", text: "Vérifie que le bon est actif, non périmé, non annulé et dispose d'un solde supérieur à 0 €." },
                        { label: "Contrôle nominatif :", text: "Un bon émis au nom d'un client précis ne peut pas être appliqué sur le compte d'un autre acheteur." },
                        { label: "Seuil & périmètre :", text: "Contrôle le montant minimum d'achat (ex. 10 € dès 60 €) ainsi que les rayons, catégories ou marques éligibles." },
                        { label: "Exclusion des promos :", text: "Si le bon exclut les articles déjà remisés, seuls les produits à tarif plein servent au calcul de la part déductible." }
                    ]
                },
                {
                    type: "callout",
                    variant: "warning",
                    title: "Bons à usage unique strict (sans reliquat)",
                    text: "Si un bon non sécable est utilisé sur un achat inférieur à sa valeur faciale, une fenêtre d'avertissement affiche précisément la somme définitivement perdue pour le client et exige une confirmation explicite avant validation."
                }
            ]
        },
        {
            id: "offres-promotions-actives",
            title: "7. Consultation des offres et promotions en cours",
            meta: {
                plan: "Forfait CONNECT ou supérieur",
                path: "Cockpit Caisse → [BTN: Promos]"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Face à une question client sur une affiche en rayon, le vendeur vérifie en quelques secondes toutes les opérations commerciales actives sans quitter la caisse."
                },
                {
                    type: "cards",
                    columns: 3,
                    items: [
                        {
                            icon: "Search",
                            title: "Recherche floue tolérante",
                            text: "Filtre instantanément par nom d'offre, rayon ciblé, code promo ou mécanique commerciale, même en cas de faute de frappe."
                        },
                        {
                            icon: "Tag",
                            title: "Badges synthétiques",
                            text: "Indique d'un coup d'œil le canal ([KEY: Magasin], [KEY: Web], [KEY: Omnicanal]), la date de fin, la priorité et le cumul éventuel avec la remise client."
                        },
                        {
                            icon: "List",
                            title: "Accordéon des articles",
                            text: "Un clic sur une offre ciblée déroule la liste nominative complète des produits inclus, sans avoir à déchiffrer de références techniques."
                        }
                    ]
                }
            ]
        }
    ]
};
