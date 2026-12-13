/**
 * privacy-pt.ts — Anexos de privacidade por produto (português do Brasil).
 * Espelha a fonte em espanhol em privacy.ts; mantenha ambos sincronizados.
 */
import type { PrivacyAppendix } from './privacy';

const solennix: PrivacyAppendix = {
  slug: 'solennix',
  hasAppendix: true,
  dataCategories: {
    account: {
      collected: [
        'Nome e e-mail (cadastro ou OAuth)',
        'Senha criptografada (bcrypt/Argon2)',
        'Telefone (opcional)',
      ],
      stored: [
        'Servidores em nuvem (Firebase/Google Cloud)',
        'Criptografia em trânsito (TLS 1.2+)',
      ],
      access: [
        'Creapolis (equipe autorizada)',
        'Firebase (provedor de infraestrutura)',
      ],
    },
    operational: {
      collected: [
        'Eventos: títulos, datas, horários, locais, anotações',
        'Contatos do CRM: nomes, telefones, e-mails, endereços',
        'Orçamentos: itens, preços, condições',
        'Inventário: itens, quantidades, status',
        'Fotos e anexos',
      ],
      stored: [
        'No dispositivo (Keychain/EncryptedSharedPreferences)',
        'Sincronização em nuvem (se ativada)',
      ],
      access: ['Somente você', 'Creapolis (suporte, com seu consentimento)'],
    },
    technical: {
      collected: [
        'Modelo do dispositivo, sistema operacional, versão, idioma, fuso horário',
        'Relatórios de falhas (Firebase Crashlytics) — sem dados pessoais',
        'Analytics anonimizado: telas, frequência, funcionalidades',
      ],
      stored: ['Firebase (Google)', 'Máximo de 90 dias'],
      access: [
        'Firebase (Google)',
        'Creapolis (agregado, sem identificação individual)',
      ],
    },
  },
  thirdParties: [
    {
      name: 'Firebase (Google)',
      purpose: 'Crashlytics + Analytics',
      dataShared: ['Informações do dispositivo', 'Padrões de uso anonimizados'],
      privacyUrl: 'https://policies.google.com/privacy',
      leavesDevice: true,
    },
    {
      name: 'Google Play / Apple App Store',
      purpose: 'Processamento de pagamentos',
      dataShared: ['Dados de transação (processados pela plataforma)'],
      privacyUrl: 'https://policies.google.com/privacy',
      leavesDevice: true,
    },
  ],
  deletion: {
    methods: [
      'No app: Configurações → Conta → Excluir conta',
      'Por e-mail: hola@creapolis.dev',
    ],
    afterDeletion:
      'Todos os dados operacionais são apagados. Dados anônimos agregados podem ser mantidos.',
    timeline: 'Em até 30 dias úteis',
  },
  specificClaims: [
    'Dados de eventos e do CRM são armazenados criptografados no dispositivo',
    'A sincronização em nuvem usa criptografia TLS 1.2+',
    'O Crashlytics não envia informações pessoais identificáveis',
  ],
  exclusions: [
    'Não acessa os contatos do telefone sem consentimento explícito',
    'Não coleta localização em tempo real',
    'Não vende nem aluga dados pessoais',
  ],
  legalNote: 'Conformidade com LFPDPPP/GDPR/CCPA sujeita a revisão jurídica.',
};

const pepinillo: PrivacyAppendix = {
  slug: 'pepinillo',
  hasAppendix: true,
  dataCategories: {
    account: {
      collected: [
        'Nome e e-mail (cadastro ou OAuth)',
        'Senha criptografada',
        'Telefone (opcional)',
      ],
      stored: [
        'Servidores em nuvem (Firebase/Google Cloud)',
        'Criptografia em trânsito (TLS 1.2+)',
      ],
      access: [
        'Creapolis (equipe autorizada)',
        'Firebase (provedor de infraestrutura)',
      ],
    },
    operational: {
      collected: [
        'Tarefas e sessões de foco',
        'Estatísticas de produtividade',
        'Configurações do app (tema, notificações)',
        'Dados do Apple Watch (se pareado)',
      ],
      stored: [
        'No dispositivo (Keychain/EncryptedSharedPreferences)',
        'Sincronização via iCloud (se ativada, somente no iOS)',
      ],
      access: [
        'Somente você',
        'iCloud (Apple, se a sincronização estiver ativada)',
      ],
    },
    technical: {
      collected: [
        'Modelo do dispositivo, sistema operacional, versão, idioma',
        'Relatórios de falhas (Firebase Crashlytics) — sem dados pessoais',
        'Analytics anonimizado',
      ],
      stored: ['Firebase (Google)', 'Máximo de 90 dias'],
      access: ['Firebase (Google)', 'Creapolis (agregado)'],
    },
  },
  thirdParties: [
    {
      name: 'Firebase (Google)',
      purpose: 'Crashlytics + Analytics',
      dataShared: ['Informações do dispositivo', 'Padrões de uso anonimizados'],
      privacyUrl: 'https://policies.google.com/privacy',
      leavesDevice: true,
    },
    {
      name: 'Apple iCloud',
      purpose: 'Sincronização entre dispositivos (iOS)',
      dataShared: ['Dados de tarefas e configurações (criptografados)'],
      privacyUrl: 'https://www.apple.com/legal/privacy/',
      leavesDevice: true,
    },
    {
      name: 'Google Play / Apple App Store',
      purpose: 'Processamento de pagamentos',
      dataShared: ['Dados de transação (processados pela plataforma)'],
      privacyUrl: 'https://policies.google.com/privacy',
      leavesDevice: true,
    },
  ],
  deletion: {
    methods: [
      'No app: Configurações → Conta → Excluir conta',
      'Por e-mail: hola@creapolis.dev',
    ],
    afterDeletion:
      'Todos os dados operacionais são apagados. A sincronização com o iCloud é interrompida.',
    timeline: 'Em até 30 dias úteis',
  },
  specificClaims: [
    'A sincronização via iCloud tem criptografia de ponta a ponta (Apple)',
    'Os dados de produtividade ficam armazenados localmente por padrão',
    'O Crashlytics não envia informações pessoais identificáveis',
  ],
  exclusions: [
    'Não acessa os contatos do telefone',
    'Não coleta localização',
    'Não usa dados de saúde (o Apple Health é opcional)',
  ],
  legalNote: 'Conformidade com LFPDPPP/GDPR/CCPA sujeita a revisão jurídica.',
};

const peliculas: PrivacyAppendix = {
  slug: 'peliculas',
  hasAppendix: true,
  dataCategories: {
    account: {
      collected: [
        'E-mail (cadastro com e-mail ou Google Sign-In)',
        'Nome (somente se você entrar com o Google)',
        'ID de usuário interno associado à sua conta',
      ],
      stored: [
        'No dispositivo: sessão criptografada (EncryptedSharedPreferences)',
        'Na nuvem: backend próprio da Creapolis (api-peliculas.creapolis.dev)',
      ],
      access: ['Creapolis (operação do serviço)'],
    },
    operational: {
      collected: [
        'Listas personalizadas, favoritos e watchlist',
        'Resenhas pessoais e anotações sobre filmes e séries',
        'Progresso de séries (episódios assistidos) e conquistas',
        'Preferências do app',
      ],
      stored: [
        'No dispositivo (Room)',
        'Na nuvem: backend próprio para sincronizar entre dispositivos',
      ],
      access: ['Somente você', 'Creapolis (suporte, com seu consentimento)'],
    },
    technical: {
      collected: [
        'Sem analytics nem relatórios de falhas',
        'Sem ID de publicidade',
      ],
      stored: ['Não se aplica'],
      access: ['Nenhum'],
    },
  },
  thirdParties: [
    {
      name: 'Google Sign-In',
      purpose: 'Autenticação opcional',
      dataShared: ['Nome e e-mail verificado (se você escolher esta opção)'],
      privacyUrl: 'https://policies.google.com/privacy',
      leavesDevice: true,
    },
    {
      name: 'TMDB (The Movie Database)',
      purpose: 'Catálogo de filmes, pôsteres, sinopses',
      dataShared: ['Nenhum dado pessoal (apenas requisições HTTP anônimas)'],
      privacyUrl: 'https://www.themoviedb.org/documentation/api',
      leavesDevice: false,
    },
    {
      name: 'Google Play Billing',
      purpose: 'Processamento de compras e assinaturas Pro (quando disponível)',
      dataShared: ['Dados de transação (processados pela plataforma)'],
      privacyUrl: 'https://policies.google.com/privacy',
      leavesDevice: true,
    },
  ],
  deletion: {
    methods: [
      'No app: Configurações → Conta → Excluir conta',
      'Pela web: creapolis.dev/excluir-conta',
      'Por e-mail: hola@creapolis.dev com o assunto "Excluir minha conta"',
    ],
    afterDeletion:
      'São excluídos a conta, as listas, as resenhas, o progresso e as conquistas associadas',
    timeline: 'Em até 30 dias corridos a partir da solicitação',
  },
  specificClaims: [
    'Conta opcional: você pode usar o app sem se cadastrar (somente catálogo local)',
    'Sem analytics, sem relatórios de falhas, sem ID de publicidade',
    'O TMDB recebe apenas requisições HTTP anônimas (sem identificação)',
    'A sincronização exige conta e só guarda o seu conteúdo do app',
  ],
  exclusions: [
    'Não há anúncios nem redes de publicidade',
    'Não coletamos localização, contatos nem fotos',
    'Não há dados de saúde, financeiros nem mensagens',
    'Não vendemos nem compartilhamos dados pessoais com terceiros',
  ],
  legalNote: null,
};

const subscriptionGuardian: PrivacyAppendix = {
  slug: 'subscription-guardian',
  hasAppendix: true,
  dataCategories: {
    account: {
      collected: ['Nenhum dado de conta é coletado (sem cadastro, sem login)'],
      stored: ['N/A'],
      access: ['N/A'],
    },
    operational: {
      collected: [
        'Informações das assinaturas (nome, valor, data de cobrança)',
        'Preferências de alertas',
        'Categorias e predefinições de assinaturas',
      ],
      stored: [
        'Somente no dispositivo (SwiftData)',
        'CloudKit (iCloud, se ativado — criptografia de ponta a ponta)',
      ],
      access: ['Somente você'],
    },
    technical: {
      collected: [
        'Modelo do dispositivo, sistema operacional, versão',
        'Sem analytics, sem relatórios de falhas',
      ],
      stored: ['Somente no dispositivo'],
      access: ['Nenhum'],
    },
  },
  thirdParties: [
    {
      name: 'Apple iCloud (CloudKit)',
      purpose: 'Sincronização entre dispositivos (opcional)',
      dataShared: ['Dados das assinaturas (criptografia de ponta a ponta)'],
      privacyUrl: 'https://www.apple.com/legal/privacy/',
      leavesDevice: true,
    },
  ],
  deletion: {
    methods: [
      'No app: Configurações → Apagar todos os dados',
      'Desinstalar o app apaga todos os dados locais',
    ],
    afterDeletion:
      'Todos os dados locais são apagados. A sincronização com o CloudKit é interrompida.',
    timeline: 'Imediato',
  },
  specificClaims: [
    'Sem servidores próprios — zero dados na infraestrutura da Creapolis',
    'Sem cadastro, sem login, sem senha',
    'Sem analytics, sem relatórios de falhas',
    'O CloudKit tem criptografia de ponta a ponta (Apple)',
    'O Face ID protege o acesso ao app',
    'Os dados das assinaturas nunca saem do dispositivo sem seu consentimento explícito',
  ],
  exclusions: [
    'Não há conta de usuário',
    'Não há servidores da Creapolis',
    'Não há analytics nem rastreamento',
    'Não há terceiros que processem dados pessoais (exceto a sincronização opcional via iCloud)',
    'Os dados não são vendidos nem compartilhados com ninguém',
  ],
  legalNote:
    'As afirmações de privacidade do SG podem ser verificadas no código-fonte. Conformidade formal sujeita a revisão jurídica.',
};

export const privacyAppendicesPt: Record<string, PrivacyAppendix> = {
  solennix,
  pepinillo,
  peliculas,
  'subscription-guardian': subscriptionGuardian,
};
