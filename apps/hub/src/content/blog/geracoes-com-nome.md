---
title: "Versão é técnica, geração é cultura"
description: "Um número de versão diz se uma atualização é segura. Ele não diz o que o sistema está tentando ser. Por que o Giro dá nome aos seus ciclos, e por que esses nomes são de designers."
pubDate: 2026-12-08
author: src/content/authors/felipe-joaquim.json
category: bastidores
tags: ["Gerações", "Visão", "História do design"]
draft: true
cover: /images/blog/geracoes-com-nome.svg
coverAlt: "Uma linha do tempo com dois marcos: Moholy-Nagy, experimentação e Bauhaus, e Aicher, em azul, método e Ulm."
---

O versionamento semântico é uma das melhores convenções que a engenharia de software já produziu. Três números, uma regra para cada um, e quem atualiza sabe o que esperar: correção, novidade compatível ou mudança que quebra [1]. O Giro segue essa convenção em todos os pacotes.

Mas um número de versão responde a uma pergunta só: esta atualização é segura? Ele não diz o que o sistema está tentando ser. A versão 12 do pacote de componentes não conta a ninguém que, naquele período, o time estava construindo as fundações, e não refinando um sistema pronto.

Foi para essa segunda pergunta que criamos as gerações.

## Duas medidas para duas coisas

Um design system muda em dois ritmos. Os pacotes mudam toda semana: um componente novo, uma correção, um token renomeado. O sistema muda raramente: a forma como os tokens se organizam, o que significa ser consistente, para quem ele existe.

Misturar os dois ritmos num número só causa confusão nos dois sentidos. Uma versão maior pode ser só uma prop removida, e uma mudança de visão pode chegar numa versão menor. Por isso, no Giro, versão e geração são medidas independentes. Os pacotes seguem a sua numeração. A geração muda quando muda o que o sistema pretende ser.

A regra que eu repito para o time é curta: **versão de pacote não é geração.** Pacotes de uma mesma geração podem ter números muito diferentes, e isso está certo.

## Por que nomes, e por que designers

Poderíamos ter chamado as gerações de 1, 2 e 3. Seria mais simples. Mas um número só diz "depois", e eu queria que cada ciclo dissesse "para quê".

Um nome carrega uma ideia. Quando uma geração recebe o nome de um designer, ela herda uma postura que qualquer pessoa pode estudar. Isso é útil numa decisão difícil: em vez de perguntar "o que a gente acha?", o time pode perguntar "o que esta geração se propôs a fazer?".

Os nomes também são uma forma de reconhecer de onde vem o que fazemos. Design systems não começaram com a web. São herdeiros de um século de gente que tentou transformar decisões visuais em regras que outras pessoas pudessem seguir.

## Moholy-Nagy: experimentar

A primeira geração homenageia László Moholy-Nagy, professor da Bauhaus. Para ele, a técnica não era um obstáculo ao design, mas a sua matéria-prima. Luz, fotografia, materiais industriais: tudo era território a explorar, e o designer era alguém que investigava antes de concluir [2].

Essa postura descreve bem o começo do Giro. Construímos a linguagem visual, a primeira arquitetura de tokens, as bibliotecas de componentes e a documentação viva, e boa parte disso foi descoberta no caminho. Os princípios da geração dizem isso: investigar, descobrir, construir.

Experimentar tem um custo, e eu prefiro dizê-lo: deixa marcas. Há decisões dessa fase que hoje faríamos de outro jeito. Não acho isso um defeito. É o preço de construir fundações sem um mapa.

## Aicher: organizar

A próxima geração homenageia Otl Aicher, um dos fundadores da Escola de Ulm. Se Moholy-Nagy é o designer que experimenta, Aicher é o que organiza. A identidade dos Jogos Olímpicos de Munique, em 1972, e a da Lufthansa são exemplos de algo raro: um sistema de regras tão claro que muitas pessoas podiam produzir peças diferentes, e todas pareciam vir da mesma mão [3, 4].

É exatamente o que o Giro precisa agora. A primeira geração nos deu as peças. A próxima precisa organizá-las num método: reestruturar os tokens, dar independência aos pacotes e garantir que produtos e plataformas diferentes falem a mesma língua. Os princípios são organizar, integrar e expandir.

## Uma linha que já existe na história

A sequência não é por acaso. Max Bill, aluno da Bauhaus, foi o primeiro reitor da Escola de Ulm. A passagem da Bauhaus para Ulm foi, em boa medida, a passagem da experimentação para o método: o que uma geração descobriu, a seguinte transformou em sistema.

Eu gosto dessa coincidência porque ela é também uma promessa. Ela diz que o Giro não vai experimentar para sempre, e que a organização que vem agora só é possível porque houve a fase anterior.

Nenhum nome garante nada sozinho. Mas um nome bem escolhido torna a intenção visível, e uma intenção visível é mais fácil de cobrar.

## Referências

1. Preston-Werner, T. *Semantic Versioning 2.0.0*. [semver.org](https://semver.org)
2. Moholy-Nagy, L. *Vision in Motion*. Chicago: Paul Theobald, 1947.
3. Aicher, O. *the world as design*. Berlim: Ernst & Sohn, 1994.
4. Rathgeb, M. *Otl Aicher*. Londres: Phaidon, 2006.
