# Johnny Depps Oficial — catálogo de perfumes

Site-vitrine de perfumes importados e produtos de cuidado pessoal, no ar em
**[depssconsultoria.com.br](https://depssconsultoria.com.br)**.

O catálogo não mostra preços: cada produto tem um botão que abre o WhatsApp com a mensagem já
preenchida com o nome do item. O público chega pelo Instagram, no celular, então o layout é
pensado primeiro para tela pequena.

## O que tem no site

- **Catálogo com 133 itens** — 104 perfumes e 29 outros produtos, de 30 marcas, com 241 fotos.
- **Filtros** por categoria (masculino, feminino, unissex, corpo, skincare, kits) e pela linha
  Brand Collection, além de **busca** por nome, marca ou família olfativa (sem diferenciar
  acentos).
- **Página de produto** em janela sobreposta, com galeria de fotos, família olfativa, notas de
  topo, coração e fundo, e ocasião de uso. Cada produto tem link próprio (`#p/<id>`), pronto para
  compartilhar.
- **"Os mais pedidos"** — seção de destaques no topo do catálogo.
- Paginação de 24 em 24, fotos em WebP com miniatura para a grade e carregamento sob demanda.
- Prévia de link (Open Graph) para WhatsApp, Instagram e Facebook.

## Stack

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?logo=githubpages&logoColor=white)

HTML, CSS e JavaScript puros — sem framework, sem etapa de build, sem dependências. Hospedado no
GitHub Pages com domínio próprio. Tipografia Cinzel + Jost servida localmente.

## Estrutura

```
index.html                 página única: topo, catálogo, sobre, como comprar, rodapé
css/tokens.css             variáveis do design system (cores, fontes, espaçamentos)
css/style.css              estilos do site, usando só as variáveis de tokens.css
js/app.js                  catálogo, filtros, busca, paginação, modal e links de WhatsApp
data/produtos.json         o catálogo — editar produto é editar só este arquivo
assets/produtos/<gênero>/  fotos em WebP (800 px + miniatura de 400 px)
noir-luxury-fragrance-design-system/   referência visual de onde saíram os tokens
```

## Como editar o catálogo

Cada produto é um objeto em `data/produtos.json`:

```json
{
  "id": "lattafa-asad-bourbon",
  "nome": "Asad Bourbon",
  "marca": "Lattafa",
  "tipo": "perfume",
  "genero": "masculino",
  "volume": "100 ml",
  "familia_olfativa": "Oriental amadeirado âmbar",
  "notas": { "topo": ["..."], "coracao": ["..."], "fundo": ["..."] },
  "destaque": true,
  "disponivel": true,
  "imagens": [{ "src": "assets/produtos/masculino/lattafa-asad-bourbon-01.webp", "thumb": "..." }]
}
```

- `"disponivel": false` tira o produto do site sem apagá-lo.
- `"destaque": true` coloca o produto em "Os mais pedidos".
- A primeira imagem da lista é a capa.
- Produtos unissex aparecem também nos filtros Masculino e Feminino.

## Como rodar localmente

O catálogo é carregado com `fetch`, então abrir o `index.html` direto do disco não funciona.
Basta um servidor estático na raiz do projeto:

```bash
python -m http.server 8000
```

e abrir `http://localhost:8000`.

## Publicação

Todo push no branch `main` publica o site via GitHub Pages. O domínio está configurado no
arquivo `CNAME`.
