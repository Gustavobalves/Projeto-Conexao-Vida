import { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { SURPRISES, type SurpriseId } from '../data/content';
import { AnimalAnimationStage } from './AnimalAnimations';

interface SurpriseModalProps {
  activeSurpriseId: SurpriseId | null;
  onClose: () => void;
  onSelectSurprise: (id: SurpriseId) => void;
}

export function SurpriseModal({
  activeSurpriseId,
  onClose,
  onSelectSurprise,
}: SurpriseModalProps) {
  useEffect(() => {
    if (!activeSurpriseId) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSurpriseId, onClose]);

  if (!activeSurpriseId) return null;

  const currentIndex = SURPRISES.findIndex((item) => item.id === activeSurpriseId);
  const current = SURPRISES[currentIndex] ?? SURPRISES[0];
  const nextSurprise = SURPRISES[(currentIndex + 1) % SURPRISES.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="surprise-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#14261C]/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto p-5 sm:p-8 shadow-2xl border border-[#14261C]/10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <p className="text-xs font-semibold text-[#15803D] mb-1">
              Surpresa animada · {current.triggerLabel}
            </p>
            <h3
              id="surprise-modal-title"
              className="font-display text-2xl font-bold text-[#14261C]"
            >
              {current.sceneTitle}
            </h3>
            <p className="text-sm text-[#465C50] mt-0.5">{current.sceneSubtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar surpresa animada"
            className="w-11 h-11 rounded-xl bg-[#F8FAF8] hover:bg-[#EAF8EE] text-[#14261C] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Live Animated Animal Scene (zero autoplay audio) */}
        <div className="mb-5">
          <AnimalAnimationStage surpriseId={current.id} title={current.sceneTitle} />
        </div>

        {/* Educational message */}
        <div className="rounded-2xl bg-[#F2FBF4] border border-[#15803D]/20 p-5 mb-4">
          <p className="text-base sm:text-lg font-semibold text-[#14532D] leading-relaxed">
            “{current.message}”
          </p>
        </div>

        <p className="text-sm text-[#465C50] leading-relaxed mb-6">{current.careTip}</p>

        {/* Actions: Next surprise or Close without losing scroll position */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#14261C]/8">
          <button
            type="button"
            onClick={() => onSelectSurprise(nextSurprise.id)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F0F9FF] hover:bg-[#E0F2FE] text-[#0369A1] text-sm font-semibold transition-colors cursor-pointer min-h-[44px]"
          >
            <span>Próxima surpresa: {nextSurprise.triggerLabel}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold transition-colors cursor-pointer min-h-[44px]"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
