// Arquivo de dados do simulador. Para atualizar o site, basta trocar este arquivo.
// Valores das empresas em R$ milhões.
window.DADOS={
  data:'23/12/2026',
  nota:'CDI e Selic de 23/12/2026; IPCA projetado para 2027 no Focus de 21/12/2026; poupança de 23/12/2026; Tesouro de 23/12/2026.',
  cdi:13.65, selic:13.65, ipca:5.38, poup:0.6694,
  tesouro:{'Tesouro Prefixado 2029':13.39,'Tesouro IPCA+ 2032':7.37},
  // valor = quantos reais custa 1 unidade; base = valor no fim do ano anterior
  baseEm:'31/12/2025',
  moedas:[
    {nome:'Dólar', codigo:'USD', valor:5.6779, em:'24/12/2026', base:5.5024},
    {nome:'Euro', codigo:'EUR', valor:6.0765, em:'24/12/2026', base:6.4692},
    {nome:'Franco suíço', codigo:'CHF', valor:6.5747, em:'24/12/2026', base:6.9457},
    {nome:'Libra esterlina', codigo:'GBP', valor:null, em:'', base:7.4112},
    {nome:'Bitcoin', codigo:'BTC', valor:274104, em:'24/12/2026', base:482257.02}
  ],
  // r = % do CDI; c = dias até poder resgatar; min = aplicação mínima em R$; em = mês em que a taxa foi vista
  bancos:[
    {banco:'Sofisa Direto', t:'cdb', nome:'CDB resgate diário', r:105, c:0, min:1, em:'dez/2026'},
    {banco:'Daycoval', t:'cdb', nome:'CDB resgate diário', r:104, c:0, min:null, em:'dez/2026'},
    {banco:'PagBank', t:'cdb', nome:'CDB resgate diário', r:103, c:0, min:null, em:'dez/2026'},
    {banco:'Bradesco', t:'cdb', nome:'CDB resgate diário', r:100, c:0, min:100, em:'out/2026'},
    {banco:'Bradesco', t:'lci', nome:'LCI de 1 ano', r:92, c:365, min:50000, em:'set/2026'},
    {banco:'Itaú', t:'cdb', nome:'CDB resgate diário', r:100, c:0, min:1, em:'out/2026'},
    {banco:'Itaú', t:'lci', nome:'LCI de 6 meses', r:90, c:183, min:null, em:'set/2026'},
    {banco:'Santander', t:'cdb', nome:'CDB resgate diário', r:100, c:0, min:1, em:'out/2026'},
    {banco:'Caixa', t:'cdb', nome:'CDB resgate diário', r:100, c:0, min:200, em:'out/2026'},
    {banco:'Banco do Brasil', t:'cdb', nome:'CDB resgate diário', r:97, c:0, min:500, em:'out/2026'},
    {banco:'Inter', t:'cdb', nome:'CDB resgate diário', r:100, c:0, min:1, em:'dez/2026'},
    {banco:'Inter', t:'lci', nome:'LCI de 6 meses ou mais', r:93, c:183, min:null, em:'ago/2026'},
    {banco:'Nubank', t:'cdb', nome:'Caixinha (RDB) resgate diário', r:100, c:0, min:1, em:'dez/2026'}
  ],
  // basileia em %; reclama = reclamações procedentes por milhão de clientes (quanto maior, pior)
  perfilBancos:{
    'Sofisa Direto':{basileia:16.50, reclama:null},
    'Daycoval':{basileia:null, reclama:null},
    'PagBank':{basileia:null, reclama:28.52},
    'Bradesco':{basileia:15.56, reclama:57.23},
    'Itaú':{basileia:15.35, reclama:43.20},
    'Santander':{basileia:15.34, reclama:29.75},
    'Caixa':{basileia:15.45, reclama:17.15},
    'Banco do Brasil':{basileia:13.91, reclama:29.94},
    'Inter':{basileia:14.40, reclama:18.45},
    'Nubank':{basileia:15.51, reclama:10.68}
  },
  notaBancos:'Solidez: Índice de Basileia do sistema IF.data do Banco Central, provavelmente de junho de 2026, visto em reportagem do Terra; o mínimo é 10,5%. Reclamações: ranking do Banco Central do 3º trimestre de 2026, que cobre as 15 maiores instituições; Sofisa e Daycoval não estão nele.',
  empresas:[{
    id:'weg', nome:'WEG', codigo:'WEGE3',
    negocio:'Motores e equipamentos elétricos. 62,5% da receita vem do exterior.',
    preco:47.09, precoEm:'2026-12-23T18:00', mercado:197582,
    receitaCresce:5.7, lucroCresce:0.9, periodo:'3º trimestre de 2026 contra o de 2025',
    lucro12:6268, lucroPeriodo:4680, caixaPeriodo:3873, periodoCaixa:'janeiro a setembro de 2026',
    dividaLiquida:-2600, ebitda12:8953,
    provisao:318.6, disputas:1250.9, parcelado:null, fiscalAntes:1403.4, fiscalData:'30/06/2026', antesData:'31/12/2025',
    fonte:'Balanço de 30/06/2026 (nota 17), resultado do 3º trimestre de 2026 e preço de 23/12/2026. Lucro de 12 meses, dívida líquida e EBITDA de 12 meses são aproximados.'
  }]
};
