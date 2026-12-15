(function () {
  const { carregarDados, enviarDoacao, esc, toast } = App;
  let itens = [];
  let aba = "faltam";
  let atual = null;

  const lista = document.getElementById("lista");
  const modal = document.getElementById("modal");
  const form = document.getElementById("form");

  function faltam(i) { return Math.max(0, i.quantidade - i.doados); }

  function agrupar(arr) {
    const g = new Map();
    arr.forEach(i => {
      const c = i.categoria || "Outros";
      if (!g.has(c)) g.set(c, []);
      g.get(c).push(i);
    });
    return g;
  }

  function imagem(i) {
    const src = Fotos.fotoDoItem(i.item);
    return src
      ? `<div class="thumb"><img src="${src}" alt="" loading="lazy" width="400" height="300"></div>`
      : `<div class="thumb emoji" aria-hidden="true">${Fotos.emojiDaCategoria(i.categoria, i.item)}</div>`;
  }

  function cartao(i) {
    const f = faltam(i);
    const pct = i.quantidade ? Math.round(i.doados / i.quantidade * 100) : 0;
    const obs = i.obs ? `<p class="obs">${esc(i.obs)}</p>` : "";
    if (aba === "faltam") {
      const qtd = i.quantidade > 1
        ? `<div class="qty">Faltam <strong>${f}</strong> de ${i.quantidade}</div><div class="mini-bar"><div style="width:${pct}%"></div></div>`
        : "";
      return `<div class="item">${imagem(i)}<h3>${esc(i.item)}</h3>${obs}${qtd}
        <button class="btn small" data-id="${esc(i.id)}">Quero doar</button></div>`;
    }
    const completo = f === 0;
    return `<div class="item ${completo ? "done" : ""}">${imagem(i)}
      <span class="badge">${completo ? "✓ Doado" : `${i.doados} de ${i.quantidade} doados`}</span>
      <h3>${esc(i.item)}</h3>${obs}</div>`;
  }

  function render() {
    const faltando = itens.filter(i => faltam(i) > 0);
    const doados = itens.filter(i => i.doados > 0);
    document.getElementById("c-faltam").textContent = faltando.length;
    document.getElementById("c-doados").textContent = doados.length;

    const arr = aba === "faltam" ? faltando : doados;
    if (!arr.length) {
      lista.innerHTML = `<div class="empty">${aba === "faltam"
        ? "Todos os itens da lista já foram doados! 🎉 Você ainda pode ajudar pelo Pix."
        : "Nenhum item doado ainda. Seja a primeira pessoa a ajudar!"}</div>`;
      return;
    }
    const grupos = agrupar(arr);
    const ancora = cat => "cat-" + Fotos.slug(cat);
    let html = `<nav class="cat-nav" aria-label="Categorias">${[...grupos.keys()].map(cat =>
      `<a href="#${ancora(cat)}">${esc(cat)} <span>${grupos.get(cat).length}</span></a>`).join("")}</nav>`;
    grupos.forEach((grupo, cat) => {
      html += `<h2 class="cat" id="${ancora(cat)}">${esc(cat)}</h2><div class="items">${grupo.map(cartao).join("")}</div>`;
    });
    lista.innerHTML = html;
  }

  async function carregar() {
    try {
      const d = await carregarDados();
      itens = (d.itens || []).map(i => ({ ...i, quantidade: Number(i.quantidade) || 1, doados: Number(i.doados) || 0 }));
      document.getElementById("aviso").innerHTML = d.demo
        ? '<div class="notice demo">Modo de demonstração: a planilha ainda não foi conectada, então os itens abaixo são exemplos e nada é salvo.</div>'
        : "";
      render();
    } catch (e) {
      lista.innerHTML = `<div class="empty">Não foi possível carregar a lista agora. Tente atualizar a página em instantes.</div>`;
    }
  }

  // Abas
  document.querySelectorAll(".tab").forEach(t => t.addEventListener("click", () => {
    aba = t.dataset.aba;
    document.querySelectorAll(".tab").forEach(x => x.setAttribute("aria-selected", x === t));
    render();
  }));

  // Abrir caixa
  lista.addEventListener("click", e => {
    const b = e.target.closest("button[data-id]");
    if (!b) return;
    atual = itens.find(i => String(i.id) === b.dataset.id);
    if (!atual) return;
    form.reset();
    document.getElementById("form-corpo").hidden = false;
    document.getElementById("form-ok").hidden = true;
    document.getElementById("f-erro").hidden = true;
    document.getElementById("m-item").textContent = atual.item;
    const f = faltam(atual);
    const sel = document.getElementById("f-qtd");
    sel.innerHTML = Array.from({ length: f }, (_, k) => `<option>${k + 1}</option>`).join("");
    document.getElementById("campo-qtd").hidden = f <= 1;
    modal.showModal();
    document.getElementById("f-nome").focus();
  });

  document.getElementById("btn-cancelar").onclick = () => modal.close();
  document.getElementById("btn-fechar").onclick = () => modal.close();

  function erro(msg) {
    const el = document.getElementById("f-erro");
    el.textContent = msg; el.hidden = false;
  }

  form.addEventListener("submit", async e => {
    e.preventDefault();
    const fd = new FormData(form);
    const dados = {
      acao: "doar",
      id: atual.id,
      quantidade: Number(fd.get("quantidade") || 1),
      nome: String(fd.get("nome") || "").trim(),
      whatsapp: String(fd.get("whatsapp") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      condicao: fd.get("condicao") || "",
      site: fd.get("site") || ""
    };
    if (!dados.nome) return erro("Informe seu nome.");
    if (dados.whatsapp.replace(/\D/g, "").length < 10) return erro("Informe um WhatsApp válido, com DDD.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.email)) return erro("Informe um e-mail válido.");
    if (!dados.condicao) return erro("Diga se o item é novo ou usado.");

    const btn = document.getElementById("btn-enviar");
    btn.disabled = true; btn.textContent = "Enviando…";
    try {
      await enviarDoacao(dados);
      atual.doados += dados.quantidade;   // atualiza na hora
      render();
      document.getElementById("form-corpo").hidden = true;
      document.getElementById("form-ok").hidden = false;
      carregar();                         // confirma com a planilha
    } catch (err) {
      erro(err.message || "Não foi possível salvar. Tente novamente.");
    } finally {
      btn.disabled = false; btn.textContent = "Confirmar doação";
    }
  });

  App.montarEndereco(document.getElementById("endereco"));

  // Créditos das fotos
  document.getElementById("creditos").innerHTML = Fotos.CREDITOS.map(c =>
    `<li><a href="${esc(c.link)}" target="_blank" rel="noopener">${esc(c.titulo)}</a> · ${esc(c.autor || "autor desconhecido")} · ${esc(c.licenca)}</li>`).join("");

  carregar();
})();
