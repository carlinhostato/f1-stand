# Stand F1 — Projeto (instruções)

## Como executar localmente
1. Abre a pasta `f1-stand` no teu editor (VS Code recomendado).
2. Servir os ficheiros:
   - Opção A (rápida): abre `index.html` no navegador (duplo clique).
   - Opção B (recomendada): instala a extensão **Live Server** no VS Code e clica em *Open with Live Server* (abre em http://127.0.0.1:5500).
   - Opção C (sem extensão): se tens Node.js instalado, corre:
     ```
     npx http-server -c-1
     ```
     e abre o URL mostrado.

## Se usares TypeScript
- Este exemplo está em JavaScript. Se preferires TypeScript, compila `script.ts` para `js/script.js` com `tsc`.

## Validar HTML & CSS
- HTML5: usa o validador W3C (https://validator.w3.org/) — carrega cada página (.html) para validar.
- CSS3: usa o validador CSS do W3C (https://jigsaw.w3.org/css-validator/) — carrega `css/style.css`.

## Acessibilidade
- Há um link "Saltar para o conteúdo", contraste melhorado, foco visível e labels em formulários.
- Para auditoria automática usa o Lighthouse (Chrome DevTools) ou WAVE.

## Empacotar (.zip)
- Seleciona a pasta `f1-stand` e compacta (clicar direito → Enviar para → Pasta compactada) — entregar `f1-stand.zip`.

## Observações
- Substitui as imagens em `images/` por imagens de uso livre.
- Se for necessário hospedar: GitHub Pages ou Netlify servem bem páginas estáticas.
