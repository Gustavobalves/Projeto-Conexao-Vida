/**
 * Configurações gerais do Projeto de Extensão Saúde Única.
 *
 * IMPORTANTE – QR CODE:
 * Após publicar/hospedar o site no endereço oficial da universidade ou
 * plataforma escolhida, preencha a constante PUBLISHED_SITE_URL abaixo
 * (ex.: "https://seusite.universidade.br/saude-unica").
 * Deixe vazio ("") enquanto o endereço definitivo não estiver definido.
 */
export const SITE_CONFIG = {
  projectName: 'Saúde Única',
  projectSubtitle: 'Ambiente saudável, vidas saudáveis.',
  mainMessage: 'A saúde humana, animal e ambiental está interligada.',
  /**
   * Configure aqui a URL oficial publicada após a hospedagem para gerar
   * automaticamente o QR Code definitivo na seção de compartilhamento.
   */
  PUBLISHED_SITE_URL: '',
  shareMessage:
    'Você conhece a Saúde Única? A saúde das pessoas, dos animais e do meio ambiente está conectada. Acesse este conteúdo e descubra como pequenas atitudes podem fazer a diferença!',
} as const;

export const SITE_IMAGES = {
  hero: '/src/assets/images/hero_saude_unica_1796756516879.jpg',
  healthyEnv: '/src/assets/images/cenario_saudavel_1796756515794.jpg',
  pollutedEnv: '/src/assets/images/cenario_poluido_1796756519306.jpg',
  finalHarmony: '/src/assets/images/harmonia_final_1796756521140.jpg',
  mobileBg: '/src/assets/images/mobile_bg_saude_unica_1796763722159.jpg',
} as const;

/**
 * Registro opcional para substituição futura das animações SVG/CSS
 * por arquivos externos (WebP animado, GIF ou vídeo leve sem áudio).
 * Basta informar o caminho público do arquivo para substituir a cena padrão.
 */
export const SURPRISE_ANIMATION_ASSETS: Record<
  'puppies' | 'kittens' | 'birds' | 'dogAndCat',
  string | null
> = {
  puppies: null,
  kittens: null,
  birds: null,
  dogAndCat: null,
};
