export default {
    id: "CATALOGUE_PIM",
    title: "Catalogue Articles & Variantes",
    category: "TipTacCaisse",
    iconName: "Box",
    color: "text-amber-700",
    articles: [
        {
            id: "consultation-recherche-catalogue",
            title: "1. Consultation de la base articles, recherche globale et colonnes",
            meta: {
                roles: ["Préparateur", "Manager", "Admin", "ou permission Catalogue"],
                path: "Back-Office → Catalogue & Articles → Base Articles"
            },
            blocks: [
                {
                    type: "intro",
                    text: "La Base Articles centralise toutes vos références, leurs tarifs, leurs stocks, leurs déclinaisons et leurs canaux de diffusion (magasin & Web)."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Search",
                            title: "Recherche multi-mots & filtres 3 états",
                            text: "Filtre simultanément sur **Désignation, Réf. interne, EAN, Marque, Mots-clés Web et déclinaisons** (tolérant aux douchettes AZERTY).",
                            bullets: [
                                "Filtres combinables : Famille, Catégorie, Fournisseur, Stock Min/Max, Prix Min/Max.",
                                "Boutons 3 cycles (Neutre → Actif → Inactif) : **Phyto** [ICON: Leaf | 12 | text-emerald-600], **Web** [ICON: Globe | 12 | text-indigo-600], **Photo** [ICON: ImageIcon | 12 | text-amber-600], filtre [BTN: En promo] (badge orange cliquable `-20 %` / `Promo (2 var.)` ouvrant l'onglet Promotions) et [BTN: ARCH.]."
                            ]
                        },
                        {
                            icon: "Layers",
                            title: "Colonnes mémorisées & accordéon variantes",
                            text: "Personnalisez vos **16 colonnes** via [BTN: Colonnes] (mémorisées par poste). Les articles Maîtres (teinte bleutée) cumulent le stock de leurs variantes (`↳`) et se déplient en 1 clic via [BTN: Condenser / Déplier]."
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "warning",
                    title: "Ajustement rapide de stock ([BTN: ±]) — Entrées uniquement",
                    text: "Le raccourci vert [BTN: ±] permet d'enregistrer une entrée de stock positive express. Tout retrait de stock doit obligatoirement passer par le [LINK: LOGISTIQUE_STOCKS#demarque-casse-pertes | module Démarque] avec motif légal."
                }
            ]
        },
        {
            id: "actions-masse-fusion-declinaisons",
            title: "2. Traitements en masse et fusion d'articles en déclinaisons",
            meta: {
                path: "Base Articles → Cases à cocher → Barre flottante basse"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Cochez plusieurs articles pour faire apparaître la barre sombre d'actions groupées : modifiez TVA, rayon, publication Web, fidélité ou réassort en rafale sans geler le poste."
                },
                {
                    type: "section",
                    title: "Fusionner plusieurs articles en déclinaisons (Merge)"
                },
                {
                    type: "steps",
                    items: [
                        {
                            title: "Étape 1 — Élire l'article modèle",
                            text: "Cochez au moins 2 articles (ex. *Terreau 10L, 20L, 50L*) et choisissez **Fusionner en déclinaisons**. L'article modèle choisi transmet ses photos, sa description et son SEO au futur dossier parent."
                        },
                        {
                            title: "Étape 2 — Identité commune du dossier Parent",
                            text: "Définissez la **Réf. Parent** (`-PARENT`), le nom générique, le fournisseur et la marque. Cochez **Purger les données physiques et tarifaires du parent** si les variantes diffèrent en poids/volume."
                        },
                        {
                            title: "Étape 3 — Axe et valeurs de déclinaisons",
                            text: "Saisissez le nom de l'axe (*Contenance*, *Taille*, *Couleur*) et chaque valeur distinctive (*10 L*, *20 L*, *50 L*), puis cliquez sur [BTN: Valider la Fusion]."
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "info",
                    title: "Historique & stocks 100 % préservés",
                    text: "La fusion conserve intégralement les identifiants, les stocks physiques en magasin et tout l'historique de ventes passé de chaque article."
                }
            ]
        },
        {
            id: "fiche-article-general-tarifs",
            title: "3. Fiche Article : Généralités, calculs de marges et fiscalité",
            meta: {
                path: "Double-clic sur un article ou [BTN: Créer un produit] → Onglet Général & Tarifs"
            },
            blocks: [
                {
                    type: "intro",
                    text: "La fiche article organise vos réglages en 7 onglets (Général & Tarifs, Logistique, Générateur d'Axes, Specs & Docs, E-commerce, Promotions, Historique) avec bascule instantanée entre le parent et ses déclinaisons depuis la barre latérale."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Barcode",
                            title: "Identité, EAN-13 & classement",
                            text: "Désignation caisse (auto-formatée selon la casse magasin), Marque, Réf. interne obligatoire, [BTN: Générer] pour créer un EAN-13 officiel sur votre préfixe ([LINK: PARAMETRES_MAGASIN#regles-saisie-listes-codes-barres | Règles de saisie]), Famille/Catégorie et option *Exclure de la fidélité*."
                        },
                        {
                            icon: "Calculator",
                            title: "Tarification, marge cible & TVA",
                            text: "Saisissez le **PA HT** puis cliquez sur [BTN: Calculatrice] pour appliquer le **PV TTC** correspondant à la marge cible du rayon (alerte orange si marge réelle inférieure). Gérez aussi **Prix barré**, **TVA** (héritée du rayon), **Nature comptable** (`707`/`701`/`706`) et **Éco-part**."
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "tip",
                    title: "Propagation express aux déclinaisons",
                    text: "Sur un dossier parent, [BTN: Propager les prix aux déclinaisons] répercute instantanément les 3 tarifs, la TVA et la nature comptable sur toutes ses variantes."
                }
            ]
        },
        {
            id: "fiche-article-logistique-stocks",
            title: "4. Fiche Article : Approvisionnement, stocks, colisage et douanes",
            meta: {
                path: "Fiche Article → Onglet Logistique"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Pilotez vos conditions fournisseurs, le suivi de stock physique, le conditionnement légal (prix au kg/L) et les gabarits d'expédition."
                },
                {
                    type: "list",
                    items: [
                        { label: "Approvisionnement :", text: "Fournisseur principal ([LINK: ACHATS_FOURNISSEURS#annuaire-fournisseurs-conditions-achat | Annuaire Fournisseurs]), Réf. fournisseur, **Colisage (PCB)**, **Minimum de commande (MOQ)** et option *Bloquer le réassort (Fin de série)*." },
                        { label: "Suivi de stock & seuils :", text: "Interrupteur *Activer le Suivi de Stock*, **Stock Magasin**, **Alerte Rupture** (badge orange en caisse/catalogue) et **Emplacement rayon** (ex. *Allée C-4*)." },
                        { label: "Conditionnement & bouclier logique :", text: "Type de contenant, unité et contenance (ex. Sac 50 L) avec contrôle anti-incohérence en temps réel." },
                        { label: "Expédition & Douanes :", text: "Gabarit Web ([KEY: STANDARD], [KEY: ENCOMBRANT], [KEY: PALETTE]), Poids Net/Brut, Dimensions (L×l×h), Pays d'origine et **HS Code** douanier (8–10 chiffres)." }
                    ]
                },
                {
                    type: "callout",
                    variant: "warning",
                    title: "Désactivation sécurisée du suivi de stock",
                    text: "Si vous décochez le suivi de stock sur un article possédant encore des unités en rayon, TipTac propose de purger automatiquement le stock via un mouvement tracé pour préserver l'exactitude comptable."
                }
            ]
        },
        {
            id: "fiche-article-declinaisons-matrix",
            title: "5. Générateur de déclinaisons matricielles (Matrix PIM)",
            meta: {
                path: "Fiche Article → Onglet Générateur d'Axes"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Transformez un article simple en dossier parent multi-variantes en croisant un ou plusieurs axes (Taille, Litrage, Couleur, Parfum) avec préservation intelligente des variantes existantes (**Smart Merge**)."
                },
                {
                    type: "steps",
                    items: [
                        {
                            title: "Définir les axes et générer le produit cartésien",
                            text: "Renseignez le nom technique, le libellé Web et les valeurs séparées par des virgules (`10L, 20L, 50L`), puis cliquez sur [BTN: Générer les références]."
                        },
                        {
                            title: "Personnaliser visuels, prix & nuancier multi-couleurs",
                            text: "Ajustez photo et prix TTC par variante. Le nuancier permet jusqu'à **4 teintes combinées** (ou *Mélange*), injectées automatiquement dans les filtres Web."
                        },
                        {
                            title: "Ventiler le stock existant (Jauge d'allocation)",
                            text: "Si l'article avait déjà du stock (ex. 20 unités), répartissez les 20 unités entre les variantes jusqu'à ce que la jauge passe en vert (`20 / 20`) pour débloquer la sauvegarde."
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "info",
                    title: "Héritage Parent / Déclinaison",
                    text: "**Héritage strict (verrouillé)** : rayon, catégorie, TVA, suivi de stock et compte comptable. **Héritage souple (surchargeable)** : photos, dimensions, poids, fournisseur, PA HT et documents PDF."
                }
            ]
        },
        {
            id: "fiche-article-ecommerce-seo",
            title: "6. E-commerce, rédaction SEO par IA et ventes croisées",
            meta: {
                plan: "Forfait COMMERCE ou supérieur",
                path: "Fiche Article → Onglet E-commerce"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Pilotez la visibilité en ligne, les modes de remise, la galerie WebP, la rédaction SEO assistée par IA et les recommandations complémentaires."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Globe",
                            title: "Publication, stock tampon & éphémère",
                            text: "Interrupteur de publication, **Click & Collect** et/ou **Livraison**, gestion de rupture (*Cacher*, *Afficher Épuisé*, *Illimité*), **Réserve Magasin** (stock tampon anti-survente) et dates de publication programmées."
                        },
                        {
                            icon: "Sparkles",
                            title: "Galerie WebP, SEO IA & Cross-Selling",
                            text: "Glisser-déposer des photos (conversion WebP auto, étoile *Principale*), bouton [BTN: Rédiger via IA] (Titre H1, description, slug, tags, Meta Title/Desc) et jusqu'à **4 articles complémentaires** (manuel ou [BTN: Suggérer via IA])."
                        }
                    ]
                }
            ]
        },
        {
            id: "fiche-article-specs-docs-historique",
            title: "7. Fiches botaniques, caractéristiques Web, PDF et rentabilité",
            meta: {
                path: "Fiche Article → Onglets Specs & Docs / Historique"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Centralisez la conformité réglementaire (VegApp / DLC), les tableaux de caractéristiques e-commerce, les notices PDF et le suivi de rentabilité article par article."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Leaf",
                            badge: "Option VegApp",
                            title: "Dictionnaire botanique & DLC",
                            text: "Reliez une plante par nom usuel ou latin pour injecter illustration, nom latin, pictogrammes de culture et cocher automatiquement **Passeport Phyto** (+ option *Traçabilité & DLC*)."
                        },
                        {
                            icon: "List",
                            title: "Caractéristiques Web & Documents PDF",
                            text: "Données natives automatiques + lignes/sections sur mesure (ordre drag & drop, œil visible/masqué) et pièces jointes **PDF/Word** (Notice, FDS, Garantie) avec interrupteur *Public*."
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "tip",
                    title: "Onglet Historique (Rentabilité en direct)",
                    text: "Affiche le **Rythme hebdomadaire** (`4,2 /sem`), la **Qté vendue**, le **CA TTC**, la **Marge nette €** et le journal des **50 dernières transactions** (client, remise, marge par ligne, vendeur)."
                },
                {
                    type: "section",
                    title: "Onglet Promotions : Offres liées, simulation de marge et raccourcis"
                },
                {
                    type: "list",
                    items: [
                        { label: "Liste classée & provenance :", text: "Regroupe les offres **Actives**, **Planifiées** et **Passées / désactivées** en précisant si l'article est ciblé directement ou hérite d'une offre Famille, Catégorie, Fournisseur ou Parent." },
                        { label: "Simulateur Prix Net & Alerte Vente à Perte :", text: "Calcule en direct le prix net TTC après remise(s), la marge nette HT restante et déclenche une **alerte rouge** si la promotion fait passer sous le PA HT." },
                        { label: "Bilan & raccourcis :", text: "Affiche les quantités vendues pendant chaque offre et propose aux profils autorisés ([PERM: Admin] / [PERM: Manager]) les boutons [BTN: Créer une promo sur cet article] et [BTN: Modifier / Voir l'offre]." }
                    ]
                }
            ]
        },
        {
            id: "ecommerce-hub-scoring-ia",
            title: "8. Assistant E-commerce : Scoring 3 colonnes et publication en 1 clic",
            meta: {
                plan: "Forfait COMMERCE ou supérieur",
                path: "Back-Office → Catalogue → Assistant E-commerce"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Votre tour de contrôle Web classe automatiquement tout votre stock en 3 colonnes pour corriger les anomalies et publier vos meilleures opportunités sans ouvrir chaque fiche."
                },
                {
                    type: "cards",
                    columns: 3,
                    items: [
                        {
                            icon: "AlertTriangle",
                            badge: "Rouge",
                            title: "1. Alertes Web",
                            text: "Articles en ligne à 0 €, en rupture physique, en fin de série ou expirés : retrait immédiat en 1 clic."
                        },
                        {
                            icon: "Star",
                            badge: "Jaune",
                            title: "2. Mines d'Or (À optimiser)",
                            text: "Produits en stock triés par valeur immobilisée avec badge *Photo manquante* ou *SEO manquant*. **Glissez-déposez une image directement sur la carte** pour la convertir en WebP et la basculer en vert !"
                        },
                        {
                            icon: "CheckCircle",
                            badge: "Vert",
                            title: "3. Prêts à publier",
                            text: "Fiches complètes à 100 % : publiez à l'unité ou en rafale via [BTN: Tout publier] (avec jauge de progression)."
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "tip",
                    title: "Filtres d'exclusions globaux persistants",
                    text: "Via [BTN: Filtres globaux], excluez définitivement certains rayons, fournisseurs ou classes logistiques (ex. petits sachets ou pondéreux) pour ne garder dans vos Mines d'Or que les articles rentables en ligne."
                }
            ]
        },
        {
            id: "integration-factures-bl-ia-oms",
            title: "9. Réconciliation de factures et BL (Smart Invoice OMS)",
            meta: {
                plan: "Tableur dès Starter • Lecture PDF/IA dès Commerce",
                path: "Catalogue → Mise à jour Catalogue → Smart Invoice"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Automatisez en un seul flux le traitement de vos factures et BL fournisseurs : création des fiches manquantes, révision des prix d'achat/vente et (sur caisse) entrée en stock physique tracée."
                },
                {
                    type: "steps",
                    items: [
                        {
                            title: "Dépôt & Étape 0 (Préparation tableur ou IA)",
                            text: "Choisissez votre **Profil métier** et déposez un tableur (`.xlsx`, `.xls`, `.ods`, `.csv`) ou un PDF/photo ([PLAN: COMMERCE]). Sur tableur, sélectionnez la ligne d'en-tête, vérifiez le mappage mémorisé par fournisseur puis lancez [BTN: Importer Tableur Rapide] ou [BTN: Extraction IA (Lots)]."
                        },
                        {
                            title: "Étape 1 — Tiers, frais d'approche & commande liée",
                            text: "Validez le fournisseur, renseignez le **% de frais d'approche/transport** (majorant automatiquement le coût de revient) et liez si besoin une commande fournisseur en attente."
                        },
                        {
                            title: "Étape 2 — Création des nouveaux articles (PIM)",
                            text: "Appliquez en masse Famille, Catégorie, TVA, Coefficient ou [BTN: + Format au libellé], utilisez [BTN: Rattacher] pour éviter un doublon et cochez *Auto-générer les EAN manquants*."
                        },
                        {
                            title: "Étape 3 — Révision tarifaire des articles existants",
                            text: "Visualisez les hausses (`▲` rouge) et baisses (`▼` vert) de PA HT avec recalcul auto du PV TTC conseillé (bouton [BTN: Détacher] en cas de faux rapprochement)."
                        },
                        {
                            title: "Étape 4 — Contrôle logistique & entrée en stock (Caisse)",
                            text: "Ajustez quantités, `× PCB (colis)` et *Prix lu au colis*, puis cliquez sur [BTN: Valider l'Entrée en Stock] (mouvement `RECEPTION` tracé) ou [BTN: Ignorer le stock]."
                        }
                    ]
                }
            ]
        },
        {
            id: "import-export-sauvegardes-catalogue",
            title: "10. Importation tableur CSV/Excel et sauvegardes exhaustives",
            meta: {
                path: "Catalogue → Mise à jour Catalogue → Import / Export"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Importez des grilles tarifaires fournisseurs avec détection automatique des en-têtes (et création auto des parents via `parent_ref`) ou exportez les 60 colonnes techniques de votre catalogue."
                },
                {
                    type: "list",
                    items: [
                        { label: "Aperçu & contrôles :", text: "Icône `+` verte pour une création, `↻` bleue pour une mise à jour et alerte rouge si un rayon/catégorie inconnu va être créé." },
                        { label: "Effacer une valeur ([KEY: #VIDE]) :", text: "Inscrivez `#VIDE` dans une cellule Excel pour purger explicitement un champ (description, marque, couleur) sans toucher aux autres." },
                        { label: "Export complet (60 colonnes) :", text: "[BTN: Exporter le Catalogue] génère un CSV net incluant les `cloud_id` et filtrant les fiches Maîtres virtuelles." }
                    ]
                },
                {
                    type: "callout",
                    variant: "warning",
                    title: "Bouclier anti-écrasement de stock",
                    text: "La colonne `stock_actuel` est volontairement bloquée en import standard : une mise à jour tarifaire n'écrase jamais vos inventaires physiques."
                }
            ]
        },
        {
            id: "demandes-articles-clients-caisse",
            title: "11. Cahier de demandes clients au comptoir et suivi des besoins",
            meta: {
                path: "Cockpit Caisse → [BTN: Demande Client] • Back-Office → Demandes Clients"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Consignez en quelques secondes un article en rupture ou non référencé réclamé par un client, puis pilotez son approvisionnement depuis le Back-Office."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "ShoppingCart",
                            title: "Saisie express au comptoir",
                            text: "Recherchez un article du catalogue (variantes incluses) ou saisissez un libellé libre, indiquez quantité et date souhaitée. Si un client est rattaché au panier, ses coordonnées sont pré-remplies."
                        },
                        {
                            icon: "ClipboardList",
                            title: "Suivi Back-Office & Cloud",
                            text: "Faites évoluer le statut ([KEY: En attente], [KEY: Commandée], [KEY: Reçue], [KEY: Client prévenu], [KEY: Clôturée]). Dès [PLAN: CONNECT], les demandes remontent sur TipTac Cloud."
                        }
                    ]
                }
            ]
        },
        {
            id: "migration-base-articles-pos",
            title: "12. Migration progressive d'un ancien catalogue (Sas Articles)",
            meta: {
                path: "Catalogue / Migration → Sélecteur [BTN: Articles]"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Isolez votre ancien catalogue (Euresto, Clyo, Zelty, RoverCash…) dans une table tampon strictement locale : seuls les articles réellement vendus ou recherchés en caisse sont créés dans TipTac."
                },
                {
                    type: "steps",
                    items: [
                        {
                            title: "Étape 1 — Fichiers & Jointures multi-tables",
                            text: "Importez un ou plusieurs tableurs (`.xlsx`, `.xls`, `.csv`). Sur un export Euresto, *Produits*, *Tarifs* et *codes_barre* (codes secondaires) se joignent automatiquement avec nettoyage des clés numériques."
                        },
                        {
                            title: "Étape 2 — Filtrage & Mapping",
                            text: "Excluez les références non vendues (`ALaVente = 0`) et associez les colonnes utiles (désignation, PV TTC, TVA, PA HT, fournisseur, éco-part, code botanique…)."
                        },
                        {
                            title: "Étape 3 — Pré-formatage & Injection dans le sas",
                            text: "Normalisation GTIN-14 → EAN-13, décodage TVA Euresto (`1`→20%, `2`→10%…), détection des prix libres et harmonisation de casse. Suivez les compteurs *En attente / Migrés* puis purgez en fin de transition."
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "tip",
                    title: "Bascule en 1 clic au comptoir",
                    text: "Voir [LINK: TERMINAL_VENTE#saisie-articles-prix-libre | Validation des articles en caisse] pour le fonctionnement lors du scan d'un article du sas."
                }
            ]
        }
    ]
};
