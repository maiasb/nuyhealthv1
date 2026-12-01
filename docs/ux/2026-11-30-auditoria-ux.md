# Auditoria visual e de UX: nuyhealthv1 (React + Vite)

Referência: auditoria solicitada em 2026-11-30. Páginas: `app/src/`, `app/public/js/nuy-contato.js`, `app/index.html`, publicada em https://odevmaia.com.br/nuyhealthv1/.

## Escopo e limites da análise

- Análise estática do código e dos briefings. Nenhuma tela foi renderizada em navegador ou celular. Tudo que depende de medida real (altura de dobra, FPS, contraste sobre vídeo) está marcado como **estimativa** e precisa de confirmação em aparelho.
- Fora de escopo, por já estar em `TODO.md`: domínio, `noindex`, redes sem link, revisão jurídica, encarregado de dados, FormSubmit, ativação do e-mail.
- Texto, preço, regra de negócio e jurídico não são decididos aqui. Onde há dependência, o achado vem marcado **decisão do cliente**.
- WCAG 2.2.2 (Pause, Stop, Hide, nível A) foi conferido em w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html. Os demais critérios (contraste AA 4.5:1 para texto normal, alvo de toque) são citados de memória: não verificados nesta sessão. Razões de contraste foram calculadas à mão e são aproximadas.
- O catálogo `~/.claude/patterns/uiux/` está vazio; nenhum padrão aplicado.

## O que já funciona (manter)

- Cadastro enxuto para usuário: 3 campos obrigatórios (nome, WhatsApp, uma atividade), e-mail opcional, WhatsApp de novidades separado e desmarcado, link da política junto ao botão.
- A modalidade clicada já marca a atividade no formulário (`nuy-contato.js:291-293`).
- Folha inferior no celular, foco preso no modal, `Esc` fecha, foco volta ao gatilho, versão `prefers-reduced-motion` do modal (`nuy-contato.js:99`).
- Planos transparentes ("Valores no lançamento", aviso de validação), seletor em carrossel no celular, tabela semântica com texto para leitor de tela.
- Vídeos leves no celular, pausa quando o modal abre, FAQ em `button` com `aria-expanded`, link "Pular para o conteúdo".

## Achados

### Severidade alta

**UX-01 | Alta | Esforço P | Proposta de valor ausente no primeiro viewport**
- Onde: `Abertura.tsx:20-21`; `Topo.tsx:9`; descrição real só em `Secoes.tsx:76` (seção 05).
- Problema: o `h1` é só a logo. A primeira tela mostra marca, "Treine junto. Evolua conectado.", dois botões e "Pré-lançamento". Quem não conhece a NUY não descobre que é um app que reúne parceiros de treino, quadras, eventos, especialistas e IA antes de cerca de cinco seções. Há ainda duas assinaturas concorrentes: "Conexões para viver melhor" no cabeçalho e rodapé, "Treine junto..." na abertura e na seção 05.
- Recomendação: acrescentar uma linha descritiva sob a assinatura (aproveitar a frase do próprio cliente de `Secoes.tsx:76`, encurtada) e escolher uma assinatura principal; a outra vira apoio. Texto final: **decisão do cliente**, com o copywriter.

**UX-02 | Alta | Esforço M | Cabeçalho sem CTA e, no celular, sem navegação**
- Onde: `Topo.tsx:12` (`hidden ... lg:flex`), `Topo.tsx:2` (itens).
- Problema: abaixo de 1024 px não existe menu nenhum, e em nenhuma largura o cabeçalho tem o botão de cadastro. O cabeçalho ainda se recolhe ao rolar (`index.css:141`). O menu desktop não lista Parceiros, Dúvidas nem Modalidades (só o rodapé lista). Quem quer ser parceiro não tem atalho.
- Recomendação: no desktop, botão "Quero praticar" fixo no cabeçalho (secundário em contorno); no celular, ou menu compacto com os mesmos destinos do rodapé, ou barra de CTA fixa na base depois da abertura (área de toque ≥ 44 px, respeitando `safe-area`). Incluir "Parceiros" na navegação.

**UX-03 | Alta | Esforço M | Os CTAs da abertura somem quase de imediato e a abertura tem 3 telas de rolagem**
- Onde: `movimento.ts:113` (itens do hero vão a `autoAlpha:0` em 12% do trecho), `Abertura.tsx:11` (`h-[330vh]`, 260vh no celular), `index.css:486-490` (nenhuma altura reduzida para `reduce`).
- Problema: em 330vh de rolagem, os botões ficam clicáveis só nos primeiros ~40vh (≈31vh no celular). O restante da abertura (título que escala 8×, vídeo que troca, frase "Uma rede inteira de parceiros") não tem CTA. Com "reduzir movimento" a abertura continua com 330vh, só trocando opacidade.
- Recomendação: manter um CTA visível durante a abertura (resolve junto com UX-02), reduzir a altura do palco (meta: uma a duas telas) e, com `prefers-reduced-motion`, colapsar para altura automática. A decisão de quanto encurtar é de design; validar a sequência em aparelho.

### Severidade média

**UX-04 | Média | Esforço P | Rótulo "Quero praticar" é ambíguo para um cadastro de espera**
- Onde: `Abertura.tsx:23`, `Planos.tsx:25,67`, `Secoes.tsx:169`, `Rodape.tsx:25`; botão do modal `nuy-contato.js:126` ("Quero conhecer a NUY").
- Problema: "praticar" sugere começar agora ou baixar o app. O que acontece é deixar o contato para o lançamento. O botão do modal usa outro verbo. Nada sob o CTA da abertura explica o resultado.
- Recomendação: microtexto curto junto ao CTA principal ("Deixe seu contato e avisamos no lançamento") e alinhar o verbo do botão do modal ao do gatilho. Rótulos vieram do documento do cliente: **decisão do cliente**.

**UX-05 | Média | Esforço M | Ordem das seções e seção 01 quase vazia**
- Onde: `Videos.tsx:54-58`, `index.css:398` (`min-height:80svh`), `App.tsx:40-49`.
- Problema: a seção 01 gasta 80svh com uma frase de palavras alternadas ("amigos, eventos, acessórios, dicas, saúde, diversão"), pouco concreta. Planos (03) vêm antes de História (05) e Explore (06), ou seja, o preço-benefício aparece antes de o produto ser explicado.
- Recomendação: condensar a 01 (altura menor ou fundir com a abertura, depois de UX-01) e testar a ordem Modalidades, História/Explore, Planos, Parceiros. Sem dados de tráfego, tratar como hipótese: teste A/B com métrica "envios do formulário por visita", só válido com tráfego suficiente.

**UX-06 | Média | Esforço P | Links que prometem uma coisa e levam a outra**
- Onde: `Secoes.tsx:142,148` (Loja: "Comprar no app" → `#baixar`); `Secoes.tsx:85-88` (cartões do Explore apontam para `#historia`, `#videos`, `#premium`, `#loja`, com seta de "ir").
- Problema: no pré-lançamento não há compra; o destino só tem o cadastro. Os cartões do Explore levam a seções não relacionadas ao título do cartão.
- Recomendação: trocar o CTA da Loja por ação de espera ("Quero ser avisado", abrindo o formulário) e tornar os cartões do Explore não clicáveis ou ligá-los ao formulário. Se a loja existe no lançamento ou não: **decisão do cliente**.

**UX-07 | Média | Esforço P | Modal fecha e perde os dados ao soltar o mouse fora**
- Onde: `nuy-contato.js:190`.
- Problema: o fechamento usa `click` com `e.target === fundo`. Selecionar texto num campo e soltar o botão fora da caixa dispara o clique no fundo e fecha o modal com o formulário preenchido. A v2 já trata isso (`desceu`, `nuy-contato.js:186-191` de lá).
- Recomendação: exigir que `mousedown` também tenha começado no fundo.

**UX-08 | Média | Esforço P | Erro de validação fica longe do campo**
- Onde: `nuy-contato.js:236-250`, `:55-56`.
- Problema: uma única mensagem aparece acima do botão, no fim do formulário. Ao enviar, o foco vai ao campo com erro (no alto). No celular o texto fica fora da tela e só a borda vermelha indica o problema. Só o primeiro erro é mostrado; o campo não aponta a mensagem (`aria-describedby`). Em grupo de atividades, o foco vai ao primeiro chip, sem texto ao lado.
- Recomendação: mensagem junto do campo (ou do grupo), ligada por `aria-describedby`, como a v2 já faz. Mensagem global só para falha de envio.

**UX-09 | Média | Esforço P | Tela de sucesso sem anúncio, sem saída clara e sem próximo passo**
- Onde: `nuy-contato.js:277-278`.
- Problema: o foco vai ao botão "×" (não à confirmação), então o leitor de tela anuncia "Fechar" e não "Recebemos seu cadastro". Não há botão "Voltar ao site". O texto não diz quando nem por onde a pessoa será contatada. O valor do app depende de rede de pessoas e não há convite.
- Recomendação: focar o `h2` (já tem `tabindex="-1"`) e marcar `role="status"`; botão primário "Voltar ao site"; opcional "Chame quem treina com você" (compartilhar por WhatsApp, só depois do domínio definitivo). Prazo/canal de resposta: **decisão do cliente**.

**UX-10 | Média | Esforço P | Cidade e estado fixos em Itabaiana/SE**
- Onde: `nuy-contato.js:106-115`.
- Problema: quem mora fora é registrado como Itabaiana/SE sem poder corrigir, o que suja a lista e perde sinal de demanda em outras cidades.
- Recomendação: **decisão do cliente** se a lista aceita outras cidades. Se sim, campo opcional "Moro em outra cidade" (ou volta do seletor, simplificado). Se não, avisar de forma explícita que o lançamento é só em Itabaiana.

**UX-11 | Média | Esforço P | Sem controle visível para pausar movimento (WCAG 2.2.2, nível A)**
- Onde: `midia.ts:59` (`alternarPausa` existe, nenhum componente a usa); vídeos de fundo em `Abertura.tsx:14,17`, `Secoes.tsx:40,71,162`; alternador de palavras `Videos.tsx:31`; fibras `Fibras` em `App.tsx:15`.
- Problema: conteúdo em movimento que começa sozinho, dura mais de 5 s e roda junto de outro conteúdo precisa de mecanismo para pausar, parar ou ocultar. A pausa só existe via `prefers-reduced-motion` e (internamente) via modal aberto.
- Recomendação: botão visível "Pausar animações" ligado a `alternarPausa` (cabeçalho ou canto fixo, ≥ 44 px, com `aria-pressed`). A lógica já existe; falta a interface.

**UX-12 | Média | Esforço P | Sinais de confiança fracos e um texto de rascunho publicado**
- Onde: `Rodape.tsx:55` ("Versão de apresentação"); ausência de aviso de imagens de IA; `Rodape.tsx:40-55`.
- Problema: "Versão de apresentação" numa página pública passa a ideia de rascunho. As fotos e vídeos são gerados por IA (BRIEFING) e a página não avisa; a v2 avisa. Rodapé sem razão social e CNPJ, que já constam nos termos.
- Recomendação: remover "Versão de apresentação"; incluir "Imagens ilustrativas geradas por IA" em tamanho legível; incluir razão social e CNPJ no rodapé. Publicar os dados da empresa e o aviso de IA: **decisão do cliente** (o CNPJ já é público nos documentos legais).

**UX-13 | Média | Esforço M | Nenhuma imagem real do app e nenhuma prova social**
- Onde: página inteira (não há captura de tela, protótipo, parceiro ou número real).
- Problema: o que se vê são fotos de IA. Para um app desconhecido, não ver a interface nem um parceiro real reduz a confiança. Depoimentos de exemplo foram removidos corretamente (BRIEFING).
- Recomendação: **decisão do cliente**: se existir protótipo, incluir 1 a 3 telas; se houver parceiros já confirmados e autorizados, mostrar o nome ou logo; contador de inscritos só se for dado real. Não inventar números.

**UX-14 | Média | Esforço P | Sem WhatsApp como canal de contato**
- Onde: `Rodape.tsx:21` (só `tel:`), `Secoes.tsx:57` (parceiros: e-mail e telefone).
- Problema: para o público local, o WhatsApp é o canal esperado, principalmente para o dono de academia ou arena, que não vai preencher um formulário longo.
- Recomendação: link `wa.me` com mensagem pré-escrita ("Quero ser parceiro NUY") ao lado do telefone. Confirmar que o número (79) 99114-6836 atende por WhatsApp: **decisão do cliente**.

**UX-15 | Média | Esforço M | Custo e coerência do movimento não medidos**
- Onde: `movimento.ts:107-127` (título escala 8×, vídeo troca, scrub), `Abertura.tsx:14-17`, `Secoes.tsx:40,71,162` (3 vídeos de fundo adicionais), `fibras.ts` (WebGL), `Modalidades.tsx` (foto no cursor), pins em `movimento.ts:210-240`.
- Problema: quatro linguagens de movimento (zoom em profundidade, máscara de linhas, foto no cursor, palavras acesas por rolagem) e cinco vídeos de fundo, mais WebGL. Há mitigações (versão leve do vídeo, fibras desligadas em aparelho fraco, pausa fora da tela), mas não há medição em celular intermediário.
- Recomendação: medir FPS e INP em um Android intermediário na rede 4G antes de acrescentar movimento; se a abertura travar, simplificar o título que escala 8× antes de tocar no resto. Não propor troca de stack.

### Severidade baixa

**UX-16 | Baixa | Esforço P | Abas do modal: padrão ARIA incompleto e troca perde dados**
- Onde: `nuy-contato.js:209-211,224`.
- Problema: `role="tablist"/"tab"` sem `tabpanel`, sem `aria-controls` e sem navegação por setas; `render()` recria o formulário, então trocar de aba apaga o que foi digitado.
- Recomendação: usar dois botões com `aria-pressed` (como a v2) e preservar nome e WhatsApp ao trocar.

**UX-17 | Baixa | Esforço P | CTAs repetidos em sequência e selos de loja que parecem clicáveis**
- Onde: `Secoes.tsx:168-171` seguido de `Rodape.tsx:24-27`; `Rodape.tsx:43-44`, `ui.tsx:52`.
- Problema: a seção 09 e o rodapé trazem os mesmos dois botões, um logo abaixo do outro. Os selos da App Store e do Google Play têm aparência de link, mas levam a `#` com `title="Em breve"`.
- Recomendação: no rodapé, link de texto para o excedente; selos com legenda visível "No lançamento" (a v2 usa texto).

**UX-18 | Baixa | Esforço P | FAQ sem resposta sobre dados e sem previsão de lançamento**
- Onde: `Duvidas.tsx:11-18`.
- Problema: o formulário pede WhatsApp e não há "O que fazem com meu número?". "Quando será lançada?" não dá referência de data.
- Recomendação: acrescentar a pergunta de dados (texto com copywriter e lgpd-specialist) e, se houver, a previsão (**decisão do cliente**).

**UX-19 | Baixa | Esforço P | Textos informativos muito pequenos**
- Onde: `index.css:156` (`.rotulo` 12 px), `Abertura.tsx:26` ("Pré-lançamento · Itabaiana/SE" a .8rem em caixa alta sobre vídeo), `index.css:329-330` (selo de plano .68rem), `index.css:354` (`.cartao-n` .72rem).
- Problema: a informação de confiança mais importante da abertura (pré-lançamento em Itabaiana/SE) é a menor e fica sobre vídeo (contraste não medido). Caixa alta com espaçamento largo reduz a leitura em tamanhos pequenos.
- Recomendação: mínimo de 13 px para texto que informa; subir o texto da abertura e garantir fundo escurecido atrás dele.

**UX-20 | Baixa | Esforço P | Contraste do texto de exemplo (placeholder) dos campos**
- Onde: `nuy-contato.js:46` (nenhum estilo de `::placeholder`).
- Problema: o padrão do navegador sobre `#0B0D0E` dá cerca de 4,2:1 (estimativa), abaixo de 4,5:1.
- Recomendação: definir `::placeholder` com cor de contraste ≥ 4,5:1.

**UX-21 | Baixa | Esforço P | CTA muda de cor e de forma ao abrir o modal**
- Onde: botões da página (`index.css:126-135`, pílula branca) × modal (`nuy-contato.js:53`, retângulo laranja, raio ~10 px; cor vinda de `index.html:34`).
- Problema: o botão que o usuário clicou (branco, pílula) vira outro (laranja, cantos menores) no modal.
- Recomendação: usar uma só forma e cor para o primário (pílula, e laranja ou branco, uma das duas) na página e no modal.

**UX-22 | Baixa | Esforço M | Alinhamento no celular diferente da preferência do dono**
- Onde: abertura centralizada (`Abertura.tsx:12`); seções 03 a 09 sem centralização no celular (`Secoes.tsx`, `Planos.tsx`, `Duvidas.tsx`).
- Problema: a preferência para landing pages é centralizar títulos, textos e botões no celular. A página mistura centralizado (abertura) e esquerda (restante). Impressão pela leitura das classes; não confirmada em aparelho.
- Recomendação: centralizar títulos, textos curtos e botões das seções 04, 07, 08 e 09 no celular, mantendo FAQ, tabela e listas à esquerda; ou registrar a exceção em `docs/design/`.

**UX-23 | Baixa | Esforço P | Planos: quatro CTAs idênticos sem registrar o plano de interesse**
- Onde: `Planos.tsx:25,67`.
- Problema: cada plano repete "Quero praticar" e "Valores no lançamento"; o formulário não recebe o plano clicado, perdendo um sinal de qualificação.
- Recomendação: um CTA principal por bloco e "Valores no lançamento" uma vez; se o cliente quiser medir interesse por plano, passar o plano ao formulário (como já é feito com a modalidade). **Decisão do cliente**, pois os planos estão em validação.

## Top 5 de maior impacto em conversão

1. **UX-02**: CTA fixo no cabeçalho (desktop) e navegação ou barra de CTA no celular, onde hoje não há nenhum dos dois.
2. **UX-01**: dizer em uma linha o que é a NUY já na primeira tela e escolher uma assinatura única.
3. **UX-03**: manter o CTA visível durante a abertura e encurtar os 330vh (260vh no celular) de rolagem sem ação.
4. **UX-14**: WhatsApp como canal direto, principalmente para parceiros.
5. **UX-08** (com UX-07 e UX-09): formulário que não perde dados, mostra o erro junto do campo e confirma o envio de forma clara. É o ponto onde a conversão efetivamente acontece.

Hipóteses de ordem e rótulo (UX-04, UX-05) só com teste A/B, hipótese e métrica definidas, e com tráfego suficiente.
