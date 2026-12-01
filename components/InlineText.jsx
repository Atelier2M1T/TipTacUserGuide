import {
    HelpCircle, Zap, Server, ShoppingCart, Archive, Shield, Settings, Minus, Tag, Eye,
    Sliders, Target, Users, Box, Truck, ClipboardList, BarChart3, Crown, MapPin, Package,
    Smartphone, Cloud, Globe, X, Leaf, Star, Search, Image as ImageIcon,
    SquarePen, Plus, Trash2, Download, Upload, Lock, Percent, CircleQuestionMark, Layers,
    CornerDownLeft, Calculator, ArrowDownUp, Printer, Coins, Building, CreditCard, Store,
    ShieldCheck, List, FileText, Unlock, TrendingUp, DollarSign, TrendingDown, Calendar,
    Barcode, User, ArrowUpDown, RefreshCcw, Briefcase, Undo, CheckCircle, AlertTriangle, Merge,
    Gift, Mail, Grid, Video, Layout, History, Link as IconLink, Monitor, Clock, Banknote, ShoppingBag, Ban,
    Wallet, PackageCheck, RotateCcw, PlusCircle, CalendarClock, Ticket, Phone, Wifi, Usb, Database, ShieldAlert, ArrowRight, Sparkles
} from 'lucide-react';

export const GUIDE_ICON_MAP = {
    Zap, Server, ShoppingCart, Archive, Shield, Settings, Sliders, Lock, Crown, Tag, ImageIcon,
    Target, Users, Box, Truck, ClipboardList, BarChart3, Smartphone, X, Minus, MapPin, Eye,
    Cloud, Globe, HelpCircle, Leaf, SquarePen, Plus, Trash2, Download, Upload, Store, Package,
    Percent, CircleQuestionMark, Layers, CornerDownLeft, Calculator, ArrowDownUp, Printer,
    Coins, Building, CreditCard, ShieldCheck, List, FileText, Unlock, TrendingUp, DollarSign,
    TrendingDown, Barcode, User, ArrowUpDown, RefreshCcw, Briefcase, Undo, CheckCircle, AlertTriangle,
    Merge, Gift, Star, Calendar, Mail, Grid, Video, Layout, History, IconLink, Monitor, Clock, Banknote,
    ShoppingBag, Ban, Wallet, PackageCheck, RotateCcw, PlusCircle, CalendarClock, Search, Ticket, Phone, Wifi, Usb, Database, ShieldAlert, ArrowRight, Sparkles
};

/**
 * Parseur inline unifié : supporte [BTN:...], [KEY:...], [PERM:...], [PLAN:...],
 * [ICON:...], [LINK:...] et **gras**.
 */
export const InlineText = ({ text }) => {
    if (typeof text !== 'string') return text ?? null;

    const inlineRegex = /(\[BTN:[^\]]+\]|\[KEY:[^\]]+\]|\[PERM:[^\]]+\]|\[ICON:[^\]]+\]|\[PLAN:[^\]]+\]|\[LINK:[^\]]+\]|\*\*[^*]+\*\*)/g;
    const pieces = text.split(inlineRegex);

    return pieces.map((piece, i) => {
        if (!piece) return null;

        if (piece.startsWith('**') && piece.endsWith('**') && piece.length > 4) {
            return (
                <strong key={i} className="font-bold text-slate-900">
                    {piece.slice(2, -2)}
                </strong>
            );
        }

        if (piece.startsWith('[BTN:')) {
            const val = piece.slice(5, -1).trim();
            return (
                <span
                    key={i}
                    className="inline-flex items-center px-2 py-0.5 mx-0.5 bg-gradient-to-b from-white to-slate-100 whitespace-nowrap border border-slate-300 rounded-md shadow-[0_1px_0_rgba(15,23,42,0.08)] text-[11px] font-bold text-slate-800"
                >
                    {val}
                </span>
            );
        }

        if (piece.startsWith('[KEY:')) {
            const val = piece.slice(5, -1).trim();
            return (
                <kbd
                    key={i}
                    className="inline-flex items-center justify-center min-w-[20px] font-mono px-1.5 py-0.5 mx-0.5 bg-slate-100 whitespace-nowrap border border-slate-300 border-b-2 rounded text-slate-800 font-bold text-[11px]"
                >
                    {val}
                </kbd>
            );
        }

        if (piece.startsWith('[PERM:')) {
            const val = piece.slice(6, -1).trim();
            return (
                <span
                    key={i}
                    className="inline-flex items-center gap-1 px-1.5 py-0.5 mx-0.5 bg-rose-50 border border-rose-200 rounded-md text-rose-700 font-bold text-[10px] uppercase tracking-wider whitespace-nowrap align-middle"
                >
                    <Shield size={10} strokeWidth={2.75} />
                    {val}
                </span>
            );
        }

        if (piece.startsWith('[PLAN:')) {
            const val = piece.slice(6, -1).trim();
            return (
                <span
                    key={i}
                    className="inline-flex items-center gap-1 px-1.5 py-0.5 mx-0.5 bg-amber-50 border border-amber-200 rounded-md text-amber-800 font-bold text-[10px] uppercase tracking-wider whitespace-nowrap align-middle"
                >
                    <Crown size={10} strokeWidth={2.75} />
                    {val}
                </span>
            );
        }

        if (piece.startsWith('[ICON:')) {
            const rawParams = piece.slice(6, -1).trim();
            const [iconName, sizeParam, colorParam] = rawParams.split('|').map((s) => (s ? s.trim() : ''));
            const IconComponent = GUIDE_ICON_MAP[iconName] || HelpCircle;
            const size = sizeParam ? parseInt(sizeParam, 10) : 14;
            const colorClass = colorParam
                ? colorParam.startsWith('text-')
                    ? colorParam
                    : `text-${colorParam}`
                : 'text-slate-700';

            return (
                <IconComponent
                    key={i}
                    size={size}
                    className={`inline-block align-text-bottom ${colorClass} mx-0.5`}
                />
            );
        }

        if (piece.startsWith('[LINK:')) {
            const rawParams = piece.slice(6, -1).trim();
            const [targetId, label] = rawParams.split('|').map((s) => (s ? s.trim() : ''));

            return (
                <button
                    key={i}
                    type="button"
                    onClick={(e) => {
                        e.stopPropagation();
                        if (window.dispatchEvent) {
                            window.dispatchEvent(new CustomEvent('navigate-guide', { detail: { targetId } }));
                        }
                    }}
                    className="inline-flex items-center gap-1 px-2 py-0.5 mx-0.5 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-md text-teal-800 font-semibold text-xs transition-colors cursor-pointer"
                    title={`Aller vers la section : ${label || targetId}`}
                >
                    <IconLink size={11} className="shrink-0" />
                    <span>{label || targetId}</span>
                </button>
            );
        }

        return <span key={i}>{piece}</span>;
    });
};
