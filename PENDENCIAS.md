# Pendências — confirmar com o Johnny

Site: `index.html` + `data/produtos.json`. Para editar um produto, mexa só no JSON
(`"disponivel": false` esconde o item sem apagar; `"destaque": true` põe em "Os mais pedidos").

## Estado em 25/11/2026: projeto pausado

- Prévia publicada como artifact: https://claude.ai/artifact/WDQDY243A2mw4EwDMHTdUu
  (faixa "Prévia para aprovação" no topo). Para o Johnny abrir pelo WhatsApp, liberar o link
  no menu **Share** e testar numa aba anônima antes de mandar.
- A versão do artifact é gerada a partir deste site, com CSS e JS embutidos. Lá o modal não usa o
  endereço `#p/<id>`. **O site nesta pasta não foi alterado.**
- **Retomar na semana de 07/12/2026:** recolher as respostas do Johnny sobre os itens abaixo,
  atualizar o `produtos.json` e republicar a prévia no mesmo link. Depois: domínio e hospedagem.

## 1. Já resolvido

- [x] WhatsApp: +55 11 97654-8711 (`WHATSAPP` em `js/app.js`)
- [x] Instagram: https://www.instagram.com/johnnydepssoficial/ (`INSTAGRAM` em `js/app.js`)

## 2. Identidade

- [x] **Logo da loja** (`Sites/lopotipo.jpeg`, 25/11/2026): emblema no cabeçalho, logo completo
      no "Sobre", favicon e ícone de celular. Arquivos em `assets/logo*.webp` e `assets/icons/`.
- [ ] **Nome no logo ≠ nome do site.** O logo diz "DEPSS CONSULTORIA"; o site, o título e o
      Instagram dizem "Johnny Depps Oficial" (com PP). Confirmar qual é a marca e a grafia.
- [ ] **Texto do "Sobre" e foto do Johnny.** O texto atual é genérico (seção `#sobre` do `index.html`).
- [ ] **Domínio e hospedagem.** Depois de publicar, trocar o `og:image` para endereço completo
      (`https://dominio/assets/og.jpg`), senão a prévia no WhatsApp/Instagram pode não aparecer.

## 3. Fotos publicadas com nome provisório (produto não identificado)

| arquivo | o que aparece |
|---|---|
| `WhatsApp Image 2026-11-24 at 11.58.19 (3).jpeg` | Frasco dourado com tampa em serpente e estojo prateado tipo pele de cobra. Nome ilegível. |
| `WhatsApp Image 2026-11-24 at 11.58.29 (2).jpeg` | Frasco preto com leão dourado em relevo. Sem marca/nome legível. |

Publicadas em 25/11/2026 como **Serpente Dourada** (unissex) e **Leão Negro** (masculino), sem marca
e com `"revisar": true`. Com o nome real, trocar `nome`/`marca` no `produtos.json`.

Itens unissex aparecem também nos filtros Masculino e Feminino (pedido do Dante, 25/11/2026).

## 4. Itens publicados com `"revisar": true` (41)

Nome lido do frasco/caixa, mas **sem notas olfativas confirmadas**: o modal mostra só a descrição.
Mandar ao Johnny para confirmar nome/versão e, se quiser, as notas:

- **Marca não identificada:** Spectre Ghost, La Bomba, Manaal, Fada
- **Versão incerta:** Le Male Elixir (lata dourada: confirmar se é Elixir), Supremacy de frasco metálico
  (qual edição?), Yara Moi (frasco branco), Fakhar Gold (gênero)
- **Gênero a confirmar:** Armaf Infinity (marcado feminino), Queen of Arabia (feminino), e os unissex
  Tharwah Gold, Atheeri, Mohra, Pure Crystal, Afeef, Manaal, Philos Pura
- **Só faltam as notas:** Club de Nuit Iconic, Intenso Fuego, Overdose, Bling, Urban Man Elixir, Black XS,
  Silver Scent, Scuderia Ferrari Black, Supremacy Collector's Edition, Liquid Brun, Salvo, No.2 Men,
  Cedrus Blanc, Ameerat Al Arab, Durrat Al Aroos, Sabah Al Ward, Delilah Blanc, Light Blue Eau Intense,
  Fleur de Orientica, Raneen, Brand Collection Nº 320, Linha Shimmer VS, Perfume Mist Lattafa

## 5. Atenção

- [ ] **Light Blue Eau Intense é tester.** A caixa diz *"Testeur — vente interdite / Tester not for sale"*.
      Confirmar se o Johnny quer anunciar e, se sim, avisar o cliente que é tester.
- [ ] **Fotos de terceiros.** Algumas artes têm marca d'água de outras lojas ("Perfume Oriental",
      "Atelier du Parfum", "www.zaoud.it"). Bom trocar por fotos próprias com o tempo.
- [ ] **Promessa de fixação.** A arte do Fakhar Women diz "Fixação 8-10h na pele · 24h+ na roupa".
      O texto do site não repete essa promessa.
- [ ] Algum produto esgotado ou que não deve aparecer?

## 6. Fotos novas (26/11/2026)

Sete fotos novas (`img/`) entraram no catálogo. Itens com `"revisar": true` precisam de confirmação:

- **The Kingdom (Lattafa), publicado como unissex (26/11):** a marca tem versões Men e Women com o mesmo nome; a foto não mostra qual é.
- **Ameerat Al Arab Sugar Crown (Asdaaf), feminino:** versão diferente do Ameerat Al Arab já publicado. Confirmar volume e notas.
- **9 PM Rebel — Kit (Afnan), masculino:** kit com perfume, gel e spray. Confirmar notas.
- **Club de Nuit Woman — Linha corporal (Armaf), feminino, categoria corpo:** kit com névoa, body spray e loção. Confirmar se o frasco de perfume da foto vem no kit.
- **Vintage Radio e Art of Universe — Gift Set (Lattafa Pride), unissex:** sem notas no catálogo.
- **Infinity (Armaf):** recebeu a 2ª foto (mesmo produto).

## 7. Como incluir fotos novas

1. Salvar a foto do WhatsApp na pasta `img/`, sem renomear nem apagar.
2. Pedir ao assistente para processar as novas fotos. Ele identifica o produto, converte para WebP (800 px e miniatura de 400 px), copia para `assets/produtos/<genero>/`, atualiza `data/produtos.json`, `INVENTARIO.md` e esta lista.
3. Produtos sem certeza entram com `"revisar": true`.

## 8. Segunda leva de fotos (26/11/2026)

Três fotos salvas à mão em `img/` entraram no catálogo:

- **Club de Nuit Intense Man — Kit (Armaf), masculino:** kit com perfume de 105 ml, miniatura, gel e body spray. Sem `revisar`, pois o conteúdo está escrito na caixa.
- **Pomegranate & Lotus — Kit corporal (Victoria's Secret), feminino, categoria corpo:** creme de banho, esfoliante, loção e névoa.
- **9 PM Night Out (Afnan), publicado como unissex (26/11), marcado para revisar:** confirmar o gênero e as notas com a marca.

## 9. Terceira leva de fotos (26/11/2026)

76 fotos novas entraram: 21 produtos novos e 37 fotos extras para itens que já existiam (Bare Vanilla,
Amber Romance, Pure Seduction, Velvet Petals, Aqua Kiss, Love Spell e Linha Shimmer). O catálogo
ficou com 98 produtos e 186 fotos. O site ganhou o filtro **Perfumes**, e os grupos passaram a se
chamar "Perfumes masculinos", "Perfumes femininos", "Perfumes unissex" e "Corpo · body splash e loções".

Marcados com `"revisar": true` (confirmar volume e notas):

- **Masculinos:** Asad Zanzibar, Le Male Le Parfum, Le Male, 1 Million, 212 VIP Black, 212 VIP Men,
  Million Gold, Fakhar Black, Silver Scent Intense.
- **Femininos:** Mohra Silky Rose, Good Girl.
- **Gênero incerto, publicados como unissex:** Vanilla Voyage (Maison Asrar), Fahad (Lattafa),
  Club de Nuit Élite (Armaf). Khamrah Waha também está como unissex.
- **Foto de terceiros:** a arte do Aisha Princess (Bidaya) traz a marca "Bárbara Barbosa Importados"
  e cita outro perfume como inspiração. O texto do site não repete isso.
- A foto `WhatsApp Image 2026-11-26 at 17.18.50.jpeg` (close de frasco rosa da Victoria's Secret, sem
  nome visível) foi colocada em **Velvet Petals** pela cor. Confirmar.

## 10. Quarta leva de fotos e paginação (26/11/2026)

58 fotos novas. 55 entraram: 35 produtos novos e 5 fotos extras (Asad Zanzibar e Salvo). Três eram
cópia de fotos já publicadas (Asad Zanzibar, Salvo e Yara) e não foram repetidas. O catálogo ficou
com 133 produtos e 241 fotos. O catálogo agora é dividido em páginas de 24 produtos, com cabeçalho e
rodapé em todas, e cada card mostra quantas fotos o produto tem.

- **Brand Collection (23 perfumes de 25 ml):** cadastrados pelo número da caixa (Nº 445, Nº 159...) e,
  quando a caixa traz, pelo nome (Borboleta, Olympic, This My Way...). Só o Nº 012 tem notas. Gênero
  pela aparência do frasco; Nº 159, 396, 367, 093, 402 e 238 ficaram unissex. Confirmar todos.
- **Revisar:** Pink Eclipse, Yara Elixir (a arte diz Elixir, mas o frasco é igual ao da Yara), Yara Candy,
  Petra, Ameerati, Attar Al Wesal Gold, L'Eau d'Issey Pour Homme e Odyssey Spectra (body spray, em Corpo).
- **Asad Zanzibar** ganhou notas a partir da arte e saiu da lista de revisão.
- A arte do Nº 136 diz "136 - Scandal"; o site usa só o número.
