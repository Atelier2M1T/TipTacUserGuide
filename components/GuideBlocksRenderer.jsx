import {
    Lightbulb, AlertTriangle, Info, ArrowRight, CheckCircle2, Shield, Crown, MapPin
} from 'lucide-react';
import { InlineText, GUIDE_ICON_MAP } from './InlineText';
import { GuideWidget } from './GuideWidgets';

const CALLOUT_STYLES = {
    tip: {
        container: 'bg-teal-50/70 border-teal-200 border-l-teal-600 text-teal-950',
        iconBg: 'text-teal-600',
        titleColor: 'text-teal-900',
        defaultTitle: 'Astuce',
        Icon: Lightbulb
    },
    warning: {
        container: 'bg-amber-50/80 border-amber-200 border-l-amber-500 text-amber-950',
        iconBg: 'text-amber-600',
        titleColor: 'text-amber-900',
        defaultTitle: 'Point de vigilance',
        Icon: AlertTriangle
    },
    info: {
        container: 'bg-slate-50 border-slate-200 border-l-slate-500 text-slate-800',
        iconBg: 'text-slate-600',
        titleColor: 'text-slate-900',
        defaultTitle: 'À savoir',
        Icon: Info
    }
};

/**
 * Bandeau de métadonnées en tête d'article V2 (rôles requis, forfait, emplacement dans TipTac).
 */
export const ArticleMetaBar = ({ meta }) => {
    if (!meta) return null;
    const { roles, plan, path } = meta;
    if (!roles?.length && !plan && !path) return null;

    return (
        <div className="flex flex-wrap items-center gap-2 mb-5 pb-4 border-b border-slate-100 text-[11px]">
            {Array.isArray(roles) && roles.length > 0 && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-50 border border-rose-200/80 text-rose-800 font-semibold">
                    <Shield size={12} className="text-rose-600 shrink-0" />
                    <span>Rôle : {roles.join(' / ')}</span>
                </span>
            )}
            {plan && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200/80 text-amber-800 font-semibold">
                    <Crown size={12} className="text-amber-600 shrink-0" />
                    <span>{plan}</span>
                </span>
            )}
            {path && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 font-medium">
                    <MapPin size={12} className="text-slate-500 shrink-0" />
                    <InlineText text={path} />
                </span>
            )}
        </div>
    );
};

/**
 * Moteur de rendu éditorial V2 : aucun float, aucun [CLEAR],
 * uniquement des blocs structurés et des micro-composants interactifs.
 */
export const GuideBlocksRenderer = ({
    blocks = [],
    articleKey = null,
    highlightedAnchor = null
}) => {
    if (!Array.isArray(blocks) || blocks.length === 0) return null;

    let tCounter = 0;

    return (
        <div className="space-y-5 text-[14px] text-slate-700 leading-[1.68]">
            {blocks.map((block, index) => {
                if (!block || !block.type) return null;

                switch (block.type) {
                    case 'intro':
                        return (
                            <p
                                key={index}
                                className="text-[15px] text-slate-600 leading-relaxed font-normal bg-slate-50/70 border border-slate-200/70 rounded-xl px-4 py-3"
                            >
                                <InlineText text={block.text} />
                            </p>
                        );

                    case 'section': {
                        const currentTIdx = tCounter;
                        tCounter += 1;
                        const anchor =
                            articleKey !== null && articleKey !== undefined
                                ? `${articleKey}__t_${currentTIdx}`
                                : undefined;
                        const isHighlighted = anchor && highlightedAnchor === anchor;

                        return (
                            <div
                                key={index}
                                data-guide-anchor={anchor}
                                className={`pt-4 first:pt-0 transition-all duration-500 ${
                                    isHighlighted
                                        ? 'bg-teal-50 ring-2 ring-teal-500 rounded-xl px-3.5 py-2.5 -mx-3.5'
                                        : ''
                                }`}
                            >
                                <div className="flex flex-wrap items-center gap-2 border-b border-slate-200/80 pb-2">
                                    <h4 className="text-[15px] font-extrabold text-[#1e4e58] tracking-tight">
                                        <InlineText text={block.title} />
                                    </h4>
                                    {block.badge && (
                                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200">
                                            <InlineText text={block.badge} />
                                        </span>
                                    )}
                                </div>
                                {block.subtitle && (
                                    <p className="text-xs text-slate-500 mt-1.5">
                                        <InlineText text={block.subtitle} />
                                    </p>
                                )}
                            </div>
                        );
                    }

                    case 'paragraph':
                        return (
                            <p key={index} className="text-slate-700 leading-relaxed">
                                <InlineText text={block.text} />
                            </p>
                        );

                    case 'callout': {
                        const style = CALLOUT_STYLES[block.variant] || CALLOUT_STYLES.info;
                        const Icon = style.Icon;
                        return (
                            <div
                                key={index}
                                className={`rounded-xl border border-l-4 p-4 flex items-start gap-3 ${style.container}`}
                            >
                                <Icon size={18} className={`shrink-0 mt-0.5 ${style.iconBg}`} />
                                <div className="space-y-1 text-[13px] leading-relaxed min-w-0">
                                    {(block.title || style.defaultTitle) && (
                                        <div className={`font-bold text-xs uppercase tracking-wider ${style.titleColor}`}>
                                            {block.title || style.defaultTitle}
                                        </div>
                                    )}
                                    <div>
                                        <InlineText text={block.text} />
                                    </div>
                                </div>
                            </div>
                        );
                    }

                    case 'steps':
                        return (
                            <ol key={index} className="space-y-3 my-1">
                                {(block.items || []).map((item, sIdx) => (
                                    <li
                                        key={sIdx}
                                        className="relative flex items-start gap-3.5 bg-slate-50/60 border border-slate-200/80 rounded-xl p-3.5"
                                    >
                                        <span className="w-6 h-6 rounded-full bg-[#1e4e58] text-white text-xs font-black flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                                            {sIdx + 1}
                                        </span>
                                        <div className="space-y-1 min-w-0 flex-1">
                                            {item.title && (
                                                <div className="font-bold text-slate-900 text-[13.5px]">
                                                    <InlineText text={item.title} />
                                                </div>
                                            )}
                                            <div className="text-[13px] text-slate-600 leading-relaxed">
                                                <InlineText text={item.text} />
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        );

                    case 'cards': {
                        const cols =
                            block.columns === 3
                                ? 'grid-cols-1 md:grid-cols-3'
                                : 'grid-cols-1 md:grid-cols-2';
                        return (
                            <div key={index} className={`grid ${cols} gap-3.5`}>
                                {(block.items || []).map((card, cIdx) => {
                                    const CardIcon = card.icon ? GUIDE_ICON_MAP[card.icon] : null;
                                    return (
                                        <div
                                            key={cIdx}
                                            className="rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex flex-col gap-2"
                                        >
                                            <div className="flex items-center justify-between gap-2">
                                                <div className="flex items-center gap-2">
                                                    {CardIcon && (
                                                        <span className="w-7 h-7 rounded-lg bg-teal-50 border border-teal-100 text-[#1e4e58] flex items-center justify-center shrink-0">
                                                            <CardIcon size={15} />
                                                        </span>
                                                    )}
                                                    <h5 className="font-bold text-slate-900 text-[13.5px] leading-snug">
                                                        <InlineText text={card.title} />
                                                    </h5>
                                                </div>
                                                {card.badge && (
                                                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 shrink-0">
                                                        {card.badge}
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-[13px] text-slate-600 leading-relaxed">
                                                <InlineText text={card.text} />
                                            </p>
                                            {Array.isArray(card.bullets) && card.bullets.length > 0 && (
                                                <ul className="space-y-1.5 pt-1 border-t border-slate-100 mt-auto">
                                                    {card.bullets.map((b, bIdx) => (
                                                        <li
                                                            key={bIdx}
                                                            className="flex items-start gap-2 text-[12.5px] text-slate-600 leading-snug"
                                                        >
                                                            <CheckCircle2
                                                                size={13}
                                                                className="text-teal-600 shrink-0 mt-0.5"
                                                            />
                                                            <span>
                                                                <InlineText text={b} />
                                                            </span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        );
                    }

                    case 'list':
                        return (
                            <ul key={index} className="space-y-2">
                                {(block.items || []).map((item, lIdx) => (
                                    <li key={lIdx} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed">
                                        <span className="w-1.5 h-1.5 rounded-full bg-teal-600 shrink-0 mt-2.5" />
                                        <div>
                                            {item.label && (
                                                <strong className="text-slate-900 font-bold mr-1">
                                                    <InlineText text={item.label} />
                                                </strong>
                                            )}
                                            <InlineText text={item.text} />
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        );

                    case 'keyflow':
                        return (
                            <div
                                key={index}
                                className="rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3 flex flex-wrap items-center justify-between gap-3"
                            >
                                <div className="flex flex-wrap items-center gap-1.5">
                                    {block.label && (
                                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mr-1.5">
                                            {block.label}
                                        </span>
                                    )}
                                    {(block.sequence || []).map((step, kIdx) => (
                                        <span key={kIdx} className="inline-flex items-center gap-1.5">
                                            {kIdx > 0 && <ArrowRight size={12} className="text-slate-400" />}
                                            {step.type === 'key' ? (
                                                <kbd className="font-mono px-2 py-1 bg-white border border-slate-300 border-b-2 rounded-md text-xs font-black text-slate-800 shadow-xs">
                                                    {step.value}
                                                </kbd>
                                            ) : (
                                                <span className="px-2.5 py-1 bg-teal-50 border border-teal-200 rounded-md text-xs font-bold text-[#1e4e58]">
                                                    {step.value}
                                                </span>
                                            )}
                                        </span>
                                    ))}
                                </div>
                                {block.result && (
                                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg">
                                        <CheckCircle2 size={13} className="text-emerald-600 shrink-0" />
                                        <span>{block.result}</span>
                                    </div>
                                )}
                            </div>
                        );

                    case 'widget':
                        return (
                            <figure key={index} className="my-2">
                                <GuideWidget name={block.name} />
                                {block.caption && (
                                    <figcaption className="text-[11.5px] text-slate-500 mt-2 text-center italic">
                                        <InlineText text={block.caption} />
                                    </figcaption>
                                )}
                            </figure>
                        );

                    default:
                        return null;
                }
            })}
        </div>
    );
};
