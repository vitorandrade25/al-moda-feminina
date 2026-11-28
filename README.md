# AL Moda Feminina · site

Site editorial da loja **AL Moda Feminina / Anylory Boutique** (Itupeva-SP), feito com as fotos do Instagram [@anylorymodafeminina](https://www.instagram.com/anylorymodafeminina/).

Site estático: HTML, CSS e JS puros, sem build. Fica tudo em `site/`.

## No ar
**https://vitorandrade25.github.io/al-moda-feminina/** (GitHub Pages, branch `gh-pages` = conteúdo da pasta `site/`).

Para atualizar depois de mudar o site, faça o commit no `master` e rode:
```
git push origin master
git push origin $(git subtree split --prefix site):gh-pages --force
```
Leva 1 a 2 minutos para aparecer. Para voltar a uma versão anterior, rode o mesmo comando a partir do commit antigo.

## Ver no computador
```
cd site
python -m http.server 4173
```
Abrir http://localhost:4173

## Mostrar no celular (arquivo único)
Mandar só o `index.html` para o celular não funciona: as fotos, o CSS e o JS ficam para trás e a página abre em branco.
Use a versão em arquivo único, com tudo embutido:
```
python scripts/gerar-arquivo-unico.py
```
Ela é gerada em `site/dist/al-moda-feminina.html` (~3 MB). Mande esse arquivo para o celular (WhatsApp, Drive ou cabo) e abra no navegador. As fontes e o mapa precisam de internet; o resto funciona offline.
Gere de novo sempre que mudar o site.

## Editar os dados
`site/config.js`:
- `whatsapp.numero`: só dígitos com 55 + DDD (ex.: `5511999998888`). **Enquanto estiver vazio, os botões e o formulário levam para o Direct do Instagram** (o formulário copia a mensagem para colar).
- `whatsapp.mensagem`: texto inicial do botão.
- `endereco`: rua, cidade e CEP.

## Seções
1. Abertura cinematográfica: a rolagem conduz três momentos com fotos em arco
2. Secret Garden: coleção cápsula verão 2026
3. Lookbook: faixa horizontal guiada pela rolagem (no celular, carrossel com o dedo)
4. Jeans: lupa sobre o bordado (desktop)
5. Paleta Encanto Solar: clicar num tom troca o look e a cor do fundo
6. Bag Delivery e envio para todo o Brasil
7. Loja física com mapa
8. "Monte seu provador": formulário que monta a mensagem e abre o WhatsApp

## Pendências
- Número de WhatsApp da loja.
- Confirmar o texto do Bag Delivery (como funciona na prática: região, prazo).
- Horário de funcionamento (não incluído por falta do dado).
- Fotos com modelo vêm de campanhas das marcas fornecedoras: confirmar que a loja pode usá-las no site.
