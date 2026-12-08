import { useEffect, useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { CURIOSITIES, type CuriosityId, type CuriosityItem } from '../data/content';

function CuriosityIllustration({ id }: { id: CuriosityId }) {
  switch (id) {
    case 'agua':
      return (
        <svg
          viewBox="0 0 240 135"
          className="w-full h-36"
          role="img"
          aria-label="Ilustração sobre água contaminada por resíduos em um rio"
        >
          <rect width="240" height="135" rx="16" fill="#E0F2FE" />
          {/* Riverbanks */}
          <path d="M0 78 Q60 66 120 82 T240 74 L240 135 L0 135 Z" fill="#86EFAC" />
          {/* River stream */}
          <path d="M0 90 Q70 76 135 95 T240 88 L240 135 L0 135 Z" fill="#0284C7" />
          <path d="M24 108 Q64 102 98 110" stroke="#7DD3FC" strokeWidth="3" strokeLinecap="round" fill="none" />
          {/* Floating plastic bottle warning */}
          <g transform="translate(132, 92) rotate(-14)">
            <rect x="0" y="5" width="32" height="14" rx="4" fill="#F8FAFC" stroke="#475569" strokeWidth="1.5" />
            <rect x="32" y="8" width="6" height="8" rx="1.5" fill="#EF4444" />
            <rect x="10" y="5" width="10" height="14" fill="#38BDF8" opacity="0.6" />
          </g>
          {/* Water drop above */}
          <path
            d="M66 20 C66 20 82 40 82 52 C82 60.8 74.8 68 66 68 C57.2 68 50 60.8 50 52 C50 40 66 20 66 20 Z"
            fill="#0EA5E9"
          />
          <circle cx="60" cy="49" r="3.5" fill="#E0F2FE" />
        </svg>
      );

    case 'desmatamento':
      return (
        <svg
          viewBox="0 0 240 135"
          className="w-full h-36"
          role="img"
          aria-label="Ilustração sobre desmatamento, perda de árvores e impacto na fauna silvestre"
        >
          <rect width="240" height="135" rx="16" fill="#ECFDF5" />
          <path d="M0 96 Q120 82 240 96 L240 135 L0 135 Z" fill="#D9F99D" />
          {/* Standing forest on left */}
          <rect x="34" y="64" width="10" height="38" rx="4" fill="#78350F" />
          <circle cx="39" cy="48" r="24" fill="#16A34A" />
          <circle cx="58" cy="58" r="16" fill="#22C55E" />
          {/* Cut tree stumps on right */}
          <g transform="translate(116, 82)">
            <path d="M4 24 L8 6 L28 6 L34 24 Z" fill="#92400E" />
            <ellipse cx="18" cy="6" rx="10" ry="3.5" fill="#FDE68A" />
          </g>
          <g transform="translate(166, 86)">
            <path d="M4 22 L8 6 L26 6 L30 22 Z" fill="#78350F" />
            <ellipse cx="17" cy="6" rx="9" ry="3" fill="#FDE68A" />
          </g>
          {/* Little wild toucan/bird looking for shelter */}
          <g transform="translate(118, 34)">
            <ellipse cx="16" cy="18" rx="13" ry="9" fill="#1E293B" />
            <circle cx="24" cy="13" r="6" fill="#FEF08A" />
            <path d="M29 10 Q41 11 40 17 L29 16 Z" fill="#F97316" />
            <circle cx="25" cy="12" r="1.4" fill="#14261C" />
          </g>
        </svg>
      );

    case 'lixo':
      return (
        <svg
          viewBox="0 0 240 135"
          className="w-full h-36"
          role="img"
          aria-label="Ilustração sobre lixo acumulado e água parada que favorecem mosquitos e roedores"
        >
          <rect width="240" height="135" rx="16" fill="#FEFCE8" />
          <path d="M0 98 L240 98 L240 135 L0 135 Z" fill="#FEF3C7" />
          {/* Closed trash bag */}
          <path d="M44 106 C38 80 48 64 66 64 C84 64 94 80 88 106 Z" fill="#334155" />
          <path d="M58 64 L64 54 L70 64 Z" fill="#475569" />
          {/* Old tire with stagnant puddle */}
          <ellipse cx="150" cy="98" rx="34" ry="15" fill="#1E293B" />
          <ellipse cx="150" cy="96" rx="20" ry="7.5" fill="#84CC16" opacity="0.7" />
          {/* Mosquito silhouettes hovering */}
          <g transform="translate(136, 48)" stroke="#475569" strokeWidth="1.5" fill="none">
            <line x1="8" y1="10" x2="18" y2="10" strokeWidth="2.5" />
            <ellipse cx="11" cy="5" rx="5" ry="2.5" fill="#E2E8F0" />
            <ellipse cx="16" cy="5" rx="5" ry="2.5" fill="#E2E8F0" />
            <path d="M10 11 L7 17 M14 11 L15 18 M17 11 L21 16" />
          </g>
          <g transform="translate(166, 36)" stroke="#475569" strokeWidth="1.5" fill="none">
            <line x1="8" y1="10" x2="17" y2="10" strokeWidth="2.2" />
            <ellipse cx="11" cy="6" rx="4.5" ry="2" fill="#E2E8F0" />
            <ellipse cx="15" cy="6" rx="4.5" ry="2" fill="#E2E8F0" />
          </g>
        </svg>
      );

    case 'abandono':
      return (
        <svg
          viewBox="0 0 240 135"
          className="w-full h-36"
          role="img"
          aria-label="Ilustração sobre a proteção contra o abandono de animais e a importância da guarda responsável"
        >
          <rect width="240" height="135" rx="16" fill="#FFF7ED" />
          <path d="M0 98 L240 98 L240 135 L0 135 Z" fill="#FFEDD5" />
          {/* Cozy protective house silhouette */}
          <path d="M138 56 L176 28 L214 56 V104 H138 Z" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2.2" />
          <path d="M130 58 L176 24 L222 58" stroke="#EA580C" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M166 104 V76 C166 70 186 70 186 76 V104 Z" fill="#FED7AA" />
          {/* Little heart over house */}
          <path
            d="M176 58 C176 58 168 52.5 168 47.5 C168 45 170 43 172.5 43 C174.1 43 175.4 44 176 45.2 C176.6 44 177.9 43 179.5 43 C182 43 184 45 184 47.5 C184 52.5 176 58 176 58 Z"
            fill="#E11D48"
          />
          {/* Puppy looking hopeful toward home */}
          <g transform="translate(42, 54)">
            <rect x="12" y="24" width="32" height="22" rx="11" fill="#D97706" />
            <circle cx="44" cy="18" r="13" fill="#F59E0B" />
            <ellipse cx="34" cy="20" rx="5" ry="9" fill="#92400E" />
            <circle cx="48" cy="16" r="2" fill="#14261C" />
            <ellipse cx="56" cy="19" rx="2.8" ry="2.2" fill="#14261C" />
            <rect x="16" y="40" width="6" height="12" rx="3" fill="#B45309" />
            <rect x="34" y="40" width="6" height="12" rx="3" fill="#B45309" />
          </g>
        </svg>
      );
  }
}

export function CuriositiesSection() {
  const [activeCuriosity, setActiveCuriosity] = useState<CuriosityItem | null>(null);

  useEffect(() => {
    if (!activeCuriosity) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveCuriosity(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeCuriosity]);

  return (
    <section id="voce-sabia" className="py-16 sm:py-24 bg-[#F8FAF8]/45 lg:bg-[#F8FAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-sm font-medium text-[#0284C7] mb-2">Curiosidades educativas</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14261C] mb-4">
            Você sabia?
          </h2>
          <p className="text-base sm:text-lg text-[#465C50] leading-relaxed">
            Pequenos descuidos no dia a dia podem gerar grandes impactos. Clique em cada card para
            descobrir como prevenir riscos à saúde de todos.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CURIOSITIES.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-3xl border border-[#14261C]/10 p-5 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 shadow-xs hover:shadow-md"
            >
              <div>
                <div className="mb-4 overflow-hidden rounded-2xl">
                  <CuriosityIllustration id={item.id} />
                </div>
                <h3 className="font-display text-lg font-bold text-[#14261C] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#465C50] leading-relaxed">{item.shortText}</p>
              </div>

              <button
                type="button"
                onClick={() => setActiveCuriosity(item)}
                className="mt-5 w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#F2FBF4] hover:bg-[#DFF6E5] text-[#14532D] text-sm font-semibold transition-colors cursor-pointer min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <span>Saiba mais</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Educational modal for curiosity details */}
      {activeCuriosity && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="curiosity-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#14261C]/55 backdrop-blur-xs"
          onClick={() => setActiveCuriosity(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-xl border border-[#14261C]/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <p className="text-xs font-semibold text-[#0284C7] mb-1">
                  Você sabia? · Saúde Única
                </p>
                <h3
                  id="curiosity-modal-title"
                  className="font-display text-2xl font-bold text-[#14261C]"
                >
                  {activeCuriosity.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveCuriosity(null)}
                aria-label="Fechar janela de curiosidade"
                className="w-11 h-11 rounded-xl bg-[#F8FAF8] hover:bg-[#EAF8EE] text-[#14261C] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mb-5 overflow-hidden rounded-2xl">
              <CuriosityIllustration id={activeCuriosity.id} />
            </div>

            <p className="text-base font-medium text-[#14261C] mb-3 leading-relaxed">
              {activeCuriosity.shortText}
            </p>

            <p className="text-sm sm:text-base text-[#465C50] leading-relaxed mb-4">
              {activeCuriosity.detailedExplanation}
            </p>

            <div className="rounded-2xl bg-[#F0F9FF] border border-[#0284C7]/20 p-4 mb-5">
              <p className="text-sm text-[#0369A1] font-medium leading-relaxed">
                {activeCuriosity.oneHealthImpact}
              </p>
            </div>

            <div>
              <h4 className="font-display text-sm font-bold text-[#14261C] mb-3">
                Como ajudar a evitar esse problema:
              </h4>
              <ul className="space-y-2.5">
                {activeCuriosity.howToPrevent.map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5 text-sm text-[#375142]">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-[#EAF8EE] text-[#15803D] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveCuriosity(null)}
                className="px-6 py-2.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold transition-colors cursor-pointer min-h-[44px]"
              >
                Entendi
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
