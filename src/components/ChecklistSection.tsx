import { useEffect, useState } from 'react';
import { Award, Check, RotateCcw, TreePine } from 'lucide-react';
import { CHECKLIST_ITEMS, type SurpriseId } from '../data/content';

const STORAGE_KEY = 'saude-unica-checklist-v1';

interface ChecklistSectionProps {
  onOpenSurprise: (id: SurpriseId) => void;
}

export function ChecklistSection({ onOpenSurprise }: ChecklistSectionProps) {
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        const validIds = new Set(CHECKLIST_ITEMS.map((i) => i.id));
        return parsed.filter((id): id is string => typeof id === 'string' && validIds.has(id));
      }
    } catch {
      // Ignore storage read errors in restricted environments
    }
    return [];
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage write errors in restricted environments
    }
  }, [checkedIds]);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetAll = () => {
    setCheckedIds([]);
  };

  const total = CHECKLIST_ITEMS.length;
  const count = checkedIds.length;
  const percent = Math.round((count / total) * 100);
  const allCompleted = count === total;

  return (
    <section id="atitudes" className="py-16 sm:py-24 bg-[#F8FAF8]/45 lg:bg-[#F8FAF8]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <p className="text-sm font-medium text-[#15803D] mb-2">
            Pequenas atitudes, grandes diferenças
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14261C] mb-3">
            Como você pode ajudar?
          </h2>
          <p className="text-base sm:text-lg text-[#465C50] leading-relaxed">
            Marque as atitudes positivas que você já pratica no seu dia a dia e acompanhe o seu
            progresso.
          </p>
        </div>

        {/* Main interactive checklist container */}
        <div className="bg-white rounded-3xl border border-[#14261C]/10 p-6 sm:p-8 shadow-xs">
          {/* Progress header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div>
              <p
                className="font-display text-lg sm:text-xl font-bold text-[#14261C] tabular-nums"
                aria-live="polite"
              >
                Você já pratica {count} de {total} atitudes positivas!
              </p>
              <p className="text-sm text-[#465C50]">
                {count === 0
                  ? 'Selecione os itens abaixo para começar.'
                  : `${percent}% das ações de Saúde Única concluídas.`}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onOpenSurprise('birds')}
                aria-label="Abrir surpresa da árvore: pássaros bebendo água na natureza"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#EAF8EE] hover:bg-[#DCFCE7] text-[#15803D] text-xs font-semibold transition-colors cursor-pointer min-h-[40px] whitespace-nowrap"
              >
                <TreePine className="w-4 h-4" aria-hidden="true" />
                <span>Árvore surpresa</span>
              </button>

              {count > 0 && (
                <button
                  type="button"
                  onClick={resetAll}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#14261C]/12 hover:bg-[#F8FAF8] text-[#465C50] text-xs font-semibold transition-colors cursor-pointer min-h-[40px] whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Limpar</span>
                </button>
              )}
            </div>
          </div>

          {/* Progress bar */}
          <div
            role="progressbar"
            aria-valuenow={count}
            aria-valuemin={0}
            aria-valuemax={total}
            aria-label="Progresso de atitudes positivas praticadas"
            className="w-full h-3.5 rounded-full bg-[#EAF2EC] overflow-hidden mb-6"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#16A34A] via-[#22C55E] to-[#0EA5E9] transition-all duration-300"
              style={{ width: `${percent}%` }}
            />
          </div>

          {/* Celebration banner at 10/10 */}
          {allCompleted && (
            <div
              role="status"
              aria-live="polite"
              className="mb-6 rounded-2xl bg-[#FEFCE8] border border-[#EAB308]/45 p-5 flex items-start sm:items-center gap-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#FEF08A] text-[#A16207] flex items-center justify-center shrink-0">
                <Award className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <p className="font-display text-base sm:text-lg font-bold text-[#14261C]">
                  Parabéns! Pequenas atitudes fazem uma grande diferença para a Saúde Única!
                </p>
                <p className="text-sm text-[#465C50] mt-0.5">
                  Continue inspirando sua família, amigos e vizinhos a cuidarem da natureza e dos
                  animais.
                </p>
              </div>
            </div>
          )}

          {/* 10 Checklist buttons */}
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {CHECKLIST_ITEMS.map((item) => {
              const isChecked = checkedIds.includes(item.id);
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={isChecked}
                    onClick={() => toggleItem(item.id)}
                    className={`w-full text-left px-4 py-3.5 rounded-2xl border transition-all duration-150 flex items-center gap-3.5 cursor-pointer min-h-[56px] focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      isChecked
                        ? 'bg-[#F2FBF4] border-[#15803D]/45 text-[#14261C]'
                        : 'bg-white border-[#14261C]/10 hover:border-[#15803D]/35 hover:bg-[#F8FAF8] text-[#14261C]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 transition-colors ${
                        isChecked
                          ? 'bg-[#15803D] border-[#15803D] text-white'
                          : 'bg-white border-[#94A3B8]'
                      }`}
                    >
                      {isChecked && <Check className="w-4 h-4 stroke-[3]" />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <span
                        className={`block text-sm sm:text-base font-medium leading-snug ${
                          isChecked ? 'text-[#14532D]' : 'text-[#14261C]'
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="block text-xs text-[#465C50] mt-0.5">{item.pillar}</span>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
