---
title: 'Marca própria sem fork: como o Giro separa identidade e comportamento'
description: 'Todo design system compartilhado precisa decidir o que cada produto pode mudar. Por que a resposta do Giro não é uma lista de opções, mas um contrato que separa a identidade, que é do produto, do comportamento, que é do sistema.'
pubDate: 2026-12-05T00:00:00.000Z
author: src/content/authors/felipe-joaquim.json
category: guia
tags:
  - Marca
  - Visão
  - Acessibilidade
cover: /images/blog/uma-marca-por-produto.webp
coverAlt: 'Ilustração: um mosaico inclinado da mesma tela de notificações, repetida em seis marcas, nos temas claro e escuro. O texto, os espaços e o aviso de sucesso são iguais em todas; o link de edição, o interruptor, o chip selecionado e o botão Salvar mudam de cor: azul, verde-azulado, magenta, roxo, âmbar e azul-petróleo.'
draft: false
---

Um design system compartilhado por vários produtos chega, cedo ou tarde, a uma conversa difícil. Um produto precisa da própria cor, da própria tipografia, do próprio caráter; o sistema precisa continuar sendo um só.

A conversa costuma partir de um pressuposto raramente examinado: o de que consistência implica uniformidade visual e de que toda concessão à identidade de um produto representa uma perda para o sistema.

Esse pressuposto merece exame, porque dele depende a resposta. Compreender o que precisa permanecer consistente permite estabelecer aquilo que pode variar legitimamente entre os produtos.

## O que a consistência exige

A heurística de consistência e padrões, formulada por Jakob Nielsen, estabelece que as pessoas devem ser capazes de reconhecer quando diferentes palavras, situações ou ações possuem o mesmo significado \[1].

A consistência envolve, portanto, a preservação de relações reconhecíveis entre a aparência dos elementos, sua finalidade e seu comportamento. A uniformidade visual pode contribuir para esse reconhecimento, embora a diversidade visual também seja admissível quando preserva tais relações.

Daí uma distinção útil. A identidade de um produto reúne características pelas quais ele se torna reconhecível: as cores da marca, a família tipográfica e outros atributos de expressão visual. O sistema, por sua vez, estabelece regras compartilhadas de apresentação e interação: como um campo comunica um erro, como o foco é indicado, como os elementos se organizam e como um botão se comporta durante o processamento de uma ação.

Essas dimensões estão relacionadas. A escolha de uma família tipográfica, por exemplo, pode afetar a legibilidade e as dimensões de um componente. Uma alteração de cor pode modificar a percepção da hierarquia de ações. Por essa razão, a distinção entre identidade e comportamento precisa ser acompanhada de limites que preservem o significado e a utilização dos elementos.

Wally Olins identificou, no âmbito da identidade corporativa, três estruturas principais: a monolítica, na qual predomina uma identidade comum; a endossada, em que marcas distintas mantêm uma relação explícita com a organização principal; e a estrutura de marcas independentes \[2].

Um design system que atende a vários produtos enfrenta uma questão semelhante, embora em outra escala. Precisa estabelecer quais características serão compartilhadas e quais poderão variar em função da identidade de cada produto.

No Giro, essa fronteira foi estabelecida de modo a conferir autonomia à identidade visual dos produtos, preservando as decisões estruturais e comportamentais que justificam a existência de um sistema comum.

## As duas saídas habituais

Sem uma definição explícita dessa fronteira, a conversa pode seguir por dois caminhos igualmente problemáticos.

No primeiro, o sistema recusa as necessidades específicas do produto, que passa a copiar componentes para modificá-los de maneira independente. A cópia resolve o problema imediato, mas cria uma responsabilidade que se prolonga no tempo. Correções de acessibilidade, melhorias de comportamento e ajustes nos temas passam a depender da incorporação dessas mudanças à implementação derivada.

Com o tempo, o produto pode acabar mantendo uma versão própria do sistema, cuja evolução deixa de acompanhar a origem.

No segundo caminho, o sistema incorpora cada necessidade particular como uma nova possibilidade de configuração. O custo dessa alternativa é menos evidente. À medida que se multiplicam as opções independentes, crescem também as combinações que precisam ser documentadas, testadas e mantidas. O alcance das decisões compartilhadas diminui progressivamente.

Proibir a cópia atua sobre uma consequência, enquanto aceitar indiscriminadamente novos pedidos transfere a complexidade dos produtos para o sistema.

A alternativa que adotamos no Giro procura tornar a cópia desnecessária: oferecer um mecanismo oficial de personalização cujo custo de adoção e manutenção seja menor que o de uma implementação independente.

## O sistema de marca do Giro

No Giro, esse mecanismo assume a forma de um contrato de marca. Ele estabelece, de maneira explícita e versionada, quais valores podem ser modificados pelos produtos, como esses valores se relacionam com as decisões do sistema e quais condições cada marca precisa satisfazer.

O contrato encontra-se atualmente na versão 3 e constitui a fonte de autoridade do sistema de marca. Dele derivam o Playground de temas do Hub, a documentação dos tokens e os mecanismos de personalização destinados ao Flutter.

Sua evolução permite que alterações no conjunto de possibilidades de personalização sejam tratadas como decisões do próprio design system, com implicações conhecidas para os produtos que o utilizam.

### O que a marca pode trocar

O contrato permite que os produtos substituam determinados tokens da camada core, responsável pelos valores primitivos do sistema.

São três grupos: as escalas de cores primária e secundária; a família tipográfica, que deve disponibilizar os pesos `400`, `500` e `700`; e, opcionalmente, as escalas de cores utilizadas para comunicar sucesso e alerta.

A possibilidade de modificar as cores de feedback atende a situações em que a identidade da marca se aproxima visualmente das cores empregadas para comunicar estados do sistema. Essa diferenciação, contudo, deve ser acompanhada de outros elementos de comunicação, como textos, ícones e indicações de estado, de modo que o significado não dependa exclusivamente da percepção da cor.

A organização dos tokens em diferentes níveis de abstração é uma abordagem adotada por outros design systems, como o Spectrum, da Adobe, e encontra respaldo nos mecanismos de referência descritos pela especificação do Design Tokens Community Group \[3, 4].

No Giro, os tokens semânticos e de componentes permanecem sob a responsabilidade do sistema. São eles que estabelecem as relações entre os valores primitivos, suas finalidades e as condições de utilização em cada tema.

Permitir que os produtos substituam diretamente esses tokens ampliaria sua autonomia, mas também possibilitaria a introdução de dependências e exceções que deixariam de ser controladas pelo contrato de marca.

![Diagrama: o que a marca troca e o que o Giro mantém. A marca do produto troca as escalas primária e secundária, as escalas de sucesso e de alerta e a família tipográfica. O Giro mantém o espaçamento, os raios, os estados, o foco, o comportamento dos componentes e os pares de contraste que toda marca precisa sustentar.](/images/blog/marca-contrato.webp)

A restrição é deliberada. Como as demais decisões do sistema se relacionam com um conjunto relativamente pequeno de valores, modificar uma escala de marca repercute nos componentes que a utilizam, incluindo botões, links, seleções e seus respectivos estados.

Os produtos obtêm a identidade visual contemplada pelo contrato sem precisar manter versões próprias dos componentes. As melhorias posteriores do Giro podem ser incorporadas pelos processos convencionais de atualização de suas dependências, observada a compatibilidade entre versões.

Um contrato estabelece limites e critérios para sua própria evolução. Ampliar suas possibilidades constitui uma decisão do sistema, cujas consequências precisam ser consideradas em relação ao conjunto de produtos que dele dependem.

### Uma escala, não uma cor

É comum reconhecer a identidade de uma marca por uma cor principal. Em uma interface, entretanto, essa cor precisa participar de diferentes relações visuais. Pode aparecer sobre fundos claros e escuros, como superfície de um componente, como texto ou como parte da indicação de um estado de interação.

Essas situações apresentam necessidades distintas de contraste, hierarquia e percepção.

Por isso, cada escala de marca do Giro é composta por cinco tonalidades e um valor de primeiro plano. Os tokens semânticos atribuem a esses valores suas respectivas finalidades:

* O `100` é empregado em fundos suaves, como os de chips e avisos.
* O `300` fornece texto, ícones e bordas de marca no tema escuro.
* O `500` representa a cor principal da escala e participa das ações primárias e dos textos de marca no tema claro.
* O `600` é empregado no estado de interação por passagem do ponteiro (hover).
* O `700` participa do estado pressionado e dos fundos suaves do tema escuro.
* O `on` estabelece a cor de textos e ícones apresentados sobre as superfícies de marca.

![Diagrama: a anatomia de uma escala de marca. Seis tons, cada um com um papel: 100, fundo suave; 300, texto e ícone no escuro; 500, a cor principal e a ação; 600, hover; 700, pressionado e fundo suave no escuro; on, texto sobre a cor. O tema não troca as cores, troca qual tom cada papel usa: o texto de marca é o 500 no claro e o 300 no escuro.](/images/blog/marca-escala.webp)

A consequência mais importante dessa organização está na separação entre os valores de cor e suas relações de uso. Por padrão, a mudança de tema modifica as referências empregadas pelos tokens semânticos. O texto de marca utiliza o `500` no tema claro e o `300` no tema escuro, por exemplo.

O produto pode informar a cor principal, a partir da qual o Giro gera as demais tonalidades. Cada uma delas pode ser ajustada individualmente, respeitando-se a progressão de claridade estabelecida pelo contrato e as necessidades de contraste de cada contexto.

Dessa forma, a elaboração de uma nova marca pode partir de um conjunto reduzido de decisões, enquanto as relações entre os valores e suas finalidades permanecem sob a responsabilidade do sistema.

![Diagrama: três produtos, a mesma tela de notificações, nos temas claro e escuro. O produto A usa o azul do Giro, o B um verde-azulado e o C um magenta. Em cada um, o link de edição, o interruptor, o chip selecionado e o botão Salvar assumem a cor da marca, e no tema escuro trocam de tom sozinhos. O aviso de sucesso continua igual nos três. Cada produto informou apenas a sua escala; os papéis, o tema escuro e o comportamento vieram do Giro.](/images/blog/marca-tres.webp)

### O contraste como limite

Há uma propriedade que a identidade visual não deve comprometer: a possibilidade de perceber e utilizar adequadamente a interface.

As Diretrizes de Acessibilidade para Conteúdo Web (WCAG 2.2) estabelecem, no nível AA, uma razão mínima de contraste de 4,5:1 para textos comuns e de 3:1 para textos grandes, observadas as exceções previstas. Também estabelecem requisitos de contraste para determinadas informações visuais de componentes e objetos gráficos \[5].

A escolha cromática de uma marca precisa, portanto, ser examinada em relação às diferentes situações em que será empregada.

O contrato do Giro enumera os pares de cores que cada marca deve sustentar. Cada combinação corresponde a uma relação de uso: o texto sobre o fundo de um botão, o texto de marca sobre a superfície de uma página ou o conteúdo apresentado sobre um fundo suave.

O token on precisa sustentar o contraste exigido sobre os valores `500`, `600` e `700`, quando utilizados como superfícies de componentes com texto. Da mesma maneira, o `500` precisa atender aos requisitos aplicáveis quando utilizado como texto sobre o fundo claro, assim como o `300` sobre o fundo escuro.

A escolha inicial do `on` considera o maior contraste entre os candidatos disponíveis e a cor principal da marca. Essa escolha, entretanto, precisa ser acompanhada da verificação dos demais fundos sobre os quais o valor será empregado.

Considere uma marca cuja cor principal seja `#F25C05`. O branco apresenta uma razão de contraste de aproximadamente 3,33:1 sobre essa cor, enquanto o preto apresenta 6,31:1. Para um botão com texto de tamanho comum, o segundo oferece contraste suficiente.

A mesma cor laranja, quando empregada como texto sobre um fundo branco, continua apresentando uma razão de 3,33:1. A alteração do `on` resolve uma das relações, mas não modifica a outra.

Esse exemplo demonstra por que a acessibilidade precisa ser examinada a partir das relações entre as cores e de suas finalidades, e não apenas a partir da análise isolada de cada valor.

![Diagrama: a verificação de contraste de uma marca laranja, com 500 igual a #F25C05 e texto branco por cima. Dos sete pares do contrato, três ficam abaixo de 4,5:1: o botão, branco sobre o 500, com 3,33:1; o hover, branco sobre o 600, com 4,14:1; e o texto de marca no tema claro, o 500 sobre o fundo branco, com 3,33:1. Ao lado, o topo do brand.css exportado traz um comentário de aviso que lista os três pares e as suas razões de contraste, seguido das variáveis da escala.](/images/blog/marca-contraste.webp)

### A visibilidade do desvio

Quando uma marca não satisfaz os requisitos estabelecidos pelo contrato, o Playground de temas identifica os pares que apresentam problemas.

Uma decisão de projeto merece ser explicitada aqui: atualmente, o Giro permite a exportação dessas marcas. As violações identificadas são registradas como comentários no cabeçalho dos arquivos exportados.

Essa escolha decorre de uma preocupação de governança. Uma restrição aplicada exclusivamente na ferramenta de personalização pode levar os produtos a buscar mecanismos externos ao sistema. Ao manter a possibilidade de exportação acompanhada do registro das violações, procuramos preservar a visibilidade das decisões e possibilitar sua revisão.

A existência de um aviso, contudo, não corrige o problema nem assegura que ele será tratado. A exportação de uma marca deve ser compreendida como uma possibilidade técnica, sem que isso constitua uma certificação de sua conformidade.

A eficácia dessa abordagem depende dos processos de revisão e integração adotados pelos produtos. Caso marcas com violações conhecidas sejam reiteradamente incorporadas às aplicações, será necessário reconsiderar os mecanismos de controle e estabelecer condições mais restritivas para sua utilização em produção.

A decisão de permitir a exportação constitui, portanto, uma hipótese de governança cuja validade precisa ser acompanhada ao longo do tempo.

### O tema escuro com cores próprias

Por padrão, os temas claro e escuro utilizam as mesmas escalas primitivas, enquanto os tokens semânticos estabelecem quais tonalidades serão empregadas em cada situação.

Há casos em que essa relação se mostra insuficiente. Uma marca cuja identidade se apoia em tonalidades predominantemente escuras, por exemplo, pode necessitar de valores alternativos para preservar sua expressão visual e o contraste sobre superfícies escuras.

Para essas situações, o contrato admite um conjunto adicional de valores específicos para o tema escuro.

A exceção permanece restrita às possibilidades estabelecidas pelo sistema e é registrada no próprio arquivo de marca do produto. Dessa forma, quem revisa a implementação pode identificar as diferenças entre os temas e compreender onde a configuração específica foi introduzida.

As relações semânticas continuam compartilhadas. Os valores das escalas, quando necessário, tornam-se específicos de cada tema.

### Da escolha ao produto

O percurso de configuração de uma marca passa pelo [Playground de temas](/temas) do Hub. Nele, quem cuida da identidade do produto pode informar as cores principais, ajustar as tonalidades geradas, modificar as cores de feedback, definir valores específicos para o tema escuro e selecionar a família tipográfica.

A ferramenta apresenta uma amostra da interface nos dois temas, acompanhada da verificação das relações de contraste previstas pelo contrato.

A exportação produz dois arquivos a partir da mesma configuração. Na web, o `brand.css` é importado após os estilos do Giro e substitui os valores dos tokens core contemplados pelo contrato. Seu cabeçalho registra a versão do contrato, a versão dos tokens e eventuais avisos de contraste.

No Flutter, o arquivo `giro_brand.dart` define uma instância de `GiroBrand`, disponibilizada ao tema do aplicativo.

Como as implementações das duas plataformas derivam das mesmas definições, um teste automatizado verifica a correspondência entre os valores dos tokens da web e do Flutter, considerando os temas e as substituições de marca previstas.

Essa verificação permite reduzir as diferenças introduzidas durante a implementação em cada plataforma, embora a correspondência dos valores, isoladamente, não assegure a equivalência de todos os aspectos visuais e comportamentais das interfaces.

A configuração da marca passa, assim, a constituir uma decisão compartilhada entre as plataformas, em vez de depender de sua reprodução manual em cada tecnologia.

![Diagrama: o caminho de uma marca até o produto. No Playground de temas, quatro passos: informar a cor principal, ver a escala gerada, ajustar tons, secundária, sucesso e alerta, escuro próprio e fonte, e conferir os sete pares de contraste. O botão Exportar gera dois arquivos: o brand.css, que na web entra depois do Giro e sobrescreve só os tokens core da marca, e o giro\_brand.dart, que no Flutter entra no tema do aplicativo pelo applyGiroTheme. Um teste de paridade confere o Dart contra o CSS no claro, no escuro e com a marca trocada.](/images/blog/marca-caminho.webp)

## Onde termina a identidade

A fronteira entre identidade e comportamento não é um dado da natureza. O raio de um botão pertence à identidade de uma marca ou à estrutura compartilhada do sistema? E o peso tipográfico de um título? Até que ponto a personalização dessas características interfere nas decisões que justificam a existência de componentes comuns?

Outros design systems oferecem respostas diferentes. O Elements, da Springer Nature, por exemplo, permite que marcas distintas utilizem diferentes raios de borda em um mesmo componente, preservando sua implementação compartilhada por meio dos tokens \[6].

No Giro, optamos por uma fronteira mais restrita. Os produtos podem personalizar determinados atributos visuais, enquanto o sistema preserva as demais decisões de apresentação e interação. Espera-se, com isso, reduzir o custo de adoção, manutenção e evolução das marcas.

Essa fronteira constitui, no fundo, uma hipótese de arquitetura e governança. Sua validade depende da capacidade de atender às necessidades legítimas de identidade dos produtos sem introduzir exceções que comprometam a evolução coletiva do sistema.

Cada produto que pressiona essa fronteira a submete a teste.

Revê-la, quando necessário, faz parte do método. Abandoná-la a cada pedido significaria voltar à lista de opções da qual procuramos nos afastar.

## Referências

1. Nielsen, J. 10 Usability Heuristics for User Interface Design. Nielsen Norman Group, 1994. Revisado em 2024. Disponível em: [nngroup.com](https://www.nngroup.com/articles/ten-usability-heuristics/?utm_source=chatgpt.com).
2. Olins, W. Corporate Identity: Making Business Strategy Visible Through Design. Londres: Thames & Hudson, 1989.
3. Adobe. Design Tokens. Spectrum Design System. Disponível em: [spectrum.adobe.com](https://spectrum.adobe.com/page/design-tokens?utm_source=chatgpt.com).
4. Design Tokens Community Group. Design Tokens Format Module 2025.10. 2025. Disponível em: [w3.org](https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/?utm_source=chatgpt.com).
5. World Wide Web Consortium. Web Content Accessibility Guidelines (WCAG) 2.2. Recomendação do W3C, 2023. Critérios 1.4.1, 1.4.3 e 1.4.11. Disponível em: [w3.org](https://www.w3.org/TR/WCAG22/?utm_source=chatgpt.com).
6. Springer Nature. Themes and Multi-Brand Support. Elements Design System. Disponível em: [elements.springernature.com](https://elements.springernature.com/design-tokens/themes-and-multi-brand-support/?utm_source=chatgpt.com).
