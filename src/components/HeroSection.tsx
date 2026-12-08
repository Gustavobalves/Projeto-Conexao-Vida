import { ArrowDown, PawPrint } from 'lucide-react';
import { SITE_IMAGES } from '../config/siteConfig';
import type { SurpriseId } from '../data/content';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onOpenSurprise: (id: SurpriseId) => void;
  discoveredSurprises: SurpriseId[];
}

export function HeroSection({ onOpenSurprise, discoveredSurprises }: HeroSectionProps) {
  const handleDiscoverClick = () => {
    const section = document.getElementById('saude-unica');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const puppiesFound = discoveredSurprises.includes('puppies');

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-b from-white/42 via-[#F8FAF8]/35 to-white/55 lg:from-[#F2FBF4] lg:via-[#F8FAF8] lg:to-[#F8FAF8] pt-8 pb-16 sm:pt-12 sm:pb-24"
    >
      {/* Subtle decorative swaying botanical leaves in background edges */}
      <svg
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-8 left-4 w-24 h-24 text-[#15803D]/14 anim-leaf-sway"
        viewBox="0 0 100 100"
        fill="currentColor"
      >
        <path d="M50 92 C24 72 14 42 32 16 C48 30 62 46 50 92 Z" />
        <path d="M52 92 C72 78 86 52 78 24 C60 36 48 56 52 92 Z" opacity="0.65" />
      </svg>

      <svg
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute bottom-6 right-6 w-28 h-28 text-[#0284C7]/12 anim-leaf-sway"
        viewBox="0 0 100 100"
        fill="currentColor"
      >
        <path d="M22 86 C18 52 34 22 68 14 C64 46 52 72 22 86 Z" />
        <path d="M40 88 C58 76 82 62 88 34 C66 44 48 64 40 88 Z" opacity="0.6" />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left column: Clear editorial copy + primary CTA */}
          <div className="lg:col-span-5 flex flex-col justify-center items-center text-center lg:items-start lg:text-left">
            <p className="text-sm font-medium text-[#15803D] mb-4">
              Projeto de Extensão · Medicina Veterinária
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold leading-[1.08] tracking-tight text-[#14261C] mb-5 max-w-xl">
              Ambiente saudável, vidas saudáveis!
            </h1>

            <p className="text-lg sm:text-xl font-medium text-[#213B2C] leading-relaxed mb-4 max-w-xl">
              Você sabia que a saúde das pessoas, dos animais e do meio ambiente está conectada?
            </p>

            <p className="text-base text-[#465C50] leading-relaxed mb-8 max-w-xl">
              Descubra como pequenas atitudes podem transformar o mundo em um lugar mais saudável
              para todos.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <button
                type="button"
                onClick={handleDiscoverClick}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 text-base font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-2xl transition-all duration-200 cursor-pointer min-h-[48px] shadow-sm hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 whitespace-nowrap shrink-0"
              >
                <span>Vamos descobrir?</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#surpresas"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('surpresas')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#14532D] hover:bg-[#EAF8EE] rounded-2xl transition-colors min-h-[48px] whitespace-nowrap shrink-0"
              >
                Explorar surpresas
              </a>
            </div>

            <div className="mt-8 pt-6 w-full border-t border-[#14261C]/10 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 text-sm text-[#465C50]">
              <span>Saúde Ambiental</span>
              <span aria-hidden="true">·</span>
              <span>Saúde Animal</span>
              <span aria-hidden="true">·</span>
              <span>Saúde Humana</span>
            </div>
          </div>

          {/* Right column: Dominant 16:9 storybook hero illustration + interactive surprise paw hotspot */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative rounded-3xl overflow-hidden border border-[#14261C]/10 bg-white shadow-sm h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[460px]">
              <ResilientImage
                src={SITE_IMAGES.hero}
                alt="Ilustração educativa mostrando uma família e uma médica veterinária cuidando de um cachorro dourado e um gato laranja em um parque verde com rio limpo, árvores e pássaros coloridos"
                fallbackTitle="Ambiente saudável, vidas saudáveis"
                loading="eager"
                className="w-full h-full object-cover"
              />

              {/* Subtle animated floating leaf accent over corner */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-4 left-4 w-10 h-10 text-[#15803D] drop-shadow-sm anim-leaf-sway"
              >
                <svg viewBox="0 0 40 40" fill="none">
                  <path
                    d="M8 32C8 16 18 8 33 7C32 22 24 32 8 32Z"
                    fill="#22C55E"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                  <path d="M10 30L25 15" stroke="#14532D" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </div>

              {/* Interactive surprise paw button right inside the park scene */}
              <button
                type="button"
                onClick={() => onOpenSurprise('puppies')}
                aria-label="Abrir surpresa das patinhas: cadela brincando com seus filhotes"
                className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white/95 hover:bg-[#FEFCE8] text-[#14261C] border border-[#14261C]/15 shadow-md transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 anim-gentle-float"
              >
                <span className="w-8 h-8 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0">
                  <PawPrint className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="text-left leading-tight">
                  <span className="block text-xs font-semibold text-[#14261C] whitespace-nowrap">
                    {puppiesFound ? 'Surpresa descoberta!' : 'Clique nas patinhas'}
                  </span>
                  <span className="block text-[11px] text-[#465C50] whitespace-nowrap">
                    Ver animação animal
                  </span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
