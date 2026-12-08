import { useState } from 'react';
import { ChevronDown, ChevronUp, Droplets, Check } from 'lucide-react';
import { PILLARS, type PillarId, type SurpriseId } from '../data/content';

interface PillarsSectionProps {
  onOpenSurprise: (id: SurpriseId) => void;
}

function PillarIllustration({ id }: { id: PillarId }) {
  if (id === 'ambiental') {
    return (
      <svg
        viewBox="0 0 220 130"
        className="w-full h-32"
        role="img"
        aria-label="Ilustração de árvores verdes, rio de água limpa e natureza preservada"
      >
        <rect x="0" y="0" width="220" height="130" rx="16" fill="#EDF9F0" />
        {/* Sun */}
        <circle cx="182" cy="28" r="14" fill="#FDE047" />
        {/* Hills */}
        <path d="M0 95 Q55 68 115 92 T220 88 L220 130 L0 130 Z" fill="#BBF7D0" />
        {/* Clean winding river */}
        <path
          d="M115 88 Q92 102 118 112 T96 130 L142 130 Q158 112 134 102 Q120 96 130 88 Z"
          fill="#38BDF8"
        />
        <path d="M118 100 Q124 102 122 106" stroke="#E0F2FE" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M112 118 Q122 120 120 124" stroke="#E0F2FE" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        {/* Left Tree */}
        <rect x="44" y="64" width="9" height="34" rx="4" fill="#7C5438" />
        <circle cx="48" cy="52" r="22" fill="#22C55E" />
        <circle cx="35" cy="60" r="14" fill="#16A34A" />
        <circle cx="62" cy="58" r="15" fill="#4ADE80" />
        {/* Right smaller tree */}
        <rect x="166" y="72" width="7" height="24" rx="3" fill="#7C5438" />
        <circle cx="170" cy="63" r="16" fill="#16A34A" />
        <circle cx="180" cy="69" r="11" fill="#4ADE80" />
        {/* Flying little bird */}
        <path d="M102 36 Q108 30 114 36 Q120 30 126 36" stroke="#0369A1" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === 'animal') {
    return (
      <svg
        viewBox="0 0 220 130"
        className="w-full h-32"
        role="img"
        aria-label="Ilustração de um cachorro, um gato e um pássaro saudáveis e protegidos"
      >
        <rect x="0" y="0" width="220" height="130" rx="16" fill="#FEFCE8" />
        <ellipse cx="110" cy="112" rx="84" ry="12" fill="#FEF08A" opacity="0.65" />

        {/* Friendly Dog (left) */}
        <g transform="translate(38, 42)">
          {/* Tail */}
          <path d="M12 46 Q2 34 8 26" stroke="#D97706" strokeWidth="6" strokeLinecap="round" fill="none" className="anim-tail-wag" />
          {/* Body */}
          <rect x="12" y="34" width="38" height="28" rx="14" fill="#F59E0B" />
          {/* Head */}
          <circle cx="48" cy="26" r="16" fill="#FBBF24" />
          {/* Floppy ear */}
          <ellipse cx="36" cy="27" rx="6" ry="11" fill="#B45309" />
          {/* Eyes & nose */}
          <circle cx="52" cy="23" r="2.2" fill="#14261C" />
          <ellipse cx="62" cy="27" rx="3.2" ry="2.4" fill="#14261C" />
          {/* Smile */}
          <path d="M55 31 Q59 35 62 31" stroke="#14261C" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          {/* Collar */}
          <rect x="38" y="37" width="16" height="4.5" rx="2" fill="#0284C7" />
          {/* Legs */}
          <rect x="18" y="54" width="7" height="16" rx="3.5" fill="#D97706" />
          <rect x="38" y="54" width="7" height="16" rx="3.5" fill="#D97706" />
        </g>

        {/* Friendly Cat (right) */}
        <g transform="translate(116, 48)">
          {/* Tail */}
          <path d="M44 46 Q58 34 52 18" stroke="#EA580C" strokeWidth="5" strokeLinecap="round" fill="none" />
          {/* Body */}
          <ellipse cx="30" cy="46" rx="17" ry="15" fill="#FB923C" />
          {/* Head */}
          <circle cx="24" cy="25" r="13" fill="#FDBA74" />
          {/* Ears */}
          <polygon points="13,18 16,6 23,14" fill="#EA580C" />
          <polygon points="25,14 32,6 35,18" fill="#EA580C" />
          {/* Eyes & nose */}
          <circle cx="19" cy="24" r="2" fill="#14261C" />
          <circle cx="28" cy="24" r="2" fill="#14261C" />
          <polygon points="23.5,27 21.5,29.5 25.5,29.5" fill="#BE123C" />
          {/* Whiskers */}
          <path d="M8 27 L15 28 M8 31 L15 30 M32 28 L39 27 M32 30 L39 31" stroke="#9A3412" strokeWidth="1.2" strokeLinecap="round" />
          {/* Paws */}
          <ellipse cx="22" cy="60" rx="5" ry="3.5" fill="#FFF7ED" />
          <ellipse cx="35" cy="60" rx="5" ry="3.5" fill="#FFF7ED" />
        </g>

        {/* Songbird perched above */}
        <g transform="translate(100, 18)">
          <ellipse cx="14" cy="14" rx="11" ry="8" fill="#0EA5E9" />
          <circle cx="22" cy="10" r="6" fill="#0284C7" />
          <polygon points="27,9 33,11 27,13" fill="#FACC15" />
          <circle cx="24" cy="9" r="1.3" fill="#FFFFFF" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 220 130"
      className="w-full h-32"
      role="img"
      aria-label="Ilustração representando pessoas, família e profissionais cuidando da saúde humana"
    >
      <rect x="0" y="0" width="220" height="130" rx="16" fill="#F0F9FF" />
      <ellipse cx="110" cy="112" rx="84" ry="12" fill="#BAE6FD" opacity="0.65" />

      {/* Health Heart Icon floating gently */}
      <g transform="translate(96, 16)" className="anim-gentle-float">
        <path
          d="M14 25 C14 25 2 17 2 8.5 C2 4.5 5.2 1.5 9 1.5 C11.4 1.5 13.2 2.8 14 4.5 C14.8 2.8 16.6 1.5 19 1.5 C22.8 1.5 26 4.5 26 8.5 C26 17 14 25 14 25 Z"
          fill="#22C55E"
        />
        <path d="M14 8 V16 M10 12 H18" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Adult 1 (left) */}
      <g transform="translate(46, 42)">
        <circle cx="20" cy="16" r="12" fill="#8D5524" />
        <path d="M8 14 C8 5 32 5 32 14" fill="#1E293B" />
        <path d="M4 66 C4 42 10 34 20 34 C30 34 36 42 36 66 Z" fill="#0284C7" />
        <circle cx="16" cy="16" r="1.6" fill="#FFFFFF" />
        <circle cx="24" cy="16" r="1.6" fill="#FFFFFF" />
        <path d="M16 21 Q20 24 24 21" stroke="#FFFFFF" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      </g>

      {/* Child (center) */}
      <g transform="translate(92, 56)">
        <circle cx="18" cy="14" r="10" fill="#D99B66" />
        <path d="M8 12 C9 4 27 4 28 12" fill="#451A03" />
        <path d="M5 52 C5 34 10 28 18 28 C26 28 31 34 31 52 Z" fill="#FACC15" />
        <circle cx="15" cy="14" r="1.4" fill="#14261C" />
        <circle cx="21" cy="14" r="1.4" fill="#14261C" />
        <path d="M15 18 Q18 21 21 18" stroke="#14261C" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </g>

      {/* Health Professional (right) */}
      <g transform="translate(136, 42)">
        <circle cx="20" cy="16" r="12" fill="#F1C27D" />
        <path d="M8 15 C8 4 32 4 32 15" fill="#334155" />
        <path d="M4 66 C4 42 10 34 20 34 C30 34 36 42 36 66 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
        {/* Stethoscope */}
        <path d="M14 35 Q14 48 20 48 Q26 48 26 35" stroke="#0369A1" strokeWidth="2.2" fill="none" />
        <circle cx="20" cy="52" r="3" fill="#0369A1" />
        <circle cx="16" cy="16" r="1.6" fill="#14261C" />
        <circle cx="24" cy="16" r="1.6" fill="#14261C" />
        <path d="M16 21 Q20 24 24 21" stroke="#14261C" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}

const ACCENT_STYLES = {
  green: {
    ring: 'border-[#15803D] bg-[#F2FBF4]',
    idle: 'border-[#14261C]/10 bg-white hover:border-[#15803D]/40',
    num: 'text-[#15803D]',
    button: 'text-[#15803D]',
    panel: 'bg-[#F2FBF4] border-[#15803D]/25',
  },
  amber: {
    ring: 'border-[#CA8A04] bg-[#FEFCE8]',
    idle: 'border-[#14261C]/10 bg-white hover:border-[#CA8A04]/45',
    num: 'text-[#A16207]',
    button: 'text-[#A16207]',
    panel: 'bg-[#FEFCE8] border-[#CA8A04]/30',
  },
  blue: {
    ring: 'border-[#0284C7] bg-[#F0F9FF]',
    idle: 'border-[#14261C]/10 bg-white hover:border-[#0284C7]/40',
    num: 'text-[#0284C7]',
    button: 'text-[#0284C7]',
    panel: 'bg-[#F0F9FF] border-[#0284C7]/25',
  },
};

export function PillarsSection({ onOpenSurprise }: PillarsSectionProps) {
  const [selectedPillarId, setSelectedPillarId] = useState<PillarId>('ambiental');

  const activePillar = PILLARS.find((p) => p.id === selectedPillarId) ?? PILLARS[0];

  return (
    <section
      id="saude-unica"
      className="py-16 sm:py-24 bg-white/80 backdrop-blur-[2px] lg:bg-white lg:backdrop-blur-none border-t border-[#14261C]/6"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-sm font-medium text-[#15803D] mb-2">O que é Saúde Única?</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14261C] mb-4">
            Uma só saúde. Um só planeta.
          </h2>
          <p className="text-base sm:text-lg text-[#465C50] leading-relaxed">
            A saúde humana, animal e ambiental está interligada. Clique em cada pilar abaixo para
            entender como eles funcionam juntos.
          </p>
        </div>

        {/* Visual Interconnection Diagram */}
        <div className="hidden md:flex items-center justify-center mb-6" aria-hidden="true">
          <svg viewBox="0 0 760 64" className="w-full max-w-4xl h-16">
            <path
              d="M125 56 C180 12, 310 12, 380 32 C450 12, 580 12, 635 56"
              fill="none"
              stroke="#15803D"
              strokeOpacity="0.28"
              strokeWidth="2.5"
              strokeDasharray="6 6"
            />
            <path
              d="M125 56 L635 56"
              fill="none"
              stroke="#0284C7"
              strokeOpacity="0.22"
              strokeWidth="2"
            />
            <circle
              cx="125"
              cy="56"
              r="7"
              fill={selectedPillarId === 'ambiental' ? '#15803D' : '#BBF7D0'}
            />
            <circle
              cx="380"
              cy="32"
              r="9"
              fill={selectedPillarId === 'animal' ? '#CA8A04' : '#FDE047'}
            />
            <circle
              cx="635"
              cy="56"
              r="7"
              fill={selectedPillarId === 'humana' ? '#0284C7' : '#BAE6FD'}
            />
          </svg>
        </div>

        {/* Three connected interactive pillar cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {PILLARS.map((pillar) => {
            const isSelected = pillar.id === selectedPillarId;
            const styles = ACCENT_STYLES[pillar.accentColor];

            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setSelectedPillarId(pillar.id)}
                aria-expanded={isSelected}
                aria-controls="pillar-detail-panel"
                className={`text-left rounded-3xl p-6 border-2 transition-all duration-200 cursor-pointer flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isSelected ? `${styles.ring} shadow-sm` : styles.idle
                }`}
              >
                <div>
                  <div className="mb-5 overflow-hidden rounded-2xl">
                    <PillarIllustration id={pillar.id} />
                  </div>

                  <p className={`text-xs font-semibold mb-1.5 tabular-nums ${styles.num}`}>
                    Pilar {pillar.number}
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#14261C] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#465C50] leading-relaxed">
                    {pillar.shortText}
                  </p>
                </div>

                <div
                  className={`mt-5 pt-4 border-t border-[#14261C]/8 flex items-center justify-between text-sm font-semibold ${styles.button}`}
                >
                  <span>{isSelected ? 'Visualizando detalhes' : 'Explorar pilar'}</span>
                  {isSelected ? (
                    <ChevronUp className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-4 h-4" aria-hidden="true" />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Expanded educational detail panel for the active pillar */}
        <div
          id="pillar-detail-panel"
          role="region"
          aria-live="polite"
          className={`mt-8 rounded-3xl border p-6 sm:p-8 transition-colors duration-200 ${
            ACCENT_STYLES[activePillar.accentColor].panel
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#465C50] mb-1">
                {activePillar.title} · Conexão Saúde Única
              </p>
              <h3 className="font-display text-2xl font-bold text-[#14261C] mb-3">
                {activePillar.expandedTitle}
              </h3>
              <p className="text-base text-[#213B2C] leading-relaxed mb-4">
                {activePillar.expandedDescription}
              </p>
              <p className="text-sm font-medium text-[#14532D] bg-white/80 rounded-2xl p-4 border border-[#14261C]/8">
                {activePillar.connectionNote}
              </p>
            </div>

            <div className="lg:col-span-5 bg-white rounded-2xl p-5 sm:p-6 border border-[#14261C]/8">
              <h4 className="font-display text-base font-bold text-[#14261C] mb-3">
                Na prática, isso significa:
              </h4>
              <ul className="space-y-3">
                {activePillar.practicalExamples.map((example) => (
                  <li key={example} className="flex items-start gap-2.5 text-sm text-[#375142]">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-[#EAF8EE] text-[#15803D] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span>{example}</span>
                  </li>
                ))}
              </ul>

              {/* Subtle integrated surprise icon for water/kittens */}
              <div className="mt-5 pt-4 border-t border-[#14261C]/8 flex items-center justify-between gap-3">
                <span className="text-xs text-[#465C50]">
                  Encontrou uma gota especial por aqui?
                </span>
                <button
                  type="button"
                  onClick={() => onOpenSurprise('kittens')}
                  aria-label="Abrir surpresa da gota de água: gatinhos bebendo água limpa"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#E0F2FE] hover:bg-[#BAE6FD] text-[#0369A1] text-xs font-semibold transition-colors cursor-pointer min-h-[40px] whitespace-nowrap shrink-0"
                >
                  <Droplets className="w-4 h-4" aria-hidden="true" />
                  <span>Gota surpresa</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
