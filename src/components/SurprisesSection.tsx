import { Check, Droplets, Footprints, PawPrint, TreePine } from 'lucide-react';
import { SURPRISES, type SurpriseId, type SurpriseItem } from '../data/content';

interface SurprisesSectionProps {
  onOpenSurprise: (id: SurpriseId) => void;
  discoveredSurprises: SurpriseId[];
}

function SurpriseIcon({
  type,
  className = 'w-6 h-6',
}: {
  type: SurpriseItem['iconType'];
  className?: string;
}) {
  switch (type) {
    case 'paw':
      return <PawPrint className={className} aria-hidden="true" />;
    case 'droplet':
      return <Droplets className={className} aria-hidden="true" />;
    case 'tree':
      return <TreePine className={className} aria-hidden="true" />;
    case 'footprints':
      return <Footprints className={className} aria-hidden="true" />;
  }
}

const HOTSPOT_POSITIONS: Record<SurpriseId, string> = {
  puppies: 'top-[22%] left-[12%] sm:left-[16%]',
  kittens: 'bottom-[18%] left-[34%] sm:left-[38%]',
  birds: 'top-[18%] right-[12%] sm:right-[18%]',
  dogAndCat: 'bottom-[20%] right-[10%] sm:right-[15%]',
};

const ICON_COLORS: Record<SurpriseItem['accentColor'], string> = {
  amber: 'bg-[#FEF3C7] text-[#B45309] border-[#F59E0B]/40 hover:bg-[#FDE68A]',
  blue: 'bg-[#E0F2FE] text-[#0369A1] border-[#0EA5E9]/40 hover:bg-[#BAE6FD]',
  green: 'bg-[#DCFCE7] text-[#15803D] border-[#22C55E]/40 hover:bg-[#BBF7D0]',
  teal: 'bg-[#CCFBF1] text-[#0F766E] border-[#14B8A6]/40 hover:bg-[#99F6E4]',
};

export function SurprisesSection({
  onOpenSurprise,
  discoveredSurprises,
}: SurprisesSectionProps) {
  const discoveredCount = discoveredSurprises.length;
  const allDiscovered = discoveredCount === SURPRISES.length;

  return (
    <section
      id="surpresas"
      className="py-16 sm:py-24 bg-white/80 backdrop-blur-[2px] lg:bg-white lg:backdrop-blur-none border-y border-[#14261C]/6"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#15803D] mb-2">
              Exploração interativa
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14261C] mb-3">
              Encontre as surpresas escondidas na natureza
            </h2>
            <p className="text-base text-[#465C50] leading-relaxed">
              Clique nas patinhas, na gota de água, na árvore e nas pegadas para revelar animações
              especiais com animais e mensagens sobre bem-estar.
            </p>
          </div>

          <div className="text-sm font-semibold text-[#14532D] tabular-nums shrink-0">
            {allDiscovered
              ? 'Todas as 4 surpresas descobertas!'
              : `${discoveredCount} de ${SURPRISES.length} surpresas descobertas`}
          </div>
        </div>

        {/* Interactive Nature Park Explorer Canvas */}
        <div className="relative rounded-3xl overflow-hidden border border-[#14261C]/10 bg-gradient-to-b from-[#E0F2FE] via-[#ECFEFF] to-[#DCFCE7] min-h-[320px] sm:min-h-[380px] mb-8">
          {/* Illustrated vector park landscape backdrop */}
          <svg
            viewBox="0 0 1100 420"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            {/* Sun */}
            <circle cx="960" cy="78" r="40" fill="#FDE047" opacity="0.85" />
            {/* Soft clouds */}
            <g fill="#FFFFFF" opacity="0.85">
              <ellipse cx="220" cy="72" rx="54" ry="20" />
              <ellipse cx="252" cy="64" rx="40" ry="22" />
              <ellipse cx="640" cy="84" rx="60" ry="18" />
              <ellipse cx="680" cy="76" rx="38" ry="20" />
            </g>
            {/* Distant hills */}
            <path
              d="M0 245 Q240 165 480 230 T1100 210 L1100 420 L0 420 Z"
              fill="#BBF7D0"
            />
            {/* Foreground meadow */}
            <path
              d="M0 290 Q320 250 640 292 T1100 272 L1100 420 L0 420 Z"
              fill="#86EFAC"
            />
            {/* Winding sparkling blue stream */}
            <path
              d="M360 420 Q430 330 495 292 T620 218 L668 222 Q592 275 562 315 T505 420 Z"
              fill="#38BDF8"
            />
            <path
              d="M465 362 Q492 338 515 322"
              stroke="#E0F2FE"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
            {/* Left tree silhouette */}
            <rect x="82" y="185" width="22" height="110" rx="8" fill="#78350F" opacity="0.85" />
            <circle cx="93" cy="160" r="56" fill="#22C55E" opacity="0.9" />
            <circle cx="52" cy="182" r="36" fill="#16A34A" opacity="0.9" />
            {/* Right tree silhouette */}
            <rect x="944" y="165" width="24" height="125" rx="8" fill="#78350F" opacity="0.85" />
            <circle cx="956" cy="138" r="64" fill="#16A34A" opacity="0.9" />
            <circle cx="1008" cy="164" r="40" fill="#22C55E" opacity="0.9" />
            {/* Subtle decorative path dots */}
            <path
              d="M210 155 Q340 255 460 305 T820 155 T910 300"
              fill="none"
              stroke="#14532D"
              strokeOpacity="0.18"
              strokeWidth="3"
              strokeDasharray="8 10"
            />
          </svg>

          {/* 4 Interactive Clickable Hotspots */}
          {SURPRISES.map((item) => {
            const isFound = discoveredSurprises.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenSurprise(item.id)}
                aria-label={`Abrir surpresa ${item.triggerLabel}: ${item.sceneTitle}`}
                className={`absolute ${HOTSPOT_POSITIONS[item.id]} group flex items-center gap-2.5 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-2xl bg-white/95 hover:bg-white border-2 shadow-md transition-all duration-200 hover:scale-105 cursor-pointer min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isFound ? 'border-[#15803D]' : 'border-[#14261C]/15'
                }`}
              >
                <span
                  className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-colors ${ICON_COLORS[item.accentColor]}`}
                >
                  <SurpriseIcon type={item.iconType} className="w-5 h-5" />
                </span>
                <span className="text-left leading-tight pr-1">
                  <span className="block font-display text-sm font-bold text-[#14261C] whitespace-nowrap">
                    {item.triggerLabel}
                  </span>
                  <span className="block text-xs text-[#465C50] whitespace-nowrap">
                    {isFound ? 'Visto · Rever' : 'Clique para abrir'}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Clean quick-access card grid for easy mobile & keyboard exploration */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SURPRISES.map((item) => {
            const isFound = discoveredSurprises.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenSurprise(item.id)}
                className={`text-left p-5 rounded-2xl border transition-all duration-200 cursor-pointer flex items-start gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isFound
                    ? 'bg-[#F2FBF4] border-[#15803D]/35'
                    : 'bg-[#F8FAF8] border-[#14261C]/10 hover:bg-white hover:border-[#15803D]/40'
                }`}
              >
                <span
                  className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 ${ICON_COLORS[item.accentColor]}`}
                >
                  <SurpriseIcon type={item.iconType} className="w-6 h-6" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-display text-base font-bold text-[#14261C]">
                      {item.triggerLabel}
                    </span>
                    {isFound && (
                      <span
                        aria-label="Descoberta"
                        className="w-5 h-5 rounded-full bg-[#15803D] text-white flex items-center justify-center shrink-0"
                      >
                        <Check className="w-3 h-3" aria-hidden="true" />
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-[#465C50] leading-snug">
                    {item.sceneTitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
