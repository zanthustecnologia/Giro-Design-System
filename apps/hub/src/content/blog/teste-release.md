---
title: "Teste: release com versões"
description: "Post de teste da categoria Release, com as versões dos pacotes e a geração que a release abre."
pubDate: 2026-11-29
author: src/content/authors/time-giro-ds.json
category: release
tags: ["teste"]
draft: true
generation: Aicher
versions:
  - package: "@giro-ds/react"
    version: "12.8.1"
  - package: "@giro-ds/tokens"
    version: "2.0.2"
  - package: "@giro-ds/mcp"
    version: "1.2.6"
  - package: "flutter_giro"
    version: "0.5.0"
---

Este post testa o quadro "Nesta release": as versões ficam no frontmatter, congeladas na data do post, e não mudam quando os pacotes ganham versões novas. O campo `generation` mostra o link para a página de Gerações.

## O que mudou

- Item de exemplo da release
- Outro item de exemplo

## Como atualizar

```bash
pnpm up @giro-ds/react @giro-ds/tokens
```
