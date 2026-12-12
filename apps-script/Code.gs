/**
 * Campanha Joice e Kerlon — API da planilha
 *
 * Cole este código em: Planilha > Extensões > Apps Script
 * Depois: Implantar > Nova implantação > App da Web
 *   - Executar como: Eu
 *   - Quem pode acessar: Qualquer pessoa
 * Copie a URL gerada e cole em config.js (apiUrl).
 *
 * Abas esperadas (os nomes das colunas importam, a ordem não):
 *   Itens:   ID | Categoria | Item | Quantidade | Observação
 *   Doações: Data | ID do item | Item | Quantidade | Nome | WhatsApp | E-mail | Condição | Status
 *   Config:  Campo | Valor   (linhas "Meta" e "Arrecadado via Pix")
 *
 * Status de uma doação: "Reservado" (padrão), "Recebido" ou "Cancelado".
 * Doações canceladas voltam o item para a lista de faltantes.
 */

const ABA_ITENS = 'Itens';
const ABA_DOACOES = 'Doações';
const ABA_CONFIG = 'Config';

function doGet() {
  try {
    return json(montarDados());
  } catch (e) {
    return json({ erro: String(e.message || e) });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const d = JSON.parse(e.postData.contents || '{}');
    if (d.site) return json({ ok: true });                  // armadilha anti-robô

    const nome = limpar(d.nome, 100);
    const whatsapp = limpar(d.whatsapp, 20);
    const email = limpar(d.email, 120);
    const condicao = d.condicao === 'Usado' ? 'Usado' : 'Novo';
    const qtd = Math.max(1, Math.floor(Number(d.quantidade) || 1));

    if (!nome) return json({ ok: false, erro: 'Informe seu nome.' });
    if (whatsapp.replace(/\D/g, '').length < 10) return json({ ok: false, erro: 'Informe um WhatsApp válido.' });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ ok: false, erro: 'Informe um e-mail válido.' });

    lock.waitLock(20000);
    const item = lerItens().find(i => String(i.id) === String(d.id));
    if (!item) return json({ ok: false, erro: 'Item não encontrado. Atualize a página.' });
    const faltam = item.quantidade - item.doados;
    if (faltam <= 0) return json({ ok: false, erro: 'Este item acabou de ser doado por outra pessoa. Atualize a página.' });
    if (qtd > faltam) return json({ ok: false, erro: 'Só faltam ' + faltam + ' unidade(s) deste item.' });

    const aba = planilha().getSheetByName(ABA_DOACOES);
    const cab = cabecalho(aba);
    const linha = new Array(cab.length).fill('');
    const idValor = /^\d+$/.test(item.id) ? Number(item.id) : item.id;
    const por = { 'Data': new Date(), 'ID do item': idValor, 'Item': item.item, 'Quantidade': qtd,
      'Nome': nome, 'WhatsApp': whatsapp, 'E-mail': email, 'Condição': condicao, 'Status': 'Reservado' };
    cab.forEach((h, i) => { if (h in por) linha[i] = por[h]; });
    aba.appendRow(linha);
    SpreadsheetApp.flush();
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, erro: 'Erro ao salvar. Tente novamente.' });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

function montarDados() {
  const cfg = lerConfig();
  return {
    meta: Number(cfg['Meta']) || 0,
    arrecadado: Number(cfg['Arrecadado via Pix']) || 0,
    itens: lerItens().map(i => ({ id: i.id, categoria: i.categoria, item: i.item,
      quantidade: i.quantidade, doados: i.doados, obs: i.obs }))
  };
}

function lerItens() {
  const ss = planilha();
  const linhas = tabela(ss.getSheetByName(ABA_ITENS));
  const doacoes = tabela(ss.getSheetByName(ABA_DOACOES));

  const doados = {};
  doacoes.forEach(r => {
    if (String(r['Status']).trim().toLowerCase() === 'cancelado') return;
    const id = String(r['ID do item']);
    doados[id] = (doados[id] || 0) + (Number(r['Quantidade']) || 0);
  });

  return linhas
    .filter(r => r['ID'] !== '' && r['Item'] !== '')
    .map(r => ({
      id: String(r['ID']),
      categoria: String(r['Categoria'] || 'Outros'),
      item: String(r['Item']),
      quantidade: Math.max(1, Number(r['Quantidade']) || 1),
      obs: String(r['Observação'] || ''),
      doados: doados[String(r['ID'])] || 0
    }));
}

function lerConfig() {
  const out = {};
  const aba = planilha().getSheetByName(ABA_CONFIG);
  if (!aba) return out;
  aba.getDataRange().getValues().forEach(r => { if (r[0]) out[String(r[0]).trim()] = r[1]; });
  return out;
}

/* ---------- utilitários ---------- */
function planilha() { return SpreadsheetApp.getActiveSpreadsheet(); }

function cabecalho(aba) {
  return aba.getRange(1, 1, 1, aba.getLastColumn()).getValues()[0].map(h => String(h).trim());
}

function tabela(aba) {
  if (!aba || aba.getLastRow() < 2) return [];
  const v = aba.getDataRange().getValues();
  const cab = v.shift().map(h => String(h).trim());
  return v.map(r => { const o = {}; cab.forEach((h, i) => o[h] = r[i]); return o; });
}

// Remove espaços extras e impede que o texto vire fórmula na planilha
function limpar(s, max) {
  let t = String(s || '').replace(/\s+/g, ' ').trim().slice(0, max);
  if (/^[=+\-@]/.test(t)) t = "'" + t;
  return t;
}

function json(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
