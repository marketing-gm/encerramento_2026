/* Dados da apresentação de encerramento. TODAS as versões leem daqui.
   Campo com null = ainda não confirmado: a tela deve esconder o número
   (ou mostrar "—") e NUNCA inventar. Editar só este arquivo atualiza tudo. */
window.DADOS = {
  ano: 2026, anoAnterior: 2025,
  bordao: "GOOD to GREAT",
  grupo: { nome: "Grupo Educacional", sigla: "CGE", brasao: "kit/marcas/brasao-grupo-cge.png" },
  bus: [
    { id: "cppem",   nome: "CPPEM",   logo: "kit/marcas/logo-cppem-dourado.png", cor: "#C9962B" },
    { id: "colegio", nome: "Colégio CPPEM", logo: "kit/marcas/brasao-colegio.webp", cor: "#0B1F4A" },
    { id: "unicive", nome: "Unicive", logo: "kit/marcas/logo-unicive.png", cor: "#036853" }
  ],
  // Faturamento (R$). total confirmado pelo usuário: 2,74 mi.
  // Fonte dos números abaixo: espelho do Conta Azul no Jarvis (ca_recebiveis, parcela PAGA, valor bruto `pago`,
  // por competência, categoria → BU via fin_categorias; mesma regra de lib/ltv/motor.ts carregarBase). Lido em 15/12/2026.
  faturamento: {
    total: 2875741.65, // Σ das 3 BUs pagas em 2026 (jan–15/dez), Unicive COM repasse (decisão do usuário 16/12). CA "Total do período" = 2.836.146,38
    totalCalculado: 2882576.41, // Σ pago 2026 (jan–15/dez), todas as categorias, inclui repasse Unicive 486.190,55; sem repasse = 2.396.385,86
    totalAnterior: 1383319.01,  // Σ pago 2025 (jan–dez), mesma regra; inclui repasse Unicive 451.257,92; sem repasse = 932.061,09
    porBu: {
      cppem: 1456469.39,   // 2026, categorias da BU CPPEM
      colegio: 755114.77,  // 2026, BU Colégio: 732.607,10 com cliente + 22.507,67 parcelas sem cliente
      unicive: 664157.49   // 2026, BU Unicive COM repasse: 177.966,94 + repasse 486.190,55; fora de BU 6.834,76 ("Sem BU")
    },
    // Faturamento por UF do cliente (mesma base: pago, competência, categoria com BU). semUf = repasse Unicive + parcelas sem cliente/sem endereço.
    // 2026 até 15/12; 2025 ano inteiro. Lido em 16/12/2026.
    porUf: { PE:2271831.17, PB:25678.12, AL:13977.87, BA:7630.54, SE:6185.89, PA:6038.30, RN:4810.82, MG:4619.14, CE:4334.95, GO:3277.05, SP:3165.67, RJ:1781.90, MA:1096.54, PR:1008.20, RR:645.51, AM:619.01, DF:594.90, MT:509.60, PI:439.22, SC:319.41, RS:309.28, AC:299.80, MS:123.62, ES:89.60, RO:79.71, TO:19.90 },
    semUf: 516255.93,
    porUfAnterior: { PE:873657.46, PB:7175.76, CE:6466.15, BA:6359.27, AL:5896.98, SE:4256.89, RN:3784.61, GO:2745.04, RS:2694.98, MS:2474.30, RJ:2459.61, MG:2308.50, SP:1572.19, PA:1423.42, SC:1121.73, MA:956.60, PI:854.58, MT:792.33, ES:287.00, RO:250.00, RR:212.00, PR:200.00, TO:82.84, AC:29.99 },
    semUfAnterior: 454727.92
  },
  // Clientes (pagantes, base Conta Azul) por UF — mesma base do mapa de Geolocalização do Jarvis.
  // Regra: pessoa = doc_hash (sem doc, id do cadastro) com ≥1 parcela paga com competência no ano, BU ≠ "Sem BU",
  // sem repasse; UF = endereço ATUAL do cadastro (ca_clientes). total inclui quem não tem UF (2026: 91; 2025: 19).
  clientes: {
    total: 3211,         // 2026 (jan–dez/15), 3.120 com UF + 91 sem endereço
    totalAnterior: 1491, // 2025, 1.472 com UF + 19 sem endereço
    porUf: { PE:2633, PB:101, AL:67, CE:59, BA:58, RN:44, MA:22, RJ:19, MG:14, SE:14, PA:12, SP:12, AM:10, PI:9, SC:7, PR:6, MT:5, DF:4, ES:4, RO:4, RS:4, AC:3, GO:3, MS:3, RR:2, TO:1 }, // 2026
    porUfAnterior: { PE:1270, PB:32, AL:22, BA:22, CE:22, RN:22, MG:11, MA:9, RJ:9, SE:7, GO:6, PA:6, RS:6, MS:5, PI:5, SP:5, MT:4, SC:3, AC:1, ES:1, PR:1, RO:1, RR:1, TO:1 } // 2025
  },
  // Leads (Meta/CRM) ano x ano — sem dado de 2025 no Jarvis: Meta (marketing_daily_insights) só desde 10/03/2026
  // (6.669 leads até 12/12/2026) e Pixel X (px_leads) só desde 26/01/2026 (5.562 com lead_em). Não comparável → null.
  leads: { total: 37400, totalAnterior: 31595, fonte: "Meta Ads — CPPEM, Colégio e Unicive" }, // 2025: 26.622+4.973; 2026: 13.511+3.657+20.232 (usuário, 15/12)
  // Redes: social_daily_insights (Instagram) e youtube. Série só começa em 15/06/2026 (IG) e 22/07/2026 (YouTube):
  // "inicio" = 1ª medição, não 1º/jan. Última medição 12/12/2026. alcanceAno = null (o banco só tem alcance DIÁRIO;
  // a soma diária não é alcance único — valores da soma 15/06–12/12 nos comentários).
  // Instagram 2026: ganho líquido e alcance do ano = Meta Business Suite 01/01–hoje (usuário, 15/12);
  // atual = última medição do Jarvis (12/12); inicio = atual − ganho. YouTube fora (só há dados desde jul e o CPPEM caiu 1 mil por arredondamento da API).
  redes: [
    { perfil: "CPPEM Concursos", rede: "Instagram", inicio: 48500, atual: 100000, ganhoAno: 51500, alcanceAno: 11100000 },
    { perfil: "Everton Mota", rede: "Instagram", inicio: 69922, atual: 106322, ganhoAno: 36400, alcanceAno: 6100000 },
    { perfil: "Colégio CPPEM", rede: "Instagram", inicio: 5585, atual: 19885, ganhoAno: 14300, alcanceAno: 1400000 },
    { perfil: "Unicive", rede: "Instagram", inicio: 5555, atual: 13755, ganhoAno: 8200, alcanceAno: 1200000 }
  ],
  colegio: { alunosPrimeiroAno: 128, formatura: true, mascotes: ["kit/mascotes/leoleão.PNG","kit/mascotes/leoa.PNG","kit/mascotes/carcara.PNG","kit/mascotes/lobomax.PNG"] },
  ia: ["Claude", "ChatGPT", "Gemini", "DeepSeek"],
  tecnologia: [
    { nome: "Jarvis", desc: "Inteligência empresarial desenvolvida internamente: financeiro, marketing, RH, comercial" },
    { nome: "CPPEM Desk", desc: null },
    { nome: "Hub de Receita", desc: null },
    { nome: "CPPEM Messenger", desc: null },
    { nome: "Sistema de Ponto", desc: null },
    { nome: "Plataforma CPPEM", desc: null },
    { nome: "RH", desc: null },
    { nome: "Facilitadores", desc: null },
    { nome: "Rebranding CPPEM e Colégio", desc: null },
    { nome: "Novas páginas", desc: null },
    { nome: "BTG Pactual", desc: null },
    { nome: "Rastreio de Leads", desc: null },
    { nome: "Gerencial Escolar", desc: null },
    { nome: "36 bots na rotina", desc: null }, // automações ativas no n8n em 16/12/2026 (39 ativas − 3 de teste/sub-fluxo)
    { nome: "Notion (Intranet)", desc: null },
    { nome: "Slack", desc: "Comunicação eficaz e profissional" }
  ]
};
