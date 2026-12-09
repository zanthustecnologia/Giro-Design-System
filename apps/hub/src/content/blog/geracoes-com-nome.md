---
title: "Versões e gerações: por que o Giro dá nome aos seus ciclos"
description: "Um número de versão diz se uma atualização é segura, e nada além disso. Por que um design system precisa de uma segunda medida de tempo, e por que, no Giro, ela leva o nome de designers."
pubDate: 2026-12-08
author: src/content/authors/felipe-joaquim.json
category: bastidores
tags: ["Gerações", "Visão", "História do design"]
draft: true
cover: /images/blog/geracoes-com-nome.webp
coverAlt: "Ilustração: um corte geológico com muitas camadas finas em tons quentes, a geração Moholy-Nagy, uma por versão; acima, uma camada azul tracejada, Aicher, a próxima; à direita, um testemunho de sondagem que vai da versão 0.1.0 à 12.8.1."
---

Em software, costuma-se aceitar que o número de versão conta a história de um sistema. Quem vê a versão 12 de uma biblioteca supõe que ela é mais madura que a 3, e que entre uma e outra houve uma evolução contínua, mensurável pela distância entre os números. O pressuposto merece exame, porque a resposta tem consequências práticas para um design system: o que, exatamente, um número de versão mede?

## O que um número de versão mede

O versionamento semântico é uma das convenções mais bem-sucedidas da engenharia de software [1]. Três números, uma regra para cada um: correção, novidade compatível, mudança que quebra. Quem atualiza sabe o que esperar. O Giro segue essa convenção em todos os pacotes, e não há razão para questioná-la.

A questão está no seu alcance. O versionamento semântico é um contrato sobre compatibilidade, e é bem-sucedido justamente porque não pretende dizer mais do que isso. Uma versão maior pode corresponder à remoção de uma única prop. Uma mudança profunda na concepção do sistema pode chegar numa versão menor, desde que não quebre nada. O número mede o risco de atualizar. Ele não mede a direção.

Confundir as duas coisas produz erros simétricos. Há quem infle versões maiores para sinalizar ambição, e há quem esconda mudanças de concepção atrás de números compatíveis. Nos dois casos, o número passa a carregar um significado que a convenção nunca prometeu.

## Duas temporalidades

Um design system vive em dois tempos. No tempo dos pacotes, as mudanças são semanais: um componente novo, uma correção, um token renomeado. No tempo da concepção, as mudanças são raras: a forma como os tokens se organizam, o que significa ser consistente, a quem o sistema serve.

Thomas Kuhn descreveu algo parecido na história da ciência [2]. Durante longos períodos, a ciência avança por acumulação, resolvendo problemas dentro de um conjunto de pressupostos compartilhados, que ele chamou de paradigma. De tempos em tempos, o próprio paradigma muda, e com ele o que conta como problema e o que conta como solução. A analogia tem limites evidentes, porque um design system não é uma ciência. Mas ela ajuda a nomear a diferença: as versões registram o progresso dentro de uma concepção; as gerações registram a troca de concepção.

Por isso, no Giro, versão e geração são medidas independentes. Os pacotes seguem a sua numeração, e a geração muda quando muda o que o sistema pretende ser. Pacotes de uma mesma geração podem ter números muito diferentes, e isso não indica desordem. Indica que cada medida responde à sua própria pergunta.

![Diagrama: duas medidas de tempo. Cada pacote segue a sua numeração: @giro-ds/react na versão 12.8.1, @giro-ds/tokens na 2.0.2, @giro-ds/mcp na 1.2.6 e flutter_giro na 0.5.0. Todos pertencem à mesma geração, Moholy-Nagy, a vigente. A próxima geração, Aicher, ainda não começou.](/images/blog/duas-medidas.webp)

## Por que nomes, e por que designers

As gerações poderiam ter sido numeradas. Um número, porém, só diz "depois". Um nome pode dizer "em direção a quê".

Quando uma geração recebe o nome de um designer, ela importa uma postura que pode ser estudada, discutida e, sobretudo, usada como critério. Diante de uma decisão difícil, a pergunta deixa de ser "o que parece melhor agora?" e passa a ser "o que esta geração se comprometeu a fazer?". O nome funciona como uma restrição deliberada.

O risco oposto também existe, e convém reconhecê-lo. Um nome que não restringe decisão alguma é apenas ornamento. A escolha só se justifica se, ao fim de cada geração, for possível dizer em que medida o sistema honrou, ou contrariou, a postura que tomou emprestada.

## Moholy-Nagy: a técnica como matéria

A primeira geração homenageia László Moholy-Nagy, professor da Bauhaus entre 1923 e 1928. Para ele, a técnica não era obstáculo nem mero meio de execução. A fotografia, a luz e os materiais industriais eram matéria-prima de investigação, e o designer era alguém que experimentava antes de concluir [3].

Essa postura descreve com fidelidade o começo do Giro. Nesse período surgiram a linguagem visual, a primeira arquitetura de tokens, as bibliotecas de componentes, a documentação viva e o servidor que leva o sistema aos assistentes de código. Boa parte disso foi descoberta no percurso, como indicam os princípios da geração: investigar, descobrir, construir.

Experimentar deixa marcas. Algumas decisões dessa fase seriam hoje tomadas de outro modo. Isso não constitui um defeito a esconder, mas o registro de um período em que o sistema ainda aprendia o que era.

## Aicher: o método como forma

A próxima geração homenageia Otl Aicher, um dos fundadores da Escola Superior da Forma de Ulm. Se Moholy-Nagy é o designer que experimenta, Aicher é o que organiza. A identidade dos Jogos Olímpicos de Munique, em 1972, e a da Lufthansa demonstram algo raro: sistemas de regras tão explícitos que muitas pessoas podiam produzir peças diferentes, e todas pareciam vir da mesma mão [4, 5].

É disso que o Giro precisa agora. A primeira geração produziu as peças; a próxima precisa organizá-las num método. Isso significa reestruturar os tokens, dar independência aos pacotes e garantir que produtos e plataformas diferentes falem a mesma língua. Os princípios são organizar, integrar e expandir.

![Ilustração: à esquerda, formas soltas, giradas e sobrepostas, à maneira de Moholy-Nagy; no meio, as mesmas formas se aproximam de uma grade; à direita, cada uma ocupa o seu módulo, à maneira de Aicher.](/images/blog/da-forma-a-grade.svg)

## Continuidade e ruptura

A sequência admite uma leitura harmoniosa. Max Bill, aluno da Bauhaus, foi o primeiro reitor de Ulm, e a passagem de uma escola à outra pode ser contada como a passagem natural da experimentação ao método.

A história, no entanto, é menos linear. Ulm nasceu em parte como crítica à herança artística da Bauhaus, e o próprio Bill deixou a escola em 1957, depois de um conflito com os professores que, como Aicher, queriam fundar o design no método e na ciência, e não na arte [6]. Essa versão é menos confortável que a da herança tranquila, e também mais instrutiva.

Ela tem uma implicação para o Giro. A passagem da experimentação ao método não é um amadurecimento automático. Ela exige renunciar a coisas que a primeira fase valorizava: a liberdade de tentar, a tolerância à exceção, a decisão tomada caso a caso. Dar nome às gerações torna essa renúncia visível e, portanto, discutível.

Nenhum nome garante coisa alguma. Mas uma intenção nomeada pode ser cobrada, e uma intenção implícita pode apenas ser presumida. Se, ao fim da geração Aicher, o sistema estiver mais organizado e menos capaz de aprender, o nome terá servido ao menos para tornar visível essa perda.

## Referências

1. Preston-Werner, T. *Semantic Versioning 2.0.0*. [semver.org](https://semver.org)
2. Kuhn, T. S. *The Structure of Scientific Revolutions*. Chicago: University of Chicago Press, 1962.
3. Moholy-Nagy, L. *Vision in Motion*. Chicago: Paul Theobald, 1947.
4. Aicher, O. *the world as design*. Berlim: Ernst & Sohn, 1994.
5. Rathgeb, M. *Otl Aicher*. Londres: Phaidon, 2006.
6. Spitz, R. *hfg ulm: the view behind the foreground. The political history of the Ulm School of Design, 1953–1968*. Stuttgart: Edition Axel Menges, 2002.
