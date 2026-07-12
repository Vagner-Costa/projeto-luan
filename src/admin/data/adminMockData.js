export const adminRestaurantMock = {
  id: "restaurant-demo",
  name: "Sabor & Arte",
  country: "Brasil",
  countryCode: "BR",
  language: "pt",
  currency: "BRL",
  serviceFee: 10,
  serviceFeeRequired: false,
  status: "Ativo",
  whatsapp: "+55 12 97404-1474",
  openingHours: "11:00 - 23:00"
};

export const adminModules = [
  {
    id: "login",
    label: "Login",
    icon: "LOCK",
    kicker: "Acesso",
    description: "Entrada separada para cliente, administrador, garçom e funcionário.",
    actions: ["Login por perfil", "Recuperar senha", "Código temporário"],
    metrics: []
  },
  {
    id: "register-admin",
    label: "Cadastro admin",
    icon: "FORM",
    kicker: "Onboarding",
    description: "Cadastro do responsável, credenciais e dados iniciais do restaurante.",
    actions: ["Dados do responsável", "País e idioma", "Dados do restaurante"],
    metrics: []
  },
  {
    id: "dashboard",
    label: "Dashboard",
    icon: "DATA",
    kicker: "Visão geral",
    description: "Resumo operacional em tempo real para restaurante, pedidos, mesas e receita.",
    actions: ["Acompanhar pedidos", "Ver alertas", "Ver indicadores"],
    metrics: ["R$ 2.840 hoje", "18 pedidos", "7 mesas ativas", "3 chamados"]
  },
  {
    id: "restaurant-settings",
    label: "Restaurante",
    icon: "SHOP",
    kicker: "Configurações",
    description: "Dados gerais do restaurante, idioma, moeda, horários, taxa de serviço e pagamentos.",
    actions: ["Editar dados", "Configurar taxa", "Ativar/desativar"],
    metrics: ["BRL", "Serviço 10%", "Aberto"],
    fields: ["Nome", "Logo", "País", "Idioma do painel", "Moeda", "Taxa de serviço", "Telefone", "Horários"],
    records: [
      { label: "Status", value: "Ativo" },
      { label: "Taxa", value: "10% opcional" },
      { label: "Idiomas cliente", value: "15 suportados" }
    ]
  },
  {
    id: "tables",
    label: "Mesas / QR Codes",
    icon: "QR",
    kicker: "Salão",
    description: "Cadastro de mesas, QR Codes individuais e eventos de mesa aberta.",
    actions: ["Criar mesa", "Gerar QR Code", "Imprimir lote"],
    metrics: ["12 mesas", "9 ativas", "3 abertas agora"],
    fields: ["Número da mesa", "Área", "Garçom responsável", "Status", "Token seguro"],
    records: [
      { label: "Mesa 1", value: "QR ativo - livre" },
      { label: "Mesa 4", value: "Aberta agora" },
      { label: "Mesa 8", value: "Pedido em preparo" }
    ],
    events: ["Mesa 1 escaneou QR Code.", "Mesa 4 abriu sessão.", "Mesa 8 pediu conta."]
  },
  {
    id: "staff",
    label: "Garçons",
    icon: "TEAM",
    kicker: "Equipe",
    description: "Funcionários, permissões, idioma preferido, mesas atribuídas e comissões.",
    actions: ["Cadastrar funcionário", "Atribuir mesas", "Baixar comissão"],
    metrics: ["5 ativos", "2 por salão", "R$ 320 comissão"],
    fields: ["Nome", "Telefone", "E-mail", "Idioma", "Perfil", "Mesas", "Comissão"],
    records: [
      { label: "Lucas", value: "Mesas 1-4 - PT" },
      { label: "Ana", value: "Salão inteiro - EN" },
      { label: "Comissão", value: "Baixa pendente" }
    ]
  },
  {
    id: "customers",
    label: "Clientes",
    icon: "CRM",
    kicker: "CRM",
    description: "Clientes cadastrados, histórico de visitas, gastos, selos e prêmios.",
    actions: ["Pesquisar cliente", "Bloquear/desbloquear", "Resetar senha"],
    metrics: ["243 clientes", "31 recorrentes", "12 prêmios emitidos"],
    fields: ["Nome", "Telefone", "E-mail", "Status", "Histórico", "Selos", "Prêmios"],
    records: [
      { label: "Maria Souza", value: "R$ 820 gastos - 8 selos" },
      { label: "Kenji Tanaka", value: "2 visitas - prêmio pendente" },
      { label: "Bloqueios", value: "0 ativos" }
    ]
  },
  {
    id: "menu",
    label: "Cardápio",
    icon: "MENU",
    kicker: "Produtos",
    description: "Categorias, produtos, descrições, ingredientes, fotos, vídeos e disponibilidade.",
    actions: ["Criar categoria", "Cadastrar produto", "Marcar indisponível"],
    metrics: ["4 categorias", "14 produtos", "2 indisponíveis"],
    fields: ["Categoria", "Nome", "Preço", "Descrição", "Ingredientes", "Alérgenos", "Fotos", "Vídeo", "Estoque"],
    records: [
      { label: "Entrada", value: "4 produtos" },
      { label: "Polvo", value: "Disponível - vídeo ativo" },
      { label: "Risoto", value: "Estoque limitado" }
    ]
  },
  {
    id: "orders",
    label: "Pedidos",
    icon: "ORD",
    kicker: "Tempo real",
    description: "Pedidos por mesa, status, observações, idioma original e leitura interna.",
    actions: ["Mover status", "Cancelar", "Marcar entregue"],
    metrics: ["6 novos", "4 em preparo", "2 prontos"],
    fields: ["Mesa", "Cliente", "Itens", "Observações", "Horário", "Garçom", "Idioma original", "Idioma interno"],
    records: [
      { label: "Mesa 8", value: "Novo pedido - 3 itens" },
      { label: "Mesa 2", value: "Pronto para entrega" },
      { label: "Mesa 7", value: "Conta solicitada" }
    ]
  },
  {
    id: "payments",
    label: "Pagamentos",
    icon: "$",
    kicker: "Recebimento",
    description: "Pix, link de cartão, pagamento presencial, taxa de serviço e status de conta.",
    actions: ["Configurar Pix", "Gerar link", "Marcar pago"],
    metrics: ["R$ 1.120 pendente", "8 pagos", "2 contas solicitadas"],
    fields: ["Pix", "Provedor", "Chave", "CNPJ/CPF", "Conta recebedora", "Taxa", "Status"],
    records: [
      { label: "Mesa 7", value: "Aguardando Pix" },
      { label: "Mesa 3", value: "Pagamento presencial" },
      { label: "Provedor", value: "Não conectado" }
    ]
  },
  {
    id: "loyalty",
    label: "Fidelidade",
    icon: "STAR",
    kicker: "Selos",
    description: "Regra de selos, cartões, QR Code premiado, status e prevenção contra fraude.",
    actions: ["Configurar selo", "Validar prêmio", "Cancelar bilhete"],
    metrics: ["R$ 100 = 1 selo", "10 campos", "7 prêmios pendentes"],
    fields: ["Valor por selo", "Moeda", "Prêmio", "Regra", "Status", "Sequência", "QR Code"],
    records: [
      { label: "Cartão #00041", value: "Pendente de resgate" },
      { label: "Cartão #00042", value: "Emitido" },
      { label: "Fraude", value: "Validação por status único" }
    ]
  },
  {
    id: "campaigns",
    label: "Prêmios/campanhas",
    icon: "GIFT",
    kicker: "Relacionamento",
    description: "Campanhas para clientes, público-alvo, prêmios e resgates.",
    actions: ["Criar campanha", "Selecionar público", "Enviar prêmio"],
    metrics: ["3 campanhas", "51 enviados", "14 resgatados"],
    fields: ["Nome", "Descrição", "Prêmio", "Público", "Regra", "Canal", "Status"],
    records: [
      { label: "Aniversariantes", value: "12 clientes elegíveis" },
      { label: "Volte esse mês", value: "31 clientes inativos" },
      { label: "Instagram", value: "Prêmio por marcação" }
    ]
  },
  {
    id: "ai",
    label: "IA",
    icon: "AI",
    kicker: "Conteúdo",
    description: "IA para texto, imagem e vídeo com prompts fixos, revisão humana e limites por plano.",
    actions: ["Gerar texto", "Melhorar foto", "Criar vídeo"],
    metrics: ["Texto habilitado", "Imagem bloqueada", "Vídeo premium"],
    fields: ["Produto", "Ingredientes", "Alérgenos", "Harmonização", "Fotos reais", "Créditos", "Plano"],
    records: [
      { label: "Texto", value: "Prompt controlado" },
      { label: "Imagem", value: "3 ângulos profissionais" },
      { label: "Vídeo", value: "8 segundos - plano premium" }
    ]
  },
  {
    id: "plans",
    label: "Planos/limites",
    icon: "PLAN",
    kicker: "SaaS",
    description: "Planos, limites mensais, produtos, mesas, créditos de IA e uso.",
    actions: ["Editar plano", "Ver consumo", "Bloquear excedente"],
    metrics: ["Plano demo", "42% uso", "0 vídeos IA"],
    fields: ["Plano", "Mesas", "Produtos", "Textos IA", "Imagens IA", "Vídeos IA", "Traduções"],
    records: [
      { label: "Básico", value: "Manual, sem IA" },
      { label: "Intermediário", value: "Texto IA" },
      { label: "Premium", value: "Vídeo IA" }
    ]
  },
  {
    id: "reports",
    label: "Relatórios",
    icon: "REP",
    kicker: "Análise",
    description: "Vendas por período, garçom, mesa, produto, cliente, pagamentos e fidelidade.",
    actions: ["Filtrar data", "Exportar", "Comparar períodos"],
    metrics: ["R$ 18.400 mês", "Polvo top 1", "4 cancelados"],
    fields: ["Data", "Garçom", "Mesa", "Produto", "Cliente", "Pagamento", "Campanha"],
    records: [
      { label: "Produto top", value: "Polvo vinagrete" },
      { label: "Garçom top", value: "Lucas" },
      { label: "Cancelados", value: "4 no mês" }
    ]
  },
  {
    id: "settings",
    label: "Configurações",
    icon: "SYS",
    kicker: "Sistema",
    description: "Permissões, integrações, variáveis de ambiente, notificações e preferências.",
    actions: ["Configurar papéis", "Conectar provedor", "Editar notificações"],
    metrics: ["4 papéis", "2 integrações", "Seguro"],
    fields: ["Papéis", "Permissões", "Tokens", "Webhook", "Notificações", "Auditoria"],
    records: [
      { label: "Owner", value: "Acesso total" },
      { label: "Garçom", value: "Mesas e pedidos" },
      { label: "Chaves API", value: "Somente ambiente" }
    ]
  }
];


