# IAMAZONASCS

Portal em Next.js 16 para a consultoria imobiliária IAMAZONASCS, em Manaus.

## Desenvolvimento

1. Copie `.env.example` para `.env.local`.
2. Mantenha `DEMO_MODE=true` enquanto os dados reais não tiverem sido fornecidos.
3. Execute `npm run dev`.

## Dados de imóveis

- `src/data/properties.sample.ts`: exemplos exclusivamente visuais, marcados como demonstração.
- `src/data/properties.ts`: camada de acesso e lista de produção, inicialmente vazia.
- `src/data/properties.types.ts`: contrato dos dados para futura integração com CRM.

Com `DEMO_MODE=false` e sem cadastros, o catálogo mostra um estado vazio com contato,
sem publicar ofertas fictícias.

## Variáveis de ambiente

- `DEMO_MODE`: controla demonstração versus produção.
- `NEXT_PUBLIC_SITE_URL`: domínio usado em canonical, sitemap e JSON-LD.
- `NEXT_PUBLIC_WHATSAPP_NUMBER`: habilita os CTAs do WhatsApp; deve conter país e DDD.
- `NEXT_PUBLIC_GTM_ID`: opcional; o GTM só é carregado após consentimento.
- `LEAD_WEBHOOK_URL`: endpoint que recebe o formulário validado no servidor.
- `LEAD_WEBHOOK_TOKEN`: token Bearer opcional para o webhook.

Sem `LEAD_WEBHOOK_URL`, o formulário informa honestamente que o recebimento ainda
não foi configurado. Não há confirmação falsa nem `setTimeout`.

## Antes de publicar

- Preencher domínio e WhatsApp reais.
- Inserir imóveis, preços e fotos autorizadas.
- Configurar webhook/CRM e trocar o limitador em memória por armazenamento
  compartilhado (por exemplo, Redis) em ambiente serverless.
- Configurar GTM, se desejado, e testar o consentimento.
- Submeter as políticas a revisão jurídica e preencher canal do controlador,
  fornecedor do webhook e prazos de retenção.
- Executar `npm run lint` e `npm run build`.
