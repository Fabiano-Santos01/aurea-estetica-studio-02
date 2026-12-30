# AURÉA — pacote corrigido para Vercel

Este repositório contém o site AURÉA completo. A identidade visual, os textos, as imagens, os vídeos, as animações e os componentes da experiência não foram redesenhados nesta correção.

## Correção de segurança incluída

O build original foi bloqueado pela Vercel por causa do CVE-2026-102989 / GHSA-qx66-fv34-fjm8 no TanStack Start.

As dependências foram alinhadas e travadas no `app/package.json` e no `app/bun.lock`:

- `@tanstack/react-start`: **1.168.60** (versão corrigida)
- `@tanstack/react-router`: **1.170.41** (versão exigida pelo React Start corrigido)
- `@tanstack/start-server-core`: **1.169.39** (versão corrigida transitiva, registrada no lockfile)

O lockfile não mantém a resolução anterior `@tanstack/react-start@1.168.27` / `@tanstack/start-server-core@1.169.16`.

Também foi ajustada a tipagem do Error Boundary para o tipo `ErrorComponentProps` das versões atuais do Router. A tela e o comportamento visual do Error Boundary foram preservados.

## Requisitos

- Node.js `>=22.12.0` (a Vercel deve usar Node.js 22.x)
- Bun 1.5.x
- Git

## Publicar na Vercel

1. Extraia o ZIP e envie **todo o conteúdo**, mantendo a pasta `app/`, para a raiz do repositório GitHub conectado à Vercel.
2. Na Vercel, mantenha **Root Directory** como `app`.
3. Use **Framework Preset: TanStack Start** (também declarado em `app/vercel.json`).
4. Deixe Install Command e Output Directory no automático.
5. Build Command: `bun run build` (ou automático, que lê o script do `app/package.json`).
6. Em Node.js Version, use 22.x.
7. Faça um novo deploy. Não configure a variável `DANGEROUSLY_DEPLOY_VULNERABLE_TANSTACK_START_XSS`; o projeto já usa a versão corrigida.

Se estiver usando Redeploy no mesmo projeto, faça o novo deploy sem reutilizar um cache antigo de build.

## Validação executada

Com Bun 1.5.0 e Node 22.22.1:

- `bun install --frozen-lockfile` — concluído.
- `bun run build` — concluído (check de UI, geração de rotas, TypeScript e Vite/Nitro).
- `NITRO_PRESET=vercel bun run build` — concluído; Nitro gerou `.vercel/output/static` e `.vercel/output/functions/__server.func` com runtime `nodejs22.x`.
- Resolução confirmada no lockfile: React Start 1.168.60 e Start Server Core 1.169.39.

## Observação sobre auditoria de dependências

O CVE informado pela Vercel foi corrigido nas dependências TanStack acima. Uma auditoria geral do grafo completo também reporta outros avisos em dependências transitivas e ferramentas de desenvolvimento que não fazem parte do bloqueio específico mostrado na captura. Eles não foram atualizados nesta correção direcionada para evitar alterações de escopo e regressões visuais/funcionais.

## Estrutura

- `app/`: aplicação, rotas, código-fonte, dependências, assets e configuração Vercel.
- `app/public/assets/`: imagens, vídeos, ícones e demais assets originais do site.
- `app/packages/`: workspaces locais exigidos pela aplicação.
- `.github/`: workflow de CI.
