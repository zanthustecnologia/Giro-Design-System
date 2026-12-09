---
title: "Marca própria sem fork: como o Giro separa identidade e comportamento"
description: "Todo design system compartilhado precisa decidir o que cada produto pode mudar. Por que a resposta do Giro não é uma lista de opções, mas um contrato que separa a identidade, que é do produto, do comportamento, que é do sistema."
pubDate: 2026-12-05
author: src/content/authors/felipe-joaquim.json
category: guia
tags: ["Marca", "Visão", "Acessibilidade"]
draft: true
cover: /images/blog/uma-marca-por-produto.webp
coverAlt: "Ilustração: um mosaico inclinado da mesma tela de notificações, repetida em seis marcas, nos temas claro e escuro. O texto, os espaços e o aviso de sucesso são iguais em todas; o link de edição, o interruptor, o chip selecionado e o botão Salvar mudam de cor: azul, verde-azulado, magenta, roxo, âmbar e azul-petróleo."
---

Um design system compartilhado por vários produtos chega, cedo ou tarde, a uma conversa difícil. Um produto precisa da própria cor, da própria fonte, do próprio caráter; o sistema precisa continuar sendo um só. A conversa costuma partir de um pressuposto que raramente é examinado: o de que consistência significa uniformidade visual, e de que toda concessão à identidade de um produto é uma perda para o sistema.

Esse pressuposto merece exame, porque dele depende a resposta. Se consistência é uniformidade, cada marca é uma exceção a negociar. Se consistência é outra coisa, a marca talvez nem precise entrar na negociação.

## O que a consistência exige

A heurística de consistência de Jakob Nielsen não fala em cores iguais. Ela pede que as pessoas não precisem se perguntar se palavras, situações ou ações diferentes significam a mesma coisa [1]. O que deve ser consistente, nessa formulação, é o significado: o que um elemento faz, como responde, o que acontece quando falha.

Daí uma distinção útil. A identidade de um produto é aquilo que diz "isto é nosso": a cor da marca, a família tipográfica, eventualmente o tom das cores de aviso. O comportamento é aquilo que diz "isto funciona assim": como um campo mostra um erro, quanto espaço separa dois grupos, onde está o foco, o que um botão faz enquanto carrega. As duas coisas costumam vir juntas, mas variar uma e variar a outra têm custos muito diferentes. Uma cor diferente em outro produto não obriga ninguém a reaprender nada. Um erro que se comporta de outro modo, sim.

Wally Olins descreveu, para a identidade corporativa, arquiteturas que vão da marca única, aplicada igualmente a tudo, às marcas independentes, que nada compartilham [2]. Um design system de vários produtos enfrenta a mesma escolha num nível mais fino, e a separação entre identidade e comportamento oferece um ponto intermediário: a identidade pode variar por produto; o comportamento pertence ao sistema.

## As duas saídas habituais

Sem essa separação, a conversa tende a terminar de duas maneiras, ambas insatisfatórias.

Na primeira, o sistema recusa, e o produto copia os componentes para alterá-los à vontade. A cópia resolve o problema imediato e cria outro, que cresce com o tempo. Cada correção de acessibilidade, cada componente novo, cada ajuste do tema escuro precisa ser levado à cópia manualmente, e em pouco tempo deixa de ser levado. O produto passa a manter, sozinho, uma versão do sistema que envelhece à parte.

Na segunda, o sistema aceita tudo, e cada pedido vira uma opção nova. O custo dessa saída é menos visível, mas não menor. Cada opção multiplica as combinações possíveis, e o padrão perde significado à medida que deixa de ser o caso mais comum. O sistema continua sendo um só no nome, mas deixa de garantir qualquer coisa em particular.

Proibir a cópia não resolve o primeiro problema, e aceitar todos os pedidos agrava o segundo. A alternativa é tornar a cópia desnecessária: oferecer um caminho oficial para a identidade que custe menos do que copiar.

## O sistema de marca do Giro

No Giro, esse caminho é um contrato de marca. Ele define, de forma explícita e versionada, o que um produto pode trocar, o papel de cada valor trocado e os pares de cor que qualquer marca precisa sustentar. O contrato é a fonte única do sistema de marca: dele derivam o Playground de temas do Hub, a documentação dos tokens e a marca do Flutter. Está hoje na versão 3, e a versão muda sempre que muda a lista do que pode ser trocado.

### O que a marca pode trocar

A marca de um produto troca apenas tokens da camada core, a que guarda os valores brutos. São três grupos: as escalas de cor da marca, a primária e a secundária; a família tipográfica, que precisa oferecer os pesos 400, 500 e 700; e, opcionalmente, as escalas de feedback, de sucesso e de alerta. Estas últimas existem para um caso específico: quando a marca é verde ou vermelha, uma mensagem de sucesso ou de alerta pode ser confundida com uma ação da marca, e o produto precisa poder afastá-las.

Nenhum token semântico ou de componente entra no contrato. A razão é estrutural. São esses tokens que fazem o tema escuro e os componentes acompanharem a marca, porque apontam para os valores core. Um produto que os sobrescrevesse congelaria a cadeia de referências no ponto em que a interrompeu, e o tema escuro deixaria de segui-lo.

![Diagrama: o que a marca troca e o que o Giro mantém. A marca do produto troca as escalas primária e secundária, as escalas de sucesso e de alerta e a família tipográfica. O Giro mantém o espaçamento, os raios, os estados, o foco, o comportamento dos componentes e os pares de contraste que toda marca precisa sustentar.](/images/blog/marca-contrato.webp)

A estreiteza é deliberada. Como as demais decisões do sistema apontam para esses poucos valores, trocar a escala da marca altera, de uma só vez, botões, links, seleções, estados e tema escuro. O produto obtém a sua identidade inteira mexendo em pouco, e tudo o que o Giro corrigir depois chega a ele sem esforço adicional. A diferença entre um contrato e uma lista de opções está aí: uma lista cresce a cada pedido e não tem critério para recusar o próximo; um contrato tem limites declarados, e alterá-los é uma decisão do sistema, tomada uma vez e válida para todos os produtos.

### Uma escala, não uma cor

É comum pensar a marca de um produto como uma cor. Para uma interface, essa ideia é insuficiente. A mesma marca aparece sobre fundo claro e sobre fundo escuro, como fundo de um texto e como texto sobre um fundo, em repouso, no hover e pressionada. Uma única cor não sustenta todas essas situações com contraste adequado.

Por isso, no contrato do Giro, cada escala de marca é um conjunto de tons, e cada tom tem um papel. O `100` é o fundo suave, usado em chips e avisos. O `300` é o tom claro, que vira texto, ícone e borda de marca no tema escuro. O `500` é a cor principal: a ação primária e, no tema claro, o texto de marca. O `600` é o hover, e o `700`, o pressionado e o fundo suave do tema escuro. O `on`, por fim, é a cor do texto e do ícone sobre a marca.

![Diagrama: a anatomia de uma escala de marca. Seis tons, cada um com um papel: 100, fundo suave; 300, texto e ícone no escuro; 500, a cor principal e a ação; 600, hover; 700, pressionado e fundo suave no escuro; on, texto sobre a cor. O tema não troca as cores, troca qual tom cada papel usa: o texto de marca é o 500 no claro e o 300 no escuro.](/images/blog/marca-escala.webp)

A consequência mais importante desse desenho é que o tema não recolore nada. Ele apenas troca o tom que cada papel usa: o texto de marca é o `500` no claro e o `300` no escuro. Por isso o tema escuro de uma marca nova não exige trabalho adicional. E por isso o produto não precisa desenhar a escala inteira: basta informar a cor principal, e o Giro gera os demais tons, que podem ser ajustados um a um, desde que respeitem a ordem de claridade, do `100`, o mais claro, ao `700`, o mais escuro.

![Diagrama: três produtos, a mesma tela de notificações, nos temas claro e escuro. O produto A usa o azul do Giro, o B um verde-azulado e o C um magenta. Em cada um, o link de edição, o interruptor, o chip selecionado e o botão Salvar assumem a cor da marca, e no tema escuro trocam de tom sozinhos. O aviso de sucesso continua igual nos três. Cada produto informou apenas a sua escala; os papéis, o tema escuro e o comportamento vieram do Giro.](/images/blog/marca-tres.webp)

### O contraste como limite

Há uma propriedade que a identidade não pode comprometer: o contraste. As Diretrizes de Acessibilidade para Conteúdo Web pedem contraste mínimo de 4,5:1 entre texto e fundo [3]. Abaixo disso, uma parcela real das pessoas deixa de conseguir ler. Uma cor de marca que falha nesse critério não expressa uma escolha de identidade; introduz um defeito.

O contrato, por isso, não se limita a listar o que pode ser trocado. Ele enumera os pares que toda marca precisa sustentar, e cada par corresponde a um uso real. O `on` precisa de 4,5:1 sobre o `500`, o `600` e o `700`, os fundos em que aparece, nos dois temas. O `500` precisa desse contraste sobre o fundo claro, e o `300`, sobre o fundo escuro, porque ambos viram texto. O texto principal precisa dele sobre os fundos suaves. O `on`, aliás, não é escolhido por gosto: entre os candidatos, o sistema adota o de maior contraste sobre a cor principal.

Quando uma marca não alcança o mínimo, o Playground de temas aponta cada par que falha. Uma questão de desenho merece ser explicitada aqui: o Giro não impede a exportação dessa marca. O aviso é gravado como comentário no topo dos arquivos exportados. A escolha é discutível, e convém expor o raciocínio. A proibição tende a empurrar o desvio para fora do sistema, e o fork que se queria evitar reaparece. A visibilidade mantém o desvio dentro dele: explícito, atribuível e revisável por quem recebe o arquivo. A aposta tem um limite conhecido. Um aviso pode ser ignorado, e se avisos ignorados se tornarem rotina, a regra precisará ser revista.

![Diagrama: a verificação de contraste de uma marca laranja, com 500 igual a #F25C05 e texto branco por cima. Dos sete pares do contrato, três ficam abaixo de 4,5:1: o botão, branco sobre o 500, com 3,33:1; o hover, branco sobre o 600, com 4,14:1; e o texto de marca no tema claro, o 500 sobre o fundo branco, com 3,33:1. Ao lado, o topo do brand.css exportado traz um comentário de aviso que lista os três pares e as suas razões de contraste, seguido das variáveis da escala.](/images/blog/marca-contraste.webp)

### O tema escuro com cores próprias

Por padrão, os mesmos valores servem aos dois temas, e o escuro apenas troca o tom de cada papel. Há casos em que isso não basta. Uma marca preta, por exemplo, desaparece sobre o fundo escuro. Para esses casos, o contrato admite um segundo bloco, só com os valores que mudam no tema escuro.

A exceção é admitida, mas não é silenciosa. Ela permanece escrita no arquivo de marca do produto, à vista de quem revisa, em vez de dispersa em arquivos que ninguém associa à marca.

### Da escolha ao produto

O percurso de uma marca até o produto passa por um único lugar: o [Playground de temas](/temas) do Hub. Nele, quem cuida da marca escolhe ou informa a cor principal de cada escala, ajusta os tons gerados, troca as cores de feedback quando há colisão, define o tema escuro próprio quando necessário e escolhe a família tipográfica. A amostra mostra o resultado nos dois temas, ao lado do contraste de cada par.

A exportação produz dois arquivos a partir da mesma escolha. Na web, o `brand.css` é importado logo depois do Giro e sobrescreve os tokens core na raiz do documento; o seu cabeçalho registra a versão do contrato, a versão dos tokens e os avisos de contraste, se houver. No Flutter, o `giro_brand.dart` define um `GiroBrand`, entregue ao tema do aplicativo. Como as duas plataformas derivam das mesmas definições, um teste automatizado confere cada token do Flutter com o da web também com uma marca trocada. A marca não depende, portanto, de alguém reproduzi-la à mão em cada plataforma: ela é uma escolha, registrada uma vez, que o sistema aplica nas duas.

![Diagrama: o caminho de uma marca até o produto. No Playground de temas, quatro passos: informar a cor principal, ver a escala gerada, ajustar tons, secundária, sucesso e alerta, escuro próprio e fonte, e conferir os sete pares de contraste. O botão Exportar gera dois arquivos: o brand.css, que na web entra depois do Giro e sobrescreve só os tokens core da marca, e o giro_brand.dart, que no Flutter entra no tema do aplicativo pelo applyGiroTheme. Um teste de paridade confere o Dart contra o CSS no claro, no escuro e com a marca trocada.](/images/blog/marca-caminho.webp)

## Onde termina a identidade

O produto que adota o contrato renuncia a alterar o comportamento. Em troca, recebe a própria identidade a baixo custo, o tema escuro sem esforço, a verificação de contraste e cada melhoria futura do sistema. Para a maioria dos produtos, a troca é vantajosa.

A fronteira entre identidade e comportamento, porém, não é um dado da natureza. O raio de um botão é identidade ou comportamento? E o peso tipográfico de um título? O contrato atual responde a essas perguntas de um modo específico, e a resposta é, no fundo, uma hipótese. Cada produto que pressiona a fronteira a submete a teste. Revê-la quando necessário faz parte do método; abandoná-la a cada pedido significaria voltar à lista de opções.

## Referências

1. Nielsen, J. *10 Usability Heuristics for User Interface Design*. Nielsen Norman Group, 1994 (atualizado em 2024). [nngroup.com/articles/ten-usability-heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/)
2. Olins, W. *Corporate Identity: Making Business Strategy Visible Through Design*. Londres: Thames & Hudson, 1989.
3. W3C. *Web Content Accessibility Guidelines (WCAG) 2.2*, critério 1.4.3, Contraste (Mínimo). Recomendação do W3C, 2023. [w3.org/TR/WCAG22/#contrast-minimum](https://www.w3.org/TR/WCAG22/#contrast-minimum)
