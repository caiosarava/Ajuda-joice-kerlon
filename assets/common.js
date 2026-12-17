/* Funções compartilhadas: dados da planilha, Pix, formatação */
(function () {
  const C = window.CAMPANHA;

  // Dados de exemplo usados enquanto a planilha não está conectada (apiUrl vazio)
  const DEMO = {
    meta: C.meta,
    arrecadado: 0,
    itens: [
      { id: 1, categoria: "Móveis", item: "Cama de casal com colchão", quantidade: 1, doados: 0, obs: "" },
      { id: 2, categoria: "Móveis", item: "Sofá", quantidade: 1, doados: 1, obs: "2 ou 3 lugares" },
      { id: 3, categoria: "Cozinha", item: "Jogo de panelas", quantidade: 1, doados: 0, obs: "" },
      { id: 4, categoria: "Cozinha", item: "Pratos", quantidade: 8, doados: 3, obs: "" },
      { id: 5, categoria: "Cama e banho", item: "Jogo de lençol casal", quantidade: 3, doados: 0, obs: "" },
      { id: 6, categoria: "Cama e banho", item: "Toalha de banho", quantidade: 6, doados: 6, obs: "" }
    ]
  };

  async function carregarDados() {
    if (!C.apiUrl) return { ...DEMO, demo: true };
    const r = await fetch(C.apiUrl + "?acao=dados&t=" + Date.now());
    if (!r.ok) throw new Error("Falha ao carregar (" + r.status + ")");
    const d = await r.json();
    if (d.erro) throw new Error(d.erro);
    return d;
  }

  async function enviarDoacao(dados) {
    if (!C.apiUrl) {
      await new Promise(r => setTimeout(r, 600));
      return { ok: true, demo: true };
    }
    // text/plain evita a verificação CORS (preflight) que o Apps Script não suporta
    const r = await fetch(C.apiUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(dados)
    });
    const d = await r.json();
    if (!d.ok) throw new Error(d.erro || "Não foi possível salvar.");
    return d;
  }

  /* ---------- Pix "copia e cola" (BR Code estático) ---------- */
  function semAcento(s) {
    return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9 ]/g, "").toUpperCase().trim();
  }
  function campo(id, valor) {
    return id + String(valor.length).padStart(2, "0") + valor;
  }
  function crc16(str) {
    let crc = 0xFFFF;
    for (let i = 0; i < str.length; i++) {
      crc ^= str.charCodeAt(i) << 8;
      for (let j = 0; j < 8; j++) crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) & 0xFFFF : (crc << 1) & 0xFFFF;
    }
    return crc.toString(16).toUpperCase().padStart(4, "0");
  }
  function pixPayload() {
    const p = C.pix;
    const chave = String(p.chave || "").replace(/\D/g, "");
    if (!chave) return "";
    const nome = semAcento(p.titular).slice(0, 25) || "DOACAO";
    const cidade = semAcento(p.cidade).slice(0, 15) || "BRASIL";
    let s = campo("00", "01")
      + campo("26", campo("00", "br.gov.bcb.pix") + campo("01", chave))
      + campo("52", "0000")
      + campo("53", "986")
      + campo("58", "BR")
      + campo("59", nome)
      + campo("60", cidade)
      + campo("62", campo("05", "***"))
      + "6304";
    return s + crc16(s);
  }

  function formatarCPF(c) {
    const d = String(c || "").replace(/\D/g, "");
    return d.length === 11 ? d.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4") : d;
  }

  function reais(v) {
    return Number(v || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
  }

  async function copiar(texto, msg) {
    try {
      await navigator.clipboard.writeText(texto);
    } catch (e) {
      const t = document.createElement("textarea");
      t.value = texto; document.body.appendChild(t); t.select();
      document.execCommand("copy"); t.remove();
    }
    toast(msg || "Copiado!");
  }

  function toast(msg) {
    let el = document.querySelector(".toast");
    if (!el) { el = document.createElement("div"); el.className = "toast"; document.body.appendChild(el); }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function linkWhats(texto, numero) {
    let n = String(numero || C.whatsapp || "").replace(/\D/g, "");
    if (!n) return "";
    if (n.length <= 11) n = "55" + n;
    return "https://wa.me/" + n + (texto ? "?text=" + encodeURIComponent(texto) : "");
  }

  function esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  /* ---------- Endereço de entrega ---------- */
  function listaEnderecos() {
    const e = C.entrega;
    return !e ? [] : Array.isArray(e) ? e : [e];
  }
  function fone(n) {
    return String(n || "").replace(/\D/g, "").replace(/^55(?=\d{10,11}$)/, "")
      .replace(/^(\d{2})(\d{4,5})(\d{4})$/, "($1) $2-$3");
  }
  function enderecoTexto(e) {
    return `${e.destinatario}\n${e.rua} – ${e.bairro}\n${e.cidade}` + (e.cep ? ` – CEP ${e.cep}` : "");
  }
  function montarEndereco(el) {
    const lista = listaEnderecos();
    if (!el || !lista.length) return;
    const varios = lista.length > 1;
    el.innerHTML = `
      <h2>Quer comprar e mandar entregar?</h2>
      <p class="sub">Se preferir comprar um item em uma loja ou pela internet, pode enviar direto para ${varios ? "um destes endereços" : "este endereço"}:</p>
      <div class="enderecos">
        ${lista.map((e, i) => `
          <div class="end-item">
            ${e.local ? `<p class="end-local">${esc(e.local)}</p>` : ""}
            <address>
              <strong>${esc(e.destinatario)}</strong><br>
              ${esc(e.rua)} – ${esc(e.bairro)}<br>
              ${esc(e.cidade)}${e.cep ? ` – CEP ${esc(e.cep)}` : ""}
            </address>
            ${e.telefone ? `<p class="end-contato">Entrega ou retirada: ${esc(e.contato || "")} – <a href="${linkWhats("", e.telefone)}" target="_blank" rel="noopener">${esc(fone(e.telefone))}</a></p>` : ""}
            <button class="btn secondary small" type="button" data-i="${i}">Copiar endereço</button>
          </div>`).join("")}
      </div>
      ${(C.retirada || []).length ? `<p class="end-contato">Também é possível combinar a retirada com ${C.retirada.map(r =>
        `${esc(r.nome)} – <a href="${linkWhats("", r.telefone)}" target="_blank" rel="noopener">${esc(fone(r.telefone))}</a>`).join(", ")}.</p>` : ""}
      <p class="sub">Antes de comprar, clique em “Quero doar” no item para reservá-lo e evitar doações repetidas.</p>`;
    el.querySelectorAll("button[data-i]").forEach(b => {
      b.onclick = () => copiar(enderecoTexto(lista[+b.dataset.i]), "Endereço copiado!");
    });
    el.hidden = false;
  }

  window.App = { C, montarEndereco, carregarDados, enviarDoacao, pixPayload, formatarCPF, reais, copiar, toast, linkWhats, esc };
})();
