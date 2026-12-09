---
title: "Tokens em três camadas: por que o Giro nomeia papéis, e não valores"
description: "Um token costuma ser visto como um apelido para um valor. Por que, no Giro, ele registra uma decisão de uso, como as três camadas de tokens distribuem essas decisões e por que o código do produto só fala com uma delas."
pubDate: 2026-12-04
author: src/content/authors/felipe-joaquim.json
category: fundamentos
tags: ["Tokens", "Visão", "Arquitetura"]
draft: true
cover: /images/blog/tokens-em-tres-camadas.webp
coverAlt: "Ilustração: três planos sobrepostos em perspectiva, escalonados na diagonal, sobre fundo cinza-claro. Embaixo, a paleta, uma grade de quadrados coloridos; no meio, um plano violeta translúcido com nomes de papéis, como text-primary e surface-default; em cima, num plano tracejado em verde, um botão azul escrito Salvar."
---

`#111119` é uma cor. Diz com exatidão o que aparece na tela e nada sobre a razão de estar ali. Pode ser o fundo de um tooltip, o texto de um título ou o véu escuro atrás de um modal. Quem a escreveu sabia; quem a lê, meses depois, precisa deduzir.

A prática corrente apresenta os tokens de design como solução para esse problema e os descreve, em geral, como variáveis com nome: um lugar central para guardar valores, de modo que a troca de um azul não exija procurá-lo arquivo por arquivo. A descrição não está errada, mas pressupõe algo que convém examinar: que o nome de um token é um apelido para um valor. Se for assim, `--color-neutral-900` e `#111119` dizem a mesma coisa, e o ganho do token é apenas de manutenção.

O argumento deste texto é outro. Um token útil não nomeia um valor; nomeia uma decisão sobre o uso desse valor. A diferença parece sutil enquanto há um só tema e uma só marca, e torna-se decisiva no dia em que surge a segunda.

## O que um valor não diz

Na camada semântica do Giro, sete papéis apontam hoje para o mesmo cinza, `#111119`: o texto principal, o ícone principal, o texto e o ícone sobre a cor de sucesso, a superfície e o fundo invertidos e o véu atrás dos modais. No tema claro, os sete são indistinguíveis. No tema escuro, deixam de ser. O texto, o ícone, a superfície e o fundo invertidos passam a branco, porque precisam continuar contrastando com o fundo; o véu e o texto sobre a cor de sucesso permanecem escuros, porque o que está atrás deles não mudou.

![Diagrama: um valor, sete papéis. No tema claro, sete tokens semânticos do Giro valem #111119: texto principal, ícone principal, superfície invertida, fundo invertido, texto sobre sucesso, ícone sobre sucesso e véu atrás do modal. No tema escuro, os quatro primeiros passam a branco e os outros três continuam escuros.](/images/blog/tokens-um-valor.webp)

Um produto que escreveu `#111119` no próprio código não tem como saber qual desses destinos dar a cada ocorrência. A informação necessária para decidir não está no valor; estava na cabeça de quem o escreveu. O tema escuro, nesse sentido, não cria trabalho novo. Cobra uma decisão que foi adiada.

O mesmo vale para a marca de um produto, para um ajuste de acessibilidade ou para qualquer mudança que afete um papel e não os demais. Sempre que dois usos compartilham um valor por coincidência, e não por princípio, a coincidência acaba por se desfazer, e alguém precisa reconstruir, caso a caso, a intenção original.

## Camadas que mudam em ritmos diferentes

Em 1972, David Parnas propôs um critério para dividir um sistema em módulos que permanece útil muito além do contexto em que foi formulado: separar as decisões que tendem a mudar e esconder cada uma atrás de uma interface estável [1]. Quem usa a interface não precisa saber o que está por trás dela e, por isso, não é afetado quando isso muda.

Os tokens do Giro aplicam esse critério. Estão divididos em três camadas porque há três tipos de decisão, e cada um muda num ritmo e por um motivo diferentes.

**A camada core guarda a paleta.** Quais cinzas, quais azuis, quais passos de espaçamento e de raio existem. São cerca de 140 tokens, sem opinião sobre uso, que mudam raramente. É também a única camada que a marca de um produto pode substituir.

**A camada semântica guarda os papéis.** Qual cor é o texto principal, qual é a superfície de um card, qual espaço separa dois grupos. São cerca de 170 tokens, e é nela que as decisões de design de fato residem. O tema escuro é uma redefinição desta camada: hoje, 49 papéis mudam de valor quando ele é ativado, e nenhum outro token precisa saber disso.

**A camada de componente guarda as peças.** O fundo do botão preenchido, o raio do campo, a cor do título de uma barra superior. São quase 790 tokens, que existem para que a evolução de uma peça não altere as demais.

Cada camada aponta apenas para a anterior. O fundo do botão preenchido, `--button-filled-background-default`, aponta para o papel `--color-interactive-primary-default`, que aponta para o tom `--color-brand-primary-500` da paleta. Quando um produto troca a sua marca, a mudança acontece no core, e o botão a acompanha sem ter sido tocado. Quando o tema escuro troca um fundo, a mudança acontece no papel. Quando o botão evolui, a mudança fica restrita a ele.

![Diagrama: as três camadas de tokens do Giro. Core, cerca de 140 tokens, a paleta, trocada pela marca do produto. Semântica, cerca de 170 tokens, os papéis, redefinidos pelo tema escuro em 49 deles; é a camada que o produto usa. Componente, quase 790 tokens, as peças, alteradas quando um componente evolui. Uma cadeia real atravessa as três: --color-brand-primary-500, depois --color-interactive-primary-default, depois --button-filled-background-default.](/images/blog/tokens-camadas.webp)

A regra de que cada camada só aponta para a anterior não depende de disciplina. A geração dos tokens recusa um token de componente que aponte diretamente para uma cor da paleta, porque ele deixaria de seguir o tema escuro: o build é interrompido e indica o papel semântico como caminho.

## A regra impopular

Toda arquitetura de tokens tem uma regra que ninguém gosta de seguir. No Giro, é esta: o código do produto usa apenas tokens semânticos. Nem a paleta, nem valores fixos, nem os nomes da estrutura antiga.

A resistência é compreensível. O tom exato está na paleta, a um nome de distância, e `--color-neutral-900` funciona perfeitamente no tema claro. O problema só aparece depois, quando o texto escrito com esse nome continua escuro sobre o fundo escuro. O produto não errou a cor; deixou de tomar a decisão que o papel teria registrado.

É essa regra que torna as demais camadas possíveis. Se o produto fala com a paleta, a paleta perde a liberdade de mudar, e cada ajuste nela passa a exigir uma revisão de todos os produtos. Nos termos de Parnas, uma decisão que deveria estar escondida tornou-se parte da interface.

Por isso a regra também não é deixada apenas à boa vontade. A revisão do Giro, disponível no Hub e no Giro MCP, aponta tokens da paleta e nomes legados no CSS do produto, e trata os valores fixos de um modo que ilustra o argumento deste texto: quando um valor coincide com mais de um token, a revisão não escolhe por quem escreveu. Lista os candidatos e pede que a escolha seja feita pelo papel.

![Diagrama: o CSS de um produto revisado pelo Giro. Quatro linhas são apontadas. A cor #111119 tem o mesmo valor de três papéis, texto principal, texto sobre a secundária e texto sobre sucesso, e a revisão pede a escolha pelo papel. O espaçamento de 16 pixels coincide com dois papéis, espaço interno de componente e de container. O token --color-brand-primary-500 é da paleta, e o --color-neutral-low-default é legado: ambos devem dar lugar ao token semântico do papel.](/images/blog/tokens-revisao.webp)

## Um nome publicado é um contrato

Se um token registra uma decisão, removê-lo apaga a decisão de quem confiou nele. Um produto que usa um nome publicado fez um acordo com o sistema, ainda que sem perceber.

O Giro passou por esse problema na própria história. A estrutura anterior de tokens nomeava valores, e não papéis: `--color-neutral-high-default` era o branco, qualquer que fosse o uso. Quando a estrutura em camadas substituiu a antiga, os nomes antigos não desapareceram. Continuam publicados, com os mesmos valores, de modo que nenhum produto quebra ao atualizar, e a sua remoção está reservada a uma versão maior futura, como pede o versionamento semântico para mudanças incompatíveis [2].

A migração, contudo, não pode ser feita por substituição automática, e a razão é a mesma do início deste texto. O antigo branco corresponde hoje a pelo menos cinco papéis, e a escolha entre eles depende de onde o branco era usado. O guia de migração, por isso, organiza a correspondência pelo uso, e não pelo nome.

![Diagrama: um nome legado, cinco papéis. O token --color-neutral-high-default, branco, vira --color-background-default no fundo da página, --color-surface-default no fundo de card, painel, campo ou menu, --color-text-on-brand no texto sobre o botão primário, e --color-text-inverse ou --color-icon-inverse no texto ou ícone sobre fundo escuro. O legado continua publicado até uma versão maior futura.](/images/blog/tokens-legado.webp)

Manter os nomes antigos tem um custo para quem mantém o sistema: duas estruturas convivem, e a lista de tokens fica maior do que o ideal. É um custo deliberado. A alternativa, uma atualização que quebra produtos em silêncio, transferiria o custo para quem tem menos condições de absorvê-lo.

## O preço da indireção

Três camadas têm um preço que não convém disfarçar: mais nomes e mais passos entre o nome e a cor. Para saber que azul aparece na tela, é preciso seguir a cadeia, e uma cadeia longa é mais difícil de auditar do que um valor fixo.

O argumento a favor das camadas é, no fundo, um argumento sobre distribuição de custos. A indireção é paga uma vez, por quem mantém o sistema: quem escreve os nomes, sustenta as camadas e constrói as ferramentas que resolvem a cadeia. A flexibilidade é recebida por todos os produtos, em cada tema e em cada marca, sem esforço adicional. Um design system existe, em boa parte, para concentrar custos que, sem ele, seriam pagos muitas vezes.

O argumento tem limites que merecem registro. Um papel mal escolhido é pior que um valor, porque transmite uma certeza que não tem: quem usa `--color-surface-default` para colorir um texto cumpre a regra e ainda assim erra. E a camada semântica tende a crescer a cada caso que não se encaixa nos papéis existentes, até o ponto em que escolher o papel certo exige tanto conhecimento quanto escolher o valor. As camadas não eliminam o juízo de quem desenha; deslocam-no para o momento em que ele ainda é barato. Se esse deslocamento continua compensando é uma pergunta que o sistema precisa refazer à medida que cresce.

## Referências

1. Parnas, D. L. *On the Criteria To Be Used in Decomposing Systems into Modules*. Communications of the ACM, 15(12), 1972. [doi.org/10.1145/361598.361623](https://doi.org/10.1145/361598.361623)
2. Preston-Werner, T. *Semantic Versioning 2.0.0*. [semver.org](https://semver.org)
