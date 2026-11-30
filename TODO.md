# TODO

## Em andamento

## Pendente

- Vercel (conta maiasb): suspensa por falta de forma de pagamento (402); depois de regularizar, criar projetos ligados a `maiasb/nuyhealthv1` (root `app`) e `maiasb/nuyhealthv2`.
- Branch `atualizacao-nuyvii` no repositório do Igor está sem o commit dos caminhos relativos + workflow do Pages (só no `maiasb/nuyhealthv1`).
- FormSubmit (`app/public/js/nuy-contato.js`): o primeiro envio manda um e-mail de ativação para `comercial@nuyhealth.com.br`; alguém precisa clicar no link para liberar o recebimento.
- Pedido do Igor (WhatsApp, 2026-11-30): renomear `nuyhealth.vercel.app` → `nuyhealthv1` e `nuy4.vercel.app` → `nuyhealthv2` (configuração na Vercel, não no código).
- Avisos do lint: `key` faltando em `src/components/Secoes.tsx:8`; variáveis/expressões sem uso em `public/js/nuy-contato.js`.

## Feito

- 2026-11-30: telefone (79) 99114-6836 adicionado ao rodapé e à seção de parceiros (`Rodape.tsx`, `Secoes.tsx`); e-mail comercial sem marcação `pendente` nos termos (v1 e v2). Resta o áudio de 16 s do Igor, não transcrito.

- 2026-11-30: GitHub Pages: v1 (React) em `maiasb/nuyhealthv1` → odevmaia.com.br/nuyhealthv1/ (workflow `.github/workflows/pages.yml`); v2 (lite, estático) em `maiasb/nuyhealthv2` → odevmaia.com.br/nuyhealthv2/. Caminhos de assets do React passaram a relativos.
- 2026-11-30: `app/` sincronizado com a pasta `nuyvii` (seções Modalidades e Dúvidas, formulário de contato, vídeos para celular, remoção de vídeos sem uso).
