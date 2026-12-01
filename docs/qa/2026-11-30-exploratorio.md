# QA exploratório: NUY Health v1 (React + Vite)

Data: 2026-11-30 (continuou em 2026-12-01). Analista: dev-qa. Nenhum código foi alterado. Nenhum formulário foi enviado.

## 1. Escopo e regras do ensaio

- URL: https://odevmaia.com.br/nuyhealthv1/ (GitHub Pages, produção de pré-lançamento, sem dado real). Commit testado: o publicado no dia (igual ao último commit, conforme informado).
- Referência de comportamento: `BRIEFING.md` (não há spec com CA/RN). Pendências do `TODO.md` não foram reportadas como bug.
- Navegador: Chrome 158 (Linux). Desktop: viewport real ~1568x715 (a janela não ficou em 1440 exato).
- Celular: `resize_window` não altera o viewport neste ambiente. Usei uma página local com `iframe` de 390 px de largura (media queries respondem à largura do iframe). Não há emulação de toque (`pointer: coarse`), teclado virtual nem aparelho real.
- Formulários: abri, fechei (Esc, X, clique fora), naveguei por Tab, troquei de aba e digitei só texto fictício. Não cliquei em "enviar" (o clique foi bloqueado de propósito pelo ambiente por risco de envio real). A lógica de validação, envio, sucesso e erro foi avaliada lendo `app/public/js/nuy-contato.js`.
- O que ficou fora: pasta `site/`, Lighthouse, medição de desempenho.

## 2. Matriz de cobertura

| Área | Cenário | Resultado | Evidência |
|---|---|---|---|
| Carregamento | Console sem erros, desktop e celular | Passou | Recarga com rastreio: nenhuma mensagem de console |
| Carregamento | Requisições (fontes, imagens, JS, CSS, vídeo) sob `/nuyhealthv1/` | Passou | 18 requisições (desktop) e 19 (celular): todas 200/206; `curl` nos favicons e fontes: 200 |
| Carregamento | HTML publicado com caminhos `/nuyhealthv1/...` | Passou | `curl` do HTML mostra prefixo correto (o `index.html` do código-fonte usa `/img/...`, o build reescreve) |
| Navegação | Menu desktop: Planos, Lançamento | Passou | Captura: chega em Planos e em "Participe do lançamento" |
| Navegação | Menu desktop: Fique por dentro | Falhou | QA-04 |
| Navegação | Links diretos `#premium`, `#duvidas`, `#parceiros`, `#loja`, `#explore` | Passou | Capturas: chegam na seção certa |
| Navegação | Menu no celular | Falhou | QA-05 |
| Navegação | Rodapé, termos e política abrem; `index.html` de volta | Passou (parcial) | `curl` 200 e links relativos corretos; leitura visual das páginas legais não feita |
| Navegação | Índice lateral "01 / 09" | Passou | Captura: acompanha a seção ("Fique por dentro", "Planos", "Parceiros") |
| Formulário | Abrir por botão (mouse e Enter) | Passou | Capturas |
| Formulário | Fechar por Esc | Passou | Captura |
| Formulário | Fechar por clique fora | Passou | Funciona; mas veja QA-02 |
| Formulário | Foco inicial e foco preso (Tab dentro da janela) | Passou | Captura: Tab percorre os chips dentro do modal |
| Formulário | Foco devolvido ao botão de origem | Falhou | QA-03 |
| Formulário | Validação de obrigatórios e mensagens | Não testado na tela (envio bloqueado); revisado no código | Lógica coerente, mensagens em português |
| Formulário | Máscara/validação de telefone | Falhou | QA-01 |
| Formulário | Modal no celular (390 px): gaveta, rolagem interna | Passou | Capturas do iframe |
| Interações | Cartões de modalidades abrem o formulário com a atividade marcada | Passou (código) | `ATIV` mapeia corrida, vôlei, futebol, ciclismo, natação, musculação; não cliquei |
| Interações | Carrossel de Planos no celular | Passou (parcial) | Visual correto; setas e dots não exercitados |
| Interações | Tabela de planos no desktop | Passou | Captura |
| Interações | FAQ (sanfona) | Passou (código) | `aria-expanded` e `aria-controls` corretos; não cliquei no v1 |
| Bordas | Rolagem rápida, recarregar no meio | Passou (parcial) | Links diretos com recarga funcionaram |
| Bordas | Navegação só por teclado | Passou (parcial) | Skip link, logo, menu e botões do herói mostram foco visível |
| Bordas | prefers-reduced-motion | Não testado ao vivo; lido no código | `reduz` é lido uma vez no carregamento (não reage a mudança com a página aberta) |
| Conteúdo | Telefone, e-mail, CNPJ | Passou | (79) 99114-6836, comercial@nuyhealth.com.br e CNPJ 70.178.097/0001-02 iguais em página, termos e política |
| Conteúdo | Idade mínima | Falhou | QA-07 |

CA/RN sem cenário: não se aplica (não há CA/RN formais).

## 3. Bugs

### QA-01 Telefone aceita qualquer texto e não tem máscara
- Severidade: Alta. Justificativa: o objetivo da página é captar contato; o WhatsApp é obrigatório e fica sem validação, e o aviso "Confira o WhatsApp com DDD" nunca aparece.
- Ambiente: desktop e celular, Chrome 158. Em outros navegadores: não testado.
- Passos: 1) Abrir "Quero praticar". 2) No WhatsApp, digitar "abc" ou "123". 3) Preencher o restante e enviar (não enviei; reproduzi o motivo em página de teste local).
- Esperado (BRIEFING e mensagem do próprio código): só telefone com DDD; erro "Confira o WhatsApp com DDD, por exemplo (79) 9 0000-0000.".
- Obtido: o atributo `pattern="[\d\s()+.-]{10,}"` é inválido na sintaxe atual do Chrome (flag `v`: `(`, `)` e `-` precisam de escape dentro de classe). O navegador ignora o padrão. Teste local no Chrome 158: `"abc"`, `"abcdefghijkl"` e `"123"` retornam `checkValidity() = true`; o erro do Chrome foi `Invalid regular expression: /^(?:[\d\s()+.-]{10,})$/v: Invalid character in character class`. Qualquer texto não vazio passa. O código também não aplica máscara ao digitar (o v2 aplica).
- Evidência: teste local (`checkValidity` de 5 valores) e leitura de `nuy-contato.js`, constante `zap`.
- Frequência: sempre.
- Dono provável: dev-react (script de contato). Regressão sugerida (dev-tests): E2E que digita "abc" e "123" no WhatsApp e espera a mensagem de erro sem chamar o endpoint.

### QA-02 Soltar o clique fora da janela, depois de selecionar texto no campo, fecha o formulário e perde o que foi digitado
- Severidade: Média.
- Ambiente: desktop, Chrome 158.
- Passos: 1) Abrir "Quero praticar". 2) Digitar no Nome. 3) Arrastar o mouse de dentro do campo para fora da caixa (seleção de texto) e soltar.
- Esperado: a janela só fecha quando o clique começa e termina no fundo (o v2 já faz isso).
- Obtido: a janela fechou. Ao reabrir, o formulário é redesenhado vazio. Código: o `click` no fundo compara só `e.target === fundo`.
- Evidência: captura depois do arrasto (página inicial sem modal). Não verifiquei visualmente o texto digitado antes do arrasto.
- Frequência: sempre que o arrasto termina no fundo.
- Dono provável: dev-react. Regressão (dev-tests): E2E com `mousedown` no campo e `mouseup` no fundo, esperando o modal aberto.

### QA-03 Ao fechar o formulário, o foco não volta ao botão que o abriu
- Severidade: Média (acessibilidade e uso por teclado).
- Ambiente: desktop, Chrome 158.
- Passos: 1) Com Tab, chegar em "Quero praticar" do herói e abrir com Enter. 2) Fechar com Esc. 3) Apertar Tab.
- Esperado: foco visível no botão de origem e o Tab seguinte vai para "Quero ser parceiro" do herói.
- Obtido: nenhum anel de foco no botão após Esc; o Tab seguinte rolou a página e foi para "Quero ser parceiro" da seção 04 (Parceiros). Reproduzi duas vezes (uma com clique de mouse, outra com Enter).
- Evidência: capturas após Esc e após Tab. Causa não investigada (o código chama `voltar.focus()`).
- Frequência: nas duas tentativas.
- Dono provável: dev-react (com dev-uiux para o critério). Regressão: teste de teclado que confere `document.activeElement` após fechar.

### QA-04 Menu "Fique por dentro" leva para a cena anterior
- Severidade: Média.
- Ambiente: desktop.
- Passos: 1) Abrir a página no topo. 2) Clicar em "Fique por dentro" no cabeçalho (ou abrir `.../nuyhealthv1/#videos`).
- Esperado: chegar ao título "Aqui você encontra [palavra]" (seção 01).
- Obtido: a página para em "UMA REDE INTEIRA DE PARCEIROS." (segunda cena da abertura). O título da seção 01 só aparece depois de rolar mais ~5 passos da roda. Planos, Lançamento e os links diretos das outras seções chegam certo.
- Evidência: duas capturas (clique e link direto) mostrando a cena da rede; captura seguinte já com a seção 01.
- Frequência: sempre.
- Dono provável: dev-react (posição do âncora com a abertura fixada pelo ScrollTrigger). Regressão: E2E que clica no item e confere que `#videos-titulo` está visível.

### QA-05 No celular não existe menu de navegação
- Severidade: Média. Justificativa: a página é longa (9 seções) e o único atalho são os botões de ação; sem contorno para ir a Planos, Parceiros ou Dúvidas.
- Ambiente: celular (iframe 390 px).
- Passos: abrir a página em 390 px e olhar o cabeçalho.
- Esperado (BRIEFING: menu com seções): algum acesso às seções.
- Obtido: cabeçalho só com logo e "Conexões para viver melhor". O `nav` usa `hidden ... lg:flex` e não há botão de menu. (O v2 tem menu.) A decisão de produto fica com o arquiteto-specs/dev-uiux: pode ser intencional.
- Evidência: captura do iframe 390 px.
- Dono provável: dev-uiux (decisão) e dev-react.

### QA-06 Páginas antigas publicadas com vídeos quebrados
- Severidade: Média (baixa exposição, pois têm `noindex` e não são linkadas).
- Ambiente: desktop.
- Passos: abrir `/nuyhealthv1/versao-2.html` e `/nuyhealthv1/versao-anterior.html`.
- Esperado: não publicar páginas descontinuadas, ou ao menos sem recurso quebrado.
- Obtido: as duas respondem 200 e pedem `video/avatar360.mp4`, `video/esportes/academia.mp4`, `video/pordentro.mp4` e `video/videochamada.mp4`, que retornam 404 (o BRIEFING diz que esses vídeos foram removidos). Também carregam Google Fonts externos (contradiz a política da v1 só por escolha de texto) e não têm o formulário de contato.
- Evidência: `curl` dos recursos (404). Não abri as páginas no navegador.
- Dono provável: dev-devops (publicação) / dev-react.

### QA-07 Termos e Política: idade mínima contraditória e aviso de "modelo para revisão" visível
- Severidade: Média (conteúdo jurídico; encaminhar ao lgpd-specialist).
- Ambiente: desktop (texto lido no HTML publicado e no código).
- Obtido: Termos seção 2 e Política (seção de crianças e adolescentes): "destinado a maiores de 18 anos" e, na frase seguinte, "Adolescentes precisam da autorização de um dos pais". As duas frases se contradizem. Os dois documentos também exibem o aviso "Modelo para revisão jurídica... Os trechos destacados entre colchetes devem ser preenchidos", mas não restam colchetes no texto. A Política descreve a coleta como "nome, WhatsApp, e-mail, cidade e esporte principal", enquanto o formulário coleta atividades de interesse, rotina e opção de WhatsApp (já anotado no BRIEFING como pendente). Os dados de CNPJ, e-mail e razão social estão consistentes com a página.
- Esperado: texto coerente e sem aviso interno antes de divulgar.
- Dono provável: lgpd-specialist (texto) e docs-handoff/dev-react (publicar).

## 3.1 Melhorias (não são defeitos)

- M-01 Rodapé mostra "Versão de apresentação" ao público.
- M-02 Selos App Store e Google Play parecem clicáveis; o link está desativado e só há `title="Em breve"` (invisível no toque). Mostrar "Em breve" na tela.
- M-03 Cartões do Explore apontam para seções pouco ligadas ao tema ("Performance e IA" leva a `#videos`; "Comunidade" a `#historia`).
- M-04 Tabela de planos: Premium e Gold têm as mesmas linhas (a diferença só aparece no texto "atendimento prioritário"). No v2 há linhas próprias. Alinhar v1 e v2.
- M-05 Planos no celular: todos os cartões têm o botão "Quero praticar"; o campo `cta` dos dados ("Assinar Gold") não é usado. Sem problema, só dado morto.
- M-06 FAQ "Quem vê a minha localização?" promete controle de privacidade que ainda não existe; validar com o cliente antes de publicar.
- M-07 Imagens geradas por IA sem aviso (o v2 tem "Fotos ilustrativas geradas por IA").
- M-08 Campos de texto sem `maxlength` (só o v2 limita um campo); texto muito longo vai inteiro ao e-mail.
- M-09 `prefers-reduced-motion` é lido uma vez; mudar a preferência com a página aberta não tem efeito até recarregar (o v2 reage ao vivo).
- M-10 Sem página 404 própria (GitHub Pages mostra a padrão).

## 4. Sessão exploratória

Charter: tentar usar a página como visitante com pressa, no desktop e em 390 px, por 30 min.
- Tentei: links diretos com recarga, menu a partir do topo, Tab do início ao herói, abrir e fechar o modal por clique, Enter, Esc e arrasto, trocar de aba, ler os campos em 390 px, rolar o modal no celular.
- Não quebrou: carregamento, console, fontes, links diretos de seção, tabela de planos, rolagem do modal no celular, foco preso dentro do modal.
- Não executei: clicar em enviar, duplo clique no envio (protegido por `disabled` no código), perda de conexão, sessão (não existe), zoom de 200%.

## 5. Não testado e por quê

- Envio real, mensagens de sucesso/erro na tela e FormSubmit (risco de e-mail real ao cliente). Código revisado: duplo envio é impedido (`disabled`), erro de rede restaura o botão e mostra mensagem com o e-mail, sucesso troca o corpo da janela. FormSubmit ainda não está ativado (pendência conhecida).
- Safari/iOS, Firefox, aparelho real, toque, teclado virtual: sem acesso. O `pattern` inválido (QA-01) pode se comportar diferente fora do Chrome.
- Vídeos de esportes (reprodução, loop, versão `-cel`), carrosséis (arrastar, setas, dots), FAQ no v1: não exercitados no navegador.
- Leitor de tela, zoom 200%, contraste medido, prefers-reduced-motion ao vivo.

## 6. Lacunas de automação (para o dev-tests)

- Validação do WhatsApp e demais obrigatórios no modal (sem enviar: interceptar o endpoint).
- Foco preso e devolvido ao fechar; fechar por Esc, X e clique fora (incluindo arrasto).
- Âncoras do menu chegam ao título da seção.
- Smoke de recursos 200 sob o subcaminho `/nuyhealthv1/`.
- Comando recomendado para quando o usuário permitir: `npm run test` ou o E2E do projeto (não executei; ainda não verifiquei quais scripts existem).

## 7. Parecer de liberação

GO com ressalvas para continuar no ar como pré-lançamento, sem divulgação ampla enquanto QA-01 estiver aberto.
- Bloqueantes: nenhum.
- Alto: QA-01 (telefone sem validação). Corrigir antes de impulsionar o link, pois gera lead inútil.
- Médios para a próxima rodada: QA-02, QA-03, QA-04, QA-05, QA-06, QA-07.
- Decisão final é do usuário. Reverificação: refazer os passos de cada QA após a correção.
