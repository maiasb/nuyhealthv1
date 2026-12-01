# TODO

## Em andamento

## Pendente

- SEO/domínio: definir o domínio final. Então: trocar `noindex` em `app/index.html` (e nas páginas legais, após revisão jurídica), adicionar `canonical`, `og:url`, `og:image`/`twitter:image` (imagem 1200x630 a criar), `sitemap.xml` e a linha `Sitemap:` no `app/public/robots.txt`; enviar o sitemap no Search Console.
- JSON-LD atual é `Organization` (sem endereço). Quando houver endereço/horário reais, migrar para `LocalBusiness` e criar o Perfil da Empresa no Google (NAP igual ao site).
- Performance (recomendado, sem ferramenta/aprovação): recomprimir `logo-hero.webp` (104 KB para ~560 px de exibição), `favicon.ico` (104 KB) e `favicon-512.png` (200 KB); vídeos desktop de esportes (4,5 a 6,6 MB) em ~3 Mbps; autohospedar as fontes Archivo/Manrope (hoje Google Fonts, 2 origens extras); medir Lighthouse mobile (mediana de 3) e CrUX ~28 dias após publicar.

- Vercel (conta maiasb): suspensa por falta de forma de pagamento (402); depois de regularizar, criar projetos ligados a `maiasb/nuyhealthv1` (root `app`) e `maiasb/nuyhealthv2`.
- Branch `atualizacao-nuyvii` no repositório do Igor está sem o commit dos caminhos relativos + workflow do Pages (só no `maiasb/nuyhealthv1`).
- FormSubmit (`app/public/js/nuy-contato.js`): o primeiro envio manda um e-mail de ativação para `comercial@nuyhealth.com.br`; alguém precisa clicar no link para liberar o recebimento.
- Pedido do Igor (WhatsApp, 2026-11-30): renomear `nuyhealth.vercel.app` → `nuyhealthv1` e `nuy4.vercel.app` → `nuyhealthv2` (configuração na Vercel, não no código).
- Avisos do lint: `key` faltando em `src/components/Secoes.tsx:8`; variáveis/expressões sem uso em `public/js/nuy-contato.js`.

## Feito

- 2026-11-30: data de publicação dos termos e da política preenchida (30/11/2026). Regra: atualizar para o dia do push quando o dia mudar.

- 2026-11-30: razão social (ORBE SOLUÇÕES TECNOLÓGICAS LTDA) e CNPJ 70.178.097/0001-02 preenchidos em termos de uso e política de privacidade. Endereço da sede não publicado (decisão de 2026-11-30); trecho "com sede em" removido da política. Idade mínima nos termos: 18 anos.

- 2026-11-30: varredura de desempenho e SEO técnico (`app/index.html`, `app/vercel.json`, `app/public/robots.txt`): title/description reais, Open Graph sem URL/imagem, JSON-LD Organization, preload do pôster e do logo do LCP, cache longo em `/assets` e 7 dias em `/img|video|js|css`; `noindex` mantido de propósito (pré-lançamento).

- 2026-11-30: telefone (79) 99114-6836 adicionado ao rodapé e à seção de parceiros (`Rodape.tsx`, `Secoes.tsx`); e-mail comercial sem marcação `pendente` nos termos (v1 e v2). Resta o áudio de 16 s do Igor, não transcrito.

- 2026-11-30: GitHub Pages: v1 (React) em `maiasb/nuyhealthv1` → odevmaia.com.br/nuyhealthv1/ (workflow `.github/workflows/pages.yml`); v2 (lite, estático) em `maiasb/nuyhealthv2` → odevmaia.com.br/nuyhealthv2/. Caminhos de assets do React passaram a relativos.
- 2026-11-30: `app/` sincronizado com a pasta `nuyvii` (seções Modalidades e Dúvidas, formulário de contato, vídeos para celular, remoção de vídeos sem uso).
