# Site de Divulgação — Johnny Depps Oficial (Perfumes)

> Instruções para o modelo/dev que vai construir o site.
> Pasta do projeto: `Projetos IA/johnny_depssoficial/`

---

## 0. Objetivo

Site **vitrine** (catálogo de divulgação) dos perfumes e produtos que o Johnny revende.
- **Sem preços.** Todo contato/compra acontece pelo **WhatsApp**.
- **Mobile first** (a maioria do público vem do Instagram, no celular).
- Visual seguindo o **design system** que está na pasta.

---

## 1. Entradas (o que já existe na pasta)

| Item | Local | Uso |
|---|---|---|
| Fotos dos produtos | `img/` | Catálogo |
| Design system | arquivo(s) dentro da pasta raiz (ex.: `design-system.*`, `.pdf`, `.fig`, `.md`, `.png`) | Cores, fontes, espaçamentos, componentes |

**Primeiro passo obrigatório:** listar a pasta inteira (recursivo) e localizar o arquivo do design system antes de escrever qualquer código.

---

## 2. Stack e estrutura de arquivos

Site **estático**, sem backend, sem framework pesado — fácil de hospedar grátis (GitHub Pages, Netlify ou Vercel).

- HTML5 + CSS3 (variáveis CSS) + JavaScript puro (vanilla)
- Catálogo carregado de um arquivo `produtos.json` (para o Johnny/Dante editar sem mexer no HTML)

```
johnny_depssoficial/
├── index.html
├── css/
│   ├── tokens.css        # variáveis extraídas do design system
│   └── style.css         # estilos (mobile first)
├── js/
│   └── app.js            # renderiza catálogo, filtros, modal, links WhatsApp
├── data/
│   └── produtos.json     # catálogo
├── assets/
│   ├── produtos/         # fotos otimizadas e renomeadas (cópias)
│   │   ├── feminino/
│   │   ├── masculino/
│   │   └── unissex/
│   └── icons/            # whatsapp.svg, instagram.svg, logo
└── img/                  # ORIGINAIS — não alterar, não apagar
```

---

## 3. Tarefa 1 — Separar e categorizar as fotos

### 3.1 Inventário
1. Abrir **cada imagem** de `img/` e identificar visualmente: marca, nome do produto, tipo e volume (se legível no frasco/caixa).
2. Montar uma tabela de inventário antes de mover qualquer coisa:

| arquivo_original | marca | nome | tipo | gênero | observação |
|---|---|---|---|---|---|

### 3.2 Regras de classificação

**Tipo** (`tipo`):
- `perfume` → perfume, eau de parfum, eau de toilette, parfum, colônia, deo colônia
- `produto` → tudo que não é perfume: body splash, hidratante, creme, óleo, sabonete, desodorante, kit/estojo, miniatura, decant, acessório

**Gênero** (`genero`):
- `feminino` / `masculino` → conforme a linha oficial do fabricante (embalagem, "pour homme", "pour femme", "for her", "for him")
- `unissex` → quando o fabricante classifica assim. **Não forçar** em feminino/masculino.
- Na dúvida → pesquisar o produto; se ainda incerto, marcar `"revisar": true`

**Casos especiais:**
- Mesmo produto em várias fotos → **um item só**, com várias imagens (`imagens: []`, a 1ª é a capa)
- Foto com vários produtos juntos → item tipo `kit` ou usar como imagem de banner
- Foto ilegível / não identificável → listar em `PENDENCIAS.md` para o Dante confirmar com o Johnny; não publicar com nome inventado

### 3.3 Organização dos arquivos
- **Copiar** (não mover) para `assets/produtos/<genero>/`
- Renomear em slug: `marca-nome-01.webp` (minúsculo, sem acento, hífen)
- Converter para **WebP**, largura máx. **800px**, qualidade ~80
- Gerar também thumbnail de **400px** para o grid (`-thumb.webp`)

---

## 4. Tarefa 2 — Resumos dos perfumes e produtos

Cada item do catálogo tem um resumo curto, para o cliente entender o que é.

### Perfumes
- **Descrição:** 2–3 frases, tom vendedor mas honesto
- **Família olfativa:** ex. amadeirado, oriental, floral, cítrico, aromático, gourmand
- **Notas:** topo / coração / fundo (as principais, até 3 cada)
- **Ocasião:** dia, noite, trabalho, encontro, verão, inverno
- **Fixação/Projeção:** só se houver referência confiável; senão omitir

### Produtos
- **O que é:** 1–2 frases
- **Como usar:** 1 frase
- **Combina com:** perfume da mesma linha, se existir no catálogo

### Regras
- Basear nas informações **oficiais da marca** (site do fabricante, Fragrantica como apoio)
- **Não inventar** notas ou características. Sem fonte → descrição genérica e `"revisar": true`
- **Não colocar preço** em lugar nenhum (nem no JSON)
- Português do Brasil, sem exagero ("o melhor do mundo", etc.)

### Schema do `produtos.json`

```json
[
  {
    "id": "marca-nome",
    "nome": "Nome do Perfume",
    "marca": "Marca",
    "tipo": "perfume",
    "subtipo": "Eau de Parfum",
    "genero": "masculino",
    "volume": "100 ml",
    "descricao": "Resumo de 2 a 3 frases.",
    "familia_olfativa": "Amadeirado aromático",
    "notas": {
      "topo": ["bergamota", "pimenta"],
      "coracao": ["lavanda"],
      "fundo": ["âmbar", "baunilha"]
    },
    "ocasiao": ["noite", "encontro"],
    "imagens": ["assets/produtos/masculino/marca-nome-01.webp"],
    "destaque": false,
    "disponivel": true,
    "revisar": false
  }
]
```
Para `tipo: "produto"`, trocar `familia_olfativa`/`notas`/`ocasiao` por `como_usar` e `combina_com`.

---

## 5. Tarefa 3 — Design system

1. Ler o arquivo de design system da pasta e extrair para `css/tokens.css`:
   - Cores (primária, secundária, fundo, superfície, texto, borda, estados)
   - Tipografia (famílias, pesos, escala de tamanhos, line-height)
   - Espaçamentos (escala), raios de borda, sombras
   - Componentes definidos (botão, card, chip/filtro, header, etc.)
2. Usar **somente variáveis** no `style.css` (nada de cor/tamanho "solto" no código).
3. Se o design system não definir algo, criar o token seguindo o estilo existente e comentar `/* não definido no DS — proposto */`.
4. Logo do Johnny: usar a do DS, se houver; se não, texto estilizado "Johnny Depps Oficial".

Exemplo de `tokens.css`:
```css
:root {
  --color-primary: /* do DS */;
  --color-bg: /* do DS */;
  --color-text: /* do DS */;
  --font-title: /* do DS */;
  --font-body: /* do DS */;
  --space-1: 4px; --space-2: 8px; --space-3: 16px; --space-4: 24px; --space-5: 32px;
  --radius-md: /* do DS */;
  --shadow-card: /* do DS */;
}
```

---

## 6. Estrutura da página (one-page)

Ordem das seções no mobile:

1. **Header fixo** (altura ~56px)
   - Logo à esquerda
   - Ícone do **Instagram** à direita
2. **Hero**
   - Título curto (ex.: "Perfumes originais com quem entende")
   - Subtítulo de 1 linha
   - Botão "Fale comigo no WhatsApp"
   - Imagem de fundo ou destaque com 1–3 perfumes
3. **Filtros** (chips com rolagem horizontal, sticky abaixo do header)
   - Gênero: `Todos` | `Feminino` | `Masculino` | `Unissex` (mostrar Unissex só se existir item)
   - Tipo: `Perfumes` | `Produtos`
   - Busca por nome/marca (input simples)
4. **Destaques** (opcional, itens com `destaque: true`, carrossel horizontal)
5. **Catálogo (grid de cards)**
   - Card: foto (proporção 1:1 ou 4:5), marca (pequeno), nome, tag de gênero, botão "Quero esse"
   - Tocar no card → abre **modal/página de detalhe**
6. **Modal de detalhe**
   - Galeria de imagens (swipe)
   - Nome, marca, subtipo, volume
   - Resumo, família olfativa, notas (topo/coração/fundo), ocasião
   - Botão principal: **"Pedir pelo WhatsApp"** (mensagem já com o nome do produto)
   - Fechar com X, botão voltar do celular e tecla Esc
7. **Sobre o Johnny** — 2–3 linhas + foto (se houver)
8. **Como comprar** — 3 passos: Escolha → Chame no WhatsApp → Combine entrega/pagamento
9. **Footer** — Instagram, WhatsApp, "© Johnny Depps Oficial"

---

## 7. Tarefa 4 — Balão do WhatsApp (flutuante)

- Botão **fixo** no canto inferior direito, visível em todas as rolagens
- Tamanho: **56×56px** (mín. 48px de área de toque), redondo, cor oficial `#25D366`, ícone branco SVG
- Posição: `right: 16px; bottom: calc(16px + env(safe-area-inset-bottom));`
- `z-index` acima do conteúdo e abaixo do modal
- Animação sutil de entrada (pulse 1x); respeitar `prefers-reduced-motion`
- Opcional: tooltip "Fale comigo" que some após 5s
- Link:
  ```
  https://wa.me/55DDDNUMERO?text=Olá%20Johnny!%20Vi%20seu%20site%20e%20quero%20saber%20mais%20sobre%20os%20perfumes.
  ```
- Botão "Quero esse" / "Pedir pelo WhatsApp" de cada produto:
  ```
  https://wa.me/55DDDNUMERO?text=Olá%20Johnny!%20Tenho%20interesse%20no%20{marca}%20{nome}%20({volume}).
  ```
  Montar com `encodeURIComponent` no `app.js`.
- Número centralizado numa **constante única** no `app.js`:
  ```js
  const WHATSAPP = '55DDDNUMERO'; // TODO: confirmar com o Johnny
  ```
- `target="_blank" rel="noopener"` e `aria-label="Conversar no WhatsApp"`

---

## 8. Tarefa 5 — Ícone do Instagram

- Ícone SVG no **header** e no **footer**
- Link: `https://www.instagram.com/johnny_depssoficial/` *(confirmar o @)*
- Constante única no `app.js`:
  ```js
  const INSTAGRAM = 'https://www.instagram.com/johnny_depssoficial/';
  ```
- `target="_blank" rel="noopener"` e `aria-label="Instagram do Johnny"`
- Área de toque mínima de 44×44px

---

## 9. Tarefa 6 — Mobile first

- CSS base escrito para **360px**; telas maiores só com `min-width`:
  ```css
  /* base: mobile */
  @media (min-width: 600px)  { /* tablet */ }
  @media (min-width: 1024px) { /* desktop */ }
  ```
- Grid do catálogo: **2 colunas** (mobile) → **3** (≥600px) → **4** (≥1024px)
- Container máx. **1200px** centralizado no desktop
- Toque: todos os botões/links com no mínimo **44×44px**
- Fonte base ≥ **16px** (evita zoom automático no iOS)
- Filtros com scroll horizontal no mobile, em linha no desktop
- Modal: tela cheia no mobile, centralizado (máx. 720px) no desktop
- Imagens com `loading="lazy"`, `width`/`height` definidos (evita pulos de layout) e `srcset` thumb/grande
- Testar em: 360×740 (Android), 390×844 (iPhone), 768 (tablet), 1440 (desktop)

---

## 10. Qualidade (obrigatório)

**Performance**
- Lighthouse mobile ≥ **90** em Performance, Acessibilidade, Boas Práticas e SEO
- Peso total da primeira carga < 1,5 MB

**Acessibilidade**
- `alt` em toda imagem: "Perfume {marca} {nome}"
- Contraste AA (4.5:1 em texto)
- Navegável por teclado; foco visível; modal prende o foco enquanto aberto

**SEO / compartilhamento**
- `<title>`: "Johnny Depps Oficial | Perfumes Originais"
- `<meta name="description">` com 1 frase
- Open Graph (`og:title`, `og:description`, `og:image`) — o link vai ser compartilhado no Insta e no WhatsApp
- `lang="pt-BR"`, favicon

---

## 11. Checklist de entrega

- [ ] Todas as fotos de `img/` inventariadas (nenhuma esquecida)
- [ ] Itens separados em **perfume / produto** e **feminino / masculino / unissex**
- [ ] `produtos.json` válido, sem preços
- [ ] Todo item com resumo; itens incertos com `revisar: true`
- [ ] Originais em `img/` intactos
- [ ] Tokens do design system em `tokens.css` e usados no CSS
- [ ] Balão do WhatsApp fixo funcionando no celular
- [ ] Botão de cada produto abre o WhatsApp com o nome do produto
- [ ] Ícone do Instagram no header e no footer abrindo o perfil
- [ ] Filtros e busca funcionando
- [ ] Layout ok em 360px, 390px, 768px e 1440px
- [ ] Lighthouse mobile ≥ 90
- [ ] `PENDENCIAS.md` criado com o que precisa confirmar

---

## 12. Pendências para confirmar com o Johnny

- [ ] Número do WhatsApp (com DDD)
- [ ] @ do Instagram (assumido: `johnny_depssoficial`)
- [ ] Logo oficial (se não estiver no design system)
- [ ] Texto do "Sobre" e foto dele
- [ ] Produtos não identificados nas fotos (lista em `PENDENCIAS.md`)
- [ ] Algum produto que não deve aparecer / esgotado
- [ ] Domínio e hospedagem
