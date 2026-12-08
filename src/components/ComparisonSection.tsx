import { useState } from 'react';
import { AlertTriangle, CheckCircle2, MoveHorizontal } from 'lucide-react';
import { SITE_IMAGES } from '../config/siteConfig';
import { ENVIRONMENT_COMPARISON } from '../data/content';
import { ResilientImage } from './ResilientImage';

type ViewMode = 'slider' | 'side-by-side';

export function ComparisonSection() {
  const [viewMode, setViewMode] = useState<ViewMode>('slider');
  const [sliderValue, setSliderValue] = useState<number>(50);

  return (
    <section
      id="comparacao"
      className="py-16 sm:py-24 bg-white/80 backdrop-blur-[2px] lg:bg-white lg:backdrop-blur-none border-y border-[#14261C]/6"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + view mode switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0284C7] mb-2">Comparação visual</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14261C] mb-3">
              Ambiente saudável x Ambiente poluído
            </h2>
            <p className="text-base text-[#465C50] leading-relaxed">
              Arraste o controle interativo ou compare lado a lado para perceber como a preservação
              ambiental transforma a qualidade de vida de pessoas e animais.
            </p>
          </div>

          {/* Interactive segmented control */}
          <div
            role="group"
            aria-label="Modo de visualização da comparação"
            className="inline-flex items-center gap-1 p-1 bg-[#F2F6F3] rounded-xl self-start lg:self-auto"
          >
            <button
              type="button"
              onClick={() => setViewMode('slider')}
              className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer min-h-[40px] whitespace-nowrap shrink-0 ${
                viewMode === 'slider'
                  ? 'bg-white text-[#14261C] shadow-xs'
                  : 'text-[#465C50] hover:text-[#14261C]'
              }`}
            >
              Comparar deslizando
            </button>
            <button
              type="button"
              onClick={() => setViewMode('side-by-side')}
              className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer min-h-[40px] whitespace-nowrap shrink-0 ${
                viewMode === 'side-by-side'
                  ? 'bg-white text-[#14261C] shadow-xs'
                  : 'text-[#465C50] hover:text-[#14261C]'
              }`}
            >
              Lado a lado
            </button>
          </div>
        </div>

        {/* Visual comparison stage */}
        {viewMode === 'slider' ? (
          <div className="mb-10">
            <div className="relative w-full aspect-video max-h-[540px] rounded-3xl overflow-hidden border border-[#14261C]/12 shadow-sm select-none bg-[#E2E8F0]">
              {/* Base layer: Polluted environment (right side) */}
              <div className="absolute inset-0">
                <ResilientImage
                  src={SITE_IMAGES.pollutedEnv}
                  alt="Ilustração de um ambiente poluído com rio contaminado, lixo espalhado, ausência de vegetação e pneus com água parada"
                  fallbackTitle="Ambiente poluído"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Clipped overlay layer: Healthy environment (left side) */}
              <div
                className="absolute inset-0"
                style={{ clipPath: `inset(0 ${100 - sliderValue}% 0 0)` }}
              >
                <ResilientImage
                  src={SITE_IMAGES.healthyEnv}
                  alt="Ilustração de um ambiente saudável com rio limpo, árvores preservadas, pessoa passeando com cachorro, pássaros e coleta seletiva"
                  fallbackTitle="Ambiente saudável"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Clear corner captions with measured contrast scrims */}
              <div className="pointer-events-none absolute top-4 left-4 px-3.5 py-1.5 rounded-xl bg-[#14532D]/85 text-white text-xs sm:text-sm font-semibold backdrop-blur-xs">
                Ambiente saudável
              </div>
              <div className="pointer-events-none absolute top-4 right-4 px-3.5 py-1.5 rounded-xl bg-[#7C2D12]/85 text-white text-xs sm:text-sm font-semibold backdrop-blur-xs">
                Ambiente poluído
              </div>

              {/* Vertical divider line & handle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 w-1 bg-white shadow-md"
                style={{ left: `calc(${sliderValue}% - 2px)` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 left-1/2 w-11 h-11 rounded-full bg-white text-[#14261C] border-2 border-[#15803D] shadow-lg flex items-center justify-center">
                  <MoveHorizontal className="w-5 h-5" />
                </div>
              </div>

              {/* Accessible interactive range overlay */}
              <input
                type="range"
                min={0}
                max={100}
                value={sliderValue}
                onChange={(e) => setSliderValue(Number(e.target.value))}
                aria-label="Controle de comparação entre ambiente saudável e ambiente poluído"
                aria-valuetext={`${sliderValue}% ambiente saudável e ${100 - sliderValue}% ambiente poluído`}
                className="comparison-range absolute inset-0 w-full h-full cursor-ew-resize z-10 m-0"
              />
            </div>

            {/* Labeled quick controls for keyboard / tap convenience */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-[#465C50] tabular-nums">
                Exibição atual: <strong className="text-[#14532D]">{sliderValue}% saudável</strong>{' '}
                · <strong className="text-[#9A3412]">{100 - sliderValue}% poluído</strong>
              </p>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSliderValue(100)}
                  className="px-3.5 py-2 text-xs font-semibold rounded-xl bg-[#EAF8EE] hover:bg-[#DCFCE7] text-[#14532D] transition-colors cursor-pointer min-h-[40px]"
                >
                  Ver saudável
                </button>
                <button
                  type="button"
                  onClick={() => setSliderValue(50)}
                  className="px-3.5 py-2 text-xs font-semibold rounded-xl bg-[#F2F6F3] hover:bg-[#E5ECE7] text-[#14261C] transition-colors cursor-pointer min-h-[40px]"
                >
                  Dividir 50/50
                </button>
                <button
                  type="button"
                  onClick={() => setSliderValue(0)}
                  className="px-3.5 py-2 text-xs font-semibold rounded-xl bg-[#FFF7ED] hover:bg-[#FFEDD5] text-[#9A3412] transition-colors cursor-pointer min-h-[40px]"
                >
                  Ver poluído
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
            <div className="rounded-3xl overflow-hidden border border-[#15803D]/25 bg-white">
              <div className="aspect-video relative">
                <ResilientImage
                  src={SITE_IMAGES.healthyEnv}
                  alt="Ilustração de um ambiente saudável com rio limpo, árvores preservadas, animais em boas condições e coleta seletiva"
                  fallbackTitle="Ambiente saudável"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 px-3 py-1.5 rounded-xl bg-[#14532D]/85 text-white text-xs font-semibold">
                  Cenário 1 · Ambiente saudável
                </div>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden border border-[#C2410C]/25 bg-white">
              <div className="aspect-video relative">
                <ResilientImage
                  src={SITE_IMAGES.pollutedEnv}
                  alt="Ilustração de um ambiente poluído com rio contaminado, lixo espalhado, ausência de vegetação e água parada"
                  fallbackTitle="Ambiente poluído"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 px-3 py-1.5 rounded-xl bg-[#7C2D12]/85 text-white text-xs font-semibold">
                  Cenário 2 · Ambiente poluído
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Dual comparison details with explicit icons + text (never color-only) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Scenario 1: Healthy */}
          <div className="rounded-3xl bg-[#F2FBF4] border border-[#15803D]/20 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-2 text-[#15803D]">
                <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="text-xs font-semibold">Cenário 1 · Preservação</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-[#14261C] mb-4">
                {ENVIRONMENT_COMPARISON.healthy.title}
              </h3>

              <ul className="space-y-2.5 mb-6">
                {ENVIRONMENT_COMPARISON.healthy.points.map((point) => (
                  <li key={point} className="flex items-center gap-2.5 text-sm sm:text-base text-[#213B2C]">
                    <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="font-display text-base sm:text-lg font-bold text-[#14532D] pt-4 border-t border-[#15803D]/15">
              “{ENVIRONMENT_COMPARISON.healthy.message}”
            </p>
          </div>

          {/* Scenario 2: Polluted */}
          <div className="rounded-3xl bg-[#FFF7ED] border border-[#C2410C]/20 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-2 text-[#C2410C]">
                <AlertTriangle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="text-xs font-semibold">Cenário 2 · Alerta ambiental</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-[#14261C] mb-4">
                {ENVIRONMENT_COMPARISON.polluted.title}
              </h3>

              <ul className="space-y-2.5 mb-6">
                {ENVIRONMENT_COMPARISON.polluted.points.map((point) => (
                  <li key={point} className="flex items-center gap-2.5 text-sm sm:text-base text-[#431407]">
                    <AlertTriangle className="w-4 h-4 text-[#C2410C] shrink-0" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="font-display text-base sm:text-lg font-bold text-[#9A3412] pt-4 border-t border-[#C2410C]/15">
              “{ENVIRONMENT_COMPARISON.polluted.message}”
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
