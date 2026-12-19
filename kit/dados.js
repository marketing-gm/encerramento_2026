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
    // +51.493,96 RECEBIDO PRESENCIALMENTE (usuário, 18/12/2026): entra no total e na Unicive (não passou pelo Conta Azul).
    total: 2927235.61, // Σ das 3 BUs pagas em 2026 (jan–15/dez), Unicive COM repasse (decisão do usuário 16/12) + 51.493,96 presencial (18/12). Antes: 2.875.741,65. CA "Total do período" = 2.836.146,38
    totalCalculado: 2882576.41, // Σ pago 2026 (jan–15/dez), todas as categorias, inclui repasse Unicive 486.190,55; sem repasse = 2.396.385,86
    totalAnterior: 1383319.01,  // Σ pago 2025 (jan–dez), mesma regra; inclui repasse Unicive 451.257,92; sem repasse = 932.061,09
    porBu: {
      cppem: 1456469.39,   // 2026, categorias da BU CPPEM
      colegio: 755114.77,  // 2026, BU Colégio: 732.607,10 com cliente + 22.507,67 parcelas sem cliente
      unicive: 715651.45   // 2026, BU Unicive COM repasse: 177.966,94 + repasse 486.190,55 (= 664.157,49 no CA) + 51.493,96 recebido presencialmente (usuário, 18/12); fora de BU 6.834,76 ("Sem BU")
    },
    // Faturamento por UF do cliente (mesma base: pago, competência, categoria com BU). semUf = repasse Unicive + parcelas sem cliente/sem endereço.
    // 2026 até 15/12; 2025 ano inteiro. Lido em 16/12/2026.
    porUf: { PE:2271831.17, PB:25678.12, AL:13977.87, BA:7630.54, SE:6185.89, PA:6038.30, RN:4810.82, MG:4619.14, CE:4334.95, GO:3277.05, SP:3165.67, RJ:1781.90, MA:1096.54, PR:1008.20, RR:645.51, AM:619.01, DF:594.90, MT:509.60, PI:439.22, SC:319.41, RS:309.28, AC:299.80, MS:123.62, ES:89.60, RO:79.71, TO:19.90 },
    semUf: 567749.89, // 516.255,93 do CA + 51.493,96 presencial (18/12, sem estado): Σ porUf + semUf continua = total
    porUfAnterior: { PE:873657.46, PB:7175.76, CE:6466.15, BA:6359.27, AL:5896.98, SE:4256.89, RN:3784.61, GO:2745.04, RS:2694.98, MS:2474.30, RJ:2459.61, MG:2308.50, SP:1572.19, PA:1423.42, SC:1121.73, MA:956.60, PI:854.58, MT:792.33, ES:287.00, RO:250.00, RR:212.00, PR:200.00, TO:82.84, AC:29.99 },
    semUfAnterior: 454727.92,
    // Faturamento 2026 por município de PE (mesma base da Geolocalização do Jarvis; id = código IBGE, casa com kit/geo GEO_PE).
    // Soma das cidades = R$ 2.272.664 (~R$ 800 acima de porUf.PE por pagamentos recentes): o total exibido usa porUf.PE.
    // Fernando de Noronha não tem polígono no mapa. Lido em 18/12/2026.
    peCidades: [
      { id:"2604106", nome:"Caruaru", receita:1507614, clientes:1162, receitaAnt:435665 },
      { id:"2601904", nome:"Bezerros", receita:56925, clientes:65, receitaAnt:30734 },
      { id:"2600807", nome:"Altinho", receita:55707, clientes:43, receitaAnt:24661 },
      { id:"2601706", nome:"Belo Jardim", receita:41556, clientes:56, receitaAnt:13955 },
      { id:"2611606", nome:"Recife", receita:39497, clientes:148, receitaAnt:22032 },
      { id:"2610202", nome:"Panelas", receita:35444, clientes:20, receitaAnt:10265 },
      { id:"2613107", nome:"São Caitano", receita:32104, clientes:35, receitaAnt:28851 },
      { id:"2615409", nome:"Toritama", receita:28605, clientes:29, receitaAnt:12525 },
      { id:"2607901", nome:"Jaboatão dos Guararapes", receita:27084, clientes:118, receitaAnt:8892 },
      { id:"2603504", nome:"Camocim de São Félix", receita:26747, clientes:27, receitaAnt:3017 },
      { id:"2606408", nome:"Gravatá", receita:24118, clientes:47, receitaAnt:15546 },
      { id:"2600302", nome:"Agrestina", receita:21346, clientes:14, receitaAnt:7517 },
      { id:"2613305", nome:"São Joaquim do Monte", receita:19342, clientes:18, receitaAnt:3179 },
      { id:"2602308", nome:"Bonito", receita:17177, clientes:22, receitaAnt:23385 },
      { id:"2604205", nome:"Catende", receita:15475, clientes:11, receitaAnt:1987 },
      { id:"2612000", nome:"Sairé", receita:15445, clientes:11, receitaAnt:16710 },
      { id:"2616209", nome:"Vertentes", receita:14593, clientes:14, receitaAnt:3110 },
      { id:"2613008", nome:"São Bento do Una", receita:13677, clientes:19, receitaAnt:2830 },
      { id:"2606002", nome:"Garanhuns", receita:13123, clientes:30, receitaAnt:5270 },
      { id:"2605004", nome:"Cupira", receita:12634, clientes:17, receitaAnt:9938 },
      { id:"2610707", nome:"Paulista", receita:12218, clientes:55, receitaAnt:7767 },
      { id:"2615003", nome:"Taquaritinga do Norte", receita:11173, clientes:4, receitaAnt:5652 },
      { id:"2609600", nome:"Olinda", receita:10363, clientes:46, receitaAnt:5355 },
      { id:"2602902", nome:"Cabo de Santo Agostinho", receita:10343, clientes:25, receitaAnt:8955 },
      { id:"2605806", nome:"Frei Miguelinho", receita:9560, clientes:9, receitaAnt:9832 },
      { id:"2601201", nome:"Arcoverde", receita:8290, clientes:19, receitaAnt:8193 },
      { id:"2612406", nome:"Sanharó", receita:6872, clientes:13, receitaAnt:5658 },
      { id:"2611705", nome:"Riacho das Almas", receita:6754, clientes:9, receitaAnt:5365 },
      { id:"2611101", nome:"Petrolina", receita:6738, clientes:34, receitaAnt:3518 },
      { id:"2612505", nome:"Santa Cruz do Capibaribe", receita:6730, clientes:16, receitaAnt:10947 },
      { id:"2604908", nome:"Cumaru", receita:6517, clientes:4, receitaAnt:1661 },
      { id:"2602605", nome:"Brejo da Madre de Deus", receita:6446, clientes:16, receitaAnt:6816 },
      { id:"2601300", nome:"Barra de Guabiraba", receita:6205, clientes:8, receitaAnt:586 },
      { id:"2613701", nome:"São Lourenço da Mata", receita:6001, clientes:23, receitaAnt:2606 },
      { id:"2603454", nome:"Camaragibe", receita:5957, clientes:22, receitaAnt:1804 },
      { id:"2603108", nome:"Cachoeirinha", receita:4372, clientes:10, receitaAnt:10187 },
      { id:"2609204", nome:"Maraial", receita:4244, clientes:3, receitaAnt:3576 },
      { id:"2605103", nome:"Custódia", receita:4240, clientes:3, receitaAnt:175 },
      { id:"2608909", nome:"Limoeiro", receita:4223, clientes:9, receitaAnt:410 },
      { id:"2605400", nome:"Feira Nova", receita:4212, clientes:6, receitaAnt:125 },
      { id:"2614600", nome:"Tabira", receita:4179, clientes:7, receitaAnt:3653 },
      { id:"2604007", nome:"Carpina", receita:4034, clientes:13, receitaAnt:2600 },
      { id:"2610905", nome:"Pesqueira", receita:3895, clientes:18, receitaAnt:5892 },
      { id:"2606804", nome:"Igarassu", receita:3859, clientes:15, receitaAnt:1775 },
      { id:"2608305", nome:"Jupi", receita:3855, clientes:2, receitaAnt:0 },
      { id:"2600401", nome:"Água Preta", receita:3766, clientes:5, receitaAnt:1550 },
      { id:"2606200", nome:"Goiana", receita:3614, clientes:5, receitaAnt:0 },
      { id:"2616407", nome:"Vitória de Santo Antão", receita:3272, clientes:16, receitaAnt:3971 },
      { id:"2611507", nome:"Quipapá", receita:2983, clientes:3, receitaAnt:3425 },
      { id:"2607208", nome:"Ipojuca", receita:2921, clientes:8, receitaAnt:718 },
      { id:"2608800", nome:"Lajedo", receita:2790, clientes:6, receitaAnt:1593 },
      { id:"2614501", nome:"Surubim", receita:2750, clientes:11, receitaAnt:3517 },
      { id:"2608701", nome:"Lagoa dos Gatos", receita:2741, clientes:5, receitaAnt:1544 },
      { id:"2610509", nome:"Passira", receita:2484, clientes:10, receitaAnt:1579 },
      { id:"2608602", nome:"Lagoa do Ouro", receita:2420, clientes:1, receitaAnt:2316 },
      { id:"2600500", nome:"Águas Belas", receita:2210, clientes:6, receitaAnt:0 },
      { id:"2612901", nome:"São Benedito do Sul", receita:2167, clientes:2, receitaAnt:3367 },
      { id:"2608404", nome:"Jurema", receita:2127, clientes:4, receitaAnt:359 },
      { id:"2601409", nome:"Barreiros", receita:2115, clientes:3, receitaAnt:197 },
      { id:"2600708", nome:"Aliança", receita:2014, clientes:5, receitaAnt:0 },
      { id:"2603306", nome:"Calçado", receita:1971, clientes:3, receitaAnt:710 },
      { id:"2606101", nome:"Glória do Goitá", receita:1849, clientes:4, receitaAnt:1031 },
      { id:"2613206", nome:"São João", receita:1714, clientes:5, receitaAnt:0 },
      { id:"2610004", nome:"Palmares", receita:1709, clientes:22, receitaAnt:954 },
      { id:"2600054", nome:"Abreu e Lima", receita:1689, clientes:12, receitaAnt:0 },
      { id:"2614857", nome:"Tamandaré", receita:1576, clientes:3, receitaAnt:857 },
      { id:"2600906", nome:"Amaraji", receita:1556, clientes:3, receitaAnt:0 },
      { id:"2605202", nome:"Escada", receita:1506, clientes:8, receitaAnt:3124 },
      { id:"2602506", nome:"Brejinho", receita:1448, clientes:2, receitaAnt:0 },
      { id:"2603207", nome:"Caetés", receita:1429, clientes:2, receitaAnt:2061 },
      { id:"2602100", nome:"Bom Conselho", receita:1384, clientes:7, receitaAnt:1097 },
      { id:"2610608", nome:"Paudalho", receita:1249, clientes:7, receitaAnt:961 },
      { id:"2607950", nome:"Jaqueira", receita:1232, clientes:2, receitaAnt:100 },
      { id:"2609907", nome:"Ouricuri", receita:1217, clientes:3, receitaAnt:2005 },
      { id:"2614709", nome:"Tacaimbó", receita:1177, clientes:3, receitaAnt:30 },
      { id:"2608503", nome:"Lagoa de Itaenga", receita:1091, clientes:1, receitaAnt:2209 },
      { id:"2600104", nome:"Afogados da Ingazeira", receita:1076, clientes:3, receitaAnt:0 },
      { id:"2613909", nome:"Serra Talhada", receita:1072, clientes:7, receitaAnt:66 },
      { id:"2611804", nome:"Ribeirão", receita:1062, clientes:7, receitaAnt:1725 },
      { id:"2611903", nome:"Rio Formoso", receita:1056, clientes:1, receitaAnt:307 },
      { id:"2606507", nome:"Iati", receita:1044, clientes:2, receitaAnt:0 },
      { id:"2604502", nome:"Chã Grande", receita:1000, clientes:6, receitaAnt:2911 },
      { id:"2609709", nome:"Orobó", receita:997, clientes:2, receitaAnt:150 },
      { id:"2615706", nome:"Triunfo", receita:964, clientes:1, receitaAnt:947 },
      { id:"2605459", nome:"Fernando de Noronha", receita:955, clientes:2, receitaAnt:536 },
      { id:"2607653", nome:"Itambé", receita:937, clientes:3, receitaAnt:163 },
      { id:"2615300", nome:"Timbaúba", receita:933, clientes:8, receitaAnt:528 },
      { id:"2604809", nome:"Cortês", receita:882, clientes:3, receitaAnt:1543 },
      { id:"2612471", nome:"Santa Cruz da Baixa Verde", receita:872, clientes:2, receitaAnt:199 },
      { id:"2612703", nome:"Santa Maria do Cambucá", receita:866, clientes:3, receitaAnt:4895 },
      { id:"2600609", nome:"Alagoinha", receita:801, clientes:1, receitaAnt:367 },
      { id:"2615102", nome:"Terezinha", receita:781, clientes:1, receitaAnt:0 },
      { id:"2612208", nome:"Salgueiro", receita:754, clientes:7, receitaAnt:100 },
      { id:"2616506", nome:"Xexéu", receita:745, clientes:3, receitaAnt:0 },
      { id:"2601102", nome:"Araripina", receita:726, clientes:3, receitaAnt:37 },
      { id:"2607000", nome:"Inajá", receita:676, clientes:1, receitaAnt:0 },
      { id:"2609402", nome:"Moreno", receita:659, clientes:8, receitaAnt:500 },
      { id:"2616308", nome:"Vicência", receita:650, clientes:1, receitaAnt:0 },
      { id:"2607752", nome:"Itapissuma", receita:611, clientes:1, receitaAnt:0 },
      { id:"2609501", nome:"Nazaré da Mata", receita:559, clientes:6, receitaAnt:415 },
      { id:"2603702", nome:"Canhotinho", receita:558, clientes:1, receitaAnt:0 },
      { id:"2611200", nome:"Poção", receita:502, clientes:5, receitaAnt:3829 },
      { id:"2608008", nome:"Jataúba", receita:470, clientes:3, receitaAnt:0 },
      { id:"2611309", nome:"Pombos", receita:461, clientes:5, receitaAnt:1335 },
      { id:"2613404", nome:"São José da Coroa Grande", receita:460, clientes:3, receitaAnt:1341 },
      { id:"2608107", nome:"João Alfredo", receita:432, clientes:3, receitaAnt:792 },
      { id:"2601607", nome:"Belém do São Francisco", receita:388, clientes:2, receitaAnt:0 },
      { id:"2602209", nome:"Bom Jardim", receita:380, clientes:2, receitaAnt:792 },
      { id:"2601052", nome:"Araçoiaba", receita:360, clientes:2, receitaAnt:342 },
      { id:"2605707", nome:"Floresta", receita:314, clientes:7, receitaAnt:0 },
      { id:"2604601", nome:"Condado", receita:301, clientes:2, receitaAnt:0 },
      { id:"2614105", nome:"Sertânia", receita:300, clientes:3, receitaAnt:500 },
      { id:"2613602", nome:"São José do Egito", receita:270, clientes:2, receitaAnt:176 },
      { id:"2616001", nome:"Venturosa", receita:222, clientes:1, receitaAnt:1106 },
      { id:"2606606", nome:"Ibimirim", receita:200, clientes:2, receitaAnt:216 },
      { id:"2605301", nome:"Exu", receita:200, clientes:1, receitaAnt:150 },
      { id:"2607307", nome:"Ipubi", receita:200, clientes:1, receitaAnt:0 },
      { id:"2615607", nome:"Trindade", receita:200, clientes:1, receitaAnt:0 },
      { id:"2600203", nome:"Afrânio", receita:198, clientes:2, receitaAnt:0 },
      { id:"2603009", nome:"Cabrobó", receita:180, clientes:2, receitaAnt:0 },
      { id:"2613800", nome:"São Vicente Férrer", receita:180, clientes:1, receitaAnt:20 },
      { id:"2602704", nome:"Buenos Aires", receita:160, clientes:2, receitaAnt:0 },
      { id:"2603801", nome:"Capoeiras", receita:156, clientes:1, receitaAnt:509 },
      { id:"2608206", nome:"Joaquim Nabuco", receita:150, clientes:1, receitaAnt:0 },
      { id:"2607802", nome:"Itaquitinga", receita:130, clientes:2, receitaAnt:1070 },
      { id:"2612604", nome:"Santa Maria da Boa Vista", receita:110, clientes:3, receitaAnt:0 },
      { id:"2605905", nome:"Gameleira", receita:100, clientes:1, receitaAnt:826 },
      { id:"2607505", nome:"Itaíba", receita:100, clientes:1, receitaAnt:1023 },
      { id:"2613503", nome:"São José do Belmonte", receita:100, clientes:1, receitaAnt:145 },
      { id:"2614303", nome:"Moreilândia", receita:98, clientes:1, receitaAnt:859 },
      { id:"2601003", nome:"Angelim", receita:80, clientes:2, receitaAnt:0 },
      { id:"2610806", nome:"Pedra", receita:70, clientes:2, receitaAnt:0 },
      { id:"2607406", nome:"Itacuruba", receita:70, clientes:1, receitaAnt:1467 },
      { id:"2601508", nome:"Belém de Maria", receita:55, clientes:2, receitaAnt:591 },
      { id:"2604155", nome:"Casinhas", receita:40, clientes:2, receitaAnt:0 },
      { id:"2607604", nome:"Ilha de Itamaracá", receita:30, clientes:2, receitaAnt:0 },
      { id:"2606705", nome:"Ibirajuba", receita:30, clientes:1, receitaAnt:4364 },
      { id:"2607109", nome:"Ingazeira", receita:30, clientes:1, receitaAnt:0 },
      { id:"2615508", nome:"Tracunhaém", receita:30, clientes:1, receitaAnt:0 },
      { id:"2605608", nome:"Flores", receita:10, clientes:1, receitaAnt:0 },
      { id:"2602803", nome:"Buíque", receita:0, clientes:0, receitaAnt:157 },
      { id:"2603900", nome:"Carnaíba", receita:0, clientes:0, receitaAnt:457 },
      { id:"2603926", nome:"Carnaubeira da Penha", receita:0, clientes:0, receitaAnt:40 },
      { id:"2604403", nome:"Chã de Alegria", receita:0, clientes:0, receitaAnt:325 },
      { id:"2605509", nome:"Ferreiros", receita:0, clientes:0, receitaAnt:1394 },
      { id:"2608453", nome:"Lagoa do Carro", receita:0, clientes:0, receitaAnt:732 },
      { id:"2609006", nome:"Macaparana", receita:0, clientes:0, receitaAnt:274 },
      { id:"2609303", nome:"Mirandiba", receita:0, clientes:0, receitaAnt:72 },
      { id:"2610400", nome:"Parnamirim", receita:0, clientes:0, receitaAnt:953 },
      { id:"2612109", nome:"Salgadinho", receita:0, clientes:0, receitaAnt:37 },
      { id:"2612455", nome:"Santa Cruz", receita:0, clientes:0, receitaAnt:150 },
      { id:"2614204", nome:"Sirinhaém", receita:0, clientes:0, receitaAnt:120 }
    ]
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
  // Atualizado 18/12: Meta Business Suite 01/01–18/12/2026, usuário — visualizações (e variação vs período anterior),
  // alcance e novos seguidores do Instagram. atual = última medição do Jarvis (mantido); inicio = atual − ganhoAno.
  // Soma das visualizações IG dos 4 perfis = 99.864.416 ("quase 100 milhões"; não arredondar para 100 mi).
  // Alcance por perfil NÃO é somável como alcance único; variações de alcance (CPPEM +116,4%, Everton −40,1%,
  // Colégio +66%, Unicive −15,5%) e o % de seguidores da Meta não são exibidos.
  // Facebook (só referência, não exibido): visualizações CPPEM 65.184 · Everton 1.896.233 · Colégio 3.238 · Unicive 2.534.
  // Everton também tem 1,7 mi de interações (−21,4%) — não exibido.
  /* seguidores atuais: perfil público do Instagram / Windsor.ai, 18/12/2026 (Unicive: última medição 12/12).
     inicio = atual − ganhoAno (ganhoAno não muda) */
  redes: [
    { perfil: "CPPEM Concursos", rede: "Instagram", inicio: 47800, atual: 99800, ganhoAno: 52000, alcanceAno: 11135797, visualizacoes: 48626003, varVisualizacoes: 250.8, fbVisualizacoes: 65184 },
    { perfil: "Everton Mota", rede: "Instagram", inicio: 69678, atual: 106378, ganhoAno: 36700, alcanceAno: 6100000, visualizacoes: 28985786, varVisualizacoes: 59.6, fbVisualizacoes: 1896233 },
    { perfil: "Colégio CPPEM", rede: "Instagram", inicio: 5500, atual: 20100, ganhoAno: 14600, alcanceAno: 1400000, visualizacoes: 15899052, varVisualizacoes: 102.8, fbVisualizacoes: 3238 },
    { perfil: "Unicive", rede: "Instagram", inicio: 5455, atual: 13755, ganhoAno: 8300, alcanceAno: 1200000, visualizacoes: 6353575, varVisualizacoes: 207.5, fbVisualizacoes: 2534 }
  ],
  /* Vídeo (passo seguinte aos cards do Instagram, no slide "Uma voz que chegou longe").
     Fica FORA de `redes` de propósito: o número grande do slide (99.864.416) é só Instagram.
     Cada rede vira um card: soma das visualizações dos perfis com número + uma linha por perfil.
     Perfil com visualizacoes null não aparece; rede sem nenhum perfil com número NÃO renderiza o card.
     YouTube: visualizações 2026 no YouTube Studio (usuário, 18/12/2026).
     TikTok: AINDA SEM NÚMERO. Para ligar, preencha `visualizacoes` (número inteiro de visualizações em 2026,
     ex.: 1250000) em cada perfil que tiver; pode apagar ou acrescentar perfis { perfil: "...", visualizacoes: N }.
     O nome do perfil define o logo (CPPEM / Colégio / Unicive / Everton Mota). */
  redesVideo: [
    { rede: "YouTube", perfis: [
      { perfil: "CPPEM Concursos", visualizacoes: 4400000 },
      { perfil: "Colégio CPPEM",   visualizacoes: 920000 }
    ] },
    { rede: "TikTok", perfis: [
      { perfil: "CPPEM Concursos", visualizacoes: null },
      { perfil: "Colégio CPPEM",   visualizacoes: null }
    ] }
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
    // "36 bots na rotina" saiu daqui em 18/12: as automações agora aparecem no slide "Um dia no piloto automático" (tech2026)
    { nome: "Notion (Intranet)", desc: null },
    { nome: "Slack", desc: "Comunicação eficaz e profissional" }
  ],
  /* Capítulo IV · avanço tecnológico. Fonte: levantamento de 18/12/2026 no servidor do Jarvis
     (rotinas agendadas/cron, logs do atendimento do CPPEM Desk) e no n8n (automações ativas).
     Horários em Brasília. Exceção: os tempos "antes" do slide do relógio são estimativas da diretoria (18/12/2026). */
  tech2026: {
    /* SLIDE "Um dia no piloto automático": antes × agora, a empresa toda.
       h = hora do dia (decimal) do ponto no relógio; hs = vários horários (um ponto por envio);
       antes = como era (estimativa da diretoria; null = sem número); antesDet = complemento;
       min = minutos por dia que entram no total "≈ por dia" (só onde a diretoria deu número);
       agora = texto da coluna "agora" (sem ele: "automático"). */
    piloto: [
      { h: 8,      quando: "08h",   nome: "Contas a pagar no WhatsApp", det: "vigia do financeiro", antes: "≈30 min", min: 30 },
      { h: 8,      quando: "08h",   nome: "Análise de anúncios com IA", det: "marketing", antes: "≈1h", min: 60 },
      { h: 8.083,  quando: "08h05", nome: "Vigia Evolution", det: "de olho nos números do WhatsApp", antes: null },
      { hs: [8, 10, 13, 15, 19, 21], quando: "08h–21h", nome: "Questão do dia no QG", det: "3 questões e gabaritos · 6 envios", antes: "≈15 min", antesDet: "por questão", min: 45 },
      { h: 18,     quando: "18h",   nome: "Conteúdo nos grupos de alunos", det: "CPPEM · Colégio · Unicive", antes: "não existia", antesDet: "seria ≈1h/dia", min: 60 },
      { h: 21.833, quando: "21h50", nome: "Controle de ligações", det: null, antes: "≈20 min", min: 20 },
      { h: 22,     quando: "22h",   nome: "Saldo do BTG", det: null, antes: "≈5 min", min: 5 }
    ],
    /* o dia todo (anel do relógio); de/ate = janela em horas, cada = intervalo em minutos.
       Sem número de "antes": a diretoria não conseguiu estimar o tempo do fechamento em planilhas */
    sempre: [
      { cada: 15, de: 0, ate: 24, quando: "a cada 15 min", nome: "Conta Azul sempre atualizado", det: null, antes: "planilhas", antesDet: "no fechamento do mês" }
    ],
    /* na hora: sem horário, dispara quando acontece (anel interno do relógio) */
    naHora: [
      { nome: "Venda automática para o vendedor", det: "pela etiqueta: aviso + Conta Azul + boas-vindas", antes: "≈2 min", antesDet: "por venda no CA", agora: "≈2h a menos", agoraDet: "em dia de pico (55 vendas)" },
      { nome: "Link de pagamento pelo chat", det: "Linkerido, no Slack", antes: "≈1min30", antesDet: "Guru → 2FA → Produtos → Ofertas → nova", agora: "1 frase", agoraDet: "no chat" },
      /* blogs: n8n "BLOG CPPEM" (yXUt9yCS884FUShB, a cada 20 min) e "BLOG COLEGIO" (REwX9eDL003CmSWf); "+30 min" = diretoria, 19/12/2026 */
      { nome: "Blogs do CPPEM e do Colégio", det: "notícias escritas e publicadas com IA", antes: "+30 min", antesDet: "por dia, à mão", min: 30 },
      /* funis (diretoria, 19/12/2026): sem tempo medido — antes eram planilhas de leads e disparo à mão */
      { nome: "Funil de upsell e cross-sell", det: "quem comprou recebe a próxima oferta certa", antes: "planilhas", antesDet: "de leads e disparo à mão" },
      { nome: "Funil de indicações", det: "indicação vira contato sem ninguém montar lista", antes: "planilhas", antesDet: "de leads e disparo à mão" }
    ],
    /* rodapé do slide: medidos em 18/12/2026 */
    metricas: [
      { v: 31,  t: "automações em 6 setores" }
    ],
    /* SLIDE "Tudo conversa com tudo": fontes que alimentam o Jarvis */
    integracoes: ["Conta Azul", "BTG Pactual", "Guru", "Meta Ads", "Instagram", "Google Ads", "Pixel X", "Central telefônica (ONVOX)", "Notion", "Slack", "WhatsApp"],
    paineis: ["Financeiro", "Marketing", "Comercial", "RH", "OKRs"],
    /* SLIDE "A IA no time" (as IAs usadas ficam em DADOS.ia) */
    /* desenvolvimento com IA (diretoria, 19/12/2026). Desk: 88 tickets resolvidos (IA + time) no banco do Desk, de 28/11 a 18/12/2026 */
    iaNoTime: [
      { icone: "Headset", destaque: "88", unidade: "casos resolvidos", nome: "CPPEM Desk", det: "em 3 semanas: a IA atende no WhatsApp e o time fecha" },
      { icone: "Layers", destaque: "100%", unidade: "feito com IA", nome: "Sistemas próprios", det: "Sistema de Ponto · Hub de Receita · Sistema de RH" },
      { icone: "Target", destaque: "CRM", unidade: "funil + follow-up", nome: "Claude no CRM", det: "organiza o funil e ajuda os vendedores nos follow-ups" },
      /* posts: Jarvis social_media_insights, 4 perfis do Instagram, 01/07–12/12/2026 (165 dias): 998 feed + 845 reels = 11,2/dia; stories 6.012 = 36/dia */
      { icone: "Camera", destaque: "≈11", unidade: "posts por dia", nome: "Posts no Instagram", det: "feed e reels nos 4 perfis, fora ≈36 stories por dia" },
      { icone: "BookOpen", destaque: "IA", unidade: "no pedagógico", nome: "Organização de Materiais", det: "organiza pastas de aulas e cronogramas e cria material de estudo" }
    ],
    /* SLIDE "2027": a lista da diretoria (18/12/2026), nesta ordem */
    proximos: ["Própria ferramenta de cobranças", "Checkout próprio", "Agentes de IA no atendimento", "CRM novo", "HUB de Marketing", "Mais praticidades pra vendedores"]
  },
  /* Capítulo V · Reconhecimento. Textos exatamente como enviados pela diretoria (18/12/2026).
     foto: caminho em kit/reconhecimento/ (null = monograma dourado com a inicial; para trocar, salve a foto lá e ponha o caminho)
     enquadramento: object-position da foto (x% y%), para centrar o rosto no recorte vertical. */
  reconhecidos: [   // ordem de entrada no palco, um por um
    { nome: "Victor Willyans", foto: "kit/reconhecimento/victor.webp", enquadramento: "47% 30%",
      valores: ["Fé inabalável"],
      texto: [
        "Victor é um exemplo da Fé inabalável.",
        "Luta pelas metas até o final e acredita no potencial que tem e onde a empresa pode chegar junto a ele.",
        "Ele inspira todos ao redor com seu carisma, energia e disposição para vender mais, gerando um senso de pertencimento maior da equipe.",
        "Reconhecemos que essas características são fundamentais para nossa cultura."
      ] },
    { nome: "Liliane Limeira", foto: "kit/reconhecimento/liliane.webp", enquadramento: "50% 24%",
      valores: ["Disciplina", "Proatividade"],
      texto: [
        "Liliane é um exemplo de Disciplina e Proatividade.",
        "Disciplina e Proatividade de executar sem esperar, agir apesar das dificuldades e fazer o que precisa ser feito, assumindo a responsabilidade a sua posição.",
        "Mesmo em tempos difíceis, permaneceu fazendo o seu melhor sem esperar reconhecimento.",
        "Reconhecemos que essas características são fundamentais para nossa cultura."
      ] },
    { nome: "Matheus Penedo", foto: "kit/reconhecimento/penedo.webp", enquadramento: "52% 30%",
      valores: ["Fé inabalável", "Proatividade"],
      texto: [   // ATENÇÃO: o 2º parágrafo fala de "Disciplina" e é igual ao do Mark — veio assim; revisar
        "Matheus é um exemplo da Fé Inabalável e Proatividade.",
        "Disciplina em executar melhorias sem perder o ritmo, sabendo que sempre é possível alcançar um nível maior e trazer mais tecnologia ainda pra empresa.",
        "A proatividade em agir imediatamente quando existe um objetivo ou problema a sua frente, fazendo a empresa se antecipar, atender demandas com mais velocidade e força.",
        "Reconhecemos que essas características são fundamentais para nossa cultura."
      ] },
    { nome: "Matheus Timóteo", foto: "kit/reconhecimento/timoteo.webp", enquadramento: "55% 30%",
      valores: ["Fé inabalável", "Proatividade"],
      texto: [
        "Timóteo é um exemplo da Fé inabalável e Proatividade.",
        "Fé inabalável em acreditar que existe uma luz no fim do túnel, mesmo nos tempos de baixa ou quando a pressão está muito grande, entende que permanecer lutando é o mínimo a se fazer.",
        "A proatividade em agir rápido quando é preciso, a sua energia é contagiante e o espírito de liderança se fortalece a cada dia mais conforme novos desafios e habilidades concebidas.",
        "Reconhecemos que essas características são fundamentais para nossa cultura."
      ] },
    { nome: "Mark", foto: "kit/reconhecimento/mark.webp", enquadramento: "49% 30%",
      valores: ["Disciplina", "Proatividade"],
      texto: [
        "Mark é um exemplo da Disciplina e Proatividade.",
        "Disciplina em executar melhorias sem perder o ritmo, sabendo que sempre é possível alcançar um nível maior e trazer mais tecnologia ainda pra empresa.",
        "A proatividade em agir imediatamente quando existe um objetivo ou problema a sua frente, fazendo a empresa se antecipar, atender demandas com mais velocidade e força.",
        "Reconhecemos que essas características são fundamentais para nossa cultura."
      ] }
  ]
};
