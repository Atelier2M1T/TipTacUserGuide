export default {
    id: "WEBSETTINGS_MANAGER",
    title: "Boutique en Ligne & Site Web",
    category: "TipTacCloud",
    iconName: "Globe",
    color: "text-[#1e4e58]",
    articles: [
        {
            id: "site-web-identite-coordonnees-seo",
            title: "1. Identité du site, coordonnées publiques, réseaux et SEO",
            meta: {
                roles: ["Admin"],
                path: "TipTac Cloud → Site Web → Général"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Configurez l'identité publique de votre boutique en ligne : enseigne, slogan, logo, favicon, réseaux sociaux, routage des e-mails de contact, SEO Google et bandeau d'alerte défilant."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Globe",
                            title: "Vitrine, contacts & bandeau",
                            text: "Enseigne, slogan, URL officielle, logo & favicon carré, 6 réseaux sociaux, acheminement du formulaire (*Question, SAV, Commande, B2B*) et **Bandeau d'Alerte Défilant** personnalisable."
                        },
                        {
                            icon: "Search",
                            title: "SEO & Mesure d'audience",
                            text: "**Méta-titre** (50–60 car.), **Méta-description** (150–160 car.), **Image de partage social** (1200×630 px), **Google Analytics**, **Pixel Meta** et identifiant **Avis Google Maps**."
                        }
                    ]
                }
            ]
        },
        {
            id: "comportement-site-modes-vente",
            title: "2. Les 5 modes de site web et créneaux Click & Collect",
            meta: {
                path: "TipTac Cloud → Site Web → Comportement & Modes"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Chaque magasin du réseau choisit librement son mode : **Désactivé**, **Vitrine Sans Prix** ([PLAN: CONNECT]), **Catalogue + Prix** ([PLAN: CONNECT]), **Click & Collect** ([PLAN: COMMERCE]) ou **E-commerce Complet** ([PLAN: COMMERCE])."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "ShieldCheck",
                            title: "Liste de contrôle des prérequis légaux",
                            text: "Avant d'activer un mode marchand, TipTac vérifie : enseigne/e-mail/adresse, SIRET/RCS, CGV & RGPD enregistrés, horaires d'ouverture et mode de paiement actif."
                        },
                        {
                            icon: "Clock",
                            title: "Créneaux Click & Collect",
                            text: "Réglez le **délai de préparation** (1h à 24h), l'horizon de réservation (ex. 14 j), la **durée de créneau** (15/30/60 min), le **plafond de commandes par créneau**, les jours ouvrés et les instructions de retrait."
                        }
                    ]
                }
            ]
        },
        {
            id: "moyens-paiement-en-ligne-caisse",
            title: "3. Passerelles de paiement en ligne et règlement au comptoir",
            meta: {
                path: "TipTac Cloud → Site Web → Paiements"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Acceptez le paiement en ligne immédiat (**Stripe** avec CB/Apple Pay/Google Pay/PayPal, ou **Monetico** Crédit Mutuel/CIC) et/ou le **Paiement sur place** en Click & Collect (CB, Espèces, Chèque, Titres-Restaurant)."
                },
                {
                    type: "callout",
                    variant: "warning",
                    title: "Sécurité Monetico & condition de livraison",
                    text: "Sur Monetico, la **Clé MAC** (40 car. hex) est chiffrée serveur via [BTN: Chiffrer & Enregistrer] puis effacée de l'écran. La livraison à domicile exige obligatoirement une passerelle de paiement en ligne active."
                }
            ]
        },
        {
            id: "studio-theme-charte-graphique",
            title: "4. Studio de thème, 10 ambiances et typographies",
            meta: {
                path: "TipTac Cloud → Site Web → Thème"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Appliquez en 1 clic l'une des **10 ambiances métiers** (*Nature & Végétal, Océan, Terracotta, Noir & Blanc, Glamour, Atelier, Concept Store, Tech & Vape, Terroir, Premium*) ou personnalisez entièrement votre charte."
                },
                {
                    type: "paragraph",
                    text: "En mode sur-mesure, ajustez **Couleur Primaire**, **Secondaire**, **Alerte**, **Rayon des arrondis** (`0`, `4`, `12`, `24 px`) et **Google Font** (*Inter, Roboto, Montserrat, Playfair Display, Merriweather, Nunito…*)."
                }
            ]
        },
        {
            id: "ordonnancement-page-accueil",
            title: "5. Structuration de la page d'accueil (6 blocs modulaires)",
            meta: {
                path: "TipTac Cloud → Site Web → Accueil"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Réorganisez par glisser-déposer et activez/masquez librement les 6 sections de votre page d'accueil."
                },
                {
                    type: "list",
                    items: [
                        { label: "1. Diaporama (Carousel) & Reel :", text: "Diapositives photo ou vidéo MP4 avec titre, slogan et bouton cible + intégration **Vidéo verticale (Reel / Short)**." },
                        { label: "2. Section « En ce moment » :", text: "Affiche automatiquement vos promotions actives ou un rayon phare (3 à 6 produits par ligne)." },
                        { label: "3–4. Bannières Univers & Macarons Rayons :", text: "Grands pavés illustrés et bulles rondes optimisées pour la navigation tactile sur smartphone." },
                        { label: "5–6. Services de Confiance & Pavés À Propos :", text: "Engagements avec icônes (livraison, cadeau, rempotage, fidélité) et blocs éditoriaux illustrés." }
                    ]
                }
            ]
        },
        {
            id: "constructeur-menu-navigation",
            title: "6. Constructeur de Menu : Mega Menu, auto-génération et filtres",
            meta: {
                path: "TipTac Cloud → Site Web → Menu"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Créez votre barre de navigation avec 5 types d'onglets (**Mega Menu**, **Lien Simple**, **Promotions**, **Nouveautés**, **Page Personnalisée**) et générez tous vos sous-menus en 1 clic depuis une famille de caisse."
                },
                {
                    type: "list",
                    items: [
                        { label: "Rendu Texte vs Carte visuelle :", text: "Affichez vos sous-catégories en liste sobre ou en cartes avec vignette WebP (image personnalisée ou photo du produit vedette par défaut)." },
                        { label: "Filtres & tri par onglet :", text: "Cumulez filtres **Marque** et **Tags Web** (ex. *Bio*), choisissez le tri par défaut (*Meilleures ventes, Nouveautés, A–Z, Prix*) et fixez un prix maximum ou une limite d'affichage." }
                    ]
                }
            ]
        },
        {
            id: "editeur-pages-cms-modulaires",
            title: "7. Éditeur de Pages CMS : 6 blocs modulaires illimités",
            meta: {
                path: "TipTac Cloud → Site Web → Pages"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Créez des pages éditoriales illimitées avec titre H1, description SEO et 6 blocs réorganisables par glisser-déposer : **Texte Seul**, **Image & Texte**, **Bannière Large**, **FAQ Accordéon**, **Grille Cartes** et **Vidéo** (YouTube, Facebook ou MP4)."
                }
            ]
        },
        {
            id: "grille-transport-expeditions-relais",
            title: "8. Expéditions domicile, points relais et partenaires locaux",
            meta: {
                path: "TipTac Cloud → Site Web → Réseau & Logistique"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Configurez vos seuils de **Franco de port par gabarit** (*Standard, Encombrant, Palette*), vos grilles tarifaires transporteurs (au poids ou au montant, par zone/département/CP) et vos points de retrait."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Package",
                            title: "Points Relais nationaux",
                            text: "Connectez **Mondial Relay**, **Relais Colis** ou **Chronopost Shop2Shop** pour afficher la carte interactive de sélection au checkout."
                        },
                        {
                            icon: "MapPin",
                            title: "Commerçants partenaires locaux",
                            text: "Ajoutez boulangeries partenaires, dépôts ou casiers (géocodage GPS auto) avec jours de navette, horaires propres et frais éventuels."
                        }
                    ]
                }
            ]
        },
        {
            id: "centre-legal-cgv-rgpd-mediation",
            title: "9. Centre légal : Mentions, Médiation BtoC, CGV et RGPD",
            meta: {
                path: "TipTac Cloud → Site Web → Mentions Légales"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Assurez la conformité DGCCRF et RGPD de votre site : mentions d'entreprise, **Médiation de la consommation** obligatoire (nom, site, adresse du médiateur) et 3 trames préremplies en 1 clic (**CGV**, **Livraison & Retours**, **Confidentialité / Cookies**) à adapter à votre activité."
                }
            ]
        }
    ]
};
