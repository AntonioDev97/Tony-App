import React from 'react';

/*
 * Illustrations for the AI Integrations section of a case study.
 * Inline SVGs that use the site's CSS variables, so they follow the dark/light theme.
 */

const PANEL = 'var(--main-container-bg)';
const LINE = 'var(--hr-color-00)';
const TEXT = 'var(--font-color-00)';
const MUTED = 'var(--font-subtitle-color)';

interface Props {
    id: string;
}

const Defs: React.FC<Props> = ({ id }) => (
    <defs>
        <linearGradient id={`${id}-ai`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0f62fe" />
            <stop offset="1" stopColor="#a56eff" />
        </linearGradient>
    </defs>
);

const Sparkle: React.FC<{ x: number; y: number; s?: number; fill?: string }> = ({ x, y, s = 1, fill = 'white' }) => (
    <path
        transform={`translate(${x} ${y}) scale(${s})`}
        d="M0 -8 C1 -2 2 -1 8 0 C2 1 1 2 0 8 C-1 2 -2 1 -8 0 C-2 -1 -1 -2 0 -8Z"
        fill={fill}
    />
);

/* 1. watsonx.ai inside the initiative form */
export const WatsonxFieldIllustration: React.FC = () => {
    const id = 'ai-field';
    return (
        <svg viewBox="0 0 320 200" role="img" aria-label="Initiative form field with watsonx.ai suggestions">
            <Defs id={id} />
            <rect x="20" y="18" width="280" height="164" rx="10" fill={PANEL} />
            <text x="38" y="44" fontSize="10" fontWeight="600" fill={TEXT}>Short description</text>
            <rect x="38" y="52" width="244" height="52" rx="6" fill="none" stroke={LINE} strokeWidth="1.5" />
            <rect x="48" y="64" width="170" height="6" rx="3" fill={MUTED} opacity=".55" />
            <rect x="48" y="78" width="120" height="6" rx="3" fill={MUTED} opacity=".55" />
            <rect x="171" y="76" width="2" height="10" fill={TEXT} />
            <rect x="178" y="112" width="104" height="24" rx="12" fill={`url(#${id}-ai)`} />
            <Sparkle x={193} y={124} s={0.7} />
            <text x="205" y="128" fontSize="10" fontWeight="600" fill="white">Ask watsonx</text>
            <rect x="38" y="144" width="244" height="28" rx="6" fill={`url(#${id}-ai)`} opacity=".15" />
            <rect x="38" y="144" width="3" height="28" rx="1.5" fill="#a56eff" />
            <rect x="50" y="153" width="150" height="5" rx="2.5" fill="#a56eff" opacity=".8" />
            <rect x="50" y="162" width="96" height="5" rx="2.5" fill="#a56eff" opacity=".5" />
        </svg>
    );
};

/* 2. Reusable AI skills */
export const SkillsIllustration: React.FC = () => {
    const id = 'ai-skills';
    const skills = [
        { x: 28, y: 34, label: 'Draft' },
        { x: 196, y: 34, label: 'Improve' },
        { x: 28, y: 140, label: 'Summarize' },
        { x: 196, y: 140, label: 'Suggest' },
    ];
    return (
        <svg viewBox="0 0 320 200" role="img" aria-label="Reusable AI skills connected to watsonx.ai">
            <Defs id={id} />
            {skills.map(s => (
                <line key={s.label} x1={s.x + 48} y1={s.y + 13} x2="160" y2="100" stroke={LINE} strokeWidth="1.5" strokeDasharray="4 4" />
            ))}
            {skills.map(s => (
                <g key={`${s.label}-chip`}>
                    <rect x={s.x} y={s.y} width="96" height="26" rx="13" fill={PANEL} stroke={LINE} strokeWidth="1.5" />
                    <circle cx={s.x + 14} cy={s.y + 13} r="4" fill="#a56eff" />
                    <text x={s.x + 24} y={s.y + 17} fontSize="10" fontWeight="600" fill={TEXT}>{s.label}</text>
                </g>
            ))}
            <circle cx="160" cy="100" r="30" fill={`url(#${id}-ai)`} />
            <circle cx="160" cy="100" r="38" fill="none" stroke="#a56eff" strokeOpacity=".35" strokeWidth="1.5" />
            <Sparkle x={160} y={100} s={1.4} />
        </svg>
    );
};

/* 3. AI agent orchestrating tools */
export const AgentIllustration: React.FC = () => {
    const id = 'ai-agent';
    const tools = [
        { y: 36, icon: 'M-5 -3h10M-5 1h10M-5 5h6', label: 'Platform data' },
        { y: 88, icon: 'M-5 -5h10v10h-10z', label: 'Initiative form' },
        { y: 140, icon: 'M-6 0l4 4l8 -8', label: 'Actions' },
    ];
    return (
        <svg viewBox="0 0 320 200" role="img" aria-label="AI agent connecting the user with platform tools">
            <Defs id={id} />
            {/* user */}
            <rect x="16" y="78" width="62" height="44" rx="10" fill={PANEL} stroke={LINE} strokeWidth="1.5" />
            <circle cx="47" cy="94" r="6" fill={MUTED} />
            <path d="M37 112c2-7 18-7 20 0" stroke={MUTED} strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M80 100h36" stroke={LINE} strokeWidth="1.5" markerEnd="none" />
            <path d="M110 95l6 5l-6 5" stroke={LINE} strokeWidth="1.5" fill="none" />
            {/* agent */}
            <rect x="120" y="70" width="64" height="60" rx="14" fill={`url(#${id}-ai)`} />
            <circle cx="141" cy="96" r="4" fill="white" />
            <circle cx="163" cy="96" r="4" fill="white" />
            <rect x="141" y="108" width="22" height="4" rx="2" fill="white" opacity=".85" />
            <Sparkle x={178} y={74} s={0.8} fill="#a56eff" />
            <text x="152" y="146" fontSize="10" fontWeight="600" fill={TEXT} textAnchor="middle">Agent</text>
            {/* tools */}
            {tools.map(t => (
                <g key={t.label}>
                    <path d={`M184 100 C 198 100, 198 ${t.y + 13}, 210 ${t.y + 13}`} stroke={LINE} strokeWidth="1.5" fill="none" strokeDasharray="4 4" />
                    <rect x="210" y={t.y} width="102" height="26" rx="6" fill={PANEL} stroke={LINE} strokeWidth="1.5" />
                    <path transform={`translate(223 ${t.y + 13})`} d={t.icon} stroke="#a56eff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    <text x="235" y={t.y + 17} fontSize="9" fontWeight="600" fill={TEXT}>{t.label}</text>
                </g>
            ))}
        </svg>
    );
};

/* 4. Prompt engineering */
export const PromptIllustration: React.FC = () => {
    const id = 'ai-prompt';
    return (
        <svg viewBox="0 0 320 200" role="img" aria-label="Prompt template editor">
            <Defs id={id} />
            <rect x="20" y="18" width="280" height="164" rx="10" fill={PANEL} />
            <circle cx="38" cy="34" r="4" fill="#fa4d56" />
            <circle cx="52" cy="34" r="4" fill="#f1c21b" />
            <circle cx="66" cy="34" r="4" fill="#42be65" />
            <text x="282" y="38" fontSize="9" fill={MUTED} textAnchor="end">prompt.template</text>
            <g fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" fontSize="10">
                <text x="38" y="66" fill="#a56eff" fontWeight="700">system:</text>
                <text x="88" y="66" fill={TEXT}>You help IBMers write</text>
                <text x="88" y="80" fill={TEXT}>clear initiatives.</text>
                <text x="38" y="104" fill="#a56eff" fontWeight="700">context:</text>
                <rect x="92" y="94" width="76" height="14" rx="3" fill="#0f62fe" opacity=".2" />
                <text x="96" y="104" fill="#4589ff">{'{initiative}'}</text>
                <text x="38" y="128" fill="#a56eff" fontWeight="700">task:</text>
                <text x="76" y="128" fill={TEXT}>Improve</text>
                <rect x="124" y="118" width="54" height="14" rx="3" fill="#0f62fe" opacity=".2" />
                <text x="128" y="128" fill="#4589ff">{'{field}'}</text>
                <text x="38" y="152" fill="#a56eff" fontWeight="700">rules:</text>
                <text x="82" y="152" fill={MUTED}>concise · accurate</text>
            </g>
            <rect x="236" y="142" width="48" height="24" rx="12" fill={`url(#${id}-ai)`} />
            <path d="M255 148l10 6l-10 6z" fill="white" />
        </svg>
    );
};
