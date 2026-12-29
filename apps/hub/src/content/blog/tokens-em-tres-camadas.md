---
title: 'Tokens em três camadas: por que o Giro nomeia papéis, e não valores'
description: 'Como o Giro distribui suas decisões entre valores primitivos, papéis semânticos e componentes, preservando uma interface estável para os produtos que dele dependem.'
pubDate: 2026-12-04T00:00:00.000Z
author: src/content/authors/felipe-joaquim.json
category: fundamentos
tags:
  - Tokens
  - Visão
  - Arquitetura
cover: /images/blog/tokens-em-tres-camadas.webp
coverAlt: 'Ilustração: três planos sobrepostos em perspectiva, escalonados na diagonal, sobre fundo cinza-claro. Embaixo, a paleta, uma grade de quadrados coloridos; no meio, um plano violeta translúcido com nomes de papéis, como text-primary e surface-default; em cima, num plano tracejado em verde, um botão azul escrito Salvar.'
draft: false
---

`#111119` é uma cor. Especifica com exatidão um valor cromático, mas nada informa sobre a razão de sua presença em uma interface. Pode representar o fundo de um tooltip, o texto de um título ou a camada de escurecimento atrás de um modal. Quem a escolheu conhecia sua finalidade; quem a encontra no código, meses depois, precisa deduzi-la.

Uma das justificativas mais frequentes para a adoção de tokens de design é a centralização dos valores. Ao substituir ocorrências dispersas por referências compartilhadas, torna-se possível modificar uma cor sem precisar procurá-la arquivo por arquivo.

Essa capacidade, embora relevante, constitui apenas uma parte do problema. Se a finalidade de um token se resumisse à centralização, `--color-neutral-900` e `#111119` ofereceriam informações semelhantes a respeito do uso da cor.

O interesse deste artigo está na possibilidade de representar, por meio dos tokens, diferentes níveis de decisão. Um valor pode ser identificado por sua posição em uma escala; um papel pode ser identificado pela finalidade que desempenha na interface.

A diferença parece sutil enquanto há um único tema e uma única marca. Torna-se decisiva quando surge a segunda.

## O que um valor não diz

Na camada semântica do Giro, encontramos sete papéis que, na configuração do tema claro, compartilham o mesmo valor cromático, `#111119`: o texto principal, o ícone principal, o texto e o ícone sobre a cor de sucesso, a superfície e o fundo invertidos e a camada de escurecimento atrás dos modais.

Embora tenham a mesma cor, esses papéis possuem finalidades distintas. No tema escuro, essa distinção torna-se visível. O texto principal, o ícone principal, a superfície e o fundo invertidos passam a utilizar o branco, enquanto os demais preservam o valor original, de acordo com as relações estabelecidas para seus respectivos contextos.

![Diagrama: um valor, sete papéis. No tema claro, sete tokens semânticos do Giro valem #111119: texto principal, ícone principal, superfície invertida, fundo invertido, texto sobre sucesso, ícone sobre sucesso e véu atrás do modal. No tema escuro, os quatro primeiros passam a branco e os outros três continuam escuros.](/images/blog/tokens-um-valor.webp)

Um produto que tenha empregado diretamente `#111119` em seu código não dispõe, apenas pela leitura desse valor, das informações necessárias para determinar como cada ocorrência deve se comportar diante de uma mudança de tema.

A informação necessária à decisão estava no contexto de sua utilização e, possivelmente, na memória de quem a introduziu.

Em situações como essa, o tema escuro cobra uma decisão que foi adiada.

O mesmo vale para a personalização da marca, para os ajustes de acessibilidade e para qualquer mudança que afete determinados papéis sem produzir alterações equivalentes nos demais.

Sempre que diferentes usos compartilham um valor por coincidência, a possibilidade de que essa correspondência deixe de existir precisa ser considerada. Quando a finalidade de cada ocorrência não foi registrada, a mudança exige reconstruir, caso a caso, parte da intenção original.

## Camadas que mudam em ritmos diferentes

Em 1972, David Parnas propôs um critério para a decomposição de sistemas em módulos que permanece relevante para além do contexto em que foi formulado: identificar decisões complexas ou suscetíveis a mudanças e organizá-las de modo que seus detalhes permaneçam ocultos para os demais módulos \[1].

A expectativa é que alterações nessas decisões possam ocorrer sem exigir modificações equivalentes em todas as partes que delas dependem.

A arquitetura de tokens do Giro pode ser compreendida à luz desse princípio. Sua organização em três camadas decorre da necessidade de distribuir decisões que possuem diferentes naturezas, responsabilidades e razões para mudar.

A organização dos tokens em níveis de abstração também é encontrada em outros design systems, como o Spectrum, da Adobe. Os mecanismos de referência formalizados pelo Design Tokens Community Group oferecem meios para estabelecer relações entre esses diferentes níveis \[2, 3].

No Giro, essas camadas são denominadas core, semântica e de componente.

**Camada core**

A camada core estabelece o repertório de valores do sistema: quais tonalidades, intervalos de espaçamento, dimensões e raios estão disponíveis.

É composta por cerca de 140 tokens. Suas decisões dizem respeito à constituição das escalas e dos valores fundamentais, sem determinar, por si mesmas, todas as situações em que serão empregados.

É também nessa camada que se encontram os valores cuja personalização é admitida pelo contrato de marca do Giro.

**Camada semântica**

A camada semântica estabelece as finalidades atribuídas aos valores disponíveis. Define, por exemplo, qual cor representa o texto principal, qual superfície é empregada em um card e qual espaçamento deve separar determinados grupos de elementos.

É composta por cerca de 170 tokens e oferece a interface de consumo destinada ao código dos produtos.

A mudança entre os temas claro e escuro ocorre mediante a redefinição de referências nessa camada. Atualmente, 49 papéis semânticos possuem valores distintos entre os dois temas, sem que os componentes precisem tratar individualmente essas diferenças.

**Camada de componente**

A camada de componente estabelece as relações entre os papéis semânticos e as propriedades específicas de cada elemento da interface: o fundo de um botão preenchido, o raio de um campo ou a cor do título de uma barra superior.

É composta por aproximadamente 790 tokens.

Sua finalidade é possibilitar que determinadas decisões relativas a um componente sejam modificadas de maneira localizada, reduzindo a necessidade de alterar os papéis compartilhados com outros componentes.

**As relações entre as camadas**

No Giro, as dependências entre as três camadas seguem uma direção definida. Os tokens de componente referenciam os semânticos, que, por sua vez, referenciam os valores da camada core.

O fundo de um botão preenchido, `--button-filled-background-default`, referencia o papel `--color-interactive-primary-default`, que utiliza o valor de `--color-brand-primary-500`.

![Diagrama: as três camadas de tokens do Giro. Core, cerca de 140 tokens, a paleta, trocada pela marca do produto. Semântica, cerca de 170 tokens, os papéis, redefinidos pelo tema escuro em 49 deles; é a camada que o produto usa. Componente, quase 790 tokens, as peças, alteradas quando um componente evolui. Uma cadeia real atravessa as três: --color-brand-primary-500, depois --color-interactive-primary-default, depois --button-filled-background-default.](/images/blog/tokens-camadas.webp)

Quando um produto modifica sua marca, a alteração ocorre nos valores previstos pelo contrato de personalização. Quando um tema exige que determinado papel assuma outro valor, a alteração ocorre na camada semântica. Quando uma decisão específica do botão precisa ser revista, pode-se modificar sua associação na camada de componente.

Essa distribuição permite localizar mudanças de naturezas diferentes, preservando, sempre que possível, as interfaces das demais camadas.

A direção das dependências é também objeto de verificação. Na geração dos tokens do Giro, referências diretas de um token de componente à camada core interrompem o processo de compilação e indicam a necessidade de utilizar um papel semântico intermediário.

Ainda que determinada referência direta produza um resultado adequado nos temas existentes, sua utilização contornaria uma camada responsável por acomodar mudanças futuras.

A regra, portanto, preserva uma propriedade da arquitetura independentemente das circunstâncias imediatas em que a referência seja introduzida.

## A regra impopular

Toda arquitetura estabelece restrições. No Giro, uma delas diz respeito ao consumo dos tokens pelos produtos: as decisões de apresentação contempladas pelo sistema devem ser referenciadas exclusivamente por meio da camada semântica.

A resistência é compreensível. O valor exato encontra-se na camada core, a um nome de distância, e `--color-neutral-900` pode produzir precisamente o resultado esperado no tema claro.

O problema manifesta-se quando aquele mesmo valor continua sendo utilizado em um contexto no qual deveria assumir outro significado visual.

Ao recorrer diretamente à escala cromática, o produto assume uma decisão que poderia ter sido atribuída ao papel semântico. Essa dependência reduz a liberdade do sistema para modificar seus valores sem exigir a revisão das aplicações consumidoras.

Nos termos de Parnas, uma decisão que deveria permanecer encapsulada passa a integrar a interface da qual outras partes do sistema dependem.

A restrição adotada pelo Giro constitui uma escolha de governança. Outros sistemas estabelecem fronteiras diferentes. O Material Design, por exemplo, também utiliza uma arquitetura em três níveis, mas admite a personalização de componentes mediante a substituição de determinados tokens específicos \[4].

No Giro, optamos por restringir essa possibilidade para concentrar as decisões compartilhadas na camada semântica e preservar a evolução dos componentes sob a responsabilidade do sistema.

Por isso, a regra também não depende exclusivamente da observância voluntária por parte dos desenvolvedores. O mecanismo de revisão, disponível no Hub e por meio do Giro MCP, identifica referências a tokens da camada core, nomes legados e valores fixos associados às decisões contempladas pelo sistema.

A utilização de mecanismos automatizados para orientar o consumo de tokens já encontra precedentes em outros design systems. A Atlassian, por exemplo, disponibiliza regras de análise estática destinadas a identificar valores fixos nos domínios configurados e orientar sua substituição por tokens \[5].

Há, entretanto, uma decisão particular na revisão do Giro que ilustra o argumento deste artigo. Quando um valor fixo corresponde a diferentes tokens semânticos, a ferramenta apresenta os candidatos e solicita que a escolha considere a finalidade do elemento.

A equivalência entre valores fornece indícios para a revisão. A identificação do papel apropriado ainda exige compreender o contexto.

![Diagrama: o CSS de um produto revisado pelo Giro. Quatro linhas são apontadas. A cor #111119 tem o mesmo valor de três papéis, texto principal, texto sobre a secundária e texto sobre sucesso, e a revisão pede a escolha pelo papel. O espaçamento de 16 pixels coincide com dois papéis, espaço interno de componente e de container. O token --color-brand-primary-500 é da paleta, e o --color-neutral-low-default é legado: ambos devem dar lugar ao token semântico do papel.](/images/blog/tokens-revisao.webp)

## Um nome publicado é um contrato

Quando um token integra a interface pública de um design system, seu nome e sua finalidade constituem compromissos assumidos com os produtos que dele dependem.

A remoção desse nome pode comprometer implementações construídas sob a expectativa de que ele permanecesse disponível.

O Giro encontrou esse problema em sua própria trajetória. A arquitetura anterior de tokens privilegiava a identificação dos valores, sem estabelecer explicitamente todas as suas finalidades. O token `--color-neutral-high-default`, por exemplo, representava o branco, independentemente do contexto de utilização.

Quando a arquitetura em camadas substituiu a anterior, os nomes antigos permaneceram disponíveis com seus respectivos valores, de modo a preservar as referências existentes nos produtos.

Sua remoção está prevista para uma versão maior futura, em conformidade com o versionamento semântico, que determina o incremento da versão maior quando são introduzidas alterações incompatíveis na API pública de um pacote estável \[6].

A migração, contudo, não pode ser reduzida a uma substituição baseada exclusivamente na equivalência entre valores.

O antigo branco corresponde hoje a diferentes papéis, e a escolha entre eles depende de sua finalidade na interface. Pode representar o fundo de uma página, a superfície de um card, o texto sobre uma cor de marca ou um conteúdo apresentado sobre uma superfície invertida.

Por essa razão, o guia de migração organiza as correspondências segundo os contextos de utilização.

![Diagrama: um nome legado, cinco papéis. O token --color-neutral-high-default, branco, vira --color-background-default no fundo da página, --color-surface-default no fundo de card, painel, campo ou menu, --color-text-on-brand no texto sobre o botão primário, e --color-text-inverse ou --color-icon-inverse no texto ou ícone sobre fundo escuro. O legado continua publicado até uma versão maior futura.](/images/blog/tokens-legado.webp)\
Preservar os nomes antigos tem um custo para quem mantém o sistema. Durante determinado período, duas estruturas coexistem, a documentação precisa contemplar o processo de transição e os mecanismos de revisão devem reconhecer referências cuja utilização já não é recomendada.

É um custo deliberado, assumido para permitir que a migração ocorra de maneira previsível.

A gestão dessa transição constitui parte da responsabilidade de um design system que se propõe a sustentar produtos em evolução.

## O custo da abstração

Três camadas têm um preço que convém reconhecer: mais nomes, mais relações e mais etapas entre uma referência e o valor efetivamente empregado na interface.

Para identificar a cor de um botão, pode ser necessário percorrer diferentes níveis de referência. Documentar, verificar e manter essas relações também exige trabalho.

O argumento em favor das camadas é, em grande medida, um argumento sobre a distribuição de custos. Uma parcela da complexidade é concentrada no design system e administrada por quem mantém suas estruturas, estabelece as relações entre os tokens e desenvolve os mecanismos de verificação.

Os produtos, por sua vez, podem se beneficiar dessa distribuição ao incorporar mudanças de tema, marca e componentes sem precisar reconstruir individualmente todas as decisões correspondentes.

Um design system existe, em boa parte, para concentrar custos que, de outra maneira, seriam distribuídos e repetidos entre diferentes produtos.

Esse argumento tem limites.

Um token semântico empregado inadequadamente pode transmitir uma aparência de correção. Quem utiliza `--color-surface-default` para representar a cor de um texto emprega um token válido, mas contraria a finalidade que lhe foi atribuída.

Além disso, a camada semântica pode crescer à medida que surgem situações que não se enquadram nos papéis existentes. Se cada caso particular der origem a um novo papel, a escolha entre os tokens poderá tornar-se tão complexa quanto a escolha direta dos valores.

A eficácia da arquitetura depende, portanto, tanto da qualidade de suas abstrações quanto dos critérios pelos quais elas são estabelecidas, documentadas e revistas.

As camadas preservam a necessidade do juízo de quem projeta. Procuram exercê-lo em um momento no qual a decisão ainda pode beneficiar diferentes produtos, antes que sua ausência se transforme em um problema repetido.

Se o custo de manter essas abstrações continua sendo compensado pela flexibilidade que proporcionam é uma pergunta que o sistema precisa refazer à medida que cresce.

## Referências

1. Parnas, D. L. On the Criteria to Be Used in Decomposing Systems into Modules. Communications of the ACM, v. 15, n. 12, p. 1053–1058, 1972. Disponível em: [doi.org/10.1145/361598.361623](https://doi.org/10.1145/361598.361623?utm_source=chatgpt.com).
2. Adobe. Design Tokens. Spectrum Design System. Disponível em: [spectrum.adobe.com](https://spectrum.adobe.com/page/design-tokens?utm_source=chatgpt.com).
3. Design Tokens Community Group. Design Tokens Format Module 2025.10. 2025. Disponível em: [w3.org](https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/?utm_source=chatgpt.com).
4. Google. Theming. Material Web. Disponível em: [material-web.dev](https://material-web.dev/theming/material-theming/?utm_source=chatgpt.com).
5. Atlassian. Ensure Design Token Usage. Atlassian Design System. Disponível em: [atlassian.design](https://atlassian.design/components/eslint-plugin-design-system/ensure-design-token-usage/usage?utm_source=chatgpt.com).
6. Preston-Werner, T. Semantic Versioning 2.0.0. Disponível em: [semver.org](https://semver.org/?utm_source=chatgpt.com).
