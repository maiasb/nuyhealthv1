# TODO

## Em andamento

## Pendente

- Encarregado de dados (validar com advogado/lgpd-specialist): seção removida da política em 2026-11-30 e contato dos direitos do titular trocado por comercial@nuyhealth.com.br. Decidir se a ORBE (ME) está dispensada pela Resolução CD/ANPD nº 2/2022 — a dispensa não vale para tratamento de alto risco (dados de saúde do app). Se não estiver, indicar o encarregado e recolocar a seção com nome e e-mail.
- FormSubmit (provisório): adotado nos formulários e citado na política (seções 2 e 7). O site do fornecedor (operado sob a marca Devro LABS) não informa país, servidores nem retenção dos envios. Reavaliar por alternativa com garantias claras (ex.: endpoint próprio na Vercel enviando por e-mail transacional) quando houver backend ou antes do lançamento.
- Lista de fornecedores na política (seção 7): hoje só FormSubmit. Completar com a validação jurídica: hospedagem (Vercel, EUA), e-mail do domínio (Hostinger), Google Fonts nas páginas antigas versao-2/versao-anterior (só v1) e os fornecedores do app (pagamento, IA, videochamada, mensagens, análise) quando forem contratados.

- SEO/domínio: definir o domínio final. Então: trocar `noindex` em `app/index.html` (e nas páginas legais, após revisão jurídica), adicionar `canonical`, `og:url`, `og:image`/`twitter:image` (imagem 1200x630 a criar), `sitemap.xml` e a linha `Sitemap:` no `app/public/robots.txt`; enviar o sitemap no Search Console.
- JSON-LD atual é `Organization`. Endereço não será publicado (decisão de 2026-11-30). Cliente informar horário e redes sociais: então acrescentar `sameAs`, preencher os endereços em `REDES` (`app/src/lib/ambiente.ts`) para ligar os ícones da seção de parceiros (Instagram, Facebook, TikTok e YouTube, hoje sem link) e criar o Perfil da Empresa no Google como empresa que atende na região (telefone igual ao site; o cadastro do CNPJ está com (79) 9114-6836, sem o 9).
- Revisão jurídica de `app/termos-de-uso.html` e `app/politica-de-privacidade.html`; depois trocar `noindex,nofollow` por `index,follow` nelas.
- Performance: `favicon-512.png` (200 KB) e `logo-hero.webp` (103 KB) já estão bem comprimidos (reencode ganhou <5%); só reduzir com outra arte. Medir Lighthouse mobile (mediana de 3) e CrUX ~28 dias após publicar.

- Vercel (conta maiasb): suspensa por falta de forma de pagamento (402); depois de regularizar, criar projetos ligados a `maiasb/nuyhealthv1` (root `app`) e `maiasb/nuyhealthv2`.
- Branch `atualizacao-nuyvii` no repositório do Igor está sem o commit dos caminhos relativos + workflow do Pages (só no `maiasb/nuyhealthv1`).
- FormSubmit (`app/public/js/nuy-contato.js`): o primeiro envio manda um e-mail de ativação para `comercial@nuyhealth.com.br`; alguém precisa clicar no link para liberar o recebimento.
- Pedido do Igor (WhatsApp, 2026-11-30): renomear `nuyhealth.vercel.app` → `nuyhealthv1` e `nuy4.vercel.app` → `nuyhealthv2` (configuração na Vercel, não no código).

## Feito

- 2026-11-30: ícones de redes na seção de parceiros: Instagram, Facebook, TikTok e YouTube (LinkedIn removido), sem link até o cliente enviar os endereços.

- 2026-11-30: política de privacidade sem a seção do encarregado (contato: comercial@nuyhealth.com.br), FormSubmit na lista de fornecedores, idade mínima 18.

- 2026-11-30: fontes Archivo/Manrope autohospedadas em `app/public/fonts/` (home e páginas legais, sem Google Fonts; cache 1 ano em `vercel.json`); `favicon.ico` só com 16/32/48 px (105 KB → 7 KB, quadros originais); vídeos desktop de esportes reencodados H.264 CRF 26 (20,8 MB → 10,8 MB, SSIM ≥ 0,974); avisos do oxlint zerados (`Secoes.tsx`, `nuy-contato.js`).

- 2026-11-30: data de publicação dos termos e da política preenchida (30/11/2026). Regra: atualizar para o dia do push quando o dia mudar.

- 2026-11-30: razão social (ORBE SOLUÇÕES TECNOLÓGICAS LTDA) e CNPJ 70.178.097/0001-02 preenchidos em termos de uso e política de privacidade. Endereço da sede não publicado (decisão de 2026-11-30); trecho "com sede em" removido da política. Idade mínima nos termos: 18 anos.

- 2026-11-30: varredura de desempenho e SEO técnico (`app/index.html`, `app/vercel.json`, `app/public/robots.txt`): title/description reais, Open Graph sem URL/imagem, JSON-LD Organization, preload do pôster e do logo do LCP, cache longo em `/assets` e 7 dias em `/img|video|js|css`; `noindex` mantido de propósito (pré-lançamento).

- 2026-11-30: telefone (79) 99114-6836 adicionado ao rodapé e à seção de parceiros (`Rodape.tsx`, `Secoes.tsx`); e-mail comercial sem marcação `pendente` nos termos (v1 e v2). Resta o áudio de 16 s do Igor, não transcrito.

- 2026-11-30: GitHub Pages: v1 (React) em `maiasb/nuyhealthv1` → odevmaia.com.br/nuyhealthv1/ (workflow `.github/workflows/pages.yml`); v2 (lite, estático) em `maiasb/nuyhealthv2` → odevmaia.com.br/nuyhealthv2/. Caminhos de assets do React passaram a relativos.
- 2026-11-30: `app/` sincronizado com a pasta `nuyvii` (seções Modalidades e Dúvidas, formulário de contato, vídeos para celular, remoção de vídeos sem uso).
