---
title: "Monorepo com pnpm e Turborepo"
description: "A estrutura do repositório do Giro DS: por que escolhemos pnpm workspaces e Turborepo, e como funciona na prática."
pubDate: 2026-02-10
author: src/content/authors/time-giro-ds.json
tags: ["monorepo", "pnpm", "turborepo", "ferramentas"]
category: bastidores
draft: true
---

Manter tokens, componentes React, widgets Flutter e apps de documentação no mesmo repositório exige uma boa estratégia de build. pnpm workspaces cuida das dependências; Turborepo cuida do cache e da ordem de build.
