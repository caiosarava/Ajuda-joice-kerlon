/* =========================================================
   CONFIGURAÇÕES DA CAMPANHA — edite só este arquivo
   ========================================================= */
window.CAMPANHA = {
  casal: "Joice e Kerlon",

  pix: {
    tipo: "CPF",
    chave: "52628210819",
    titular: "Kerlon Rodrigo",
    banco: "PagBank",
    cidade: "Sao Carlos"
  },

  // WhatsApp da organização, com DDI+DDD, só números. Ex: "5541999998888"
  whatsapp: "5516988341209",
  contatoNome: "Maricelia Santos Silva",

  // Endereços para quem quiser comprar e mandar entregar direto.
  // "contato" aparece como telefone para combinar entrega/retirada. "cep" pode ficar vazio.
  entrega: [
    {
      local: "Casa da Maricelia (mãe da Joice)",
      destinatario: "Joice Silva Jordão",
      rua: "Avenida Papa Paulo VI, 1051",
      bairro: "Cruzeiro do Sul",
      cidade: "São Carlos/SP",
      cep: "13572-140",
      contato: "Maricelia",
      telefone: "16988341209"
    },
    {
      local: "Casa da Geisa (irmã da Joice)",
      destinatario: "Joice Silva Jordão",
      rua: "Rua Bernardino Fernandes Nunes, 1387",
      bairro: "Cidade Jardim",
      cidade: "São Carlos/SP",
      cep: "",
      contato: "Geisa",
      telefone: "16993583391"
    }
  ],

  // Outros contatos para combinar a retirada de doações (sem endereço próprio)
  retirada: [
    { nome: "Lindamira (avó do Kerlon)", telefone: "16992159673" }
  ],

  // Meta em dinheiro. O valor arrecadado é atualizado na aba "Config" da planilha.
  meta: 100000,

  // URL do Web App do Google Apps Script (veja o README).
  // Enquanto estiver vazia, o site mostra dados de exemplo e não salva nada.
  apiUrl: "https://script.google.com/macros/s/AKfycbyq0eE1z6DKi0wwOjy2XQPEF85cX3_wBbgnyrX9S4kXrrFNJoSHkA-b093BgJxCnY7F/exec"
};
