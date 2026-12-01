export default {
    id: "ADMINISTRATION_LOGICIEL",
    title: "Back-Office & Gestion d'Équipe",
    category: "TipTacCaisse",
    iconName: "Settings",
    color: "text-[#1e4e58]",
    articles: [
        {
            id: "navigation-backoffice-scopes",
            title: "1. Navigation dans le Back-Office et univers de gestion",
            meta: {
                roles: ["Manager", "Admin"],
                path: "Écran d'accueil (Hub) → 7 univers d'administration"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Pour éviter la dispersion, le Back-Office est découpé en 7 univers étanches accessibles depuis le Hub, chacun doté de ses propres raccourcis d'urgence en haut de menu."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Layout",
                            title: "Les 7 univers du Back-Office",
                            text: "Accès direct par mission :",
                            bullets: [
                                "**Pilotage & Stats** : KPIs, marges, comparateur A/B et audits.",
                                "**Catalogue & Articles** : fiches, achats fournisseurs, étiquettes.",
                                "**Stocks & Inventaires** : inventaires, transferts, démarque.",
                                "**Clients & Fidélité** : CRM, historique, B2B et règles fidélité.",
                                "**Marketing & Promos** : offres, campagnes SMS/e-mail, bons.",
                                "**Légal & Compta** : clôtures Z, hub comptable, DGFIP.",
                                "**Configuration** : magasin, matériel, TVA et équipe."
                            ]
                        },
                        {
                            icon: "Zap",
                            title: "Actions rapides & sécurité",
                            text: "Des boutons prioritaires apparaissent en haut de chaque univers (*Créer un produit*, *Scan & Go*, *Saisie Démarque*, *Nouvelle Promo*).",
                            bullets: [
                                "**Accès restreint** : bandeau rouge si le rôle ne couvre pas un sous-menu.",
                                "**Option forfait** : cadenas orange [ICON: Lock | 13 | text-orange-500] si un palier supérieur est requis.",
                                "**Confort écran** : bouton [BTN: Réduire] en bas à gauche + zoom [KEY: Ctrl + +] / [KEY: Ctrl + -]."
                            ]
                        }
                    ]
                }
            ]
        },
        {
            id: "gestion-equipe-collaborateurs",
            title: "2. Annuaire de l'équipe, création et désactivation de fiches",
            meta: {
                roles: ["Admin", "Manager"],
                path: "Paramètres → Équipe & Droits"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Créez, filtrez et désactivez les comptes de vos collaborateurs tout en respectant l'inaltérabilité de l'historique comptable NF525."
                },
                {
                    type: "list",
                    items: [
                        { label: "Filtres & visibilité :", text: "Isolez en 1 clic les [BTN: Administrateurs], [BTN: Managers], [BTN: Préparateurs] ou [BTN: Vendeurs], triez A–Z / Z–A et affichez/masquez les anciens salariés via l'icône œil." },
                        { label: "Création ([BTN: Nouveau Collaborateur]) :", text: "Renseignez **Prénom**, **Nom**, **Téléphone mobile** (10 chiffres), **Email** et **Rôle Principal** (qui pré-remplit la grille de permissions recommandée)." },
                        { label: "Code PIN / Badge (4 à 8 chiffres) :", text: "Obligatoire à la création ; laissé vide lors d'une modification pour conserver le code actuel (`•••• Inchangé`). **Unicité stricte** : deux collaborateurs ne peuvent jamais partager le même PIN." },
                        { label: "Désactivation NF525 :", text: "Un compte ayant déjà encaissé n'est jamais détruit : [BTN: Désactiver le compte] révoque immédiatement ses accès tout en préservant son nom dans l'historique fiscal." }
                    ]
                }
            ]
        },
        {
            id: "matrice-roles-droits",
            title: "3. Les 4 rôles fondamentaux et attributions par défaut",
            meta: {
                path: "Paramètres → Équipe & Droits → Rôle Principal"
            },
            blocks: [
                {
                    type: "intro",
                    text: "TipTac articule sa sécurité autour de 4 rôles métiers. Cliquez sur chaque rôle ci-dessous pour consulter sa grille d'autorisations par défaut."
                },
                {
                    type: "widget",
                    name: "roles-matrix",
                    caption: "Chaque autorisation reste personnalisable individuellement sur la fiche du collaborateur."
                },
                {
                    type: "callout",
                    variant: "tip",
                    title: "Protection du Compte Administrateur Principal",
                    text: "Le tout premier compte administrateur créé lors de l'installation (identifiant n°1) est blindé : il ne peut être ni supprimé, ni désactivé, ni rétrogradé."
                }
            ]
        },
        {
            id: "personnalisation-permissions-fines",
            title: "4. Personnalisation des permissions fines par collaborateur",
            meta: {
                roles: ["Admin", "Manager"],
                path: "Équipe & Droits → Fiche Collaborateur → 5 blocs d'interrupteurs"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Chaque fiche permet d'ajuster finement les droits d'un salarié au-delà de son rôle par défaut. Les changements prennent effet immédiatement dès le clic sur [BTN: Enregistrer le profil], sans redémarrer."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Layout",
                            badge: "Bloc 1",
                            title: "Accès Modules Back-Office",
                            text: "Activez au choix : **Catalogue & Achats**, **Clients (CRM)**, **Marketing** et **Rapports & Stats**."
                        },
                        {
                            icon: "ShoppingCart",
                            badge: "Bloc 2",
                            title: "Opérations de Caisse Tactile",
                            text: "Encaisser, Retours & Annulations, Ouvrir le tiroir hors-vente, Remises manuelles, Démarque/Casse, Modifier le clavier, Clôture Z et Rattacher un client a posteriori."
                        },
                        {
                            icon: "Truck",
                            badge: "Bloc 3",
                            title: "Logistique, Web & Mobile",
                            text: "Préparer les commandes Web, Valider les litiges/expéditions, Picking & Inventaires sur mobile, Gestion & commandes fournisseurs."
                        },
                        {
                            icon: "Briefcase",
                            badge: "Bloc 4 & 5",
                            title: "B2B & Conformité NF525",
                            text: "4 droits **B2B** (crédit/plafonds, déblocage plafond par PIN, factures/avoirs, règlements/lettrage) et zone rouge **NF525** (Archives fiscales, FEC, Contrôle DGFIP — verrouillée pour vendeurs/préparateurs)."
                        }
                    ]
                }
            ]
        },
        {
            id: "securite-iam-passerelles-caisse",
            title: "5. Sécurité, chiffrement SHA-256 des PIN et relais manager (F6)",
            meta: {
                path: "Terminal Caisse → Touche [KEY: F6] • Chiffrement local SHA-256"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Les commandes non autorisées apparaissent grisées avec un cadenas sur la caisse. Une passerelle de relais rapide permet à un responsable d'intervenir sans interrompre la vente."
                },
                {
                    type: "steps",
                    items: [
                        {
                            title: "Relais manager sans perdre le panier ([KEY: F6])",
                            text: "Appuyez sur [KEY: F6] (ou [BTN: Vendeur]), le manager tape son PIN ou scanne son badge : la remise ou le retour se débloque instantanément."
                        },
                        {
                            title: "Réattribution au caissier",
                            text: "Une fois l'opération validée, le caissier appuie à nouveau sur [KEY: F6] pour reprendre le ticket à son nom avant l'encaissement final."
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "warning",
                    title: "Chiffrement irréversible (Salage SHA-256) & oubli de PIN",
                    text: "Aucun code PIN n'est jamais stocké en clair (conformité NF525 / RGPD). En cas d'oubli, il est mathématiquement impossible de le « révéler » : un administrateur doit simplement ouvrir la fiche du collaborateur et lui définir un nouveau code."
                }
            ]
        }
    ]
};
