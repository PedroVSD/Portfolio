# Portfólio — Pedro Vitor

Meu site pessoal, com projetos de ciência de dados, redes neurais, engenharia de software, algoritmos e pesquisa.

**Acesse:** https://pedrovsd.github.io/Portfolio/

## Sobre o site

- HTML, CSS e JavaScript puros, sem framework nem etapa de build
- Português e inglês, com detecção do idioma do navegador
- Temas claro e escuro
- Layout adaptado para celular
- Animação de F1 em SVG na abertura, desativada para quem prefere menos movimento

## Como rodar

As traduções são carregadas com `fetch`, então é preciso usar um servidor local (abrir o `index.html` direto no navegador não funciona bem):

```bash
git clone https://github.com/PedroVSD/Portfolio.git
cd Portfolio
python3 -m http.server
```

Depois, acesse http://localhost:8000.

## Estrutura

```
index.html        página inicial
index.js          tema, menu, tradução e ampliação de imagens
f1-track.js       animação de F1
css/style.css     estilos da página inicial
css/projeto.css   estilos das páginas de projeto
locales/          textos em português (pt.json) e inglês (en.json)
projetos/         uma página por projeto
img/              imagens e gráficos
```

## Como editar

**Textos:** cada elemento com `data-i18n="chave"` recebe o texto dessa chave em `locales/pt.json` e `locales/en.json`. Altere sempre os dois arquivos.

**Novo projeto:**

1. Copie uma página de `projetos/` e troque as chaves `project_pages.<projeto>`.
2. Adicione os textos da página e do card nos dois arquivos de `locales/`.
3. Adicione o card na seção correspondente do `index.html`.

**Galerias:** as páginas que ainda não têm imagens reais estão com a galeria oculta. Para exibi-la, troque as imagens `placeholder-*.svg` e remova o atributo `hidden` da seção.

## Contato

- [LinkedIn](https://www.linkedin.com/in/pedro-vsd)
- [GitHub](https://github.com/PedroVSD)
