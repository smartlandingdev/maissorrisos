// ─────────────────────────────────────────────────────────────────────────────
//  CONFIGURAÇÃO DA CLÍNICA — edite apenas este arquivo para um novo cliente
// ─────────────────────────────────────────────────────────────────────────────

export const config = {

  // ── Clínica ────────────────────────────────────────────────────────────────
  clinicName:   '+Sorrisos',
  clinicSlogan: 'Nosso foco é te fazer sorrir.',
  clinicType:   'Clínica Odontológica',
  city:         'Campo Grande, Rio de Janeiro',
  cityTag:      'Campo Grande, Rio de Janeiro',   // exibido no hero tag

  // ── Médico / Responsável Técnico ──────────────────────────────────────────
  doctorName:      'Dra. Lorena Cardoso',
  doctorShort:     'Lorena',                       // usado em mensagens curtas
  doctorTitle:     'Cirurgiã-Dentista',
  doctorCRO:       'CRO 50663',                    // registro profissional
  doctorEPAO:      'EPAO 8372',                    // registro do estabelecimento

  // ── Contato ────────────────────────────────────────────────────────────────
  phone:       '(21) 96463-6268',
  phoneRaw:    '5521964636268',                    // apenas dígitos com DDI
  email:       'contato@maissorrisos.com.br',

  // ── Endereço ───────────────────────────────────────────────────────────────
  addressStreet: 'Rua Major Almeida Costa, 14 — Sala 201',
  addressCity:   'Campo Grande, Rio de Janeiro',
  addressMapsQ:  'Rua+Major+Almeida+Costa,14+Campo+Grande+Rio+de+Janeiro',

  // ── Horário ────────────────────────────────────────────────────────────────
  hoursWeekday: 'Segunda a Sexta: 8h às 18h',
  hoursSaturday: 'Sábado: 8h às 13h',

  // ── Redes sociais ──────────────────────────────────────────────────────────
  instagram: 'https://instagram.com',
  facebook:  'https://facebook.com',

  // ── WhatsApp — mensagens pré-configuradas ─────────────────────────────────
  waDefault: 'Olá!%20Gostaria%20de%20agendar%20uma%20avaliação.',

  // ── Hero ───────────────────────────────────────────────────────────────────
  heroHeadline: ['Nosso foco é', 'te fazer sorrir'],
  heroSub: 'Cuidado odontológico completo, com atenção personalizada e tecnologia moderna — para você se apaixonar pelo seu sorriso.',
  heroCtaLabel: 'Agendar Avaliação Gratuita',

  // ── Trust strip (números de credibilidade) ────────────────────────────────
  trustBadges: [
    { num: '+500',      label: 'Pacientes Atendidos' },
    { num: 'CRO 50663', label: 'Profissional Registrada' },
    { num: 'EPAO 8372', label: 'Estabelecimento Regulado' },
    { num: '100%',      label: 'Atendimento Humanizado' },
  ],

  // ── Seção Sobre ────────────────────────────────────────────────────────────
  aboutTitle: 'Conheça a Dra. Lorena Cardoso',
  aboutP1: 'Com formação sólida e dedicação ao cuidado humanizado, a Dra. Lorena e sua equipe estão prontos para oferecer o melhor tratamento odontológico — com atenção, carinho e tecnologia de ponta.',
  aboutP2: 'Na <strong>+Sorrisos</strong>, cada paciente é único. Nosso compromisso é proporcionar uma experiência confortável e resultados que fazem você querer sorrir sempre.',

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
    { label: 'Outros tratamentos',  msg: 'Olá!%20Gostaria%20de%20saber%20mais%20sobre%20os%20serviços%20da%20%2BSorrisos.' },
  ],
}

// Shortcut — WhatsApp base URL
export const wa = (msg = config.waDefault) =>
  `https://wa.me/${config.phoneRaw}?text=${msg}`
