# Site Casa Verde · Alimentos Naturais (Sarzedo)

Site estático: HTML, CSS e JavaScript puros, sem servidor nem banco de dados.

## Estrutura

```
index.html        página única (topo 3D, destaques, cardápio, loja, sobre, pedidos)
css/style.css     visual (cores: menta #EEF6E6, grafite #10241A, limão #C6F432, tangerina #FF7A3D)
js/main.js        cardápio, loja e a animação 3D dos ingredientes caindo na tigela
js/three.min.js   biblioteca Three.js r128 (licença MIT em js/three-LICENSE.txt)
img/              fotos tiradas do Instagram @casaverdesarzedo
favicon.svg       ícone da aba
robots.txt        libera o site para o Google
```

## Testar no computador

Abra o `index.html` no navegador. Se o 3D não aparecer, rode um servidor local na pasta:

```
python -m http.server 8000
```

e acesse http://localhost:8000

## Publicar (grátis)

- **Netlify:** entre em app.netlify.com/drop e arraste a pasta inteira.
- **Vercel:** importe a pasta como projeto estático.
- **GitHub Pages:** suba a pasta para um repositório e ative Pages em Settings > Pages.

Com domínio próprio (ex.: casaverdesarzedo.com.br), troque `img/og.jpg` na tag `og:image` do `index.html` pelo endereço completo (`https://seudominio/img/og.jpg`), para a prévia aparecer certinho no WhatsApp.

## O que trocar antes de lançar

- **Cardápio e loja:** em `js/main.js`, nas listas `menu` e `shop`. Cada item é `['Nome','Descrição','preço','foto']` (a foto é o nome do arquivo em `img/` sem `.jpg`; deixe `''` se não tiver).
- **Horários:** no `index.html`, seção `#pedidos`. Depois, apague as linhas "Protótipo..." e "Horários de exemplo...".
- **Textos dos destaques:** no `index.html`, seção `#destaques`.
