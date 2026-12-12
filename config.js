/* =========================================================
   CONFIGURAÇÕES DA CAMPANHA — edite só este arquivo
   ========================================================= */
window.CAMPANHA = {
  casal: "Joice e Kerlon",

  pix: {
    tipo: "CPF",
    chave: "",          // só números, ex: "12345678900"  (PREENCHER)
    titular: "",        // nome completo do titular       (PREENCHER)
    banco: "",          // ex: "Nubank"                    (PREENCHER)
    cidade: ""          // cidade do titular, ex: "Curitiba" (usada no QR Code)
  },

  // WhatsApp da organização, com DDI+DDD, só números. Ex: "5541999998888"
  whatsapp: "",

  // Meta em dinheiro. O valor arrecadado é atualizado na aba "Config" da planilha.
  meta: 100000,

  // URL do Web App do Google Apps Script (veja o README).
  // Enquanto estiver vazia, o site mostra dados de exemplo e não salva nada.
  apiUrl: ""
};
