export type PillarId = 'ambiental' | 'animal' | 'humana';
export type CuriosityId = 'agua' | 'desmatamento' | 'lixo' | 'abandono';
export type SurpriseId = 'puppies' | 'kittens' | 'birds' | 'dogAndCat';

export interface PillarItem {
  id: PillarId;
  number: string;
  title: string;
  shortText: string;
  accentColor: 'green' | 'amber' | 'blue';
  expandedTitle: string;
  expandedDescription: string;
  connectionNote: string;
  practicalExamples: string[];
}

export interface CuriosityItem {
  id: CuriosityId;
  title: string;
  shortText: string;
  accentColor: 'blue' | 'green' | 'amber' | 'rose';
  detailedExplanation: string;
  oneHealthImpact: string;
  howToPrevent: string[];
}

export interface SurpriseItem {
  id: SurpriseId;
  iconType: 'paw' | 'droplet' | 'tree' | 'footprints';
  triggerLabel: string;
  sceneTitle: string;
  sceneSubtitle: string;
  message: string;
  careTip: string;
  accentColor: 'amber' | 'blue' | 'green' | 'teal';
}

export interface ChecklistItem {
  id: string;
  label: string;
  pillar: 'Saúde Ambiental' | 'Saúde Animal' | 'Saúde Humana';
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: {
    letter: 'A' | 'B' | 'C' | 'D';
    text: string;
  }[];
  correctLetter: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

export const PILLARS: PillarItem[] = [
  {
    id: 'ambiental',
    number: '01',
    title: 'Saúde Ambiental',
    shortText:
      'Um ambiente limpo e preservado oferece melhores condições de vida para todos.',
    accentColor: 'green',
    expandedTitle: 'Natureza equilibrada, vida protegida',
    expandedDescription:
      'Rios limpos, solo fértil, ar puro e florestas preservadas formam a base da vida. Quando cuidamos dos ecossistemas, reduzimos a contaminação da água e evitamos o desequilíbrio que favorece a propagação de doenças.',
    connectionNote:
      'Conecta-se à Saúde Animal e Humana ao garantir água potável, alimento seguro e abrigo natural para todas as espécies.',
    practicalExamples: [
      'Preservar matas ciliares e áreas verdes urbanas.',
      'Descartar resíduos e recicláveis no lugar correto.',
      'Proteger nascentes, córregos e rios contra poluição.',
    ],
  },
  {
    id: 'animal',
    number: '02',
    title: 'Saúde Animal',
    shortText:
      'Animais saudáveis precisam de proteção, alimentação, vacinação, higiene e cuidados.',
    accentColor: 'amber',
    expandedTitle: 'Bem-estar animal e guarda responsável',
    expandedDescription:
      'Cães, gatos e animais silvestres merecem respeito e cuidado. A guarda responsável inclui alimentação adequada, água fresca, vacinação em dia, controle de parasitas, abrigo seguro e acompanhamento médico-veterinário.',
    connectionNote:
      'Animais bem cuidados vivem melhor e ajudam a prevenir zoonoses — doenças que podem ser transmitidas entre animais e seres humanos.',
    practicalExamples: [
      'Manter a carteira de vacinação e vermifugação atualizada.',
      'Não abandonar animais e incentivar a adoção responsável.',
      'Respeitar a fauna silvestre mantendo distância segura.',
    ],
  },
  {
    id: 'humana',
    number: '03',
    title: 'Saúde Humana',
    shortText:
      'A qualidade do ambiente e a saúde dos animais também influenciam diretamente nossa qualidade de vida.',
    accentColor: 'blue',
    expandedTitle: 'Comunidades mais saudáveis e conscientes',
    expandedDescription:
      'Nosso bem-estar físico e emocional depende diretamente do ar que respiramos, da água que bebemos, dos alimentos que consumimos e da convivência segura e afetuosa com os animais.',
    connectionNote:
      'Médicos veterinários, profissionais de saúde, famílias e escolas trabalham juntos para prevenir doenças antes mesmo que elas aconteçam.',
    practicalExamples: [
      'Higienizar bem mãos, alimentos e ambientes domésticos.',
      'Eliminar focos de água parada para evitar mosquitos.',
      'Adotar hábitos sustentáveis e multiplicar informação na comunidade.',
    ],
  },
];

export const CURIOSITIES: CuriosityItem[] = [
  {
    id: 'agua',
    title: 'Água contaminada',
    shortText:
      'Quando jogamos lixo nos rios, podemos contaminar a água e prejudicar a saúde das pessoas e dos animais.',
    accentColor: 'blue',
    detailedExplanation:
      'Resíduos plásticos, óleo de cozinha, entulhos e esgoto despejados de forma irregular alteram a qualidade da água, reduzem o oxigênio dos rios e carregam microrganismos causadores de infecções gastrointestinais e parasitárias.',
    oneHealthImpact:
      'Peixes, aves, cães, gatos e seres humanos compartilham as mesmas fontes de água. Proteger os rios é uma medida direta de saúde coletiva.',
    howToPrevent: [
      'Nunca descarte lixo em ruas, bueiros ou margens de córregos.',
      'Armazene óleo de cozinha usado em garrafas para coleta seletiva.',
      'Ofereça sempre água limpa e filtrada para sua família e seus animais.',
    ],
  },
  {
    id: 'desmatamento',
    title: 'Desmatamento',
    shortText:
      'A destruição das florestas elimina habitats naturais e pode aproximar animais silvestres das áreas urbanas.',
    accentColor: 'green',
    detailedExplanation:
      'Quando matas são derrubadas ou queimadas, animais silvestres perdem alimento e abrigo, deslocando-se para cidades e estradas. Esse contato forçado aumenta o risco de atropelamentos, estresse aos animais e surgimento de novas doenças.',
    oneHealthImpact:
      'Florestas vivas regulam o clima, protegem o solo e mantêm o equilíbrio natural entre espécies silvestres, domésticas e humanas.',
    howToPrevent: [
      'Valorize e cuide das árvores, praças e parques do seu bairro.',
      'Ao encontrar um animal silvestre, não tente capturá-lo; acione órgãos ambientais.',
      'Evite queimadas e denuncie crimes contra a fauna e a flora.',
    ],
  },
  {
    id: 'lixo',
    title: 'Lixo acumulado',
    shortText:
      'O lixo descartado incorretamente pode favorecer a proliferação de mosquitos e roedores, aumentando os riscos à saúde.',
    accentColor: 'amber',
    detailedExplanation:
      'Restos de alimentos expostos atraem roedores, baratas e moscas, enquanto tampinhas, garrafas, pneus e recipientes acumulam água da chuva, tornando-se criadouros ideais para mosquitos transmissores de doenças como dengue, zika e chikungunya.',
    oneHealthImpact:
      'Roedores e insetos podem transmitir doenças tanto para pessoas quanto para cães e gatos, como leptospirose e leishmaniose.',
    howToPrevent: [
      'Mantenha sacos de lixo bem fechados até o horário da coleta.',
      'Separe recicláveis limpos e seque recipientes antes de descartar.',
      'Vire garrafas e potes de cabeça para baixo e limpe calhas regularmente.',
    ],
  },
  {
    id: 'abandono',
    title: 'Abandono de animais',
    shortText:
      'Animais abandonados ficam expostos à fome, doenças, acidentes e outros perigos.',
    accentColor: 'rose',
    detailedExplanation:
      'Abandonar um cão ou gato não é apenas cruel — também é crime ambiental no Brasil. Nas ruas, esses animais sofrem com desnutrição, parasitas, frio, atropelamentos e falta de atendimento veterinário, podendo ainda contrair doenças infecciosas.',
    oneHealthImpact:
      'Cuidar com responsabilidade, castrar e vacinar protege a vida do animal e torna as cidades mais seguras, limpas e acolhedoras para todos.',
    howToPrevent: [
      'Antes de adotar, avalie tempo, espaço e recursos para toda a vida do animal.',
      'Identifique seu pet com coleira e plaquinha para evitar perdas.',
      'Apoie campanhas de castração, vacinação e adoção responsável.',
    ],
  },
];

export const SURPRISES: SurpriseItem[] = [
  {
    id: 'puppies',
    iconType: 'paw',
    triggerLabel: 'Patinhas',
    sceneTitle: 'Cadela brincando com seus filhotes',
    sceneSubtitle: 'Guarda responsável e carinho desde o início da vida',
    message:
      'Amor e cuidado começam desde cedo. A guarda responsável garante proteção, saúde e bem-estar aos animais.',
    careTip:
      'Filhotes precisam de ambiente acolhedor, alimentação própria para a idade, vacinação no prazo e muito afeto.',
    accentColor: 'amber',
  },
  {
    id: 'kittens',
    iconType: 'droplet',
    triggerLabel: 'Gota de água',
    sceneTitle: 'Gatinhos bebendo água limpa',
    sceneSubtitle: 'Hidratação saudável e cuidado com a qualidade da água',
    message:
      'Água limpa é essencial para a vida. Cuide da qualidade da água e mantenha sempre água fresca disponível para seus animais.',
    careTip:
      'Troque a água dos bebedouros diariamente e lave os potes com frequência para evitar contaminações e larvas de mosquitos.',
    accentColor: 'blue',
  },
  {
    id: 'birds',
    iconType: 'tree',
    triggerLabel: 'Árvore',
    sceneTitle: 'Pássaros bebendo água na natureza',
    sceneSubtitle: 'Biodiversidade protegida em ambientes preservados',
    message:
      'Preservar a natureza é proteger a biodiversidade e garantir abrigo e recursos para os animais.',
    careTip:
      'Árvores oferecem sombra, frutos, ninhos e ajudam a proteger nascentes que matam a sede da fauna silvestre.',
    accentColor: 'green',
  },
  {
    id: 'dogAndCat',
    iconType: 'footprints',
    triggerLabel: 'Pegadas amigas',
    sceneTitle: 'Cachorro e gato brincando juntos',
    sceneSubtitle: 'Harmonia, respeito e convivência saudável',
    message:
      'Respeito, proteção e convivência fazem parte do bem-estar animal.',
    careTip:
      'Brincadeiras diárias, espaço seguro e visitas regulares ao médico-veterinário mantêm cães e gatos felizes e saudáveis.',
    accentColor: 'teal',
  },
];

export const CHECKLIST_ITEMS: ChecklistItem[] = [
  { id: 'economizar-agua', label: 'Economizar água.', pillar: 'Saúde Ambiental' },
  { id: 'descartar-lixo', label: 'Descartar o lixo corretamente.', pillar: 'Saúde Ambiental' },
  { id: 'nao-abandonar', label: 'Não abandonar animais.', pillar: 'Saúde Animal' },
  { id: 'vacinacao-em-dia', label: 'Manter a vacinação dos cães e gatos em dia.', pillar: 'Saúde Animal' },
  { id: 'preservar-arvores', label: 'Preservar árvores e áreas verdes.', pillar: 'Saúde Ambiental' },
  { id: 'ambientes-limpos', label: 'Manter os ambientes limpos.', pillar: 'Saúde Humana' },
  { id: 'agua-parada', label: 'Eliminar água parada.', pillar: 'Saúde Humana' },
  { id: 'agua-limpa-animais', label: 'Oferecer água limpa aos animais.', pillar: 'Saúde Animal' },
  { id: 'respeitar-silvestres', label: 'Respeitar os animais silvestres.', pillar: 'Saúde Animal' },
  { id: 'higiene-ambientes', label: 'Cuidar da higiene dos ambientes.', pillar: 'Saúde Humana' },
];

export const ENVIRONMENT_COMPARISON = {
  healthy: {
    title: 'Ambiente saudável',
    message: 'Um ambiente saudável protege a vida.',
    points: [
      'Rio limpo',
      'Árvores preservadas',
      'Animais em boas condições',
      'Lixo descartado corretamente',
      'Espaço agradável e seguro',
    ],
  },
  polluted: {
    title: 'Ambiente poluído',
    message: 'A degradação ambiental afeta todos os seres vivos.',
    points: [
      'Rio contaminado',
      'Lixo espalhado',
      'Ausência de vegetação',
      'Presença de água parada',
      'Riscos para animais e pessoas',
    ],
  },
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'O que significa Saúde Única?',
    options: [
      { letter: 'A', text: 'Cuidar apenas da saúde humana.' },
      { letter: 'B', text: 'A conexão entre saúde humana, animal e ambiental.' },
      { letter: 'C', text: 'Cuidar somente dos animais domésticos.' },
      { letter: 'D', text: 'Preservar apenas as florestas.' },
    ],
    correctLetter: 'B',
    explanation:
      'A Saúde Única reconhece que a saúde das pessoas, dos animais e do meio ambiente está interligada.',
  },
  {
    id: 2,
    question: 'O que acontece quando jogamos lixo nos rios?',
    options: [
      { letter: 'A', text: 'A água fica mais limpa.' },
      { letter: 'B', text: 'Os peixes recebem mais alimento.' },
      { letter: 'C', text: 'A água pode ser contaminada, prejudicando pessoas e animais.' },
      { letter: 'D', text: 'Não acontece nada.' },
    ],
    correctLetter: 'C',
    explanation:
      'O descarte incorreto de resíduos pode contaminar a água e prejudicar diferentes formas de vida.',
  },
  {
    id: 3,
    question: 'Qual pode ser uma consequência do desmatamento?',
    options: [
      { letter: 'A', text: 'Aumento dos habitats naturais.' },
      { letter: 'B', text: 'Perda de habitat para os animais e desequilíbrio ambiental.' },
      { letter: 'C', text: 'Melhoria da qualidade do ar.' },
      { letter: 'D', text: 'Aumento da biodiversidade.' },
    ],
    correctLetter: 'B',
    explanation:
      'O desmatamento destrói habitats e pode afetar o equilíbrio dos ecossistemas.',
  },
  {
    id: 4,
    question: 'O que significa ter responsabilidade sobre um animal de estimação?',
    options: [
      { letter: 'A', text: 'Alimentar somente quando lembrar.' },
      { letter: 'B', text: 'Deixar o animal solto na rua.' },
      { letter: 'C', text: 'Oferecer alimentação, vacinação, higiene e cuidados veterinários.' },
      { letter: 'D', text: 'Não se preocupar com a saúde do animal.' },
    ],
    correctLetter: 'C',
    explanation:
      'A guarda responsável envolve cuidados contínuos com a saúde, segurança e bem-estar do animal.',
  },
  {
    id: 5,
    question: 'Por que devemos vacinar cães e gatos?',
    options: [
      { letter: 'A', text: 'Apenas para evitar pulgas.' },
      { letter: 'B', text: 'Para prevenir doenças e reduzir riscos à saúde animal e coletiva.' },
      { letter: 'C', text: 'Para substituir a alimentação.' },
      { letter: 'D', text: 'Porque a vacinação não tem importância.' },
    ],
    correctLetter: 'B',
    explanation:
      'A vacinação ajuda a proteger os animais contra doenças e contribui para a saúde coletiva.',
  },
  {
    id: 6,
    question: 'Como a poluição ambiental pode afetar os animais?',
    options: [
      { letter: 'A', text: 'Não afeta os animais.' },
      { letter: 'B', text: 'Pode causar doenças e intoxicações por água, ar ou alimentos contaminados.' },
      { letter: 'C', text: 'Melhora a alimentação dos animais.' },
      { letter: 'D', text: 'Aumenta a qualidade de vida.' },
    ],
    correctLetter: 'B',
    explanation:
      'A exposição à poluição pode comprometer a saúde e o bem-estar dos animais.',
  },
  {
    id: 7,
    question: 'Por que devemos evitar água parada?',
    options: [
      { letter: 'A', text: 'Porque atrai somente pássaros.' },
      { letter: 'B', text: 'Porque pode favorecer a reprodução de mosquitos transmissores de doenças.' },
      { letter: 'C', text: 'Porque melhora o ambiente.' },
      { letter: 'D', text: 'Porque ajuda a preservar os rios.' },
    ],
    correctLetter: 'B',
    explanation:
      'A eliminação de água parada ajuda a reduzir os criadouros de mosquitos.',
  },
  {
    id: 8,
    question: 'Como podemos ajudar a prevenir mosquitos e roedores?',
    options: [
      { letter: 'A', text: 'Acumulando lixo.' },
      { letter: 'B', text: 'Deixando recipientes com água expostos.' },
      { letter: 'C', text: 'Descartando o lixo corretamente e mantendo os ambientes limpos.' },
      { letter: 'D', text: 'Deixando restos de alimentos espalhados.' },
    ],
    correctLetter: 'C',
    explanation:
      'A limpeza dos ambientes e o descarte correto de resíduos ajudam a evitar condições favoráveis à proliferação de vetores e pragas.',
  },
  {
    id: 9,
    question: 'Por que devemos preservar árvores e áreas verdes?',
    options: [
      { letter: 'A', text: 'Porque não possuem importância.' },
      { letter: 'B', text: 'Porque ajudam na qualidade do ar, na biodiversidade e oferecem abrigo aos animais.' },
      { letter: 'C', text: 'Porque impedem a existência de animais.' },
      { letter: 'D', text: 'Porque servem apenas para decoração.' },
    ],
    correctLetter: 'B',
    explanation:
      'As áreas verdes contribuem para o equilíbrio ambiental e oferecem recursos importantes para diferentes espécies.',
  },
  {
    id: 10,
    question: 'Qual mensagem representa melhor a Saúde Única?',
    options: [
      { letter: 'A', text: 'A saúde humana é independente do meio ambiente.' },
      { letter: 'B', text: 'Somente os animais precisam de cuidados.' },
      { letter: 'C', text: 'Cuidar do meio ambiente também é cuidar das pessoas e dos animais.' },
      { letter: 'D', text: 'A preservação ambiental não interfere na saúde.' },
    ],
    correctLetter: 'C',
    explanation:
      'A Saúde Única mostra que a proteção ambiental, a saúde animal e a saúde humana caminham juntas.',
  },
];

export function getQuizResultFeedback(score: number): {
  title: string;
  message: string;
  tier: 'starter' | 'good' | 'great' | 'champion';
} {
  if (score === 100) {
    return {
      title: 'Defensor da Saúde Única!',
      message:
        'Parabéns! Você é um defensor da Saúde Única! Continue compartilhando conhecimento e boas atitudes.',
      tier: 'champion',
    };
  }
  if (score >= 80) {
    return {
      title: 'Excelente desempenho!',
      message:
        'Excelente! Você demonstra consciência sobre a importância da Saúde Única.',
      tier: 'great',
    };
  }
  if (score >= 50) {
    return {
      title: 'Muito bem!',
      message:
        'Muito bem! Você está no caminho certo para contribuir com um ambiente mais saudável.',
      tier: 'good',
    };
  }
  return {
    title: 'Continue explorando!',
    message:
      'Vamos aprender mais sobre Saúde Única! Cada nova atitude é uma oportunidade de cuidar melhor do planeta.',
    tier: 'starter',
  };
}
