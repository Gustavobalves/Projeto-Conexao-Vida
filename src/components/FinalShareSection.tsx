import { useState } from 'react';
import {
  ArrowUp,
  Check,
  Copy,
  Footprints,
  MessageCircle,
  QrCode,
  Share2,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { SITE_CONFIG, SITE_IMAGES } from '../config/siteConfig';
import type { SurpriseId } from '../data/content';
import { ResilientImage } from './ResilientImage';

interface FinalShareSectionProps {
  onOpenSurprise: (id: SurpriseId) => void;
}

function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function FinalShareSection({ onOpenSurprise }: FinalShareSectionProps) {
  const [configuredUrl, setConfiguredUrl] = useState<string>(SITE_CONFIG.PUBLISHED_SITE_URL);
  const [urlDraft, setUrlDraft] = useState<string>(SITE_CONFIG.PUBLISHED_SITE_URL);
  const [showQrConfig, setShowQrConfig] = useState(false);
  const [urlError, setUrlError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);

  const hasValidQrUrl = configuredUrl.trim().length > 0 && isValidHttpUrl(configuredUrl);

  const shareTextWithOptionalUrl = hasValidQrUrl
    ? `${SITE_CONFIG.shareMessage} ${configuredUrl.trim()}`
    : SITE_CONFIG.shareMessage;

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(shareTextWithOptionalUrl)}`;

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `${SITE_CONFIG.projectName} – ${SITE_CONFIG.projectSubtitle}`,
          text: SITE_CONFIG.shareMessage,
          ...(hasValidQrUrl ? { url: configuredUrl.trim() } : {}),
        });
        setShareFeedback('Conteúdo compartilhado!');
        setTimeout(() => setShareFeedback(null), 3000);
      } catch {
        // User cancelled share sheet; keep silent
      }
    }
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(shareTextWithOptionalUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setShareFeedback('Selecione e copie a mensagem pelo WhatsApp.');
    }
  };

  const handleSaveQrUrl = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = urlDraft.trim();
    if (!trimmed) {
      setConfiguredUrl('');
      setUrlError(null);
      setShowQrConfig(false);
      return;
    }
    if (!isValidHttpUrl(trimmed)) {
      setUrlError('Informe um endereço completo começando com https:// ou http://.');
      return;
    }
    setConfiguredUrl(trimmed);
    setUrlError(null);
    setShowQrConfig(false);
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const supportsNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  return (
    <>
      {/* Closing Awareness Section */}
      <section
        id="conscientizacao"
        className="py-16 sm:py-24 bg-white/80 backdrop-blur-[2px] lg:bg-white lg:backdrop-blur-none border-t border-[#14261C]/6"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl overflow-hidden border border-[#14261C]/10 bg-gradient-to-b from-[#F2FBF4] to-[#FFFFFF]">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
                <p className="text-sm font-medium text-[#15803D] mb-2">
                  Mensagem de conscientização
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14261C] mb-4">
                  A proteção começa com cada um de nós!
                </h2>
                <p className="text-lg font-semibold text-[#14532D] leading-relaxed mb-3">
                  Cuide das pessoas. Proteja os animais. Preserve o meio ambiente.
                </p>
                <p className="text-base text-[#465C50] leading-relaxed mb-8">
                  Quando cuidamos do planeta, contribuímos para um futuro mais saudável para todos.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleScrollToTop}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#15803D] hover:bg-[#166534] text-white text-sm sm:text-base font-semibold transition-colors cursor-pointer min-h-[48px] whitespace-nowrap"
                  >
                    <ArrowUp className="w-4 h-4" aria-hidden="true" />
                    <span>Voltar ao início</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenSurprise('dogAndCat')}
                    aria-label="Abrir surpresa de cachorro e gato brincando juntos"
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-[#CCFBF1] hover:bg-[#99F6E4] text-[#0F766E] text-sm font-semibold transition-colors cursor-pointer min-h-[48px] whitespace-nowrap"
                  >
                    <Footprints className="w-4 h-4" aria-hidden="true" />
                    <span>Ver amigos brincando</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7 min-h-[260px] sm:min-h-[360px]">
                <ResilientImage
                  src={SITE_IMAGES.finalHarmony}
                  alt="Ilustração de pessoas de todas as idades, cães, gatos, pássaros e árvores vivendo em harmonia junto a um riacho limpo sob o sol da manhã"
                  fallbackTitle="A proteção começa com cada um de nós"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Sharing & Configurable QR Code Row */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Share Card */}
            <div className="lg:col-span-7 rounded-3xl bg-[#F8FAF8] border border-[#14261C]/10 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-sm font-medium text-[#0284C7] mb-1">
                  Compartilhe essa ideia
                </p>
                <h3 className="font-display text-2xl font-bold text-[#14261C] mb-3">
                  Leve a Saúde Única para mais pessoas
                </h3>
                <p className="text-sm sm:text-base text-[#465C50] leading-relaxed mb-5">
                  Envie este projeto educativo para amigos, familiares, tutores de animais e
                  grupos da comunidade.
                </p>

                <blockquote className="rounded-2xl bg-white border border-[#14261C]/8 p-4 text-sm text-[#213B2C] leading-relaxed mb-6">
                  “{SITE_CONFIG.shareMessage}”
                </blockquote>
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold transition-colors min-h-[48px] whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Compartilhar no WhatsApp</span>
                  </a>

                  {supportsNativeShare && (
                    <button
                      type="button"
                      onClick={handleNativeShare}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold transition-colors cursor-pointer min-h-[48px] whitespace-nowrap"
                    >
                      <Share2 className="w-4 h-4" aria-hidden="true" />
                      <span>Compartilhar pelo dispositivo</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-white hover:bg-[#EAF8EE] text-[#14261C] border border-[#14261C]/12 text-sm font-semibold transition-colors cursor-pointer min-h-[48px] whitespace-nowrap"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
                        <span>Mensagem copiada!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Copiar texto</span>
                      </>
                    )}
                  </button>
                </div>

                {shareFeedback && (
                  <p className="mt-3 text-xs font-medium text-[#15803D]" role="status">
                    {shareFeedback}
                  </p>
                )}
              </div>
            </div>

            {/* Configurable QR Code Card */}
            <div className="lg:col-span-5 rounded-3xl bg-[#F8FAF8] border border-[#14261C]/10 p-6 sm:p-8 flex flex-col justify-between">
              <div className="flex items-start gap-5">
                {/* QR Box */}
                <div className="w-32 h-32 rounded-2xl bg-white border border-[#14261C]/12 p-2.5 flex items-center justify-center shrink-0">
                  {hasValidQrUrl ? (
                    <QRCodeSVG
                      value={configuredUrl.trim()}
                      size={108}
                      bgColor="#FFFFFF"
                      fgColor="#14261C"
                      level="M"
                      title="QR Code do site Saúde Única"
                    />
                  ) : (
                    <div className="text-center text-[#465C50] flex flex-col items-center justify-center gap-1.5 px-1">
                      <QrCode className="w-9 h-9 text-[#15803D]/60" aria-hidden="true" />
                      <span className="text-[11px] font-medium leading-tight">
                        Espaço para QR Code
                      </span>
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-[#15803D] mb-1">
                    Divulgação presencial
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#14261C] mb-1.5">
                    QR Code do projeto
                  </h3>
                  <p className="text-xs sm:text-sm text-[#465C50] leading-relaxed">
                    {hasValidQrUrl
                      ? 'Aponte a câmera do celular para acessar o site publicado.'
                      : 'Estrutura pronta para gerar o QR Code assim que o site receber seu endereço oficial após a hospedagem.'}
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#14261C]/8">
                {!showQrConfig ? (
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs text-[#465C50] truncate max-w-[220px]">
                      {hasValidQrUrl
                        ? configuredUrl
                        : 'Endereço ainda não configurado'}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setUrlDraft(configuredUrl);
                        setUrlError(null);
                        setShowQrConfig(true);
                      }}
                      className="px-3.5 py-2 rounded-xl bg-white hover:bg-[#EAF8EE] text-[#14532D] border border-[#14261C]/12 text-xs font-semibold transition-colors cursor-pointer min-h-[40px] whitespace-nowrap"
                    >
                      {hasValidQrUrl ? 'Alterar endereço' : 'Configurar endereço'}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSaveQrUrl} className="space-y-2.5">
                    <label
                      htmlFor="qr-published-url"
                      className="block text-xs font-semibold text-[#14261C]"
                    >
                      Endereço publicado do site (após hospedagem):
                    </label>
                    <input
                      id="qr-published-url"
                      type="url"
                      value={urlDraft}
                      onChange={(e) => {
                        setUrlDraft(e.target.value);
                        setUrlError(null);
                      }}
                      placeholder="https://..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#14261C]/20 text-sm text-[#14261C] focus:border-[#15803D] focus:outline-none"
                    />
                    {urlError && (
                      <p className="text-xs font-medium text-[#DC2626]" role="alert">
                        {urlError}
                      </p>
                    )}
                    <div className="flex items-center gap-2">
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-xs font-semibold cursor-pointer min-h-[40px]"
                      >
                        Gerar QR Code
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setShowQrConfig(false);
                          setUrlError(null);
                        }}
                        className="px-3.5 py-2 rounded-xl bg-white border border-[#14261C]/12 text-[#465C50] text-xs font-semibold cursor-pointer min-h-[40px]"
                      >
                        Cancelar
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet educational footer */}
      <footer className="bg-[#14261C] text-[#E2ECE6] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-lg font-bold text-white">
              Saúde Única – Ambiente saudável, vidas saudáveis.
            </p>
            <p className="text-sm text-[#B7C9BE] mt-1">
              Projeto de Extensão Universitária · Curso de Medicina Veterinária
            </p>
          </div>

          <nav aria-label="Links do rodapé" className="flex flex-wrap items-center gap-5 text-sm text-[#D1E0D7]">
            <a href="#saude-unica" className="hover:text-white transition-colors">
              Pilares
            </a>
            <a href="#voce-sabia" className="hover:text-white transition-colors">
              Você sabia?
            </a>
            <a href="#surpresas" className="hover:text-white transition-colors">
              Surpresas
            </a>
            <a href="#atitudes" className="hover:text-white transition-colors">
              Atitudes
            </a>
            <a href="#comparacao" className="hover:text-white transition-colors">
              Comparação
            </a>
            <a href="#quiz" className="hover:text-white transition-colors">
              Quiz
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}
