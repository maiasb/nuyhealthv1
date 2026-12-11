# TODO

## Em andamento

## Pendente
- Fora do escopo por enquanto (decisão de 2026-12-07): Vercel e repositório do Igor. Itens retomados só quando o Caio pedir.
- Respostas do cliente (e-mail de 04/12/2026), prazo pedido: domingo 06/12/2026.
  - SEO, medir depois da publicação (dev-performance-seo): LCP antes/depois da pré-renderização; os selos App Store/Google Play do rodapé agora saem com `<link rel="preload">` (React 19 no renderToString) — avaliar `loading="lazy"` neles. Opcional (dev-tests): e2e que abre o build e falha com erro de hidratação no console.
  - Search Console (divisão combinada em 2026-12-11): a NUY cadastra nuyhealth.com.br na conta Google dela e nos passa o código TXT de verificação; nós colocamos o TXT no DNS da Hostinger (DNS é nosso; não tocar em MX, SPF, DKIM, DMARC). Depois que a NUY nos adicionar como usuário: enviar https://nuyhealth.com.br/sitemap.xml e acompanhar.
  - Resumo de SEO e pontos para o Perfil da Empresa no Google enviados ao time da NUY em documento (2026-12-11): telefone (79) 99114-6836 igual ao site, perfil de área atendida sem endereço, nome "NUY Health", horário exato (trazer para o site), mesmas redes. Pendente decisão do cliente: title com "Itabaiana/SE".
  - Logo: o cliente tem as marcas em SVG — receber os arquivos e trocar a reconstrução (`img/logo-*.webp`, favicon).
  - Perfil da Empresa no Google criado como "Nuy Health"; falta completar (horário comercial, telefone igual ao site, área atendida, site). Tarefa do cliente/Mário.
  - Aguardando cliente: encarregado de dados (jurídico), fornecedores do app (pagamento, mensagens, videochamada em teste; nomes quando contratados), preços/datas/links das lojas (sócios), destino das páginas antigas (cliente diz estar "privada"; confirmar a que se refere).
- Revisão (opcionais): cursor pula para o fim ao editar no meio do telefone; "+55" digitado à mão é cortado pela máscara; reverificar em aparelho real/Safari o foco ao fechar o modal.
- Revisão (opcional): link `#videos` em `app/src/lib/movimento.ts` não move o foco nem atualiza o hash e ignora Ctrl/Cmd+clique.

- UX-01 (parcial): H1 visível no hero desde 2026-12-07; falta o cliente escolher a assinatura principal ("Conexões para viver melhor" × "Treine junto. Evolua conectado."). dev-uiux aprovar tamanho/espaçamento do H1 entre logo e slogan.
- UX-03 (implementada 2026-12-07): validar em aparelho real o item 5 de `docs/design/abertura-cta.md` (barra de endereço iOS/Android, peteleco de rolagem, toque durante a inércia, fluidez do zoom, iPhone SE/deitado, contraste do "Quero ser parceiro" sobre o vídeo — CA-V9). Não conferido no navegador: modo reduzir movimento (CA-V7) e teclado (CA-V8).
- Retirar o aviso "Versão preliminar, em revisão" das páginas legais após a revisão do advogado. Validar com advogado: exceção de guarda por obrigação legal e eliminação de dados de menor (Política §11, comentário no HTML).
- Política §2 e §6 refletem o formulário atual (cidade/UF do IBGE com padrão Itabaiana/SE); se `nuy-contato.js` mudar (campos, cidade, FormSubmit), reajustar a política no mesmo trabalho.
- Antes de divulgar (v1 e v2): envio de teste combinado com o cliente. O primeiro envio manda um e-mail de ativação do FormSubmit para `comercial@nuyhealth.com.br`; alguém precisa clicar no link para liberar o recebimento. Validar sucesso/erro.
- Demais achados (médios/baixos): `docs/ux/2026-11-30-auditoria-ux.md` e `docs/qa/2026-11-30-exploratorio.md`.

- Encarregado de dados (validar com advogado/lgpd-specialist): seção removida da política em 2026-11-30 e contato dos direitos do titular trocado por comercial@nuyhealth.com.br. Decidir se a ORBE (ME) está dispensada pela Resolução CD/ANPD nº 2/2022 — a dispensa não vale para tratamento de alto risco (dados de saúde do app). Se não estiver, indicar o encarregado e recolocar a seção com nome e e-mail.
- FormSubmit (provisório): adotado nos formulários e citado na política (seções 2 e 7). O site do fornecedor (operado sob a marca Devro LABS) não informa país, servidores nem retenção dos envios. Reavaliar por alternativa com garantias claras (ex.: endpoint próprio enviando por e-mail transacional) quando houver backend ou antes do lançamento.
- Lista de fornecedores na política (seção 7): hoje só FormSubmit. Completar com a validação jurídica: hospedagem (GitHub Pages, EUA), e-mail do domínio (Hostinger) e os fornecedores do app (pagamento, IA, videochamada, mensagens, análise) quando forem contratados. Incluir também que o FormSubmit recebe o IP e dados técnicos de quem envia (observação do dev-reviewer, 2026-12-01).

- Revisão jurídica de `app/termos-de-uso.html` e `app/politica-de-privacidade.html`; depois trocar `noindex,nofollow` por `index,follow` nelas.
- Performance: `favicon-512.png` (200 KB) e `logo-hero.webp` (103 KB) já estão bem comprimidos (reencode ganhou <5%); só reduzir com outra arte. Medir Lighthouse mobile (mediana de 3) e CrUX ~28 dias após publicar.


## Feito

- 2026-12-07: UX-03 (spec do dev-uiux em `docs/design/abertura-cta.md`): botões do hero e "Pré-lançamento" visíveis e clicáveis em toda a abertura; cabeçalho não recolhe durante o palco; palco 330vh→230vh (≥768px) e 260vh→200vh (<768px), mesmos marcos da timeline; com reduzir movimento a abertura vira fluxo normal. Conferido no preview em 360×640, 390×844, 768 e 1422 px: botões clicáveis em 0/25/50/75/98% (elementFromPoint), altura 2,0/2,3×, frase 82–129 px acima dos botões, sem erro no console.

- 2026-12-07: SEO da home: pré-renderização no build (plugin `nuy-pre-renderizar` em `vite.config.ts` + `src/entry-server.tsx`, `hydrateRoot` em `main.tsx`; código que lia o navegador passou para efeitos/`useHidratado`); H1 visível "Parceiros de treino, quadras e eventos em Itabaiana/SE, num só app" (logo fora do h1, com alt); title "App de esportes e treino em Itabaiana/SE | NUY Health" (trocado no mesmo dia, a pedido do Caio, por "NUY - Treine junto. Evolua conectado.") e nova description; removidas `versao-2.html`, `versao-anterior.html` e os scripts que só elas usavam (QA-06). Conferido no preview: sem erro de hidratação no console, vídeos e modal ok, 360px e 390px sem corte.

- 2026-12-07: removido na Hostinger o redirecionamento 301 nuyhealth.com.br → "https://fredgentil@gmail.com" (mandava ao Gmail quem ainda tinha o IP antigo em cache). Zona conferida depois: A do GitHub, sem AAAA, MX e www intactos.

- 2026-12-07: virada para nuyhealth.com.br: workflow do Pages com `--base=/`, home com `index,follow,max-image-preview:large`, domínio no Pages do `maiasb/nuyhealthv1` com certificado emitido (apex e www) e HTTPS obrigatório. Conferido com curl nos IPs do GitHub: home, assets, sitemap e robots 200; http→https e www→apex 301; odevmaia.com.br/nuyhealthv1/ → nuyhealth.com.br.

- 2026-12-07: DNS de nuyhealth.com.br na Hostinger: removidos A @ 2.57.91.91, AAAA @ 2a02:4780:84::32 e CNAME www→nuyhealth.com.br; criados A @ 185.199.108–111.153, CNAME www→maiasb.github.io e TXT `_github-pages-challenge-maiasb`. E-mail (MX, SPF, DKIM, DMARC) e Resend intactos. Domínio verificado em GitHub Settings → Pages. Conferido no autoritativo e no 8.8.8.8.

- 2026-12-07: preparação para nuyhealth.com.br: canonical, og:url, og:image/twitter:image (`img/og-nuy-health.jpg`, 1200x630, pôster + logo da v1; a imagem da v2 parecia foto real de outra cidade), `url`/`logo` no JSON-LD, `sitemap.xml` e linha `Sitemap:` no robots.txt. `noindex` mantido até a virada.

- 2026-12-05: redes sociais ligadas (e-mail do Mário, 03/12/2026): Instagram/YouTube @somosnuy, TikTok @nuyhealth, Facebook; ícones da seção Parceiros com link e `sameAs` no JSON-LD.

- 2026-12-05: ajustes pelas respostas do cliente (e-mail de 04/12/2026): v1 como versão principal; cabeçalho com "Quero praticar", Parceiros, Modalidades e Dúvidas no menu e menu em tela cheia no celular, trazidos da v2 (UX-02/QA-05); formulário com estado e cidade (lista do IBGE) já em Itabaiana/SE; "Atendimento em horário comercial" no rodapé; aviso "Imagens ilustrativas, geradas por inteligência artificial." no rodapé (troca "Versão de apresentação"); Política §2/§6 com o IBGE; datas das páginas legais em 05/12/2026; formulário de parceiro mantém os 7 obrigatórios (decisão do cliente).

- 2026-12-01: aviso das páginas legais trocado de "Modelo para revisão jurídica" para "Versão preliminar, em revisão. Pode ser atualizada antes do lançamento." Retirar após a revisão do advogado ou na publicação definitiva.

- 2026-12-01: pós-revisão (dev-reviewer): máscara do WhatsApp só descarta o 55 com "+" ou entrada de uma vez (colar/autopreencher), preservando DDD 55; `nuy-contato.js?v=2` em `app/index.html` contra cache; indentação. Veredito do revisor: pode ir para commit.

- 2026-12-01: correções de QA/UX do formulário e da navegação (`app/public/js/nuy-contato.js`, `app/src/lib/movimento.ts`, `Rodape.tsx`, `Secoes.tsx`): WhatsApp validado por dígitos (DDD + 10–11 dígitos, +55 descartado, máscara) com erro junto ao campo (aria-invalid/aria-describedby, foco no primeiro inválido); fundo do modal só fecha se o clique começou nele; foco volta ao botão de origem; "Fique por dentro" (e o bloco Performance e IA do Explore) rola até a seção 01; sucesso com foco no título e botão "Voltar ao site"; link `wa.me` no rodapé e em Parceiros (QA-01, QA-02/UX-07, QA-03, QA-04, UX-08/UX-09, UX-14). Resta reverificar o QA-03 em aparelho/navegador real (no Chrome headless o foco já voltava; o código agora reforça o retorno).

- 2026-12-01: Termos §2 e Política §11 (v1 e v2): idade mínima 18 anos, sem exceção para adolescentes; §11 diz que menores não são público-alvo e que dados de menor identificados serão eliminados. Política §2 (v1): coleta do site descrita conforme o formulário (campos, Itabaiana/SE fixo, tipo de contato, data, página de origem, opção de novidades pelo WhatsApp). Data atualizada para 01/12/2026. Texto continua rascunho pendente de revisão jurídica.

- 2026-12-01: auditoria UI/UX (dev-uiux, estática) e QA exploratório (dev-qa, Chrome) da v1 — `docs/ux/2026-11-30-auditoria-ux.md`, `docs/qa/2026-11-30-exploratorio.md`. Parecer QA: GO com ressalvas (sem divulgação ampla até QA-01).

- 2026-11-30: ícones de redes na seção de parceiros: Instagram, Facebook, TikTok e YouTube (LinkedIn removido), sem link até o cliente enviar os endereços.

- 2026-11-30: política de privacidade sem a seção do encarregado (contato: comercial@nuyhealth.com.br), FormSubmit na lista de fornecedores, idade mínima 18.

- 2026-11-30: fontes Archivo/Manrope autohospedadas em `app/public/fonts/` (home e páginas legais, sem Google Fonts; cache 1 ano em `vercel.json`); `favicon.ico` só com 16/32/48 px (105 KB → 7 KB, quadros originais); vídeos desktop de esportes reencodados H.264 CRF 26 (20,8 MB → 10,8 MB, SSIM ≥ 0,974); avisos do oxlint zerados (`Secoes.tsx`, `nuy-contato.js`).

- 2026-11-30: data de publicação dos termos e da política preenchida (30/11/2026). Regra: atualizar para o dia do push quando o dia mudar.

- 2026-11-30: razão social (ORBE SOLUÇÕES TECNOLÓGICAS LTDA) e CNPJ 70.178.097/0001-02 preenchidos em termos de uso e política de privacidade. Endereço da sede não publicado (decisão de 2026-11-30); trecho "com sede em" removido da política. Idade mínima nos termos: 18 anos.

- 2026-11-30: varredura de desempenho e SEO técnico (`app/index.html`, `app/vercel.json`, `app/public/robots.txt`): title/description reais, Open Graph sem URL/imagem, JSON-LD Organization, preload do pôster e do logo do LCP, cache longo em `/assets` e 7 dias em `/img|video|js|css`; `noindex` mantido de propósito (pré-lançamento).

- 2026-11-30: telefone (79) 99114-6836 adicionado ao rodapé e à seção de parceiros (`Rodape.tsx`, `Secoes.tsx`); e-mail comercial sem marcação `pendente` nos termos (v1 e v2). Resta o áudio de 16 s do Igor, não transcrito.

- 2026-11-30: GitHub Pages: v1 (React) em `maiasb/nuyhealthv1` → odevmaia.com.br/nuyhealthv1/ (workflow `.github/workflows/pages.yml`); v2 (lite, estático) em `maiasb/nuyhealthv2` → odevmaia.com.br/nuyhealthv2/. Caminhos de assets do React passaram a relativos.
- 2026-11-30: `app/` sincronizado com a pasta `nuyvii` (seções Modalidades e Dúvidas, formulário de contato, vídeos para celular, remoção de vídeos sem uso).
