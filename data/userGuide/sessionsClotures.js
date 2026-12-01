export default {
    id: "SESSIONS_CLOTURES",
    title: "Sessions, Tiroir, Ticket X & Clôtures Z",
    category: "TipTacCaisse",
    iconName: "Archive",
    color: "text-purple-600",
    articles: [
        {
            id: "identification-code-pin",
            title: "1. Identification, Code PIN et relais de vendeur",
            meta: {
                path: "Écran d'accueil → [BTN: S'identifier] • En caisse : [KEY: F6]"
            },
            blocks: [
                {
                    type: "intro",
                    text: "L'accès à TipTac est individuel et horodaté afin de garantir la traçabilité de chaque ligne de vente et de chaque mouvement de tiroir."
                },
                {
                    type: "cards",
                    columns: 3,
                    items: [
                        {
                            icon: "Shield",
                            title: "Pavé PinPad (4 à 8 chiffres)",
                            text: "Cliquez sur [BTN: S'identifier] (ou sur [BTN: Terminal Caisse]), tapez votre code personnel puis validez avec [BTN: OK]."
                        },
                        {
                            icon: "Barcode",
                            title: "Badge code-barres",
                            text: "Bippez directement votre badge à la douchette : TipTac vous identifie instantanément sans toucher l'écran."
                        },
                        {
                            icon: "Users",
                            badge: "Touche F6",
                            title: "Relais en cours de vente",
                            text: "Ne videz jamais un panier pour changer de vendeur ! Appuyez sur [KEY: F6] (ou [BTN: Vendeur]), tapez votre PIN ou badgez : la vente en cours passe sous votre nom."
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "tip",
                    title: "Entrée directe & déconnexion",
                    text: "Si un profil est déjà connecté sur le Hub, un clic sur [BTN: Terminal Caisse] ouvre la vente directement. En quittant votre poste, cliquez sur l'icône de déconnexion à côté de votre nom pour verrouiller l'accès."
                }
            ]
        },
        {
            id: "ouverture-caisse-fond",
            title: "2. Ouverture de session, fond initial et verrouillage des écarts",
            meta: {
                path: "Terminal Caisse → Modale d'ouverture de session"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Au démarrage de chaque journée ou service, TipTac impose l'ouverture formelle de la session afin de contrôler le fond de caisse physique face au montant attendu de la veille."
                },
                {
                    type: "steps",
                    items: [
                        {
                            title: "Contrôler et ouvrir le tiroir",
                            text: "La fenêtre rappelle le **fond attendu** laissé la veille (en bleu). Cliquez sur [BTN: Ouvrir Tiroir] pour déclencher l'ouverture physique sans attendre la première vente."
                        },
                        {
                            title: "Saisir le montant réellement compté",
                            text: "Tapez la somme comptée au centime près au pavé virtuel ou au clavier, puis cliquez sur [BTN: Ouvrir] (ou [KEY: Entrée])."
                        },
                        {
                            title: "Sécurité anti-erreur PIN & écart d'ouverture",
                            text: "Au-delà de **0,01 €** d'écart (ex. saisie réflexe d'un code PIN), l'alerte « Écart d'ouverture ! » s'interpose : cliquez sur [BTN: Corriger] ou validez par **appui long (1 s)** sur [BTN: Maintenir pour forcer] (avec code [PERM: Manager] / [PERM: Admin] si l'écart est jugé anormal)."
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "info",
                    title: "Ajustement automatique comptable (NF525)",
                    text: "Tout forçage d'ouverture crée automatiquement un mouvement officiel **[KEY: AJUSTEMENT AUTO]** (en Entrée ou en Sortie) dans le journal de trésorerie afin de tracer la différence sans rupture comptable."
                }
            ]
        },
        {
            id: "mouvements-tiroir-justificatifs",
            title: "3. Mouvements de tiroir (Entrées / Sorties) et justificatifs",
            meta: {
                roles: ["Permission Tiroir-caisse"],
                path: "Cockpit Caisse → [BTN: Tiroir]"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Tout mouvement d'espèces hors vente (apport de monnaie, dépôt banque/coffre, achat de fournitures) doit être enregistré avec un motif légal et un bon thermique signé."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Unlock",
                            title: "Ouverture sans montant (Flash)",
                            text: "Le bouton [BTN: OUVRIR SANS MONTANT] envoie une impulsion immédiate au tiroir et scelle l'événement en audit sous le motif **[KEY: OUVERTURE MANUELLE (FLASH)]**."
                        },
                        {
                            icon: "ArrowDownUp",
                            title: "Entrée ou Sortie chiffrée",
                            text: "Sélectionnez [BTN: ENTRÉE] (*Apport de monnaie*, *Régularisation*) ou [BTN: SORTIE] (*Dépôt Banque / Coffre*, *Achat fournitures*, *Prélèvement Direction*) puis saisissez le montant."
                        }
                    ]
                },
                {
                    type: "callout",
                    variant: "tip",
                    title: "Bon de caisse thermique obligatoire",
                    text: "Cliquer sur [BTN: VALIDER & IMPRIMER] ouvre le tiroir et imprime un **BON DE CAISSE** horodaté à la seconde avec le vendeur, le motif, le montant et deux encadrés d'émargement (**Signature Vendeur** / **Signature Manager**) à conserver dans le tiroir pour le pointage du soir."
                }
            ]
        },
        {
            id: "fin-service-pointage",
            title: "4. Fin de service, pointage TPE obligatoire et dépôt bancaire",
            meta: {
                path: "Cockpit Caisse → [BTN: Fin de Service]"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Lors d'un changement d'équipe ou avant la fermeture, chaque poste clôture son service en comptant ses espèces, en pointant ses CB/chèques et en déclarant son dépôt banque."
                },
                {
                    type: "steps",
                    items: [
                        {
                            title: "Comptage billets & pièces (blocage anti-oubli)",
                            text: "Saisissez le nombre de coupures (200 € → 5 €) et de pièces (2 € → 1 ct). Tant qu'un tiroir censé contenir des espèces affiche `0,00 €`, le bouton de validation reste bloqué (« Veuillez compter votre tiroir »)."
                        },
                        {
                            title: "Pointage obligatoire CB et Chèques",
                            text: "Cliquez sur [BTN: À Pointer] pour réconcilier vos transactions face à la télécollecte TPE et à la liasse de chèques (raccourci [BTN: Tout pointer] si tout concorde au centime près)."
                        },
                        {
                            title: "Dépôt Banque & Fond laissé pour demain",
                            text: "Saisissez la somme prélevée pour le coffre/banque. Si vous laissez `0,00 €`, une sécurité par **appui long (1 s)** confirme qu'aucun dépôt n'est emporté. Le solde (`Total Compté - Dépôt`) devient le fond attendu du lendemain."
                        },
                        {
                            title: "Contrôle d'écart & tolérance (1,00 €)",
                            text: "Les écarts ≤ **1,00 €** sont tolérés automatiquement. Au-delà, l'écran rouge « Écart détecté ! » exige le PIN d'un [PERM: Manager] / [PERM: Admin] suivi d'un appui long de confirmation."
                        }
                    ]
                }
            ]
        },
        {
            id: "cloture-globale-z",
            title: "5. Clôture Globale (Z), anti-Z vide et forçage sécurisé",
            meta: {
                roles: ["Manager", "Admin", "ou permission Clôture Z"],
                path: "Cockpit Caisse → [BTN: Z Clôture] • Back-Office → Légal & Compta"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Une fois tous les postes fermés, la Clôture Globale (Z) consolide la journée entière (CA TTC, panier moyen, top 3 rayons, encaissements, bilan par caisse et remise banque) et scelle définitivement la journée fiscale."
                },
                {
                    type: "callout",
                    variant: "warning",
                    title: "Protection anti-clôture Z à vide",
                    text: "Il est impossible de lancer un Z si **aucune session n'a été ouverte puis fermée** depuis la clôture précédente (évite les Z vides et les faux écarts sur le fond reporté). Seule exception : les journées de fermeture magasin comportant des commandes Web, qui laissent le fond physique intact."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Coins",
                            title: "Équilibre comptable & flux B2B",
                            text: "Le réel consolidé égale toujours `Total Prélèvements + Total Laissé en caisse`. Les ventes B2B [KEY: EN_COMPTE] entrent dans le CA/TVA mais pas dans le tiroir ; les [KEY: REGLEMENT_FACTURE] entrent dans le tiroir/TPE sans double-compter le CA."
                        },
                        {
                            icon: "ShieldAlert",
                            badge: "Appui long 2 s",
                            title: "Forçage des caisses oubliées",
                            text: "Si un poste reste ouvert, la modale « Caisses encore ouvertes » bloque le Z standard et avertit que le forçage déclare son tiroir à `0,00 €`. Le bouton [BTN: MAINTENIR POUR FORCER] impose un maintien continu de **2 secondes**."
                        }
                    ]
                }
            ]
        },
        {
            id: "ticket-z-nf525",
            title: "6. Ticket Z, conformité NF525 et Ticket X (Comparateur)",
            meta: {
                path: "Validation Clôture Z • [BTN: Réimprimer le Z] • [BTN: Facture A4]"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Dès le Z validé, TipTac scelle la journée en base inaltérable, lance l'impression thermique 80 mm et propose la réimpression temporisée, l'export A4 comptable et le verrouillage [BTN: Fin Session]."
                },
                {
                    type: "widget",
                    name: "session-x-vs-z",
                    caption: "Comparez le rôle et le contenu d'un Ticket X provisoire face à une Clôture Journalière Z scellée NF525."
                },
                {
                    type: "section",
                    title: "Anatomie complète du Ticket Z thermique (NF525)"
                },
                {
                    type: "list",
                    items: [
                        { label: "En-tête & numérotation :", text: "Mentions légales, n° séquentiel ([KEY: CLÔTURE JOURNALIÈRE N° 42]) et plage des tickets (`N° 1024 à N° 1089`)." },
                        { label: "CA, Retours & Actions Caisse :", text: "Ventilation Négoce / Production / Services, ligne dédiée `Dont Retours`, éco-participations et récapitulatif des **Actions Caisse** avec repère [KEY: PAPIER] pour pointer les coupons du tiroir." },
                        { label: "Acomptes, TVA, Paiements & B2B :", text: "Encart automatique des mouvements d'acomptes (`419110` / `758000`), base HT et TVA par taux, encaissements non nuls, distinction `EN_COMPTE` vs `REGLEMENT_FACTURE` et détail par caisse + 🌐 Boutique Web." },
                        { label: "Sceaux cryptographiques finaux :", text: "**Grand Total TTC Perpétuel** (jamais réinitialisé) + **Signature SHA-256** chaînée au Z précédent rendant toute altération impossible." }
                    ]
                },
                {
                    type: "callout",
                    variant: "info",
                    title: "Archives mensuelles et annuelles",
                    text: "Sur les éditions périodiques (mois / année), les blocs de pointage physique de tiroir sont automatiquement masqués pour se concentrer sur les agrégats fiscaux."
                }
            ]
        },
        {
            id: "ticket-x-lecture-intermediaire",
            title: "7. Ticket X (Lecture intermédiaire provisoire et non fiscale)",
            meta: {
                roles: ["Manager", "Admin", "ou permission Clôture Z"],
                path: "Cockpit Caisse → [BTN: X] • Back-Office → [LINK: LEGAL_COMPTA#historique-z-nf525 | Clôtures Z]"
            },
            blocks: [
                {
                    type: "intro",
                    text: "Obtenez à tout moment de la journée une photographie en direct du CA en cours, du nombre de tickets et du solde théorique du tiroir sans interrompre les ventes ni clôturer la journée."
                },
                {
                    type: "cards",
                    columns: 2,
                    items: [
                        {
                            icon: "Printer",
                            title: "Aperçu, actualisation & impression manuelle",
                            text: "Affiche la synthèse en direct (CA TTC, tickets, théorique tiroir, caisses `[OUVERT]` / `[FERME]`). Cliquez sur [BTN: ACTUALISER LES CHIFFRES] pour recharger ou sur [BTN: IMPRIMER LE TICKET X] (aucune impression automatique à l'ouverture)."
                        },
                        {
                            icon: "AlertTriangle",
                            badge: "Non fiscal",
                            title: "Mentions obligatoires NF525",
                            text: "Porte systématiquement `*** LECTURE INTERMEDIAIRE ***`, `TICKET X (PROVISOIRE)` et `DOCUMENT NON FISCAL`. Ne ferme aucune session et n'inscrit rien dans la chaîne des Z."
                        }
                    ]
                }
            ]
        }
    ]
};
