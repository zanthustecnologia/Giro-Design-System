---
title: 'React e Flutter em um só design system: como o Giro preserva a consistência entre plataformas'
description: 'Duas bibliotecas de componentes tendem a se afastar, mesmo quando partem da mesma especificação. Por que o Giro trata a paridade como algo a verificar e quais diferenças preserva deliberadamente entre suas implementações.'
pubDate: 2026-12-03T00:00:00.000Z
author: src/content/authors/felipe-joaquim.json
category: fundamentos
tags:
  - Visão
  - React
  - Flutter
  - Consistência
cover: /images/blog/giro-um-design-system-duas-plataformas.webp
coverAlt: 'Ilustração em cores chapadas sobre fundo lilás: à esquerda, uma janela de navegador vermelha com um campo e uma lista presa a ele; à direita, um celular azul com o mesmo campo e uma folha que sobe da base. Nos dois, a opção escolhida é amarela, e um círculo amarelo fica entre eles.'
draft: false
---

Todo design system que atende a mais de uma plataforma começa com uma promessa: a mesma linguagem na web e no celular. Alguns descobrem, anos depois, que mantêm duas linguagens apenas parecidas.

A explicação mais comum atribui o problema ao descuido e a solução proposta costuma ser mais atenção: revisões cruzadas, reuniões de alinhamento, alguém responsável por comparar as duas bibliotecas. O pressuposto por trás dessa solução merece exame. Ele supõe que a paridade é uma condição que, uma vez alcançada, se mantém enquanto houver cuidado.

A dificuldade está no fato de que as circunstâncias que produziram a divergência continuam presentes mesmo depois de ela ser corrigida. Preservar a consistência exige, portanto, mecanismos que reduzam a dependência da vigilância individual.

## Por que duas bibliotecas se afastam

Duas bibliotecas implementadas em tecnologias diferentes estão sujeitas a necessidades, restrições e ritmos de evolução distintos. Um produto móvel precisa de um componente que a web ainda não tem; um defeito é corrigido numa plataforma antes da outra; um valor é ajustado diretamente no código porque o prazo não permitia revisar o sistema inteiro. Cada decisão local pode ser razoável. A soma delas produz uma divergência que ninguém escolheu deliberadamente.

As consequências vão além da aparência. A quarta heurística de Jakob Nielsen estabelece que as pessoas não deveriam precisar se perguntar se palavras, situações ou ações diferentes têm o mesmo significado \[1]. Essa consistência também interessa a quem constrói os produtos: quanto mais as bibliotecas se afastam, maior é a quantidade de particularidades que designers e desenvolvedores precisam conhecer.

Entretanto, a própria heurística de Nielsen recomenda respeitar as convenções de cada plataforma. Há, portanto, duas formas de consistência a preservar: a interna, entre os produtos de uma mesma família, e a externa, entre esses produtos e os ambientes em que são utilizados.

O Giro procura conciliar essas duas exigências por meio de uma referência explícita, uma fonte compartilhada de decisões e mecanismos de verificação.

## Uma referência explícita

Quando duas implementações discordam, é preciso estabelecer qual delas representa a decisão vigente do sistema. Determinada caso a caso, essa questão exige negociações recorrentes, cujos critérios nem sempre ficam registrados.

No Giro, o React foi escolhido como referência. É a implementação mais antiga, a mais utilizada e a mais testada, e constitui a principal referência para a biblioteca do Figma. Quando há divergências entre componentes equivalentes, o comportamento do React orienta a revisão do Flutter, salvo quando existem razões para rever a própria decisão.

Um caso recente ilustra essa abordagem. A camada escura atrás de um diálogo tinha opacidade de 0,48 no Flutter, que a obtinha de um token, e de 0,3 no React, onde o valor estava fixado diretamente no código. A divergência foi resolvida tomando como referência o valor utilizado no React. O token passou a representar a opacidade de 0,3, e ambas as implementações passaram a utilizá-lo.

![Diagrama: como o Giro resolve uma divergência entre plataformas. O véu atrás do diálogo valia 0,48 no Flutter, lido do token, e 0,3 no React, fixo no código. A regra de referência leva o token ao valor do React: --opacity-scrim passa a apontar para --opacity-30, e as duas plataformas passam a ler o mesmo token.](/images/blog/plataformas-referencia.webp)

\
A escolha do React estabelece um critério comum para resolver divergências, mas não lhe confere autoridade permanente sobre todas as decisões do sistema. Uma implementação mais madura também acumula decisões históricas, limitações e defeitos. Quando uma divergência revela um problema na própria referência, a decisão precisa ser revista na origem.

A regra também admite que o Flutter tenha componentes sem equivalentes no React. Barras superiores, barras de navegação inferior, abas e seletores de horário, entre outros, respondem a necessidades dos produtos móveis atendidos pelo Giro. Sua existência independe de uma implementação correspondente na web.

## Uma fonte e uma prova

A referência ajuda a resolver divergências identificadas. Uma fonte compartilhada reduz as oportunidades para que elas ocorram.

Os tokens das duas plataformas são derivados das mesmas definições. A partir delas, são gerados o CSS utilizado na web e o código Dart utilizado no Flutter. Essa arquitetura segue o princípio de interoperabilidade que orienta a especificação do Design Tokens Community Group: permitir que decisões de design sejam representadas e compartilhadas entre ferramentas e tecnologias distintas \[2].

No Giro, um teste compara os tokens das duas implementações em três condições: no tema claro, no tema escuro e com a substituição das cores da marca. A terceira condição é particularmente relevante porque permite identificar divergências que poderiam passar despercebidas enquanto as duas implementações utilizassem a mesma paleta.

O gerador também verifica determinadas restrições arquiteturais do sistema, como a exigência de que os tokens de componentes façam referência à camada semântica, em vez de apontarem diretamente para valores da paleta.

![Diagrama: uma fonte, duas plataformas e uma prova. As definições de tokens em JSON geram o CSS da web e o Dart do Flutter. O teste de paridade compara cada token do Dart com o do CSS no tema claro, no tema escuro e com a marca trocada, e falha se algum divergir.](/images/blog/plataformas-fonte.webp)

\
O alcance dessa verificação precisa ser delimitado. A equivalência dos valores nas condições testadas oferece evidências de consistência entre as implementações. Ainda assim, ela não assegura que todos os componentes utilizem os tokens adequados nem que todas as combinações possíveis de personalização tenham sido contempladas.

Há também uma condição operacional. O teste integra a rotina de verificações do repositório, mas, em máquinas sem Flutter, sua execução é dispensada mediante um aviso. Para que a verificação constitua uma garantia de publicação, o processo de integração contínua precisa exigir sua execução efetiva e impedir a publicação quando ela falhar.

## Cada plataforma fala a própria língua

A paridade tem limites deliberados. As duas implementações compartilham decisões de design, mas preservam as particularidades das tecnologias em que foram construídas.

Quem programa para a web utiliza `--color-background-default`. Quem programa em Flutter utiliza `GiroColorScheme.of(context).backgroundDefault`. Ambos acessam a mesma decisão semântica por meio de convenções próprias de cada tecnologia.

A documentação e o Widgetbook do Flutter seguem essa mesma orientação. O desenvolvedor deve conseguir utilizar o sistema a partir dos conceitos e recursos da tecnologia com a qual já trabalha, sem precisar conhecer a implementação em React.

O mesmo princípio se estende à interação.

No React, o Select apresenta uma lista de opções associada ao campo. No Flutter, as opções são apresentadas em um painel que se abre a partir da base da tela, conhecido como bottom sheet. Essa decisão considera as dimensões das telas e as condições de interação dos produtos móveis atendidos pelo Giro, em consonância com os princípios de design adaptativo descritos na própria documentação do Flutter \[3].

As duas implementações devem preservar o significado do componente, seus estados, suas regras de seleção e seus critérios de acessibilidade. A apresentação e os mecanismos de interação podem variar conforme as necessidades de cada plataforma.

![Diagrama: a mesma decisão, duas expressões. À esquerda, uma janela de navegador com o Select do Giro abrindo uma lista presa ao campo e o token escrito --color-background-default. À direita, um celular com o mesmo Select abrindo uma folha que sobe da base da tela e o token escrito GiroColorScheme.of(context).backgroundDefault. Opções, estados, cores e regras são os mesmos; muda o recipiente.](/images/blog/plataformas-lingua.webp)

\
Essa distinção permite compreender o que o Giro procura preservar. Uma pessoa deve reconhecer a função de um componente, compreender seus estados e encontrar resultados equivalentes ao utilizá-lo. A maneira de interagir com ele pode respeitar as convenções e restrições do ambiente.

## Um catálogo compartilhado

A paridade é difícil de avaliar quando sequer se conhece a situação de cada componente nas diferentes implementações.

No Giro, a situação dos componentes no Flutter está registrada em um arquivo mantido junto ao código, submetido a uma verificação automatizada e utilizado como fonte para o catálogo do Hub.

Dos 42 componentes catalogados, dezenove possuem implementação própria em Flutter, dezenove utilizam widgets do Material tematizados pelo Giro e quatro ainda não estão disponíveis nessa tecnologia. Entre os componentes disponíveis, onze são exclusivos do Flutter.

![Diagrama: o catálogo de componentes do Giro por situação no Flutter, a partir do arquivo que acompanha o código. 19 componentes próprios, como Button, Select e Dialog; 19 widgets do Material com o tema do Giro, como Switch, Checkbox e Tooltip; 4 que ainda não existem no Flutter: Calendar, Container, Modal e VirtualKeyboard. Onze componentes, como AppBar e TabBar, existem só no Flutter.](/images/blog/plataformas-catalogo.webp)

\
O inventário permite distinguir uma diferença deliberada de uma lacuna de implementação. Um componente exclusivo de determinada plataforma pode representar uma decisão legítima do sistema. Um componente ausente, quando necessário naquela plataforma, representa trabalho ainda não realizado.

O catálogo também orienta a revisão do código. Quando um componente do Giro substitui um widget do Material, como ocorre com o Select em relação ao DropdownButton, os mecanismos de revisão identificam o uso do widget substituído e as importações diretas que podem contornar as convenções estabelecidas pelo sistema.

## O que ainda precisa ser demonstrado

A equivalência dos tokens já dispõe de um mecanismo automatizado de verificação. A equivalência de comportamento entre componentes, por sua vez, ainda depende, em parte, de revisão humana, comparação entre as implementações e aplicação do critério de referência.

Estender a verificação automatizada ao comportamento é um problema mais complexo. Comparar dois valores é relativamente simples. Determinar se dois componentes implementados em tecnologias diferentes cumprem a mesma função exige explicitar quais propriedades de seu comportamento precisam ser preservadas.

Um Select, por exemplo, pode ter sua equivalência avaliada a partir de condições comuns: respeitar o estado desabilitado, impedir a seleção de opções indisponíveis, preservar o valor anterior quando uma operação é cancelada e comunicar adequadamente o resultado de uma seleção.

Essas condições poderiam constituir um contrato comportamental compartilhado, verificado por testes de interação no React e por testes de widgets no Flutter \[4, 5]. Cada implementação seria avaliada por meio dos recursos próprios de sua tecnologia, tendo como referência os mesmos resultados esperados.

Há também uma questão de governança que o Giro precisará revisitar. A escolha do React como referência permanece adequada enquanto sua maturidade justificar essa posição. Se o Flutter passar a oferecer soluções mais adequadas em determinadas áreas, o próprio critério de referência deverá ser reconsiderado.

A maturidade de um design system multiplataforma pode ser avaliada, em parte, pela sua capacidade de explicar por que duas implementações coincidem quando devem coincidir e por que diferem quando precisam diferir.

É essa capacidade que o Giro procura desenvolver: preservar uma linguagem comum entre tecnologias distintas, tornar suas divergências deliberadas e estabelecer meios de verificar as decisões que compartilham.

## Referências

1. Nielsen, J. 10 Usability Heuristics for User Interface Design. Nielsen Norman Group, 1994. [nngroup.com/articles/ten-usability-heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/?utm_source=chatgpt.com).
2. Design Tokens Community Group. Design Tokens Format Module 2025.10. 2025. [w3.org/community/reports/design-tokens](https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/?utm_source=chatgpt.com).
3. Flutter. Adaptive and responsive design in Flutter. [docs.flutter.dev/ui/adaptive-responsive](https://docs.flutter.dev/ui/adaptive-responsive?utm_source=chatgpt.com).
4. Storybook. Interaction tests. [storybook.js.org/docs/writing-tests/interaction-testing](https://storybook.js.org/docs/writing-tests/interaction-testing?utm_source=chatgpt.com).
5. Flutter. Testing Flutter apps. [docs.flutter.dev/testing/overview](https://docs.flutter.dev/testing/overview?utm_source=chatgpt.com).
