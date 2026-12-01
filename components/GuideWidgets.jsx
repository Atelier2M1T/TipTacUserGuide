import { useState } from 'react';
import {
    ArrowLeftRight, Leaf, AlertTriangle, CornerDownLeft, ArrowLeft,
    Sun, Droplets, Snowflake, Sparkles, CheckCircle2, CreditCard, Volume2, Edit3,
    Star, Lock, Building2, Scale, Banknote, FileText, Utensils, Gift, Layers, Percent,
    HelpCircle, Zap, Plus, SquarePen, Trash2, Upload, Download, ShieldAlert, Pause, Hand
} from 'lucide-react';

/* -------------------------------------------------------------------------- */
/* 1. DISPOSITIONS DU TERMINAL + INVERSION DROITIER / GAUCHER                 */
/* -------------------------------------------------------------------------- */

const POS_LAYOUT_PRESETS = [
    {
        id: 'classique',
        label: 'Classique',
        tag: 'Polyvalent',
        desc: 'Panier en haut à gauche, clavier tactile en bas, totaux, pavé numérique et cockpit à droite.'
    },
    {
        id: 'superette',
        label: 'Supérette',
        tag: 'Gros paniers',
        desc: 'Le panier occupe toute la hauteur d’un côté ; commandes, calculatrice et clavier compact partagent la seconde colonne.'
    },
    {
        id: 'supermarche',
        label: 'Supermarché',
        tag: 'Haute cadence',
        desc: 'Colonne d’actions rapides dédiée, calculatrice centrale spacieuse et panier élastique.'
    },
    {
        id: 'trois-colonnes',
        label: '3 Colonnes',
        tag: 'Écran large 16:9',
        desc: 'Trois tiers égaux : Panier à gauche, Clavier tactile au centre, Cockpit d’encaissement complet à droite.'
    },
    {
        id: 'ergonomique',
        label: 'Ergonomique',
        tag: 'Confort tactile',
        desc: 'Panier pleine largeur en haut ; clavier, pavé et paiements regroupés en barre basse à hauteur de main.'
    },
    {
        id: 'modulaire',
        label: 'Modulaire',
        tag: 'Saisie prix',
        desc: 'Pavé numérique géant pour la saisie rapide de prix, panier aéré et sélection de touches tactiles.'
    }
];

const Zone = ({ label, sub, tone = 'slate', className = '' }) => {
    const tones = {
        panier: 'bg-teal-50 border-teal-300 text-teal-900',
        clavier: 'bg-amber-50 border-amber-300 text-amber-900',
        pave: 'bg-indigo-50 border-indigo-300 text-indigo-900',
        cockpit: 'bg-[#1e4e58] border-[#163b43] text-white',
        actions: 'bg-slate-100 border-slate-300 text-slate-800'
    };
    return (
        <div
            className={`rounded-lg border px-2.5 py-2 flex flex-col items-center justify-center text-center transition-all duration-300 ${
                tones[tone] || tones.actions
            } ${className}`}
        >
            <span className="text-[11px] font-extrabold tracking-tight leading-tight">{label}</span>
            {sub && <span className="text-[9.5px] opacity-75 leading-tight mt-0.5">{sub}</span>}
        </div>
    );
};

const PosLayoutsWidget = () => {
    const [preset, setPreset] = useState('classique');
    const [leftHanded, setLeftHanded] = useState(false);

    const active = POS_LAYOUT_PRESETS.find((p) => p.id === preset) || POS_LAYOUT_PRESETS[0];

    const renderWireframe = () => {
        const dir = leftHanded ? 'flex-row-reverse' : 'flex-row';

        switch (preset) {
            case 'classique':
                return (
                    <div className={`flex ${dir} gap-2 h-44`}>
                        <div className="flex-1 flex flex-col gap-2">
                            <Zone label="Panier de vente" sub="Lignes & remises" tone="panier" className="flex-1" />
                            <Zone label="Clavier tactile" sub="Touches produits & familles" tone="clavier" className="h-20" />
                        </div>
                        <div className="w-[34%] flex flex-col gap-2">
                            <Zone label="Pavé numérique" sub="Qté / Prix" tone="pave" className="flex-1" />
                            <Zone label="Cockpit Paiement" sub="Total & Encaisser" tone="cockpit" className="h-16" />
                        </div>
                    </div>
                );

            case 'superette':
                return (
                    <div className={`flex ${dir} gap-2 h-44`}>
                        <Zone label="Panier pleine hauteur" sub="Idéal 15+ articles / ticket" tone="panier" className="w-[48%]" />
                        <div className="flex-1 flex flex-col gap-2">
                            <Zone label="Clavier compact" sub="Raccourcis fréquents" tone="clavier" className="h-14" />
                            <Zone label="Calculatrice & Actions" tone="pave" className="flex-1" />
                            <Zone label="Encaisser" tone="cockpit" className="h-11" />
                        </div>
                    </div>
                );

            case 'supermarche':
                return (
                    <div className={`flex ${dir} gap-2 h-44`}>
                        <Zone label="Actions rapides" sub="Attente, Avoir, Client" tone="actions" className="w-[22%]" />
                        <Zone label="Panier élastique" sub="Lecture haute cadence" tone="panier" className="flex-1" />
                        <div className="w-[34%] flex flex-col gap-2">
                            <Zone label="Calculatrice spacieuse" tone="pave" className="flex-1" />
                            <Zone label="Cockpit" tone="cockpit" className="h-14" />
                        </div>
                    </div>
                );

            case 'trois-colonnes':
                return (
                    <div className={`flex ${dir} gap-2 h-44`}>
                        <Zone label="Panier" sub="1/3 gauche" tone="panier" className="flex-1" />
                        <Zone label="Clavier tactile" sub="1/3 centre" tone="clavier" className="flex-1" />
                        <div className="flex-1 flex flex-col gap-2">
                            <Zone label="Pavé & Totaux" sub="1/3 droite" tone="pave" className="flex-1" />
                            <Zone label="Cockpit Paiement" tone="cockpit" className="h-16" />
                        </div>
                    </div>
                );

            case 'ergonomique':
                return (
                    <div className="flex flex-col gap-2 h-44">
                        <Zone label="Panier horizontal (100 % largeur)" sub="Vision dégagée en partie haute" tone="panier" className="flex-1" />
                        <div className={`flex ${dir} gap-2 h-20`}>
                            <Zone label="Clavier tactile" sub="À hauteur de main" tone="clavier" className="flex-1" />
                            <Zone label="Pavé" tone="pave" className="w-[26%]" />
                            <Zone label="Paiements" tone="cockpit" className="w-[26%]" />
                        </div>
                    </div>
                );

            case 'modulaire':
                return (
                    <div className={`flex ${dir} gap-2 h-44`}>
                        <div className="flex-1 flex flex-col gap-2">
                            <Zone label="Panier aéré" tone="panier" className="flex-1" />
                            <Zone label="Touches rapides" sub="Sélection courte" tone="clavier" className="h-14" />
                        </div>
                        <div className="w-[44%] flex flex-col gap-2">
                            <Zone label="Pavé numérique géant" sub="Saisie ultra-rapide de prix" tone="pave" className="flex-1" />
                            <Zone label="Encaisser" tone="cockpit" className="h-12" />
                        </div>
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3.5">
            {/* Barre de sélection des 6 presets + toggle Gaucher/Droitier */}
            <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                    {POS_LAYOUT_PRESETS.map((p) => {
                        const isActive = p.id === preset;
                        return (
                            <button
                                key={p.id}
                                type="button"
                                onClick={() => setPreset(p.id)}
                                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                                    isActive
                                        ? 'bg-[#1e4e58] text-white shadow-sm'
                                        : 'bg-white text-slate-600 border border-slate-200 hover:border-teal-300 hover:text-[#1e4e58]'
                                }`}
                            >
                                {p.label}
                            </button>
                        );
                    })}
                </div>

                <button
                    type="button"
                    onClick={() => setLeftHanded((v) => !v)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                        leftHanded
                            ? 'bg-amber-50 border-amber-300 text-amber-900'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                >
                    <ArrowLeftRight size={13} />
                    <span>{leftHanded ? 'Mode Gaucher (miroir)' : 'Mode Droitier'}</span>
                </button>
            </div>

            {/* Écran simulé */}
            <div className="rounded-xl bg-white border border-slate-200 p-3 shadow-xs">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 px-0.5">
                    <span className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                        Disposition « {active.label} » • {leftHanded ? 'Inversion Gaucher' : 'Standard Droitier'}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600">{active.tag}</span>
                </div>
                {renderWireframe()}
            </div>

            <p className="text-xs text-slate-600 leading-relaxed px-0.5">
                <strong className="text-slate-900">{active.label} :</strong> {active.desc}
            </p>
        </div>
    );
};

/* -------------------------------------------------------------------------- */
/* 2. COMPARATEUR INTERACTIF DE DENSITÉ DU PANIER (CONFORTABLE VS COMPACT)    */
/* -------------------------------------------------------------------------- */

const SAMPLE_CART_LINES = [
    { name: 'Rosier grimpant Pierre de Ronsard (Pot 5L)', qty: 1, price: '24,90 €', eco: true },
    { name: 'Terreau horticole universel 40L', qty: 2, price: '17,80 €', eco: false },
    { name: 'Pot terre cuite Toscane Ø24 cm', qty: 1, price: '12,50 €', eco: false },
    { name: 'Engrais organique rosiers 750g', qty: 1, price: '9,90 €', eco: false },
    { name: 'Lavande officinale godet 1L', qty: 3, price: '14,70 €', eco: true }
];

const PosCartDensityWidget = () => {
    const [dense, setDense] = useState(false);

    return (
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Aperçu comparatif du panier
                </span>
                <div className="inline-flex rounded-lg bg-white border border-slate-200 p-0.5">
                    <button
                        type="button"
                        onClick={() => setDense(false)}
                        className={`px-3 py-1 rounded-md text-xs font-bold transition-all cursor-pointer ${
                            !dense ? 'bg-[#1e4e58] text-white' : 'text-slate-600 hover:text-slate-900'
                        }`}
                    >
                        Confortable
                    </button>
                    <button
                        type="button"
                        onClick={() => setDense(true)}
                        className={`px-3 py-1 rounded-md text-xs font-bold transition-all cursor-pointer ${
                            dense ? 'bg-[#1e4e58] text-white' : 'text-slate-600 hover:text-slate-900'
                        }`}
                    >
                        Compact (36 px)
                    </button>
                </div>
            </div>

            <div className="rounded-xl bg-white border border-slate-200 overflow-hidden shadow-xs">
                <div className="grid grid-cols-[1fr_48px_72px] bg-slate-100/90 px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-slate-500 border-b border-slate-200">
                    <span>Désignation</span>
                    <span className="text-center">Qté</span>
                    <span className="text-right">Total TTC</span>
                </div>
                <div className="divide-y divide-slate-100">
                    {SAMPLE_CART_LINES.slice(0, dense ? 5 : 3).map((line, idx) => (
                        <div
                            key={idx}
                            className={`grid grid-cols-[1fr_48px_72px] items-center px-3 transition-all ${
                                dense ? 'h-9 text-xs' : 'py-3.5 text-[13px]'
                            }`}
                        >
                            <div className="flex items-center gap-1.5 min-w-0 pr-2">
                                {line.eco && <Leaf size={13} className="text-emerald-600 shrink-0" />}
                                <span className="font-semibold text-slate-800 truncate">{line.name}</span>
                            </div>
                            <span className="text-center font-mono font-bold text-slate-600">{line.qty}</span>
                            <span className="text-right font-mono font-extrabold text-slate-900">{line.price}</span>
                        </div>
                    ))}
                </div>
                <div className="px-3 py-2 bg-teal-50/60 border-t border-teal-100 flex items-center justify-between text-[11px] text-teal-900 font-semibold">
                    <span>
                        {dense
                            ? '5 lignes visibles sans défilement — idéal écran tactile 15"'
                            : '3 lignes aérées — lecture facilitée pour longs libellés botaniques'}
                    </span>
                    <span className="font-mono font-black text-[#1e4e58]">79,80 €</span>
                </div>
            </div>
        </div>
    );
};

/* -------------------------------------------------------------------------- */
/* 3. APERÇU INTERACTIF ÉCRAN CLIENT DÉPORTÉ (THÈMES, QR CODE & 3 ÉTATS)      */
/* -------------------------------------------------------------------------- */

const PosCustomerDisplayWidget = () => {
    const [mode, setMode] = useState('loyal'); // 'idle' | 'loyal' | 'payment'
    const [theme, setTheme] = useState('dark'); // 'dark' | 'light' | 'custom'
    const [showQr, setShowQr] = useState(true);

    const leftThemeClass =
        theme === 'light'
            ? 'bg-slate-50 text-slate-900 border-r border-slate-200'
            : theme === 'custom'
                ? 'bg-gradient-to-br from-[#2d1b4e] via-[#4c1d95] to-[#1e1b4b] text-white'
                : 'bg-gradient-to-br from-slate-900 via-[#16363d] to-slate-900 text-white';

    const subTextClass = theme === 'light' ? 'text-slate-600' : 'text-slate-300';
    const cardClass =
        theme === 'light'
            ? 'bg-white border border-slate-200 text-slate-800'
            : 'bg-white/10 border border-white/15 text-white';

    return (
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex flex-wrap rounded-lg bg-white border border-slate-200 p-0.5 text-xs">
                    {[
                        { id: 'idle', label: 'Veille / Carrousel' },
                        { id: 'loyal', label: 'Client identifié' },
                        { id: 'payment', label: 'Règlement en direct' }
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => setMode(tab.id)}
                            className={`px-2.5 py-1 rounded-md font-bold transition-all cursor-pointer ${
                                mode === tab.id ? 'bg-[#1e4e58] text-white' : 'text-slate-600 hover:text-slate-900'
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                    {[
                        { id: 'dark', label: 'Sombre' },
                        { id: 'light', label: 'Clair' },
                        { id: 'custom', label: 'Perso' }
                    ].map((t) => (
                        <button
                            key={t.id}
                            type="button"
                            onClick={() => setTheme(t.id)}
                            className={`px-2 py-1 rounded-md font-bold border transition-all cursor-pointer ${
                                theme === t.id
                                    ? 'bg-slate-800 text-white border-slate-800'
                                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                            }`}
                        >
                            {t.label}
                        </button>
                    ))}
                    <button
                        type="button"
                        onClick={() => setShowQr((v) => !v)}
                        className={`px-2 py-1 rounded-md font-bold border transition-all cursor-pointer ${
                            showQr
                                ? 'bg-teal-50 text-teal-800 border-teal-300'
                                : 'bg-white text-slate-500 border-slate-200'
                        }`}
                    >
                        QR Code {showQr ? 'ON' : 'OFF'}
                    </button>
                </div>
            </div>

            <div className="relative rounded-xl overflow-hidden border border-slate-300 shadow-md grid grid-cols-1 sm:grid-cols-[3fr_2fr] min-h-[205px]">
                {/* Volet Gauche */}
                <div className={`p-4 flex flex-col justify-between transition-colors ${leftThemeClass}`}>
                    <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                            <div
                                className={`w-7 h-7 rounded-lg flex items-center justify-center font-black text-xs ${
                                    theme === 'light'
                                        ? 'bg-[#1e4e58] text-white'
                                        : 'bg-white/15 border border-white/25 text-white'
                                }`}
                            >
                                TT
                            </div>
                            <span className="text-xs font-bold tracking-wide">Jardinerie Exemple</span>
                        </div>
                        <span className="text-[9.5px] font-bold opacity-70 uppercase">Ratio 60/40 • 55/45 • 50/50</span>
                    </div>

                    {mode === 'idle' ? (
                        <div className="my-3 flex items-center justify-between gap-3">
                            <div className="space-y-1">
                                <div className="text-sm font-black">Bienvenue dans votre magasin</div>
                                <p className={`text-[11px] leading-snug ${subTextClass}`}>
                                    Horaires, appel fidélité, promos actives ou carrousel jusqu&apos;à 6 visuels personnalisés.
                                </p>
                            </div>
                            {showQr && (
                                <div className="shrink-0 bg-white text-slate-900 p-1.5 rounded-lg border border-slate-200 text-center shadow-xs">
                                    <div className="w-11 h-11 grid grid-cols-4 gap-0.5 bg-white p-0.5 mx-auto">
                                        {[1,1,0,1, 1,0,1,0, 0,1,1,1, 1,0,1,1].map((bit, i) => (
                                            <span key={i} className={bit ? 'bg-slate-900 rounded-[1px]' : 'bg-transparent'} />
                                        ))}
                                    </div>
                                    <div className="text-[8.5px] font-bold mt-1 leading-tight">Avis / Site</div>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="my-3 space-y-2">
                            <div className="text-sm font-black">Heureux de vous revoir, Claire !</div>
                            <div className={`rounded-lg p-2.5 space-y-1.5 ${cardClass}`}>
                                <div className="flex justify-between text-[11px]">
                                    <span className="font-semibold opacity-80">Solde fidélité (masquable)</span>
                                    <span className="font-mono font-black">175 pts</span>
                                </div>
                                <div className="h-2 rounded-full bg-black/15 overflow-hidden">
                                    <div className="h-full w-[87%] bg-gradient-to-r from-teal-400 to-emerald-400 rounded-full" />
                                </div>
                                <div className="text-[10px] opacity-85">
                                    Plus que <strong>25 points</strong> avant votre bon de 10 € !
                                </div>
                            </div>
                        </div>
                    )}

                    <div className={`text-[10px] ${subTextClass}`}>
                        Confidentialité réglable : Nom complet, Initiales ou Masqué
                    </div>
                </div>

                {/* Volet Droit */}
                <div className="bg-white p-3.5 flex flex-col justify-between border-l border-slate-200">
                    <div className="space-y-1.5 text-[11px]">
                        <div className="flex justify-between items-center">
                            <span className="font-semibold text-slate-800 truncate pr-2">Rosier grimpant 5L</span>
                            <span className="font-mono font-bold text-slate-900">24,90 €</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="font-semibold text-slate-800 truncate pr-2">
                                Terreau 40L{' '}
                                <span className="text-[9px] px-1 py-0.5 rounded bg-rose-100 text-rose-700 font-bold">
                                    -15 %
                                </span>
                            </span>
                            <span className="font-mono font-bold text-slate-900">
                                <s className="text-slate-400 mr-1 font-normal">17,80</s>15,13 €
                            </span>
                        </div>
                        <div className="mt-2 px-2 py-1 rounded bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10.5px] font-bold flex justify-between">
                            <span>Vous économisez</span>
                            <span>2,67 €</span>
                        </div>
                    </div>

                    <div className="mt-3 pt-2 border-t border-slate-100 flex items-baseline justify-between">
                        <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Total TTC</span>
                        <span className="text-lg font-black font-mono text-emerald-700">40,03 €</span>
                    </div>
                </div>

                {/* Surimpression Mode Règlement en direct */}
                {mode === 'payment' && (
                    <div className="absolute inset-0 bg-slate-900/75 backdrop-blur-[2px] flex items-center justify-center p-4">
                        <div className="bg-white rounded-xl p-4 shadow-xl border border-slate-200 w-full max-w-xs text-center space-y-2">
                            <div className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full">
                                <CreditCard size={12} /> Règlement en cours
                            </div>
                            <div className="flex justify-between text-xs text-slate-500 pt-1">
                                <span>Déjà perçu (Bon d&apos;achat)</span>
                                <span className="font-mono font-bold text-emerald-700">- 10,00 €</span>
                            </div>
                            <div className="pt-1 border-t border-slate-100">
                                <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                                    Reste à payer
                                </div>
                                <div className="text-2xl font-black font-mono text-[#1e4e58]">30,03 €</div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

/* -------------------------------------------------------------------------- */
/* 4. SIMULATEUR DE SAISIE PAVÉ NUMÉRIQUE (MULTIPLICATEUR & PRIX LIBRE)       */
/* -------------------------------------------------------------------------- */

const PAD_SCENARIOS = [
    {
        id: 'mult',
        label: 'Multiplicateur',
        sequence: ['6', 'Scan Bouteille'],
        display: '6 ×',
        resultLine: '6 × Bouteille jus artisanal',
        resultTotal: '23,40 €',
        note: 'Tapez la quantité avant de bipper ou de toucher l’article.'
    },
    {
        id: 'avant',
        label: 'Prix libre (avant)',
        sequence: ['3', '*', '12,50', 'Fleurs coupées'],
        display: '3 * 12,50',
        resultLine: '3 × Fleurs coupées (12,50 €)',
        resultTotal: '37,50 €',
        note: 'Saisissez Qté * Prix unitaire puis touchez la case de l’article à 0 €.'
    },
    {
        id: 'apres',
        label: 'Prix libre (après)',
        sequence: ['Plat du jour', '2', '*', '18,00'],
        display: '2 * 18,00 ✓',
        resultLine: '2 × Plat du jour (18,00 €)',
        resultTotal: '36,00 €',
        note: 'Validation automatique dès la 2ᵉ décimale, ou manuelle via Entrée.'
    }
];

const PosPriceFreePadWidget = () => {
    const [scenarioId, setScenarioId] = useState('avant');
    const sc = PAD_SCENARIOS.find((s) => s.id === scenarioId) || PAD_SCENARIOS[0];

    return (
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Saisie rapide au pavé numérique
                </span>
                <div className="inline-flex flex-wrap gap-1">
                    {PAD_SCENARIOS.map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => setScenarioId(item.id)}
                            className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                                scenarioId === item.id
                                    ? 'bg-[#1e4e58] text-white'
                                    : 'bg-white border border-slate-200 text-slate-600 hover:border-teal-300'
                            }`}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-[170px_1fr] gap-3 items-stretch">
                {/* Mini pavé numérique */}
                <div className="rounded-xl bg-slate-900 p-2.5 text-white flex flex-col gap-2 shadow-sm">
                    <div className="bg-slate-800 rounded-md px-2.5 py-1.5 text-right font-mono text-xs font-black text-teal-300 border border-slate-700">
                        {sc.display}
                    </div>
                    <div className="grid grid-cols-4 gap-1 text-[10px] font-mono font-bold">
                        {['7', '8', '9', '*', '4', '5', '6', 'x', '1', '2', '3', ','].map((k) => (
                            <span
                                key={k}
                                className={`h-6 rounded flex items-center justify-center ${
                                    k === '*' || k === 'x'
                                        ? 'bg-teal-700/80 text-teal-100'
                                        : 'bg-slate-800 text-slate-200'
                                }`}
                            >
                                {k}
                            </span>
                        ))}
                        <span className="col-span-2 h-6 rounded bg-slate-800 flex items-center justify-center">0</span>
                        <span className="col-span-2 h-6 rounded bg-emerald-600 flex items-center justify-center gap-1">
                            <CornerDownLeft size={11} /> OK
                        </span>
                    </div>
                </div>

                {/* Séquence + résultat panier */}
                <div className="rounded-xl bg-white border border-slate-200 p-3.5 flex flex-col justify-between gap-2.5">
                    <div>
                        <div className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5">
                            Séquence tapée
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5">
                            {sc.sequence.map((step, idx) => (
                                <span key={idx} className="inline-flex items-center gap-1.5">
                                    {idx > 0 && <span className="text-slate-400 text-xs">→</span>}
                                    <span className="px-2 py-0.5 rounded-md bg-slate-100 border border-slate-300 font-mono text-xs font-bold text-slate-800">
                                        {step}
                                    </span>
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2 flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-emerald-950 flex items-center gap-1.5">
                            <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                            {sc.resultLine}
                        </span>
                        <span className="font-mono text-xs font-black text-emerald-800 shrink-0">
                            {sc.resultTotal}
                        </span>
                    </div>

                    <p className="text-[11.5px] text-slate-500">{sc.note}</p>
                </div>
            </div>
        </div>
    );
};

/* -------------------------------------------------------------------------- */
/* 5. SOUS-GRILLE DE VARIANTES (PRODUITS MAÎTRES)                             */
/* -------------------------------------------------------------------------- */

const PosVariantsGridWidget = () => {
    const variants = [
        { label: 'Pot 2 Litres', price: '9,90 €', stock: 14, tone: 'emerald' },
        { label: 'Pot 5 Litres', price: '18,50 €', stock: 6, tone: 'emerald' },
        { label: 'Pot 10 Litres', price: '32,00 €', stock: 2, tone: 'amber' },
        { label: 'Tige 120 cm', price: '49,00 €', stock: 0, tone: 'rose' }
    ];

    const badgeTone = {
        emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        amber: 'bg-amber-50 text-amber-800 border-amber-200',
        rose: 'bg-rose-50 text-rose-700 border-rose-200'
    };

    return (
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
                <span className="font-extrabold uppercase tracking-wider text-slate-500">
                    Sous-grille automatique : Olivier d&apos;Europe
                </span>
                <span className="text-[10.5px] text-slate-400 font-semibold">4 déclinaisons</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                <div className="rounded-xl bg-slate-800 text-white p-3 flex flex-col items-center justify-center gap-1 text-center">
                    <ArrowLeft size={16} />
                    <span className="text-xs font-bold">Retour</span>
                    <span className="text-[9.5px] text-slate-300">Position 1 fixe</span>
                </div>

                {variants.map((v) => (
                    <div
                        key={v.label}
                        className="rounded-xl bg-white border border-slate-200 p-2.5 flex flex-col justify-between gap-1.5 shadow-xs"
                    >
                        <div className="text-xs font-extrabold text-slate-800 leading-tight">{v.label}</div>
                        <div className="flex items-center justify-between gap-1">
                            <span className="font-mono text-[11px] font-black text-[#1e4e58]">{v.price}</span>
                            <span
                                className={`text-[9.5px] font-bold px-1.5 py-0.5 rounded border ${badgeTone[v.tone]}`}
                            >
                                {v.stock > 0 ? `Stock ${v.stock}` : 'Épuisé'}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

/* -------------------------------------------------------------------------- */
/* 6. AIDES CONTEXTUELLES & ÉDITION SUR LIGNE DE PANIER                       */
/* -------------------------------------------------------------------------- */

const PosCartAlertsWidget = () => {
    const [tab, setTab] = useState('botanic'); // 'botanic' | 'stock' | 'edit'

    return (
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Interactions directes sur le panier
                </span>
                <div className="inline-flex flex-wrap rounded-lg bg-white border border-slate-200 p-0.5 text-xs">
                    {[
                        { id: 'botanic', label: 'Fiche botanique' },
                        { id: 'stock', label: 'Alerte rupture' },
                        { id: 'edit', label: 'Édition ligne' }
                    ].map((t) => (
                        <button
                            key={t.id}
                            type="button"
                            onClick={() => setTab(t.id)}
                            className={`px-2.5 py-1 rounded-md font-bold transition-all cursor-pointer ${
                                tab === t.id ? 'bg-[#1e4e58] text-white' : 'text-slate-600 hover:text-slate-900'
                            }`}
                        >
                            {t.label}
                        </button>
                    ))}
                </div>
            </div>

            {tab === 'botanic' && (
                <div className="rounded-xl bg-white border border-emerald-200 p-4 space-y-3 shadow-xs">
                    <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                            <span className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                                <Leaf size={17} />
                            </span>
                            <div>
                                <div className="text-xs font-black text-slate-900">
                                    Lavande officinale (Lavandula angustifolia)
                                </div>
                                <div className="text-[11px] text-emerald-700 font-semibold">
                                    Fiche conseil VegApp • Imprimable sur ticket mémo
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center">
                        <div className="rounded-lg bg-amber-50 border border-amber-100 p-2">
                            <Sun size={15} className="mx-auto text-amber-500 mb-1" />
                            <div className="text-[10px] text-slate-500 font-bold uppercase">Exposition</div>
                            <div className="text-xs font-extrabold text-slate-800">Plein soleil</div>
                        </div>
                        <div className="rounded-lg bg-sky-50 border border-sky-100 p-2">
                            <Droplets size={15} className="mx-auto text-sky-500 mb-1" />
                            <div className="text-[10px] text-slate-500 font-bold uppercase">Arrosage</div>
                            <div className="text-xs font-extrabold text-slate-800">Faible</div>
                        </div>
                        <div className="rounded-lg bg-indigo-50 border border-indigo-100 p-2">
                            <Snowflake size={15} className="mx-auto text-indigo-500 mb-1" />
                            <div className="text-[10px] text-slate-500 font-bold uppercase">Rusticité</div>
                            <div className="text-xs font-extrabold text-slate-800">Jusqu&apos;à -15 °C</div>
                        </div>
                    </div>
                </div>
            )}

            {tab === 'stock' && (
                <div className="rounded-xl bg-amber-50 border-2 border-amber-300 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
                    <div className="flex items-start gap-3">
                        <span className="w-9 h-9 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0">
                            <AlertTriangle size={18} />
                        </span>
                        <div>
                            <div className="text-xs font-black text-amber-950 uppercase tracking-wide">
                                Stock informatique épuisé (0 en stock)
                            </div>
                            <p className="text-xs text-amber-900 mt-0.5">
                                Vérifiez l&apos;étiquette du produit avant de forcer son ajout dans le panier.
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                        <span className="px-2.5 py-1.5 rounded-lg bg-white border border-amber-300 text-amber-900 text-xs font-bold">
                            Annuler
                        </span>
                        <span className="px-2.5 py-1.5 rounded-lg bg-amber-600 text-white text-xs font-bold">
                            Forcer l&apos;ajout
                        </span>
                    </div>
                </div>
            )}

            {tab === 'edit' && (
                <div className="rounded-xl bg-white border border-slate-200 p-3.5 space-y-2.5 shadow-xs">
                    <div className="text-[11px] text-slate-500 flex items-center gap-1.5">
                        <Edit3 size={13} className="text-teal-600" />
                        <span>Chaque cellule d&apos;une ligne du panier est cliquable directement :</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs">
                        <div className="rounded-lg bg-teal-50/70 border border-teal-200 p-2.5">
                            <div className="text-[10px] font-black uppercase text-teal-700">Libellé</div>
                            <div className="font-bold text-slate-800 mt-0.5">Précision ticket</div>
                            <div className="text-[10.5px] text-slate-500">Modifiable librement</div>
                        </div>
                        <div className="rounded-lg bg-indigo-50/70 border border-indigo-200 p-2.5">
                            <div className="text-[10px] font-black uppercase text-indigo-700">Quantité</div>
                            <div className="font-bold text-slate-800 mt-0.5">Saisie au pavé</div>
                            <div className="text-[10.5px] text-slate-500">Ajustement immédiat</div>
                        </div>
                        <div className="rounded-lg bg-amber-50/70 border border-amber-200 p-2.5">
                            <div className="text-[10px] font-black uppercase text-amber-700">Prix unitaire</div>
                            <div className="font-bold text-slate-800 mt-0.5">Forçage tracé</div>
                            <div className="text-[10.5px] text-slate-500">Journalisé en admin</div>
                        </div>
                        <div className="rounded-lg bg-rose-50/70 border border-rose-200 p-2.5">
                            <div className="text-[10px] font-black uppercase text-rose-700">Remise % / €</div>
                            <div className="font-bold text-slate-800 mt-0.5">Permission / PIN</div>
                            <div className="text-[10.5px] text-slate-500">Contrôle manager</div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

/* -------------------------------------------------------------------------- */
/* 7. RÉGLAGES SONS & ANIMATIONS                                              */
/* -------------------------------------------------------------------------- */

const PosPerformanceTogglesWidget = () => {
    const [sound, setSound] = useState(true);
    const [anim, setAnim] = useState(true);

    return (
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                    type="button"
                    onClick={() => setSound((v) => !v)}
                    className="rounded-xl bg-white border border-slate-200 p-3 flex items-center justify-between gap-3 text-left cursor-pointer hover:border-teal-300 transition-colors"
                >
                    <div className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-lg bg-teal-50 text-[#1e4e58] flex items-center justify-center shrink-0">
                            <Volume2 size={16} />
                        </span>
                        <div>
                            <div className="text-xs font-extrabold text-slate-900">Bips sonores</div>
                            <div className="text-[11px] text-slate-500">Douchette & cliquetis pavé</div>
                        </div>
                    </div>
                    <span
                        className={`w-9 h-5 rounded-full p-0.5 transition-colors flex items-center ${
                            sound ? 'bg-[#1e4e58] justify-end' : 'bg-slate-300 justify-start'
                        }`}
                    >
                        <span className="w-4 h-4 rounded-full bg-white shadow-xs" />
                    </span>
                </button>

                <button
                    type="button"
                    onClick={() => setAnim((v) => !v)}
                    className="rounded-xl bg-white border border-slate-200 p-3 flex items-center justify-between gap-3 text-left cursor-pointer hover:border-teal-300 transition-colors"
                >
                    <div className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                            <Sparkles size={16} />
                        </span>
                        <div>
                            <div className="text-xs font-extrabold text-slate-900">Animations visuelles</div>
                            <div className="text-[11px] text-slate-500">Désactivable sur anciens PC</div>
                        </div>
                    </div>
                    <span
                        className={`w-9 h-5 rounded-full p-0.5 transition-colors flex items-center ${
                            anim ? 'bg-[#1e4e58] justify-end' : 'bg-slate-300 justify-start'
                        }`}
                    >
                        <span className="w-4 h-4 rounded-full bg-white shadow-xs" />
                    </span>
                </button>
            </div>
        </div>
    );
};

/* -------------------------------------------------------------------------- */
/* 8. DÉTECTIVE DE COMPLÉTUDE CRM & VERROUILLAGE NF525                        */
/* -------------------------------------------------------------------------- */

const CRM_STATES = [
    {
        id: 'critique',
        label: 'Critique',
        pill: 'bg-rose-100 text-rose-800 border-rose-300',
        banner: 'bg-rose-50 border-rose-300 text-rose-900',
        badge: 'Demander : Téléphone ou Email',
        client: 'M. Bernard DUPONT',
        pts: '42 pts',
        detail: 'Aucun canal de contact renseigné : le bandeau clignote en rouge pour inciter le caissier à collecter un numéro ou un e-mail avant le règlement.'
    },
    {
        id: 'optimiser',
        label: 'À optimiser',
        pill: 'bg-orange-100 text-orange-800 border-orange-300',
        banner: 'bg-orange-50 border-orange-300 text-orange-900',
        badge: 'Conseillé : Adresse e-mail',
        client: 'Mme Sophie LAURENT',
        pts: '118 pts',
        detail: 'Un premier contact existe (téléphone), mais le second canal manque pour envoyer les tickets numériques et offres marketing.'
    },
    {
        id: 'insee',
        label: 'Ville INSEE',
        pill: 'bg-amber-100 text-amber-900 border-amber-300',
        banner: 'bg-amber-50 border-amber-300 text-amber-950',
        badge: 'CP 44000 → NANTES ?',
        client: 'M. Julien MOREL',
        pts: '65 pts',
        detail: 'Contrôle automatique avec la base nationale INSEE : détecte les fautes de frappe sur la commune et propose le nom officiel en 1 clic.'
    },
    {
        id: 'complet',
        label: '100 % qualifié',
        pill: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        banner: 'bg-emerald-50 border-emerald-300 text-emerald-950',
        badge: 'Profil complet ★',
        client: 'SARL Espaces Verts Ouest',
        isPro: true,
        pts: '340 pts',
        detail: 'Nom/raison sociale, téléphone, e-mail, adresse postale et anniversaire renseignés. Pour un compte Pro, le SIRET est automatiquement repris sur facture.'
    }
];

const PosCrmCompletenessWidget = () => {
    const [stateId, setStateId] = useState('critique');
    const [locked, setLocked] = useState(false);
    const st = CRM_STATES.find((s) => s.id === stateId) || CRM_STATES[0];

    return (
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                    {CRM_STATES.map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => setStateId(item.id)}
                            className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                                stateId === item.id
                                    ? 'bg-[#1e4e58] text-white border-[#1e4e58]'
                                    : 'bg-white text-slate-600 border-slate-200 hover:border-teal-300'
                            }`}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
                <button
                    type="button"
                    onClick={() => setLocked((v) => !v)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer transition-all ${
                        locked
                            ? 'bg-sky-50 border-sky-300 text-sky-900'
                            : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                >
                    <Lock size={12} />
                    <span>{locked ? 'Cadenas NF525 actif' : 'Simuler cadenas NF525'}</span>
                </button>
            </div>

            <div className={`rounded-xl border p-3.5 flex flex-wrap items-center justify-between gap-2 transition-all ${st.banner}`}>
                <div className="flex items-center gap-2.5 min-w-0">
                    {st.isPro ? (
                        <span className="w-8 h-8 rounded-lg bg-white/80 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0">
                            <Building2 size={16} />
                        </span>
                    ) : (
                        <span className="w-8 h-8 rounded-lg bg-white/80 border border-current/20 flex items-center justify-center shrink-0">
                            {st.id === 'complet' ? <Star size={15} fill="currentColor" /> : <AlertTriangle size={15} />}
                        </span>
                    )}
                    <div className="min-w-0">
                        <div className="text-xs font-black flex items-center gap-1.5 flex-wrap">
                            <span>{st.client}</span>
                            <span className="font-mono text-[10.5px] px-1.5 py-0.5 rounded bg-white/80 border border-current/15">
                                {st.pts}
                            </span>
                            {locked && (
                                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-sky-600 text-white text-[10px] font-bold">
                                    <Lock size={10} /> Verrouillé (Web / Devis / Retour)
                                </span>
                            )}
                        </div>
                        <div className="text-[11px] font-semibold opacity-90 mt-0.5">{st.badge}</div>
                    </div>
                </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">{st.detail}</p>
        </div>
    );
};

/* -------------------------------------------------------------------------- */
/* 9. SIMULATEUR BALANCE & TARES (VENTE AU POIDS)                             */
/* -------------------------------------------------------------------------- */

const SCALE_TARES = [
    { id: '0', label: 'Sans tare', g: 0 },
    { id: 's', label: 'Sachet S', g: 5 },
    { id: 'l', label: 'Sachet L', g: 10 },
    { id: 'b', label: 'Barquette', g: 25 },
    { id: 'c', label: 'Bocal client', g: 150 }
];

const PosScaleWeightWidget = () => {
    const [tareId, setTareId] = useState('b');
    const grossG = 625;
    const priceKg = 14.8;
    const tare = SCALE_TARES.find((t) => t.id === tareId) || SCALE_TARES[0];
    const netG = Math.max(0, grossG - tare.g);
    const total = ((netG / 1000) * priceKg).toFixed(2).replace('.', ',');

    return (
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                    <Scale size={14} className="text-[#1e4e58]" />
                    Pesée balance & déduction de tare
                </span>
                <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700">
                    Poids stable ✓
                </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div className="rounded-xl bg-slate-900 text-white p-3 text-center">
                    <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Brut balance</div>
                    <div className="text-lg font-mono font-black text-teal-300 mt-0.5">{grossG} g</div>
                </div>
                <div className="rounded-xl bg-white border border-slate-200 p-3 text-center">
                    <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                        Net facturé ({tare.label})
                    </div>
                    <div className="text-lg font-mono font-black text-slate-900 mt-0.5">
                        {(netG / 1000).toFixed(3).replace('.', ',')} kg
                    </div>
                </div>
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-center">
                    <div className="text-[10px] uppercase tracking-wider text-emerald-700 font-bold">
                        Total (14,80 €/kg)
                    </div>
                    <div className="text-lg font-mono font-black text-emerald-900 mt-0.5">{total} €</div>
                </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-bold text-slate-500 mr-1">Choisir une tare :</span>
                {SCALE_TARES.map((t) => (
                    <button
                        key={t.id}
                        type="button"
                        onClick={() => setTareId(t.id)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                            tareId === t.id
                                ? 'bg-[#1e4e58] text-white border-[#1e4e58]'
                                : 'bg-white text-slate-600 border-slate-200 hover:border-teal-300'
                        }`}
                    >
                        {t.label} {t.g > 0 ? `(-${t.g}g)` : ''}
                    </button>
                ))}
            </div>
        </div>
    );
};

/* -------------------------------------------------------------------------- */
/* 10. ENCAISSEMENT : RACCOURCIS, RENDU MONNAIE, TPE & TITRES SANS RENDU      */
/* -------------------------------------------------------------------------- */

const PosPaymentShortcutsWidget = () => {
    const [tab, setTab] = useState('keys'); // 'keys' | 'change' | 'tpe' | 'vouchers'

    return (
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                    <span>Écran d&apos;encaissement</span>
                    <kbd className="font-mono px-1.5 py-0.5 bg-white border border-slate-300 border-b-2 rounded text-[10.5px] font-black text-slate-700">
                        F12
                    </kbd>
                    <span className="lowercase font-medium">ou</span>
                    <kbd className="font-mono px-1.5 py-0.5 bg-white border border-slate-300 border-b-2 rounded text-[10.5px] font-black text-slate-700">
                        +
                    </kbd>
                </span>
                <div className="inline-flex flex-wrap rounded-lg bg-white border border-slate-200 p-0.5 text-xs">
                    {[
                        { id: 'keys', label: 'Touches réflexes' },
                        { id: 'change', label: 'Rendu monnaie' },
                        { id: 'tpe', label: 'TPE Concert' },
                        { id: 'vouchers', label: 'TR / ANCV' }
                    ].map((t) => (
                        <button
                            key={t.id}
                            type="button"
                            onClick={() => setTab(t.id)}
                            className={`px-2.5 py-1 rounded-md font-bold transition-all cursor-pointer ${
                                tab === t.id ? 'bg-[#1e4e58] text-white' : 'text-slate-600 hover:text-slate-900'
                            }`}
                        >
                            {t.label}
                        </button>
                    ))}
                </div>
            </div>

            {tab === 'keys' && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                        { key: '/', label: 'Carte Bancaire', sub: 'Envoie au TPE si lié', Icon: CreditCard, tone: 'text-indigo-700 bg-indigo-50 border-indigo-200' },
                        { key: '*', label: 'Espèces', sub: 'Calcule la monnaie', Icon: Banknote, tone: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
                        { key: '-', label: 'Chèque', sub: 'Si activé en magasin', Icon: FileText, tone: 'text-sky-700 bg-sky-50 border-sky-200' },
                        { key: 'Entrée', label: 'Valider / Sceller', sub: 'Clôture à 0,00 €', Icon: CornerDownLeft, tone: 'text-white bg-[#1e4e58] border-[#1e4e58]' }
                    ].map((item) => {
                        const Icon = item.Icon;
                        return (
                            <div key={item.key} className={`rounded-xl border p-3 flex flex-col justify-between gap-2 ${item.tone}`}>
                                <div className="flex items-center justify-between">
                                    <Icon size={16} />
                                    <kbd className="font-mono text-xs font-black px-2 py-0.5 rounded bg-white/90 text-slate-900 border border-slate-300">
                                        {item.key}
                                    </kbd>
                                </div>
                                <div>
                                    <div className="text-xs font-extrabold leading-tight">{item.label}</div>
                                    <div className="text-[10.5px] opacity-80 leading-tight mt-0.5">{item.sub}</div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {tab === 'change' && (
                <div className="rounded-xl bg-white border border-slate-200 p-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 items-center">
                    <div className="text-center p-2 rounded-lg bg-slate-50 border border-slate-200">
                        <div className="text-[10px] font-bold uppercase text-slate-400">Total à payer</div>
                        <div className="text-base font-mono font-black text-slate-800">34,60 €</div>
                    </div>
                    <div className="text-center p-2 rounded-lg bg-slate-50 border border-slate-200">
                        <div className="text-[10px] font-bold uppercase text-slate-400">Espèces remises</div>
                        <div className="text-base font-mono font-black text-slate-800">50,00 €</div>
                    </div>
                    <div className="text-center p-2.5 rounded-xl bg-rose-600 text-white shadow-sm">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-rose-100">À rendre au client</div>
                        <div className="text-xl font-mono font-black">15,40 €</div>
                    </div>
                </div>
            )}

            {tab === 'tpe' && (
                <div className="rounded-xl bg-slate-900 text-white p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                        <div className="inline-flex items-center gap-1.5 text-[10.5px] font-black uppercase tracking-wider text-teal-300">
                            <CreditCard size={13} /> Protocole Concert actif
                        </div>
                        <div className="text-xs text-slate-200">
                            Montant télétransmis automatiquement → écran verrouillé pendant la saisie du code PIN client → ligne CB estampillée d&apos;un cadenas inaltérable après confirmation.
                        </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs font-bold shrink-0">
                        <Lock size={13} /> CB 34,60 € scellée
                    </span>
                </div>
            )}

            {tab === 'vouchers' && (
                <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 flex items-start gap-3">
                    <div className="flex gap-1.5 shrink-0 mt-0.5">
                        <span className="w-7 h-7 rounded-lg bg-amber-200/70 text-amber-900 flex items-center justify-center">
                            <Utensils size={14} />
                        </span>
                        <span className="w-7 h-7 rounded-lg bg-amber-200/70 text-amber-900 flex items-center justify-center">
                            <Sun size={14} />
                        </span>
                    </div>
                    <div className="text-xs text-amber-950 leading-relaxed">
                        <strong>Titres-Restaurant & Chèques Vacances ANCV :</strong> moyens sans rendu de monnaie. Si le montant du titre dépasse le reste à payer, TipTac affiche une confirmation explicite indiquant le trop-perçu non rendu, et interdit la sortie d&apos;espèces en cas de retour ultérieur (restitution en avoir uniquement).
                    </div>
                </div>
            )}
        </div>
    );
};

/* -------------------------------------------------------------------------- */
/* 11. AVOIRS PROACTIFS & 3 MODES DE FIDÉLITÉ                                 */
/* -------------------------------------------------------------------------- */

const PosVouchersLoyaltyWidget = () => {
    const [mode, setMode] = useState('palier');

    return (
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-purple-600 text-white text-xs font-extrabold shadow-sm">
                    <Gift size={14} />
                    <span>BONS / AVOIRS</span>
                    <span className="px-1.5 py-0.5 rounded-full bg-white text-purple-700 text-[10px] font-black">
                        2
                    </span>
                </div>
                <span className="text-[11px] text-slate-500 font-medium">
                    S&apos;illumine en violet dès qu&apos;un client identifié possède des titres actifs
                </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                    {
                        id: 'papier',
                        title: '1. Bon d’achat papier',
                        desc: 'Impression automatique d’un bon thermique CODE128 dès le seuil de points atteint.'
                    },
                    {
                        id: 'palier',
                        title: '2. Palier virtuel direct',
                        desc: 'Bouton [Palier Fidélité] dans l’encaissement : déduit ex. -5,00 € contre 200 pts en 1 clic.'
                    },
                    {
                        id: 'cagnotte',
                        title: '3. Cagnotte libre (€)',
                        desc: 'Points convertis en réserve d’euros utilisable librement au centime près.'
                    }
                ].map((m) => (
                    <button
                        key={m.id}
                        type="button"
                        onClick={() => setMode(m.id)}
                        className={`rounded-xl border p-3 text-left transition-all cursor-pointer ${
                            mode === m.id
                                ? 'bg-white border-purple-400 ring-2 ring-purple-100'
                                : 'bg-white/70 border-slate-200 hover:border-purple-200'
                        }`}
                    >
                        <div className="text-xs font-extrabold text-slate-900">{m.title}</div>
                        <p className="text-[11.5px] text-slate-600 mt-1 leading-snug">{m.desc}</p>
                    </button>
                ))}
            </div>
        </div>
    );
};

/* -------------------------------------------------------------------------- */
/* 12. CLAVIER TACTILE : MODE VENTE VS MODE ÉDITION                           */
/* -------------------------------------------------------------------------- */

const PosTouchKeyboardWidget = () => {
    const [editMode, setEditMode] = useState(false);

    return (
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Aperçu du clavier tactile
                </span>
                <div className="inline-flex rounded-lg bg-white border border-slate-200 p-0.5 text-xs">
                    <button
                        type="button"
                        onClick={() => setEditMode(false)}
                        className={`px-3 py-1 rounded-md font-bold transition-all cursor-pointer ${
                            !editMode ? 'bg-[#1e4e58] text-white' : 'text-slate-600'
                        }`}
                    >
                        Mode Vente
                    </button>
                    <button
                        type="button"
                        onClick={() => setEditMode(true)}
                        className={`px-3 py-1 rounded-md font-bold transition-all cursor-pointer ${
                            editMode ? 'bg-orange-500 text-white' : 'text-slate-600'
                        }`}
                    >
                        Mode Édition
                    </button>
                </div>
            </div>

            <div
                className={`rounded-xl bg-white p-3 transition-all ${
                    editMode ? 'border-4 border-orange-400 shadow-md' : 'border border-slate-200 shadow-xs'
                }`}
            >
                {/* Barre d'onglets + outils édition */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-slate-100">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold">
                        <span className="px-2.5 py-1 rounded-lg bg-[#1e4e58] text-white">Pépinière</span>
                        <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 flex items-center gap-1">
                            <Lock size={10} className="text-slate-400" /> Siège
                        </span>
                        <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600">Vrac</span>
                    </div>

                    {editMode && (
                        <div className="flex items-center gap-1 text-slate-600">
                            <span title="Nouvel onglet" className="p-1 rounded bg-blue-50 text-blue-700"><Plus size={12} /></span>
                            <span title="Modifier onglet" className="p-1 rounded bg-orange-50 text-orange-600"><SquarePen size={12} /></span>
                            <span title="Supprimer onglet" className="p-1 rounded bg-rose-50 text-rose-700"><Trash2 size={12} /></span>
                            <span title="Envoyer vers Cloud" className="p-1 rounded bg-emerald-50 text-emerald-700"><Upload size={12} /></span>
                            <span title="Importer du Cloud" className="p-1 rounded bg-indigo-50 text-indigo-700"><Download size={12} /></span>
                        </div>
                    )}
                </div>

                {/* Grille de 4 touches types */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {/* Touche stock + promo */}
                    <div className="relative rounded-xl bg-emerald-50 border border-emerald-200 p-2.5 h-20 flex flex-col justify-between">
                        <div className="flex items-center justify-between">
                            <span className="text-[10px] font-black text-rose-600 bg-white px-1 rounded flex items-center gap-0.5 border border-rose-200">
                                <Percent size={9} /> Promo
                            </span>
                            <span className="text-[10px] font-mono font-black px-1.5 rounded bg-emerald-600 text-white">
                                20
                            </span>
                        </div>
                        <div>
                            <div className="text-[11px] font-extrabold text-slate-900 leading-tight">Terreau 40L</div>
                            <div className="text-[10.5px] font-mono font-bold text-emerald-800">8,90 €</div>
                        </div>
                    </div>

                    {/* Touche Produit Maître (variantes) */}
                    <div className="relative rounded-xl bg-teal-50 border border-teal-200 p-2.5 h-20 flex flex-col justify-between">
                        <div className="flex items-center justify-between">
                            <Layers size={13} className="text-teal-700" />
                            <span className="text-[9.5px] font-bold text-teal-700">Variantes</span>
                        </div>
                        <div className="text-[11px] font-extrabold text-slate-900 leading-tight">Olivier d&apos;Europe</div>
                    </div>

                    {/* Touche Prix Libre */}
                    <div className="relative rounded-xl bg-amber-50 border border-amber-200 p-2.5 h-20 flex flex-col justify-between">
                        <div className="flex items-center justify-between">
                            <HelpCircle size={13} className="text-amber-700" />
                            <span className="text-[9.5px] font-bold text-amber-800">Prix libre</span>
                        </div>
                        <div className="text-[11px] font-extrabold text-slate-900 leading-tight">Bouquet du jour</div>
                    </div>

                    {/* Touche Action Caisse ou Case vide + en édition */}
                    {editMode ? (
                        <div className="rounded-xl border-2 border-dashed border-orange-300 bg-orange-50/50 p-2.5 h-20 flex flex-col items-center justify-center text-orange-600 gap-1">
                            <Plus size={18} />
                            <span className="text-[10px] font-bold">Case vide</span>
                        </div>
                    ) : (
                        <div className="rounded-xl bg-indigo-50 border border-indigo-200 p-2.5 h-20 flex flex-col justify-between">
                            <div className="flex items-center justify-between">
                                <Zap size={13} className="text-indigo-600" />
                                <span className="text-[9.5px] font-bold text-indigo-700">Action</span>
                            </div>
                            <div className="text-[11px] font-extrabold text-indigo-950 leading-tight">Date courte -30 %</div>
                        </div>
                    )}
                </div>

                {editMode && (
                    <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center gap-2 text-[11px] text-orange-800 font-medium">
                        <Hand size={13} className="shrink-0 text-orange-500" />
                        <span>Appui long (500 ms) sur une case pour la déplacer ou l&apos;intervertir avec une autre touche.</span>
                    </div>
                )}
            </div>
        </div>
    );
};

/* -------------------------------------------------------------------------- */
/* 13. AUDIT ANTI-FRAUDE (4 NIVEAUX) & PROTECTION ABANDON                     */
/* -------------------------------------------------------------------------- */

const PosAuditRisksWidget = () => (
    <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 space-y-1">
                <div className="text-[10.5px] font-black uppercase tracking-wider text-emerald-800">
                    Routine (Vert)
                </div>
                <p className="text-xs text-emerald-950 leading-snug">
                    Correction de décimale évidente (105,00 € → 10,50 €) ou ajustement d&apos;un article à prix libre. Aucune alerte.
                </p>
            </div>
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 space-y-1">
                <div className="text-[10.5px] font-black uppercase tracking-wider text-amber-800">
                    Faible à Modéré (Bleu / Orange)
                </div>
                <p className="text-xs text-amber-950 leading-snug">
                    Retouches, remises manuelles, Actions Caisse ou vidages de panier <strong>avant</strong> l&apos;ouverture du paiement.
                </p>
            </div>
            <div className="rounded-xl bg-rose-50 border border-rose-300 p-3 space-y-1">
                <div className="text-[10.5px] font-black uppercase tracking-wider text-rose-800 flex items-center gap-1">
                    <ShieldAlert size={13} /> Risque Élevé (Rouge)
                </div>
                <p className="text-xs text-rose-950 leading-snug">
                    Suppression ou baisse de prix d&apos;un produit du catalogue <strong>après</strong> l&apos;ouverture de l&apos;écran d&apos;encaissement.
                </p>
            </div>
        </div>

        <div className="rounded-xl bg-white border border-rose-200 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold text-rose-900 flex items-center gap-1.5">
                <AlertTriangle size={14} className="text-rose-600 shrink-0" />
                Sortie avec panier ouvert : modale bloquante « Panier non encaissé ! »
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-800 bg-teal-50 border border-teal-200 px-2 py-0.5 rounded-md">
                <Pause size={11} /> Mettre en attente recommandé
            </span>
        </div>
    </div>
);

/* -------------------------------------------------------------------------- */
/* 14. CYCLE DE SESSION & COMPARATEUR TICKET X VS TICKET Z (NF525)            */
/* -------------------------------------------------------------------------- */

const SessionXvsZWidget = () => {
    const [doc, setDoc] = useState('z'); // 'x' | 'z'

    return (
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Ticket X (Provisoire) vs Ticket Z (Clôture Fiscale)
                </span>
                <div className="inline-flex rounded-lg bg-white border border-slate-200 p-0.5 text-xs">
                    <button
                        type="button"
                        onClick={() => setDoc('x')}
                        className={`px-3 py-1 rounded-md font-bold transition-all cursor-pointer ${
                            doc === 'x' ? 'bg-amber-500 text-white' : 'text-slate-600'
                        }`}
                    >
                        Ticket X (Mi-journée)
                    </button>
                    <button
                        type="button"
                        onClick={() => setDoc('z')}
                        className={`px-3 py-1 rounded-md font-bold transition-all cursor-pointer ${
                            doc === 'z' ? 'bg-[#1e4e58] text-white' : 'text-slate-600'
                        }`}
                    >
                        Ticket Z (Fin de journée)
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[1fr_240px] gap-3 items-stretch">
                <div className="rounded-xl bg-white border border-slate-200 p-3.5 space-y-2 text-xs">
                    <div className="font-black text-slate-900 text-[13px]">
                        {doc === 'x'
                            ? 'Lecture intermédiaire non fiscale'
                            : 'Scellement journalier inaltérable NF525'}
                    </div>
                    <ul className="space-y-1.5 text-slate-600">
                        <li className="flex items-center gap-2">
                            <CheckCircle2 size={13} className="text-teal-600 shrink-0" />
                            <span>CA TTC/HT, TVA par taux, encaissements, acomptes & détail par poste</span>
                        </li>
                        <li className="flex items-center gap-2">
                            <CheckCircle2
                                size={13}
                                className={doc === 'z' ? 'text-emerald-600 shrink-0' : 'text-amber-500 shrink-0'}
                            />
                            <span>
                                {doc === 'x'
                                    ? 'Ne ferme aucune session et ne remet aucun compteur à zéro'
                                    : 'Exige au moins une session ouverte puis fermée (anti-Z vide)'}
                            </span>
                        </li>
                        <li className="flex items-center gap-2">
                            {doc === 'z' ? (
                                <Lock size={13} className="text-[#1e4e58] shrink-0" />
                            ) : (
                                <AlertTriangle size={13} className="text-amber-500 shrink-0" />
                            )}
                            <span>
                                {doc === 'x'
                                    ? 'Aucune archive en base, pas de cumul perpétuel ni signature SHA-256'
                                    : 'Incrémente le Grand Total TTC Perpétuel + chaîne SHA-256 inaltérable'}
                            </span>
                        </li>
                    </ul>
                </div>

                {/* Mini aperçu ticket thermique */}
                <div className="rounded-xl bg-white border border-dashed border-slate-300 p-3 font-mono text-[10px] text-slate-700 space-y-1 shadow-xs">
                    <div
                        className={`text-center font-black py-1 rounded ${
                            doc === 'x' ? 'bg-amber-100 text-amber-900' : 'bg-[#1e4e58] text-white'
                        }`}
                    >
                        {doc === 'x' ? '*** TICKET X PROVISOIRE ***' : 'CLÔTURE JOURNALIÈRE Z-42'}
                    </div>
                    <div className="flex justify-between pt-1">
                        <span>CA TTC :</span>
                        <span className="font-bold">1 842,50 €</span>
                    </div>
                    <div className="flex justify-between">
                        <span>TVA 20% / 10% :</span>
                        <span>241,10 €</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Tiroir théorique :</span>
                        <span>412,00 €</span>
                    </div>
                    <div className="border-t border-dashed border-slate-300 pt-1 text-[9px] text-center">
                        {doc === 'x' ? (
                            <span className="text-amber-700 font-bold">DOCUMENT NON FISCAL</span>
                        ) : (
                            <span className="text-teal-800 font-bold">
                                CUMUL PERPÉTUEL + SHA-256 ✓
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

/* -------------------------------------------------------------------------- */
/* 15. MATRICE INTERACTIVE DES 4 RÔLES TIPTAC (PERMISSIONS PAR DÉFAUT)        */
/* -------------------------------------------------------------------------- */

const ROLE_PROFILES = [
    {
        id: 'ADMIN',
        label: 'Administrateur',
        sub: 'Direction / Propriétaire',
        color: 'bg-rose-50 border-rose-200 text-rose-900',
        checks: {
            'Encaissement & Tiroir': true,
            'Remises, Retours & Clavier': true,
            'Clôture Z & Ticket X': true,
            'Catalogue, Stocks & Achats': true,
            'B2B (Factures & Plafonds)': true,
            'Fiscalité TVA & Réglages Admin': true,
            'Archives NF525, FEC & DGFIP': true
        }
    },
    {
        id: 'MANAGER',
        label: 'Manager',
        sub: 'Responsable magasin / Adjoint',
        color: 'bg-teal-50 border-teal-200 text-teal-900',
        checks: {
            'Encaissement & Tiroir': true,
            'Remises, Retours & Clavier': true,
            'Clôture Z & Ticket X': true,
            'Catalogue, Stocks & Achats': true,
            'B2B (Factures & Plafonds)': true,
            'Fiscalité TVA & Réglages Admin': false,
            'Archives NF525, FEC & DGFIP': false
        }
    },
    {
        id: 'PREPARATEUR',
        label: 'Préparateur',
        sub: 'Réserve, Picking & Click & Collect',
        color: 'bg-indigo-50 border-indigo-200 text-indigo-900',
        checks: {
            'Encaissement & Tiroir': false,
            'Remises, Retours & Clavier': false,
            'Clôture Z & Ticket X': false,
            'Catalogue, Stocks & Achats': true,
            'B2B (Factures & Plafonds)': false,
            'Fiscalité TVA & Réglages Admin': false,
            'Archives NF525, FEC & DGFIP': false
        }
    },
    {
        id: 'VENDEUR',
        label: 'Vendeur',
        sub: 'Équipier comptoir & caisse',
        color: 'bg-amber-50 border-amber-200 text-amber-900',
        checks: {
            'Encaissement & Tiroir': true,
            'Remises, Retours & Clavier': false,
            'Clôture Z & Ticket X': false,
            'Catalogue, Stocks & Achats': false,
            'B2B (Factures & Plafonds)': false,
            'Fiscalité TVA & Réglages Admin': false,
            'Archives NF525, FEC & DGFIP': false
        }
    }
];

const RolesMatrixWidget = () => {
    const [roleId, setRoleId] = useState('MANAGER');
    const role = ROLE_PROFILES.find((r) => r.id === roleId) || ROLE_PROFILES[0];

    return (
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
            <div className="flex flex-wrap gap-1.5">
                {ROLE_PROFILES.map((r) => (
                    <button
                        key={r.id}
                        type="button"
                        onClick={() => setRoleId(r.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                            roleId === r.id
                                ? 'bg-[#1e4e58] text-white border-[#1e4e58]'
                                : 'bg-white text-slate-600 border-slate-200 hover:border-teal-300'
                        }`}
                    >
                        {r.label}
                    </button>
                ))}
            </div>

            <div className="rounded-xl bg-white border border-slate-200 p-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
                    <div>
                        <div className="text-sm font-black text-slate-900">{role.label}</div>
                        <div className="text-[11px] text-slate-500">{role.sub}</div>
                    </div>
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${role.color}`}>
                        Grille par défaut (ajustable par fiche)
                    </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                    {Object.entries(role.checks).map(([perm, allowed]) => (
                        <div
                            key={perm}
                            className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg border ${
                                allowed
                                    ? 'bg-emerald-50/60 border-emerald-200 text-emerald-950'
                                    : 'bg-slate-50 border-slate-200 text-slate-400'
                            }`}
                        >
                            <span className="font-semibold">{perm}</span>
                            <span className="font-black text-[10px] uppercase">
                                {allowed ? 'Autorisé ✓' : 'Verrouillé'}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

/* -------------------------------------------------------------------------- */
/* REGISTRE CENTRAL DES WIDGETS                                               */
/* -------------------------------------------------------------------------- */

const WIDGET_REGISTRY = {
    'pos-layouts': PosLayoutsWidget,
    'pos-cart-density': PosCartDensityWidget,
    'pos-customer-display': PosCustomerDisplayWidget,
    'pos-price-free-pad': PosPriceFreePadWidget,
    'pos-variants-grid': PosVariantsGridWidget,
    'pos-cart-alerts': PosCartAlertsWidget,
    'pos-performance-toggles': PosPerformanceTogglesWidget,
    'pos-crm-completeness': PosCrmCompletenessWidget,
    'pos-scale-weight': PosScaleWeightWidget,
    'pos-payment-shortcuts': PosPaymentShortcutsWidget,
    'pos-vouchers-loyalty': PosVouchersLoyaltyWidget,
    'pos-touch-keyboard': PosTouchKeyboardWidget,
    'pos-audit-risks': PosAuditRisksWidget,
    'session-x-vs-z': SessionXvsZWidget,
    'roles-matrix': RolesMatrixWidget
};

export const GuideWidget = ({ name }) => {
    const Component = WIDGET_REGISTRY[name];
    if (!Component) return null;
    return <Component />;
};
