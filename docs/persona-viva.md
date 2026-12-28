# Personalidade viva: rascunho

> **Branch de rascunho, que vai virar MR.** `feat/hub-aicher-final` (até 28/12/2026, `sketch/persona-viva`) está no GitLab desde 07/12/2026, sem MR: o MR sai de outra branch, como abaixo. Decisão de 07/12/2026: em vez de refazer a personalidade do zero, **o esboço entra no Hub**, depois que os MRs !296, !297, !299 e !300 forem mergeados. Nesse momento, uma branch nova sai do esboço, trazida para a `developer`, com o histórico reorganizado em poucos commits por tema (corpo e olhos, atos e reações, voz, botão e balão, console, falas por página, segredos, correções). Antes de abrir o MR, faz-se a lista "Antes do MR", abaixo. **A `feat/hub-aicher-final` fica guardada** com o histórico completo, não é apagada. Há também uma cópia em patches fora do repositório, em `Documents/persona-viva-esboco` (um arquivo por commit, conferida: reaplicada sobre o commit de origem, fica igual à branch).

> **Um MR só, depois da pilha.** Decisão de 08/12/2026: a personalidade e os segredos (ver "Os segredos", no fim) entram juntos, num MR que vem depois do !300 (CI), o último da pilha. Os commits dos segredos, depois de `5df5423f`, ficam só neste computador até a branch nova do MR ser criada.

> **A referência é o código do esboço.** Este documento explica o porquê de cada decisão e onde está cada parte, mas não repete todos os números.

## O objetivo

A personalidade do Giro para IA (o botão "Usar com IA", o console e a recepção de Giro e IA) precisa parecer viva, carismática e independente. Hoje ela reage bem aos estados, mas parece uma máquina.

## Por que hoje ela parece mecânica

1. **O corpo é rígido.** A forma do centro só muda de escala, por igual. Algo vivo se deforma: achata ao parar, estica ao acelerar, balança depois.
2. **Tudo se move junto.** O olhar desloca a forma inteira, e o anel fica parado. Num ser vivo, os olhos vão primeiro, o corpo vem depois e o resto chega por último.
3. **Ela só reage.** Sem ninguém mexer, ela respira e pisca num ciclo previsível. Falta vontade própria.
4. **Não tem expressão.** A piscada é a forma encolhendo. Metade do carisma de um personagem está nos olhos.

## Onde ver

`pnpm --filter hub exec astro dev --port 4410` e abra `/rascunho/personalidade`. É o estúdio: só ela, sem o resto do Hub. **Ele só existe no servidor de desenvolvimento**: `apps/hub/integrations/persona-studio.mjs` injeta a rota a partir de `apps/hub/src/ai/persona/personalidade.astro` só no `astro dev`, e o build publicado não tem o estúdio nem as notas dos segredos.

- Ela grande no centro e, ao lado, nos tamanhos reais do Hub.
- Os nove estados e "Ver uma conversa".
- Os atos, em grupos (Sozinha, Nota você, Humor), para disparar um por vez.
- A caixa de voz, com as falas de cada estado, e "Converse com ela", para ver as reações ao digitar.
- Os segredos, para disparar um por vez.
- "Comparar", que vale só para a página do estúdio, sem guardar nada:
  - **Olhos**: com e sem olhos;
  - **Corpo macio**: o corpo novo ou o rígido de antes;
  - **Tema escuro**.

No resto do Hub, a aparência dela é fixa (`PERSONA_LOOK`, em `apps/hub/src/ai/persona/persona-model.ts`): olhos grandes e corpo macio. A página `/ia/personalidade` e o botão do canto usam o mesmo motor.

## O que o rascunho tem

### 1. Corpo macio

| O quê | Como |
| --- | --- |
| Contorno | Uma superelipse com 64 pontos, ligados por curvas. Cantos 1 é um círculo; 0, quase um quadrado. Substitui o retângulo arredondado. |
| Achatar e esticar | Mantém a área: esticar na vertical afina na horizontal. Uma mola própria, mais solta que a da pose (rigidez 240, amortecimento 8), por isso balança. |
| Ondulação | O contorno ondula como gelatina: duas ondas que correm pelo contorno e decaem. Sempre um tremor mínimo de vida (1%). Cada estímulo reforça a ondulação. |
| Anel atrasado | O anel segue o corpo com outra mola, mais lenta (rigidez 110, amortecimento 9): vai 35% na direção do olhar e estica com o corpo pela metade. |
| Pulo | Ela inteira sobe e cai com gravidade (320 por segundo ao quadrado, no quadro de 48). Achata ao aterrissar. |

### 2. Expressão

Os olhos são **recortes na forma**, por máscara. A marca continua com uma cor só e simétrica. Crescem e encolhem com a forma, e somem quando ela fica menor que 9.

Há dois estilos em `EYE_STYLES` (`persona.ts`). O escolhido é o **quadrado de cantos arredondados** (`big`): para a forma de 18, cada olho tem 3,3 × 3,6, a 2,9 do centro, com 72% de canto. Olhando de lado, o olho daquele lado cresce 10% e o outro encolhe, para dar volume. O outro estilo (`dots`, pontos de 2,7 × 3,7) fica só para comparar e não vai para o oficial.

| Expressão | Desenho | Quando |
| --- | --- | --- |
| Aberta | Dois retângulos arredondados | Repouso, Atenção, Falando |
| Atenta | Aberta, 18% maior | Ouvindo, susto |
| Feliz | Dois arcos para cima (`^ ^`) | Encontrou, Pronto, clique nela |
| Fechada | Dois arcos para baixo | Cochilando, espreguiçando |
| Apertada | `> <` | Erro |
| Surpresa | Aberta, 38% maior e mais redonda | Colar um texto longo, susto |

- **Os olhos vão na frente.** Eles chegam ao alvo rápido (taxa 22); o corpo vai devagar (taxa 3,2) e só até 85% do caminho.
- **Sacadas.** Sem ponteiro, o olhar não desliza: pula para um ponto, fica de 0,7 a 2,4 s e pula de novo; em 40% das vezes, volta ao centro.
- **Piscada.** Com olhos, quem pisca são eles; o corpo só acompanha 6%. Ela pisca ao notar o ponteiro (Repouso → Atenção).
- **Pensando e Trabalhando também têm olhos.** Pensando olha para cima, de lado, com o anel em dois arcos que giram devagar. Trabalhando olha para baixo, com os olhos meio fechados e o anel em quatro arcos que giram rápido.

### Falar e ouvir

- **Falando:** a fala vem em sílabas, num ritmo irregular (de 0,17 a 0,28 s, com força variada). A cada sílaba, ela acena com a cabeça, estica um pouco e aperta os olhos. Nas sílabas fortes, sai uma onda do anel para fora. Não há boca: as tentativas com boca foram descartadas.
- **Ouvindo:** a cabeça inclina para o lado, os olhos acompanham o texto e ela acena nas pausas. O eco do anel vem de fora para dentro (o contrário de falar), com no máximo duas ondas ao mesmo tempo.
- Os números estão em `TALK` e `LISTEN` (`Persona.tsx`).

Mudanças de pose para caberem os olhos:

| Estado | Antes | Agora |
| --- | --- | --- |
| Falando | 13 | 15 |
| Encontrou | losango de 15, cantos 34% | 19 × 17, cantos 60%, sem giro |
| Erro | 8 | 12 |
| Pronto | — | 25 |

O anel também mudou: em Pensando, dois arcos que giram a 170° por segundo; em Trabalhando, quatro arcos a 320° por segundo (`ringSpin`). O eco do anel ficou mais forte (traço de 1,6, opacidade 0,9).

### 3. Vontade própria

Nos estados calmos (Repouso e Atenção), ela faz coisas sozinha. A intensidade depende de onde está:

| Onde | Um ato a cada | Cochila depois de |
| --- | --- | --- |
| No canto e no console (menos de 80 px) | 8 a 18 s | 3 min sem nada acontecer |
| Em destaque (80 px ou mais) | 4 a 9 s | 40 s |

Antes, no canto, ela só olhava em volta, a cada 20 a 45 s, e cochilava depois de 90 s: parada, ficava previsível. Agora ela faz todos os atos também no canto e nunca repete o ato anterior.

| Ato | O que faz | Duração |
| --- | --- | --- |
| Olhar em volta | Olha para um lado, para o outro, volta e pisca | 2,3 s |
| Pulinho | Achata, salta, estica no ar, achata ao cair e ondula | cerca de 0,5 s |
| Espreguiçar | Olhos fechados, olha para cima, estica 30%, solta e ondula | 1,9 s |
| Balançar | O contorno ondula forte e acalma | 1,2 s |
| Susto | Olhos arregalados, pulinho curto e ondulação | 0,9 s |
| Cochilar | Olhos fechados, olha para baixo, respira devagar (achata e estica 5%) | até acordar |

| Girar o anel | Empurra o anel, que gira; acompanha com os olhos até ele parar e termina com olhos felizes | até o anel parar |
| Espiar | Encosta na borda do anel, olha para fora, para cima e para baixo, confere quem está vendo e volta | 2,2 s |
| Piscadinha | Duas piscadas rápidas, olhando um pouco de lado | 1 s |
| Seguir uma mosca | Os olhos seguem um oito e a cabeça vai junto; no fim, ela tenta pegar com um pulinho, surpresa, e cai feliz | 3,5 s |
| Cantarolar | Olhos felizes, a cabeça balança no ritmo, acena a cada batida e solta ondinhas do anel | 2,6 s |
| Ter uma ideia | Olha para cima, de lado, pensando; pisca; pula de olhos felizes, com uma onda | 2 s |
| Massinha | Achata e estica, cada vez mais rápido, e solta com uma ondulação | 1,6 s |
| Quase cochilar | Os olhos pesam e a cabeça pende devagar, até ela acordar num susto | 3,3 s |
| Espirrar | Puxa o ar esticando, os olhos fechando; segura; atchim: achata, dá um tranco e solta uma onda; depois fica surpresa | 2,4 s |

O que ela sorteia sozinha, com o peso de cada um (o mesmo no canto e em destaque): olhar em volta 18%, piscadinha 12%, balançar 10%, cantarolar 10%, seguir uma mosca 9%, pulinho 8%, ter uma ideia 7%, massinha 6%, girar o anel 6%, espiar 6%, espreguiçar 5%, quase cochilar 4% e espirrar 3%. Os comuns são pequenos; os raros são as surpresas. Animada (depois de um Pronto): pulinho 60%, balançar 20%, olhar em volta 20%.

Dois atos fazem parte de outros:
- **Bocejo:** em destaque, antes de cochilar, ela estica para cima de olhos fechados, treme e afunda. No canto, só fecha os olhos.
- **Volta inteira:** cutucadas seguidas. Na primeira, ela pula; na terceira, se afasta de olhos apertados; na quinta, dá uma volta inteira.

Entre um ato e outro há um intervalo mínimo, para um ato sozinho não emendar num ato pedido.

Reações ao que acontece:

| Acontece | Ela |
| --- | --- |
| O ponteiro chega perto (menos de 260 px) enquanto cochila | Acorda com susto |
| A pessoa rola a página | Olha para onde a página vai |
| Clique nela | Pulinho com olhos felizes |
| O tema troca | Susto |
| Mudança de estado | Antecipação e ondulação; crescendo, achata antes; encolhendo, estica |
| Pronto | Comemora com um pulinho |

No canto (menos de 80 px), as reações de brincadeira à pessoa continuam só em destaque: a timidez com o ponteiro em cima dela, o cutucão e o pulinho de boas-vindas.

### 4. Ela nota a pessoa

| Acontece | Ela |
| --- | --- |
| O ponteiro para em cima dela | Fica tímida e desvia o olhar |
| Vários cliques seguidos nela | Reage ao cutucão; depois de muitos, fica desconfiada por um tempo |
| A pessoa rola a página com força | Fica tonta |
| A pessoa seleciona um texto | Olha para a seleção |
| A pessoa copia (inclusive pelos botões de copiar do Hub, que avisam com o evento `giro:copied`) | Reage à cópia |
| A pessoa volta para a aba | Dá as boas-vindas |
| No campo da tarefa: cola um texto longo, apaga tudo ou escreve uma pergunta | Nota o colar, o apagar e fica curiosa com a pergunta |
| Depois de um Pronto | Fica animada por um tempo e pula mais |

### 5. Cor dos estados

A cor vem do CSS, pelo atributo `data-state` no SVG (`svg.persona[data-state]`, em `ai-fab.css`), e o desenho usa `currentColor`. A cor continua sendo uma só por vez, de um token: Erro usa `--color-icon-alert` (vermelho) e Pronto usa `--color-icon-success` (verde). Os outros estados usam a cor da marca. A cor muda com transição.

### 6. Voz

- Ela digita a fala: de 45 a 70 ms por letra, 280 ms de pausa na vírgula e 520 ms no ponto. A primeira versão era rápida demais para ler.
- O corpo pulsa a cada sílaba.
- Todas as falas ficam em `apps/hub/src/ai/persona/persona-voice.ts` (`VOICE`): o console, o estúdio, o balão do canto e os comentários de cada página.
- No estúdio, a caixa de voz mostra as falas com o tom de cada estado.
- As falas do balão são afirmações, não perguntas.
- Para testar sem esperar, `?falar-rapido` na URL divide as esperas por cinco.

### 7. O botão é ela

- O botão do canto é ela, num círculo de 56 px com o mesmo vidro do botão de temas. Sem texto: o nome "Usar com IA" fica só para o leitor de tela.
- Ela fala num balão acima do botão, para não cobrir o botão de temas. O balão tem uma ponta voltada para ela e salta dela ao aparecer. O fundo do balão é quase opaco: com vidro, o texto ficava ilegível sobre a página.
- Passando o mouse: "Te ajudo com o Giro."
- Na primeira vez da sessão: "Olá! Te ajudo com o Giro."

### 8. Ela fala sozinha

- **Ao chegar numa página**, ela comenta a página uma vez por sessão (`apps/hub/src/ai/persona/persona-arrival.ts`, com as frases em `VOICE.arrive`).
  - O comentário espera uma pausa de 1,2 s sem rolagem, clique ou tecla, por até 30 s. Um campo com foco só a cala enquanto a pessoa digita.
  - Depois que ela começa, rolar não corta a fala: quem lê rola, e a fala sumia antes de ser lida. Só clique ou tecla interrompem.
  - Cada página tem a sua frase, em tom de colega de design: uma ideia da página, e não um resumo dela. Exemplo, em Espaçamento na prática: "Espaço também agrupa: o que está perto parece junto." Nada de "diretriz", e nada de "levo para a sua IA" em toda frase.
  - As páginas de tokens de componente dividem uma frase: "O Button desmontado: as partes e o token de cada uma." Uma página nova, sem frase própria, usa a do grupo dela.
  - No Changelog, ela diz a versão de cada pacote. O Giro não tem um número só.
  - A Home e as páginas de IA que já têm o console em destaque ficam em silêncio.
- **Sem ninguém mexer**, ela fala aos 25, 75 e 180 s: o nome da página, uma dica e, por último, "Vou descansar um pouco. É só chegar perto." Depois cochila.
- Quando a pessoa volta a mexer, ela acorda e diz "Voltei."

### 9. O console

- **Ela sobe.** Ao clicar, o console se abre a partir do círculo dela, no canto, e ela voa até o topo, ao lado da fala. Ao fechar, o console se recolhe ao círculo e ela desce. O voo usa o tempo e a curva da animação do console, lidos do CSS.
- **Duas perguntas, nesta ordem:**
  - **O que levar:** "O Giro inteiro" (o padrão) ou "Só uma tarefa". A caixa de descrição só aparece com a tarefa: ela ainda não entende tudo o que a pessoa escreve, então a caixa não pode ser o principal.
  - **Como levar:** Link ou Texto, com a explicação sempre à vista e o tamanho em tokens.
- **Na tarefa, o ritmo é o de uma conversa: Ouvindo → Pensando → Encontrou → Falando.**
  - Enquanto a pessoa digita, a fala dela dá lugar a "(Prestando atenção)", em cor secundária, sem digitação nem cursor, e ela fica em Ouvindo.
  - Um segundo depois da última tecla, ela pensa por 0,8 s: "(Pensando)", no estado Pensando.
  - Se achou algo novo, fica em Encontrou (olhos felizes) e então responde. Antes, o "encontrei" piscava no meio da digitação.
  - O leitor de tela não recebe as rubricas, que mudariam a cada pausa.
  - Antes disso, Pensando só aparecia nos carregamentos, que costumam ser instantâneos: quase nunca se via.
- **Erro só para falha de verdade:** o navegador bloqueou a cópia, ou as páginas do Giro não vieram no modo Texto ("Não consegui baixar as páginas do Giro. Confira a conexão e tente de novo, ou use o modo Link."). Antes, sem as páginas, o texto saía incompleto e sem aviso. Uma página que falhou não fica guardada como falha: a próxima vez tenta de novo. "O Giro não tem esse componente" não é erro: é informação, e segue como fala.
- **Ao copiar**, ela fica em Trabalhando ("Montando o texto…") por pelo menos 1,2 s e depois vai para Pronto. A cópia acontece na hora; só o estado espera, porque o navegador só deixa copiar logo depois do clique. A frase final (a de Pronto ou a de Erro) fica até ela terminar de digitar e dar tempo de ler: antes, a de erro sumia no meio.
- O botão diz o que copia: "Copiar o Giro com links", "Copiar o Giro em texto", "Copiar a tarefa com links" ou "Copiar a tarefa em texto".
- "Mais opções" guarda "Leve também" (esta página, fixar na sua IA, os arquivos) e as versões.
- **Testado e descartado:** o console como o balão dela, crescido, com ela parada no canto. Não parecia ela falando lá em cima.

## As regras da marca que mudam

Antes, em `/ia/personalidade`:

- "Nada além do anel e da forma: sem texto, ícone ou segunda cor dentro."
- O quadro parado de Pensando foi desenhado para não lembrar um rosto.

Com os olhos aprovados, a regra virou: **"Dentro da forma, só os olhos, recortados nela: nunca outra cor, texto ou ícone."** A simetria e a cor única continuam.

## Decisões

Decididas em 08/12/2026. As medidas estão em `PERSONA_MOTION` (`apps/hub/src/ai/persona/persona-model.ts`).

1. **Olhos: sim.** Olhos grandes, recortados na forma. A regra da marca mudou em `/ia/personalidade`, como em "As regras da marca que mudam".
2. **Corpo macio: sim.** Volta à forma geométrica em repouso; o tremor mínimo de 1% fica sempre.
3. **Quanto ela age no canto: como no esboço.** Um ato a cada 8 a 18 s (`idle.corner.every`), sem repetir o anterior. A reação a quem sai e volta à aba passou de 8 s fora para 60 s (`REACT.away`), para não reagir a cada troca rápida de aba. Ver com uso de verdade se distrai quem trabalha.
4. **Cochilar: sim.** No canto, depois de 180 s parada (`idle.corner.dozeAfter`); em destaque, depois de 40 s (`idle.featured.dozeAfter`).
5. **O tom: como no esboço.** Primeira pessoa e frases curtas, sem propaganda. A apresentação tem exclamação ("Olá! Eu sou a Chu."); o resto, não.
6. **O nome dela: Chu.** Decidido em 08/12/2026 (Gi, Lume, Pião e ficar sem nome foram descartados). Ela se apresenta pelo nome no cumprimento do canto (com a linha quebrada depois do nome, para caber no balão), na apresentação do console e na recepção de Giro e IA; escrever "Chu" no console a deixa tímida. O botão do canto passou a se chamar "Leve o Giro para a sua IA" (a ferramenta, a página e o menu continuam "Usar com IA"). `/ia/personalidade` fala dela pelo nome.
7. **Ela e o design: parado.** Sem componente nem plugin no Figma. Faz sentido ela reagir no Hub ao que o Giro tem (por exemplo, nas páginas de componentes e tokens), mas fica para depois.
8. **Só uma tarefa: fica como está.** O texto copiado leva as instruções gerais do Giro; a tarefa só destaca as páginas que servem.
9. **O estúdio e `?falar-rapido`: só no servidor de desenvolvimento.**
10. **A folha no Figma: depois do MR.**

## Antes do MR, depois do merge da pilha

> **Situação em 08/12/2026.** O que dava para fazer no esboço já foi feito: itens 2 a 6, 8, 12, 14, e os testes automáticos dos itens 15 e 16 (ver as notas em cada um). Os itens 7, 10, 11, 13, 17 e 18 são código que já está no esboço e só precisa vir junto na branch nova. Falta o item 1 (depois do merge da pilha), o item 9 (depois do MR) e os testes manuais dos itens 15 e 16.

1. Uma branch nova a partir do esboço, trazida para a `developer`, com os commits reorganizados por tema. Rodar o build, o lint, os tipos e o `eval:ai` do Hub (a CI exige no mínimo 90%): a escolha das páginas mudou (item 18).
2. Trazer de `apps/hub/src/ai/persona/persona-model.ts`:
   - o corpo macio (`softBody`);
   - os olhos (`eyesMarkup` e `PERSONA_FACES`);
   - o anel atrasado;
   - os campos novos de `PersonaLive` e `PersonaPose`.
   - Tirar os comentários "Rascunho". **Feito.**
3. Trazer de `apps/hub/src/ai/persona/Persona.tsx`:
   - os atos;
   - o comportamento (`BEHAVIOR`, `IDLE_ACTS`);
   - as molas do corpo (`BODY`).
   - As medidas devem ir para `PERSONA_MOTION`, em `persona.ts`, que é a fonte única que a página de documentação lê. **Feito:** `PERSONA_MOTION.body`, `idle` e `idleActs`.
4. Tirar as chaves do rascunho (`persona-sketch.ts`): olhos ligados, estilo `big` e corpo macio ficam fixos no código. Mas duas coisas desse arquivo **não são chave e precisam mudar de lugar**: `typedAct` (o que ela nota no texto digitado) e `PERSONA_COPIED_EVENT` (`giro:copied`). **Feito:** `persona-sketch.ts` saiu; a aparência é `PERSONA_LOOK`, e `typedAct` e `PERSONA_COPIED_EVENT` foram para `persona.ts`.
5. **Feito: só no servidor de desenvolvimento** (ver "Onde ver"). **Guardar o estúdio** (`/rascunho/personalidade`, com `PersonaStudio.tsx` e `persona-studio.css`): ele fica, para a evolução da personalidade depois, mas **só o Felipe acessa**. O Hub é estático: uma página publicada, mesmo sem link e fora do sitemap, fica aberta para quem souber o endereço. Por isso, a recomendação é o estúdio existir **só no servidor de desenvolvimento** (fora do build publicado). A alternativa é colocá-lo atrás de login, como o `/admin`. As chaves de comparação (olhos, estilo, corpo) podem continuar no estúdio, sem valer para o resto do Hub. Fechar o estúdio também esconde a lista dos segredos: os nomes e o que dispara cada um estão em `persona-secrets-studio.ts`, que só o estúdio importa.
6. Atualizar `/ia/personalidade`:
   - a regra da marca;
   - uma seção "Expressões", com a folha dos olhos;
   - uma seção "Vontade própria", com os atos e as reações;
   - as tabelas de Movimento e de Replicar com os números novos.
   - Os números vêm do código, como hoje.
   - **Feito**, e a página fala da Chu pelo nome.
7. Acessibilidade, que já vale e precisa continuar:
   - a personalidade é decorativa (`aria-hidden`);
   - com movimento reduzido, cada estado é um quadro parado, agora com a expressão do estado;
   - nenhum ato pode depender de ser visto.
8. Desempenho: o SVG é redesenhado a cada quadro (`innerHTML`). Com 64 pontos e a máscara, medir no botão do canto, que fica em todas as páginas. Se pesar, parar a animação quando o botão estiver fora da tela ou a aba estiver escondida, e reduzir os pontos abaixo de 48 px. **Feito:** abaixo de 80 px ela desenha a 30 quadros por segundo, para quando sai da tela e só troca o SVG quando ele muda. Medido no build publicado, numa página parada: o trabalho da página caiu de 269 para 118 ms por segundo, e o recálculo de estilo de 120 para 41.
9. O Figma: a folha de estados e de expressões, com aprovação. **Fica para depois do MR.**
10. Trazer o botão, o balão e o console de `apps/hub/src/ai/AiFab.tsx` e `apps/hub/src/ai/ai-fab.css`:
    - o círculo de vidro;
    - o balão com ponta;
    - as falas sozinha e os comentários de cada página, com `persona-arrival.ts` e a ligação em `Layout.astro`;
    - o voo dela e o console com as duas perguntas;
    - as cores de Erro e Pronto.
11. Trazer o evento `giro:copied` de `CopyButton.astro`.
12. Decidir se `?falar-rapido` fica como ajuda de teste ou sai. **Feito:** fica, só no servidor de desenvolvimento (`import.meta.env.DEV`).
13. Trazer as mudanças de voz em `persona-voice.ts` que não são do balão: a terceira frase da apresentação ("Escolha o que levar e como. Depois é só copiar."), a frase de quando a pessoa está numa página ("Se levar uma tarefa, levo esta página junto.") e as duas frases de versão.
14. Trazer o que o esboço já mudou em `/ia/personalidade`: o `data-state` nos quadros parados (para as cores), o texto de movimento com o giro do anel e o texto de cor citando os três tokens. Depois, completar a página como no item 6.
15. Testar o que o esboço não testou: movimento reduzido nos atos novos e no voo dela, um celular de verdade, e o desempenho no botão do canto (item 8). **Feito no navegador automático:** com movimento reduzido, nenhum ato e nenhuma animação ao abrir o console; o desempenho está no item 8. **Falta o celular de verdade.**
16. Testar com leitor de tela: o balão é decorativo (`aria-hidden`), e o console precisa anunciar a fala e as duas perguntas. **Feito na árvore de acessibilidade:** o SVG dela fica escondido; o console é um `dialog` "Giro para IA", com a fala numa região `status` (lida uma vez, pela cópia `sr-only`; o texto digitado fica escondido) e as duas perguntas como regiões "O que levar" e "Como levar". **Falta ouvir num leitor de tela de verdade.**
17. **Corrigir um erro que já existe:** quando alguém pergunta pela versão, o console responde "A versão atual é a 12.8.1". Esse número é só do pacote React. A resposta precisa trazer a versão de cada pacote (React, tokens e Flutter). O erro está em `VOICE.changelog` nas branches da pilha (`refactor/hub-tokens-migration`, `ci/pipeline`, `feat/flutter-aicher`); no rascunho já foi corrigido.
18. **Corrigir outro erro que já existe:** ela destaca no máximo duas páginas por tarefa (`readIntent`, em `apps/hub/src/ai/ai-intent.ts`). Em "Um formulário com envio de arquivo. Inclua acessibilidade e usabilidade", Usabilidade ficava de fora, mesmo pedida pelo nome. No rascunho, as páginas chamadas pelo nome entram todas, até quatro, menos as de Giro e IA ("envio de arquivo" puxava Arquivos para IA). O limite de duas continua para as que ela só deduz. Conferido no console com outras seis tarefas (login, notificações, listagem, cadastro com várias páginas pedidas, fixar no Copilot, confirmação de exclusão): os destaques ficaram certos. Não comparei com o resultado de antes. Como o código não tem testes, vale criar testes com essas tarefas.

## Como saber se ficou vivo

- Ela nunca fica perfeitamente parada, nem repete o mesmo movimento do mesmo jeito.
- Os olhos se movem antes do corpo, e o anel chega por último.
- Ela reage em menos de 100 ms ao ponteiro, ao clique e à rolagem.
- Parada, ela faz algo de vez em quando, sem chamar mais atenção que o conteúdo da página.
- Num print parado, ela continua sendo a marca do Giro: o anel, a forma e uma cor.

## Os segredos

São 43 reações escondidas: palavras no console, gestos com ela, teclas, tema, hora e calendário, celular e alguns raros. Nada no Hub aponta para eles.

- **O que ela faz** está em `apps/hub/src/ai/persona/persona-secrets.ts`: a lista, os detectores e onde cada segredo vale (no canto, no console ou na recepção). Movimento reduzido desliga todos.
- **Os nomes e o que dispara cada um** estão em `apps/hub/src/ai/persona/persona-secrets-studio.ts`, que só o estúdio usa. Um segredo sem nota não passa na checagem de tipos.
- **No estúdio**, o grupo Segredos dispara qualquer um com um botão, e "Segredos ligados" faz a figura grande reagir como no Hub.
- **O MR**: entram junto com a personalidade, no mesmo MR, depois do !300. Até a branch nova do MR ser criada, os commits deles (depois de `5df5423f`) ficam só neste computador. No MR, o código e a lista ficam públicos no espelho do GitHub; no Hub publicado, o código dela já é público de qualquer jeito.
- **Falta testar** num celular de verdade (toque, sacudir e virar). No iPhone, sacudir não funciona: o sensor pede permissão, e ela não pede.
