// ─────────────────────────────────────────────────────────────────────────────
//  CONFIGURAÇÃO DA CLÍNICA — edite apenas este arquivo para um novo cliente
// ─────────────────────────────────────────────────────────────────────────────

export const config = {

  // ── Clínica ────────────────────────────────────────────────────────────────
  clinicName:   '[NOME DA CLÍNICA]',
  clinicSlogan: '[Slogan da clínica]',
  clinicType:   'Clínica Odontológica',
  city:         '[Cidade, Estado]',
  cityTag:      '[Cidade, Estado]',                // exibido no hero tag

  // ── Médico / Responsável Técnico ──────────────────────────────────────────
  doctorName:      'Dra. [Nome Sobrenome]',
  doctorShort:     '[Nome]',                        // usado em mensagens curtas
  doctorTitle:     'Cirurgiã-Dentista',
  doctorCRO:       'CRO [XXXXX]',                  // registro profissional
  doctorEPAO:      'EPAO [XXXX]',                  // registro do estabelecimento

  // ── Contato ────────────────────────────────────────────────────────────────
  phone:       '(XX) XXXXX-XXXX',
  phoneRaw:    '55XX[NUMERO]',                      // apenas dígitos com DDI
  email:       'contato@[dominio].com.br',

  // ── Endereço ───────────────────────────────────────────────────────────────
  addressStreet: '[Rua, Número — Complemento]',
  addressCity:   '[Bairro, Cidade]',
  addressMapsQ:  '[Rua+Numero+Bairro+Cidade]',      // formato para Google Maps

  // ── Horário ────────────────────────────────────────────────────────────────
  hoursWeekday:  'Segunda a Sexta: 8h às 18h',
  hoursSaturday: 'Sábado: 8h às 13h',

  // ── Redes sociais ──────────────────────────────────────────────────────────
  instagram: 'https://instagram.com/[usuario]',
  facebook:  'https://facebook.com/[pagina]',

  // ── WhatsApp — mensagens pré-configuradas ─────────────────────────────────
  waDefault: 'Olá!%20Gostaria%20de%20agendar%20uma%20avaliação.',

  // ── Hero ───────────────────────────────────────────────────────────────────
  heroHeadline: ['[Linha 1 do', 'título principal]'],
  heroSub: '[Descrição curta dos diferenciais da clínica — 1 ou 2 frases.]',
  heroCtaLabel: 'Agendar Avaliação Gratuita',

  // ── Trust strip (números de credibilidade) ────────────────────────────────
  trustBadges: [
    { num: '+[000]',      label: 'Pacientes Atendidos' },
    { num: 'CRO [XXXXX]', label: 'Profissional Registrada' },
    { num: 'EPAO [XXXX]', label: 'Estabelecimento Regulado' },
    { num: '100%',        label: 'Atendimento Humanizado' },
  ],

  // ── Seção Sobre ────────────────────────────────────────────────────────────
  aboutTitle: 'Conheça a Dra. [Nome Sobrenome]',
  aboutP1: '[Parágrafo sobre formação, especialidades e diferenciais do profissional ou da equipe.]',
  aboutP2: 'Na <strong>[NOME DA CLÍNICA]</strong>, cada paciente é único. [Descrição do compromisso e proposta de valor da clínica.]',

  // ── CTA banner ─────────────────────────────────────────────────────────────
  ctaTitle: 'Pronto para transformar seu sorriso?',
  ctaSub:   'Agende sua avaliação gratuita e dê o primeiro passo para o sorriso que você sempre sonhou.',

  // ── Chat popup ─────────────────────────────────────────────────────────────
  chatQuestion: 'Qual serviço você está procurando hoje?',
  chatDelayMs:  5000,

  // ── Rodapé ─────────────────────────────────────────────────────────────────
  devUrl:   'https://smartlanding.com.br',
  devLabel: 'SmartLanding',

  // ── Serviços ───────────────────────────────────────────────────────────────
  services: [
    {
      iconKey: 'sun',
      title: 'Clareamento Dental',
      desc:  'Sorriso mais branco e brilhante com técnicas seguras e eficazes.',
      waMsg: 'Olá!%20Tenho%20interesse%20em%20Clareamento%20Dental.%20Pode%20me%20dar%20mais%20informações%3F',
    },
    {
      iconKey: 'heart',
      title: 'Limpeza e Prevenção',
      desc:  'Profilaxia completa e orientação para manter sua saúde bucal sempre em dia.',
      waMsg: 'Olá!%20Gostaria%20de%20agendar%20uma%20limpeza%20dental.',
    },
    {
      iconKey: 'edit',
      title: 'Restaurações',
      desc:  'Restauramos dentes danificados com materiais estéticos de alta qualidade.',
      waMsg: 'Olá!%20Gostaria%20de%20saber%20mais%20sobre%20Restaurações%20Dentais.',
    },
    {
      iconKey: 'plus-circle',
      title: 'Ortodontia',
      desc:  'Alinhamento com aparelhos fixos, móveis e alinhadores transparentes.',
      waMsg: 'Olá!%20Tenho%20interesse%20em%20Ortodontia.%20Pode%20me%20dar%20mais%20informações%3F',
    },
    {
      iconKey: 'shield',
      title: 'Estética Dental',
      desc:  'Facetas, lentes de contato dental e muito mais para o sorriso que você merece.',
      waMsg: 'Olá!%20Gostaria%20de%20saber%20mais%20sobre%20Estética%20Dental.',
    },
    {
      iconKey: 'activity',
      title: 'Tratamento de Canal',
      desc:  'Procedimento indolor para salvar dentes comprometidos com total segurança.',
      waMsg: 'Olá!%20Gostaria%20de%20saber%20mais%20sobre%20Tratamento%20de%20Canal.',
    },
  ],

  // ── Chat popup — opções rápidas ───────────────────────────────────────────
  chatOptions: [
    { label: 'Clareamento Dental',  msg: 'Olá!%20Tenho%20interesse%20em%20Clareamento%20Dental.%20Pode%20me%20dar%20mais%20informações%3F' },
    { label: 'Limpeza e Prevenção', msg: 'Olá!%20Gostaria%20de%20agendar%20uma%20limpeza%20dental.' },
    { label: 'Ortodontia',          msg: 'Olá!%20Tenho%20interesse%20em%20Ortodontia.%20Pode%20me%20dar%20mais%20informações%3F' },
    { label: 'Estética Dental',     msg: 'Olá!%20Gostaria%20de%20saber%20mais%20sobre%20Estética%20Dental.' },
    { label: 'Outros tratamentos',  msg: 'Olá!%20Gostaria%20de%20saber%20mais%20sobre%20os%20serviços%20da%20clínica.' },
  ],
}

// Shortcut — WhatsApp base URL
export const wa = (msg = config.waDefault) =>
  `https://wa.me/${config.phoneRaw}?text=${msg}`
