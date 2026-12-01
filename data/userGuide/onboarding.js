export default {
    id: "ONBOARDING",
    title: "Démarrage, Licence & Réseau",
    category: "TipTacCaisse",
    iconName: "Server",
    color: "text-teal-600",
    articles: [
        {
            id: "activation-licence-materielle",
            title: "1. Activation de la licence matérielle (HWID)",
            meta: {
                path: "Premier lancement de TipTac → Écran d'activation"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Lors de la première installation (ou après formatage), TipTac génère une empreinte matérielle unique (**HWID**) pour lier cryptographiquement vos transactions à cet ordinateur (conformité NF525)."
                },
                {
                    type: "steps",
                    items: [
                        {
                            title: "Relever l'identifiant machine (HWID)",
                            text: "Transmettez l'**Identifiant de l'ordinateur** affiché au centre de l'écran à votre revendeur ou au support TipTac pour obtenir votre clé d'activation."
                        },
                        {
                            title: "Saisir la clé à 16 caractères",
                            text: "Entrez votre clé au format [KEY: XXXX-XXXX-XXXX-XXXX] (les tirets et majuscules sont gérés automatiquement) puis cliquez sur [BTN: Activer le logiciel] (ou [KEY: Entrée])."
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "warning",
                    title: "Protection anti-clonage",
                    text: "Chaque clé est liée à un unique HWID : une clé issue d'une autre machine ou comportant une faute de frappe est immédiatement refusée."
                }
            ]
        },
        {
            id: "configuration-reseau-master-slave",
            title: "2. Architecture réseau : Poste Principal vs Caisse Secondaire",
            meta: {
                path: "Assistant d'initialisation → Choix du rôle réseau"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Définissez si cet ordinateur héberge la base locale du magasin ou s'il se connecte en direct à une caisse principale déjà installée."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Server",
                            badge: "Option 1",
                            title: "Poste Principal (Serveur)",
                            text: "Caisse centrale qui héberge la base de données locale et pilote la synchro Cloud. Connectez-vous avec votre **Email Administrateur** et **Mot de passe TipTac Cloud** pour télécharger la configuration du magasin."
                        },
                        {
                            icon: "Monitor",
                            badge: "Option 2",
                            title: "Caisse Secondaire (Client)",
                            text: "Caisse d'appoint, tablette rayon ou poste réserve. Saisissez l'**Adresse IP locale du Poste Principal** (ex. `192.168.1.50`) : elle travaille en direct sur le réseau Wi-Fi ou Ethernet."
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "tip",
                    title: "Changement de box ou d'adresse IP ultérieur",
                    text: "Vous pourrez modifier l'IP du serveur sans rien réinstaller depuis [LINK: MATERIEL_PERIPHERIQUES#parc-informatique-slots-materiel | Matériel & Parc Informatique]."
                }
            ]
        },
        {
            id: "assignation-parc-materiel-slots",
            title: "3. Association au parc informatique (Choix du Slot)",
            meta: {
                path: "Assistant d'initialisation → Sélection du terminal"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Une fois connecté au réseau, choisissez l'emplacement (**Slot**) libre correspondant à ce matériel (ex. *Caisse Accueil* ou *Tablette Extérieure*) pour y associer définitivement son HWID."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "AlertTriangle",
                            title: "Quota atteint (« Aucun emplacement libre »)",
                            text: "Ajustez votre abonnement sur le portail TipTac pour débloquer une caisse supplémentaire, ou révoquez un ancien poste hors service dans *Parc Informatique*."
                        },
                        {
                            icon: "RotateCcw",
                            title: "Réinitialisation d'urgence",
                            text: "En cas d'erreur de magasin ou d'échec réseau, cliquez sur [BTN: Changer de Serveur / Réinitialiser] en bas d'écran pour purger la configuration réseau locale et repartir à l'étape 1."
                        }
                    ]
                }
            ]
        },
        {
            id: "modeles-metiers-catalogue-vierge",
            title: "4. Initialisation de la base : Modèles métiers ou Base vierge",
            meta: {
                path: "Premier lancement du Poste Principal (base vide)"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Pour démarrer en quelques secondes, choisissez un assortiment préconfiguré (rayons, catégories, taux de TVA adaptés et clavier tactile) ou partez d'une base 100 % vierge."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Store",
                            title: "7 modèles métiers prêts à l'emploi",
                            text: "Sélectionnez votre secteur pour générer automatiquement l'arborescence :",
                            bullets: [
                                "**Jardinerie & Fleurs** (15 rayons), **Boulangerie & Snacking** (8 rayons)",
                                "**Épicerie & Caviste** (8 rayons), **Mode & Accessoires** (7 rayons)",
                                "**Librairie & Presse** (7 rayons), **Vapeshop & CBD** (6 rayons), **Coiffure & Beauté** (5 rayons)"
                            ]
                        },
                        {
                            icon: "Box",
                            title: "[BTN: Base Vierge]",
                            text: "Idéal si votre métier est très spécifique ou si vous importez directement votre propre fichier Excel complet : ouvre un catalogue et un clavier entièrement vides à construire sur mesure."
                        }
                    ]
                }
            ]
        },
        {
            id: "expiration-abonnement-blocage-caisse",
            title: "5. Expiration d'abonnement et garantie d'accès comptable",
            meta: {
                path: "Bandeau inférieur du Hub • Écran d'expiration"
            },
            blocks: [
                {
                    type: "intro",
                    text: "À l'approche de l'échéance, un bandeau orange clignotant affiche les jours restants sur le Hub. Si l'échéance est dépassée, l'encaissement et les expéditions Web sont suspendus — mais vos données restent toujours accessibles."
                },
                {
                    type: "callout",
                    variant: "warning",
                    title: "Garantie légale d'accès à votre comptabilité",
                    text: "TipTac ne prend **jamais** vos données fiscales en otage. Même en cas d'abonnement expiré, l'écran de verrouillage vous laisse librement : **1)** consulter vos historiques de ventes et clients, **2)** télécharger vos clôtures Z et archives NF525, et **3)** exporter le Grand Livre et le fichier **FEC** pour votre comptable ou la DGFIP."
                }
            ]
        }
    ]
};
