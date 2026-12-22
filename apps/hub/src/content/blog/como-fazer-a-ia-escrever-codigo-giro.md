---
title: 'Design system para pessoas e para IA: como preparar um design system para ambos'
description: 'Por anos, documentamos design systems para pessoas. Agora, isso mudou. O que isso revela sobre os fundamentos do sistema, e as três convicções que orientaram o Giro.'
pubDate: 2026-12-09T00:00:00.000Z
author: src/content/authors/felipe-joaquim.json
category: guia
tags:
  - IA
  - Visão
  - Qualidade
cover: /images/blog/ia-que-segue-o-giro.svg
coverAlt: 'Ilustração: um olho humano e um olho de pixels olham para a mesma página; a metade de cima mostra a interface, a de baixo mostra o código.'
draft: false
---

Boa parte da documentação dos design systems repousa sobre um pressuposto raramente examinado: o de que seu leitor é uma pessoa. Embora o código, os componentes e os tokens já fossem consumidos por máquinas, a documentação dirigia-se a alguém capaz de interpretar regras, perceber lacunas, formular perguntas e assimilar, pelo convívio com a equipe, aquilo que nunca chegou a ser escrito.

Com a participação dos assistentes de inteligência artificial na produção de código de interfaces, esse pressuposto tornou-se insuficiente. Uma parcela do conhecimento que antes precisava ser compreendida pelas pessoas passou a ser interpretada por sistemas capazes de produzir implementações a partir dessas informações.

Diante de uma lacuna na documentação, um assistente pode recorrer a padrões conhecidos e produzir uma solução aparentemente adequada, mesmo sem dispor das informações necessárias para fundamentá-la. A questão que me interessa é o que essa mudança revela sobre os fundamentos de um design system e o que precisa mudar para que ele sirva aos dois leitores sem trair nenhum deles.

## O plausível não é o correto

Peça a um assistente que produza uma tela de login com o Giro, sem lhe oferecer acesso ao sistema. O resultado pode ser convincente: um botão com uma variante verossímil, uma cor com um nome igualmente verossímil. É possível, contudo, que nenhum desses elementos exista.

Esse erro decorre, em parte, do próprio mecanismo de geração. Um modelo de linguagem produz sequências a partir de distribuições de probabilidade condicionadas pelo contexto e pelos padrões aprendidos durante seu treinamento. Na ausência de informações específicas sobre o Giro, pode recorrer a convenções encontradas em outros sistemas e bibliotecas. O resultado apresenta uma coerência aparente com as práticas de desenvolvimento de interfaces, ainda que seja incompatível com o nosso design system.

O fenômeno está documentado. Um estudo que analisou 576 mil amostras de código geradas por 16 modelos identificou percentuais médios de recomendações de pacotes inexistentes de pelo menos 5,2% nos modelos comerciais e 21,7% nos modelos abertos avaliados \[1]. Componentes e tokens de um sistema interno apresentam uma dificuldade adicional: o modelo pode jamais ter tido acesso às informações necessárias para identificá-los corretamente.

Um dos aspectos mais preocupantes desse erro está na sua verossimilhança. Enquanto um erro grosseiro tende a ser identificado na primeira revisão, um erro plausível pode passar despercebido justamente por se assemelhar a uma solução correta.

A pesquisa sobre geração aumentada por recuperação de informações, conhecida como RAG, indica que a disponibilização de conhecimento externo relevante pode reduzir erros em tarefas que dependem de informações específicas \[1, 2].

Entretanto, a simples ampliação do contexto oferecido ao modelo não assegura melhores resultados. Em 2026, um estudo sobre arquivos de instruções destinados a agentes de desenvolvimento identificou que sua utilização, nas condições avaliadas, não produziu uma melhora generalizada nas taxas de sucesso das tarefas e aumentou o custo médio de inferência em mais de 20% \[3].

Esses resultados sugerem que a questão envolve tanto a disponibilidade das informações quanto sua pertinência, organização e precisão.

Para um design system, isso implica ampliar os critérios pelos quais avaliamos sua documentação. Durante anos, perguntamos se ela era completa, clara e atualizada. Agora, precisamos perguntar também se suas informações podem ser recuperadas e interpretadas adequadamente, no momento em que delas se necessita.

## O que se sabia e nunca foi escrito

Michael Polanyi partiu de uma constatação que atravessa sua reflexão sobre o conhecimento humano: podemos saber mais do que conseguimos dizer \[4].

Parte significativa do funcionamento de um design system depende de conhecimentos adquiridos pela experiência. Há regras de utilização de determinados tokens, variantes mantidas por razões históricas que deveriam ser evitadas e padrões abandonados após testes com usuários. Essas informações circulam em conversas, revisões e decisões cotidianas, constituindo uma memória coletiva da equipe.

Uma pessoa recém-chegada pode assimilar gradualmente esse conhecimento. Um assistente de IA, sem acesso às informações produzidas nessas interações, dispõe de menos recursos para recuperá-lo.

Convém distinguir o conhecimento tácito, cuja natureza dificulta sua completa formalização, daquele que permanece implícito simplesmente porque nunca foi documentado. Embora nem tudo o que aprendemos pela experiência possa ser convertido em regras, uma parcela considerável das decisões que fundamentam um design system pode ser explicitada.

Daí uma implicação que considero central: preparar um design system para a IA envolve examinar aquilo que seu funcionamento historicamente permitiu manter implícito.

E esse esforço beneficia também as pessoas. Cada regra que precisou ser documentada para a IA deixa de depender exclusivamente da memória de quem estava presente quando ela foi estabelecida.

## Três convicções

Quando começamos a preparar o Giro para esse segundo leitor, três convicções orientaram nossas decisões. Nenhuma delas é, isoladamente, original. O que me interessa são as implicações de sua adoção em conjunto.

### 1. Uma fonte, nunca duas

Uma resposta imediata seria produzir um documento dedicado à IA. Essa alternativa tem a vantagem da rapidez, mas apresenta um problema estrutural quando o documento passa a ser mantido de forma independente: cria-se uma segunda fonte de verdade.

Duas fontes que descrevem as mesmas regras somente permanecem sincronizadas enquanto houver um mecanismo que assegure essa correspondência. Quando a sincronização depende de intervenções manuais, estabelece-se uma responsabilidade permanente, cujo descumprimento pode passar despercebido. A documentação envelhece em silêncio, e a inconsistência pode ser percebida apenas quando o código incorreto chega a um produto.

No Giro, por essa razão, o conteúdo disponibilizado à IA deriva das mesmas fontes que fundamentam a documentação destinada às pessoas: o código dos componentes, os tokens e as páginas de documentação.

O servidor, integrado por meio do Model Context Protocol (MCP) \[5], os arquivos em formato textual e o console do Hub constituem diferentes meios de acesso a essas informações.

Cada informação tem, portanto, uma fonte de autoridade compartilhada, a partir da qual se constituem diferentes formas de leitura. Preservar essa correspondência é uma responsabilidade da arquitetura do sistema.

![Diagrama: uma fonte, nunca duas. O código dos componentes, os tokens e as páginas do Hub geram as duas saídas: para as pessoas, as páginas de fundamentos, componentes e padrões; para a IA, o MCP, o instrucoes.md, o llms.txt e o console do Hub. Quando um componente muda, as duas saídas mudam juntas.](/images/blog/uma-fonte.webp)

### 2. Nenhum leitor paga pelo outro

Uma página concebida para dois leitores corre o risco de atender mal a ambos. Instruções específicas para assistentes de IA, quando intercaladas indiscriminadamente na documentação, podem prejudicar a leitura humana. Uma documentação pensada exclusivamente para pessoas, por sua vez, pode dificultar a identificação automática daquilo que constitui uma regra, uma recomendação ou um comentário.

A solução que adotamos consiste em oferecer diferentes formas de acesso ao mesmo conhecimento. As informações necessárias para localizar a versão textual do Giro estão presentes no código HTML da página, sem interferir na leitura de quem utiliza o Hub. Essa abordagem dialoga com a proposta de disponibilização de informações por meio de arquivos llms.txt, apresentada por Jeremy Howard em 2024 \[6].

Quem acessa o Hub encontra uma documentação concebida para a leitura humana. Um assistente capaz de identificar e seguir a indicação presente no HTML pode recuperar sua representação textual sem depender da interpretação de toda a estrutura visual da página.

Contudo, tornar a documentação acessível constitui apenas parte do problema. Também é preciso possibilitar a recuperação seletiva das informações necessárias à execução de determinada tarefa.

Para utilizar um componente, por exemplo, um assistente pode precisar conhecer sua finalidade, suas propriedades, suas restrições e as recomendações que orientam seu uso. Oferecer toda a documentação do sistema indiscriminadamente pode dificultar a identificação dessas informações.

O desafio está em disponibilizar conhecimento suficiente para orientar uma decisão, preservando sua relevância diante do problema a ser resolvido.

### 3. Do pedido à verificação

"Use os tokens corretos" é uma instrução. Seu cumprimento depende da capacidade do modelo de interpretar o pedido, recuperar as informações necessárias e aplicá-las adequadamente.

Quando uma regra pode ser formalizada, torna-se possível estabelecer um procedimento capaz de verificar objetivamente se ela foi cumprida.

Pesquisas sobre geração de código têm explorado essa possibilidade. O trabalho de Bi e seus colaboradores, publicado em 2024, apresenta uma abordagem que identifica incompatibilidades entre o código gerado e o contexto de um projeto por meio de análise estática, recuperando informações do repositório para orientar correções sucessivas. Os resultados demonstraram melhorias nas tarefas de geração de código em Python avaliadas pelos pesquisadores \[7].

No domínio específico das interfaces, o estudo UICoder explorou o uso de compiladores e modelos multimodais para avaliar e selecionar código gerado, utilizando essas avaliações no aprimoramento dos modelos \[8].

Essas pesquisas oferecem fundamentos para investigar uma abordagem na qual os mecanismos de geração sejam acompanhados de procedimentos de avaliação.

No Giro, priorizamos a verificação em relação à geração. O servidor disponibiliza mecanismos de análise do código capazes de identificar propriedades inexistentes ou descontinuadas, valores fixos e tokens empregados fora das camadas previstas. O console do Hub analisa o código inserido antes de preparar o pedido encaminhado à IA.

Assim, determinadas regras passam a constituir propriedades verificáveis do código, independentemente de ele ter sido escrito por uma pessoa ou por uma máquina.

Essa capacidade tem uma implicação que considero especialmente importante: os mecanismos de verificação podem permanecer úteis mesmo quando os modelos, os assistentes e as formas de geração de código se transformarem.

## O que a verificação não alcança

Seria um equívoco concluir que a disponibilização de contexto e a verificação automática resolvem o problema em sua totalidade.

O mecanismo de revisão que desenvolvemos verifica aquilo que conseguimos formalizar: componentes, propriedades, tokens e regras de utilização. Seu resultado, entretanto, é insuficiente para determinar se uma hierarquia visual está bem resolvida, se uma mensagem de erro orienta adequadamente sua correção ou se todos os estados relevantes de uma interface foram previstos.

Mesmo quando ferramentas de avaliação visual conseguem identificar determinados problemas, a adequação de uma solução continua dependendo de fatores como o contexto de uso, as necessidades das pessoas e os objetivos do produto.

Uma interface pode respeitar todas as regras verificáveis de um design system e, ainda assim, apresentar problemas significativos de usabilidade.

Um design system oferece um vocabulário; a composição da frase permanece sob a responsabilidade de quem projeta.

## Da verificação à evidência

Há também uma questão de método. Afirmar que o Giro funciona bem com IA, sem demonstrá-lo por meio de uma avaliação, seria repetir, em outro registro, o erro que identificamos nos modelos: tomar o plausível pelo verdadeiro.

Experimentos recentes começam a investigar os efeitos da disponibilização de design systems em formatos destinados à interpretação por agentes de IA. Em uma avaliação exploratória publicada em 2026, Alessandro Longo identificou que o acesso estruturado às informações de um design system poderia contribuir para a redução do consumo de tokens e do número de etapas necessárias à execução de determinadas tarefas. Os benefícios observados em relação à correção do código, entretanto, variaram conforme o modelo utilizado \[9].

Essa distinção merece atenção. Uma solução pode melhorar a eficiência com que o agente encontra informações, sem necessariamente melhorar a qualidade final da implementação. Também pode contribuir para a redução de erros sem representar uma economia de tempo ou recursos computacionais.

No Giro, proponho uma avaliação em três condições. Na primeira, o assistente teria acesso ao repositório e à documentação convencional. Na segunda, disporia também dos mecanismos estruturados de consulta ao sistema. Na terceira, contaria, adicionalmente, com os mecanismos de verificação e a possibilidade de corrigir o código a partir dos resultados.

Mantendo constantes o modelo, as tarefas e as demais condições de geração, seria possível investigar a contribuição de cada capacidade.

A avaliação consideraria a utilização adequada dos componentes, a incidência de propriedades inexistentes, a ocorrência de violações nas regras de tokens e a produção de implementações redundantes. Também seriam examinados o atendimento aos requisitos da interface, o tempo de execução e o consumo de recursos computacionais.

A hipótese é que a combinação entre contexto estruturado e verificação produza implementações mais consistentes. Sua confirmação, porém, depende dos resultados do experimento.

A preocupação com a evidência permite reconhecer quatro dimensões na preparação de um design system para a IA: a explicitação do conhecimento, sua recuperabilidade, a verificabilidade das regras e a mensurabilidade da eficácia desses mecanismos.

Cada dimensão corresponde a uma pergunta que o sistema precisa ser capaz de responder: quais decisões foram registradas? Como podem ser recuperadas? De que maneira seu cumprimento pode ser verificado? E quais evidências demonstram que esse esforço produz resultados?

## Uma linguagem comum, com um novo falante

Um design system sempre foi uma linguagem comum: um conjunto de decisões tomadas uma vez para que pessoas diferentes, em produtos diferentes, possam partir de fundamentos compartilhados. Essa concepção permanece válida. O que mudou foi o conjunto de falantes.

Preparar um sistema para a IA constitui um teste mais exigente de sua documentação, de sua arquitetura e de seus próprios fundamentos. Um leitor capaz de produzir código sem solicitar esclarecimentos pode tornar visíveis ambiguidades, regras tácitas e inconsistências que os leitores humanos vinham compensando, muitas vezes sem perceber.

Talvez uma das contribuições mais duradouras da inteligência artificial para os design systems esteja justamente na necessidade de examinar a qualidade do conhecimento que produzimos, organizamos e compartilhamos.

Não sei se as convicções descritas aqui resistirão às próximas gerações de modelos. Algumas talvez precisem ser revistas. A pergunta que lhes deu origem, porém, parece-me duradoura: o que, no nosso sistema, só funciona porque alguém sabe e ninguém escreveu?

## Referências

1. Spracklen, J. et al. We Have a Package for You! A Comprehensive Analysis of Package Hallucinations by Code Generating LLMs. 34th USENIX Security Symposium, 2025. Disponível em: [USENIX](https://www.usenix.org/conference/usenixsecurity25/presentation/spracklen?utm_source=chatgpt.com).
2. Lewis, P. et al. Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. Advances in Neural Information Processing Systems, v. 33, 2020. Disponível em: [arXiv:2005.11401](https://arxiv.org/abs/2005.11401?utm_source=chatgpt.com).
3. Gloaguen, T. et al. Evaluating AGENTS.md: Are Repository-Level Context Files Helpful for Coding Agents? 2026. Disponível em: [arXiv:2602.11988](https://arxiv.org/abs/2602.11988?utm_source=chatgpt.com).
4. Polanyi, M. The Tacit Dimension. Garden City, Nova York: Doubleday, 1966.
5. Anthropic. Introducing the Model Context Protocol. 2024. Disponível em: [anthropic.com](https://www.anthropic.com/news/model-context-protocol?utm_source=chatgpt.com).
6. Howard, J. The /llms.txt File. 2024. Disponível em: [llmstxt.org](https://llmstxt.org/?utm_source=chatgpt.com).
7. Bi, Z. et al. Iterative Refinement of Project-Level Code Context for Precise Code Generation with Compiler Feedback. Findings of the Association for Computational Linguistics: ACL 2024, p. 2336–2353, 2024. Disponível em: [ACL Anthology](https://aclanthology.org/2024.findings-acl.138/?utm_source=chatgpt.com).
8. Wu, J. et al. UICoder: Finetuning Large Language Models to Generate User Interface Code through Automated Feedback. Proceedings of the North American Chapter of the Association for Computational Linguistics, p. 7511–7525, 2024. Disponível em: [ACL Anthology](https://aclanthology.org/2024.naacl-long.417/?utm_source=chatgpt.com).
9. Longo, A. Benchmark: Do AI Coding Agents Work Better with a Machine-Readable Design System? EDL, 2026. Disponível em: [edl.dk](https://www.edl.dk/articles/design-systems-and-ai?utm_source=chatgpt.com).
