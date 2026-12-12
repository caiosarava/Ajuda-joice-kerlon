# Campanha Joice e Kerlon

Site estático (HTML + CSS + JS, sem build) para a campanha de doações. Os dados ficam numa planilha do Google.

- `index.html`: página inicial com o Pix em destaque, o QR Code e a meta de R$ 100 mil.
- `itens.html`: lista de itens, com as abas "Ainda faltam" e "Já doados" e a caixa "Quero doar".
- `config.js`: **o único arquivo que você precisa editar** (chave Pix, titular, banco, cidade, WhatsApp e URL da planilha).
- `apps-script/Code.gs`: código que liga o site à planilha.

## 1. Planilha

A planilha **Campanha Joice e Kerlon - Doações** foi criada no seu Google Drive com 3 abas:

| Aba | Para que serve |
|---|---|
| **Itens** | A lista de itens. Edite à vontade: ID (número único), Categoria, Item, Quantidade e Observação. As colunas Reservados e Faltam são calculadas. |
| **Doações** | Cada envio do site vira uma linha aqui, com status "Reservado". Mude para **Recebido** quando o item chegar, ou para **Cancelado** se a pessoa desistir (o item volta para a lista). |
| **Config** | Meta e **Arrecadado via Pix**. Atualize esse valor à mão para a barra de progresso andar. |

Para um item novo, preencha uma linha nova na aba Itens com um ID que ainda não foi usado. Não reaproveite o ID de um item apagado.

## 2. Conectar o site à planilha (uma vez só)

1. Abra a planilha e vá em **Extensões > Apps Script**.
2. Apague o conteúdo do arquivo `Código.gs` e cole todo o conteúdo de `apps-script/Code.gs`. Salve.
3. Clique em **Implantar > Nova implantação**. Na engrenagem, escolha **App da Web**.
   - Executar como: **Eu**
   - Quem pode acessar: **Qualquer pessoa**
4. Clique em **Implantar** e autorize o acesso. Se aparecer "o Google não verificou este app", clique em *Avançado > Acessar (não seguro)*: é o seu próprio script.
5. Copie a **URL do app da Web** (termina em `/exec`) e cole em `config.js`, no campo `apiUrl`.

Se você alterar o código do script depois, use **Implantar > Gerenciar implantações > Editar > Nova versão**. Assim a URL continua a mesma.

## 3. Publicar na Vercel

1. Em [vercel.com](https://vercel.com), clique em **Add New > Project** e importe este repositório do GitHub.
2. Framework Preset: **Other**. Não há comando de build nem pasta de saída.
3. Clique em **Deploy**. A cada push no GitHub, a Vercel publica a nova versão sozinha.

## Dados que faltam em `config.js`

- `pix.chave`: CPF, só números
- `pix.titular`, `pix.banco` e `pix.cidade` (a cidade é usada no QR Code)
- `whatsapp`: número da organização, por exemplo `5541999998888`
- `apiUrl`: URL do passo 2

Enquanto `apiUrl` estiver vazio, a lista mostra itens de exemplo e nada é salvo.

## Fotos dos itens

As fotos da lista são ilustrativas, tiradas do Wikimedia Commons (`assets/img/itens/`). O site escolhe a foto pelo nome do item, por exemplo "Toalha de banho" usa `toalha-banho.jpg`; as regras ficam em `assets/fotos.js`. Um item novo cujo nome não combine com nenhuma foto aparece com um ícone da categoria. Os créditos das fotos aparecem no fim da página de itens.
