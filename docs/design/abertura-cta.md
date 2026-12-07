# Abertura: CTA persistente e palco mais curto (UX-03)

Especificação visual para o `dev-react`. Origem: `docs/ux/2026-11-30-auditoria-ux.md` (UX-03, com a parte de UX-02 que toca o cabeçalho). Data: 2026-12-07.

**Objetivo:** quem está na abertura sempre tem uma ação à vista, e a abertura cabe em 1 a 1,3 tela de rolagem, mantendo a sequência logo que escala → troca de vídeo → "Uma rede inteira de parceiros".

**Fora do escopo:** rótulos dos botões e microtexto (UX-04, decisão do cliente); CTA no celular depois da abertura (resto da UX-02); a troca em profundidade abertura → seção 01 do desktop (`movimento.ts`, `cenas[1]`), que continua igual.

## Estado atual (conferido no código)

- `Abertura.tsx:17`: `h-[330vh] max-md:h-[260vh]` → 230vh de rolagem no desktop, 160vh no celular.
- `movimento.ts:125`: todos os `[data-hero-item]` (H1, slogan, botões, "Pré-lançamento", "Role para ver mais") vão a `autoAlpha: 0` em 0–12% do trecho.
- `movimento.ts:41-46` e `index.css:141`: o cabeçalho recolhe ao rolar para baixo a partir de 120px. Ou seja, **durante a abertura o cabeçalho some**: o "Quero praticar" do desktop e o "Menu" do celular não ajudam aqui. A UX-02 está resolvida no topo da página, não durante a abertura.
- `index.css:498-502`: nada da abertura muda com `prefers-reduced-motion: reduce`.

## 1. CTA visível durante a abertura

**Regra única (desktop e celular):** o bloco de botões do hero ("Quero praticar" + "Quero ser parceiro") e a linha "Pré-lançamento" **não saem mais** na rolagem. Ficam visíveis e clicáveis do início ao fim do palco, no mesmo lugar onde já estão (base da tela, centralizados). Saem só o H1, o slogan e "Role para ver mais", como hoje. Sem componente novo: é tirar esses dois itens do tween de saída (ex.: atributo próprio no lugar de `data-hero-item` para a saída; a entrada continua igual).

- Fim do CTA: ele sai junto com o hero. Desktop: na troca em profundidade (o `.hero` escala e some, já existente). Celular: o palco solta e o hero sobe com a rolagem normal.
- Camadas: o logo escala 8× e passa por cima dos botões. O bloco de CTA tem que ficar **por cima** do logo ampliado e receber o clique (o invólucro `[data-hero-zoom]` não pode capturar ponteiro). Como fazer é com o `dev-react`.
- Frase "Uma rede inteira de parceiros": hoje é centralizada na tela inteira e, com o CTA fixo, colide com os botões (estimado: em 360×640 a frase ocupa ~225–415px e os botões ~360–468px). A camada da frase passa a centralizar **no espaço entre o cabeçalho e o topo do bloco de CTA**: aplicar `padding-bottom` na camada igual à altura do bloco de CTA até a base (ponto de partida para calibrar: ~17rem no celular, ~12rem no desktop; o critério que vale é o CA-V4).
- Safe-area: o `padding-bottom` do `.hero` passa a ser `max(3rem, calc(env(safe-area-inset-bottom) + 1.5rem))` (`viewport-fit=cover` já está no `index.html`). Os botões já têm `min-height: 48px` (`.bt`), acima dos 44px.

**Cabeçalho durante a abertura:** não recolhe enquanto a rolagem estiver dentro do palco (de 0 até o fim do gatilho `palco`, ou seja, altura da seção − 1 tela). Depois disso, volta à regra atual (recolhe ao descer, volta ao subir). Efeito:
- Desktop (≥1024px): "Quero praticar" em contorno no cabeçalho + os dois botões do hero. Hierarquia: o primário é o `bt-claro` do hero; o do cabeçalho é secundário (já é `bt-linha`). Aceito como repetição deliberada.
- Celular e tablet (<1024px): "Menu" visível no topo (a folha já tem os dois CTAs) + os dois botões do hero na base.

## 2. Nova altura do palco

| Largura | Hoje | Novo | Rolagem do palco |
|---|---|---|---|
| ≥768px | `h-[330vh]` | `h-[230vh]` | 230vh → **130vh** (1 tela ≈ 0,77% do trecho) |
| <768px | `h-[260vh]` | `h-[200vh]` | 160vh → **100vh** (1% = 1vh) |

**Marcos da timeline:** as posições relativas (em % do trecho) **ficam iguais**; só muda a altura. A sequência é a mesma, mais rápida (≈1,77× no desktop, 1,6× no celular). A única mudança na timeline é a do item 1 (botões e "Pré-lançamento" fora da saída).

| Marco | % do trecho | Desktop (vh de rolagem) | Celular (vh de rolagem) |
|---|---|---|---|
| H1, slogan, "Role para ver mais" saem | 0–12% | 0–16 | 0–12 |
| Logo escala até 8× (`power2.in`) | 0–50% | 0–65 | 0–50 |
| Logo some | 38–50% | 49–65 | 38–50 |
| Vídeo atletas se afasta / some | 0–50% / 30–50% | 0–65 / 39–65 | 0–50 / 30–50 |
| Ciclismo surge de dentro | 30–75% | 39–98 | 30–75 |
| Frase chega | 62–82% | 81–107 | 62–82 |
| Frase segura na tela | 82–100% | 107–130 | 82–100 |
| Vídeo atletas pausa / ciclismo toca | >55% / >22% | 72 / 29 | 55 / 22 |

Por que não redistribuir: com o CTA fixo, nenhum trecho fica "sem ação", e a proporção atual já foi validada visualmente; mexer nos marcos e na altura ao mesmo tempo dificulta saber o que quebrou. Se a frase ficar curta demais no aparelho real (item 5), o ajuste é aumentar a segura final, não a altura.

## 3. Com `prefers-reduced-motion: reduce`

A abertura vira uma página comum, sem palco:
- `.abertura` com altura automática (ex.: `motion-reduce:h-auto`); `.hero` deixa de ser `sticky` e passa a `min-height: 100svh` com altura automática.
- A timeline `palco` não é criada nessa condição (sem fade por rolagem). Tudo aparece no lugar ao carregar: logo, H1, slogan, botões, "Pré-lançamento" (já ficam visíveis hoje no `reduce`, `index.css:185-187`).
- A frase "Uma rede inteira de parceiros" + parágrafo sai da sobreposição e entra **no fluxo, abaixo do bloco do hero**, dentro do mesmo `.hero`, centralizada, com o espaço acima igual ao padding de seção (`clamp(4rem, 10vw, 8rem)`). Visível desde o início (sem `autoAlpha: 0`).
- Vídeo: fica só o fundo dos atletas atrás de tudo; o ciclismo (`[data-rede-fundo]`) não aparece nem toca. A troca de vídeo é a parte da identidade que cede em `reduce`.
- "Role para ver mais" escondido (a página já rola normalmente e a frase vem logo abaixo).
- Cabeçalho: mesma regra do item 1 (não recolhe dentro da abertura); em `reduce` o recolhimento já é só opacidade.

## 4. Critérios de aceite visuais (navegador)

Desktop em 1366×768 e 1920×1080; celular no modo dispositivo do DevTools em 360×640 e 390×844.

- **CA-V1** Em 0%, 25%, 50%, 75% e 100% do palco, os dois botões do hero estão visíveis e `document.elementFromPoint` no centro de cada um devolve o próprio link (ou um filho dele), inclusive durante o zoom do logo.
- **CA-V2** Rolando para baixo do topo até o fim do palco, `.topo` nunca recebe `recolhido`. Depois do fim do palco, volta a recolher ao descer e a aparecer ao subir.
- **CA-V3** `.abertura` mede 2,3 × `innerHeight` em ≥768px e 2,0 × em <768px.
- **CA-V4** Com a frase inteira na tela (≥82% do palco): a base do último texto da frase fica ≥24px acima do topo dos botões, e o topo da frase fica abaixo da base do cabeçalho. Vale nas quatro resoluções.
- **CA-V5** Sequência mantida e na ordem da tabela do item 2: logo escala e some, atletas dão lugar ao ciclismo, frase chega e segura. Nenhum marco foi movido.
- **CA-V6** Botões com altura ≥44px; os dois centralizados; no celular, quebra em duas linhas sem estourar a largura.
- **CA-V7** `reduce` (DevTools > Rendering > emular `prefers-reduced-motion: reduce`): `.abertura` sem altura extra (sem trecho em que a rolagem não move a página); tudo do hero visível ao carregar sem rolar; frase visível no fluxo abaixo dos botões; nenhuma opacidade ou escala muda ao rolar; "Role para ver mais" ausente; ciclismo não aparece.
- **CA-V8** Teclado: Tab a partir do topo chega aos CTAs do cabeçalho (desktop) e do hero, com foco visível, em qualquer ponto do palco.
- **CA-V9** Contraste do texto do "Quero ser parceiro" (`bt-linha`, 15,2px negrito, que conta como texto normal) ≥4,5:1 contra o quadro mais claro do vídeo em 0%, 40% e 80% do palco (medir em captura de tela). Referência: WCAG 2.2, Understanding SC 1.4.3 Contrast (Minimum), https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html (4,5:1 para texto normal; "grande" é ≥18pt, ou ≥14pt em negrito).
- **CA-V10** Regressão: no desktop, "Role para ver mais" (clicado no início) ainda para no fim da troca para a seção 01 (`fimTrocaAbertura`).

## 5. Validar em aparelho real

- iPhone (Safari) e Android (Chrome): a seção usa `vh` e o hero usa `svh`. Conferir se a barra de endereço, ao recolher, não desalinha o palco nem salta a frase.
- Um "peteleco" de rolagem no celular pode passar os 100vh inteiros: conferir se a frase chega a ser vista e se a segura final basta (ajuste pela segura, ver item 2).
- Toque nos botões durante a inércia da rolagem: no iOS o primeiro toque só para a rolagem. Aceitável, mas confirmar que o segundo toque abre o formulário.
- Zoom 8× em menos rolagem: fluidez (60fps) em celular intermediário com o vídeo tocando.
- iPhone SE (375×667) e celular deitado: frase e CTA sem sobreposição; recuo lateral nas áreas de entalhe (notch) e indicador de início respeitado.
- Contraste do `bt-linha` sobre os quadros reais do vídeo, ao ar livre e com o brilho baixo.
