# Personalidade viva: rascunho

> **Branch de rascunho.** `sketch/persona-viva` é só local: não vai para o GitLab e não entra em merge. Ela serve para experimentar e para registrar o que fazer oficialmente depois que os MRs !296, !297, !299 e !300 entrarem. Quando o trabalho oficial começar, a branch é apagada.

## O objetivo

A personalidade do Giro para IA (o botão "Usar com IA", o console e a recepção de Giro e IA) precisa parecer viva, carismática e independente. Hoje ela reage bem aos estados, mas parece uma máquina.

## Por que hoje ela parece mecânica

1. **O corpo é rígido.** A forma do centro só muda de escala, por igual. Algo vivo se deforma: achata ao parar, estica ao acelerar, balança depois.
2. **Tudo se move junto.** O olhar desloca a forma inteira, e o anel fica parado. Num ser vivo, os olhos vão primeiro, o corpo vem depois e o resto chega por último.
3. **Ela só reage.** Sem ninguém mexer, ela respira e pisca num ciclo previsível. Falta vontade própria.
4. **Não tem expressão.** A piscada é a forma encolhendo. Metade do carisma de um personagem está nos olhos.

## Onde ver

`pnpm --filter hub exec astro dev --port 4410` e abra `/rascunho/personalidade`. É o estúdio: só ela, sem o resto do Hub.

- Ela grande no centro e, ao lado, nos tamanhos reais: 28 px (canto), 48 px (console) e 88 px (recepção).
- Os nove estados e "Ver uma conversa".
- Os atos, para disparar um por vez.
- As chaves do rascunho, que valem para a página inteira e ficam guardadas no navegador:
  - **Olhos**: com e sem olhos;
  - **Corpo macio**: o corpo novo ou o rígido de hoje;
  - **Tema escuro**.

O laboratório de `/ia/personalidade` e o botão do canto do Hub também usam o motor novo.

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

Os olhos são **recortes na forma**, por máscara. A marca continua com uma cor só e simétrica. Medidas para a forma de 18: cada olho tem 2,7 × 3,7, separados por 3,4 do centro. Crescem e encolhem com a forma, e somem quando ela fica menor que 9, vira par ou gira.

| Expressão | Desenho | Quando |
| --- | --- | --- |
| Aberta | Dois retângulos arredondados | Repouso, Atenção, Falando |
| Atenta | Aberta, 18% maior | Ouvindo, susto |
| Feliz | Dois arcos para cima (`^ ^`) | Encontrou, Pronto, clique nela |
| Fechada | Dois arcos para baixo | Cochilando, espreguiçando |
| Apertada | `> <` | Erro |

- **Os olhos vão na frente.** Eles chegam ao alvo rápido (taxa 22); o corpo vai devagar (taxa 3,2) e só até 85% do caminho.
- **Sacadas.** Sem ponteiro, o olhar não desliza: pula para um ponto, fica de 0,7 a 2,4 s e pula de novo; em 40% das vezes, volta ao centro.
- **Piscada.** Com olhos, quem pisca são eles; o corpo só acompanha 6%. Ela pisca ao notar o ponteiro (Repouso → Atenção).
- **Sem olhos** (Pensando e Trabalhando): a forma vira par ou gira, e o estado é de "cabeça ocupada".

Mudanças de pose para caberem os olhos:

| Estado | Antes | Agora |
| --- | --- | --- |
| Falando | 13 | 15 |
| Encontrou | losango de 15, cantos 34% | 19 × 17, cantos 60%, sem giro |
| Erro | 8 | 12 |

### 3. Vontade própria

Nos estados calmos (Repouso e Atenção), ela faz coisas sozinha. A intensidade depende de onde está:

| Onde | Um ato a cada | Cochila depois de |
| --- | --- | --- |
| No canto e no console (menos de 80 px) | 20 a 45 s | 90 s sem nada acontecer |
| Em destaque (80 px ou mais) | 5 a 10 s | 25 s |

| Ato | O que faz | Duração |
| --- | --- | --- |
| Olhar em volta | Olha para um lado, para o outro, volta e pisca | 2,3 s |
| Pulinho | Achata, salta, estica no ar, achata ao cair e ondula | cerca de 0,5 s |
| Espreguiçar | Olhos fechados, olha para cima, estica 30%, solta e ondula | 1,9 s |
| Balançar | O contorno ondula forte e acalma | 1,2 s |
| Susto | Olhos arregalados, pulinho curto e ondulação | 0,9 s |
| Cochilar | Olhos fechados, olha para baixo, respira devagar (achata e estica 5%) | até acordar |

O que ela sorteia sozinha, com o peso de cada um: olhar em volta 40%, balançar 20%, espreguiçar 20%, pulinho 20%.

Reações ao que acontece:

| Acontece | Ela |
| --- | --- |
| O ponteiro chega perto (menos de 260 px) enquanto cochila | Acorda com susto |
| A pessoa rola a página | Olha para onde a página vai |
| Clique nela | Pulinho com olhos felizes |
| O tema troca | Susto |
| Mudança de estado | Antecipação e ondulação; crescendo, achata antes; encolhendo, estica |
| Pronto | Comemora com um pulinho |

## As regras da marca que mudam

Hoje, em `/ia/personalidade`:

- "Nada além do anel e da forma: sem texto, ícone ou segunda cor dentro."
- O quadro parado de Pensando foi desenhado para não lembrar um rosto.

Se os olhos forem aprovados, a regra vira: **"Dentro da forma, só os olhos, recortados nela: nunca outra cor, texto ou ícone."** A simetria e a cor única continuam.

## Decisões em aberto

1. **Olhos ou não.** É a maior alavanca de carisma, mas muda a regra da marca.
2. **Corpo macio ou rígido.** No rascunho, o macio volta à forma geométrica em repouso; o tremor mínimo de 1% fica sempre.
3. **Quanto ela age no canto.** Um ato a cada 20 a 45 s pode distrair quem trabalha. Alternativa: no canto, só olhar e piscar; os atos maiores só em destaque.
4. **Cochilar no canto.** Ela cochila depois de 90 s parada. Pode passar a ideia de "desligada".
5. **Os nomes e o tom.** Se ela ganhar rosto, a voz em primeira pessoa (`persona-voice.ts`) pode ficar mais calorosa, sem perder as regras: frases curtas, sem exclamação, sem propaganda.

## Para fazer oficialmente, depois do merge da pilha

1. Uma branch nova a partir da `developer`.
2. Trazer de `apps/hub/src/lib/persona.ts`:
   - o corpo macio (`softBody`);
   - os olhos (`eyesMarkup` e `PERSONA_FACES`);
   - o anel atrasado;
   - os campos novos de `PersonaLive` e `PersonaPose`.
   - Tirar os comentários "Rascunho".
3. Trazer de `apps/hub/src/components/ai/Persona.tsx`:
   - os atos;
   - o comportamento (`BEHAVIOR`, `IDLE_ACTS`);
   - as molas do corpo (`BODY`).
   - As medidas devem ir para `PERSONA_MOTION`, em `persona.ts`, que é a fonte única que a página de documentação lê.
4. Tirar as chaves do rascunho (`persona-sketch.ts`): a decisão fica fixa no código.
5. Decidir se o estúdio vira parte do laboratório de `/ia/personalidade` ou some.
6. Atualizar `/ia/personalidade`:
   - a regra da marca;
   - uma seção "Expressões", com a folha dos olhos;
   - uma seção "Vontade própria", com os atos e as reações;
   - as tabelas de Movimento e de Replicar com os números novos.
   - Os números vêm do código, como hoje.
7. Acessibilidade, que já vale e precisa continuar:
   - a personalidade é decorativa (`aria-hidden`);
   - com movimento reduzido, cada estado é um quadro parado, agora com a expressão do estado;
   - nenhum ato pode depender de ser visto.
8. Desempenho: o SVG é redesenhado a cada quadro (`innerHTML`). Com 64 pontos e a máscara, medir no botão do canto, que fica em todas as páginas. Se pesar, parar a animação quando o botão estiver fora da tela ou a aba estiver escondida, e reduzir os pontos abaixo de 48 px.
9. O Figma: a folha de estados e de expressões, com aprovação.

## Como saber se ficou vivo

- Ela nunca fica perfeitamente parada, nem repete o mesmo movimento do mesmo jeito.
- Os olhos se movem antes do corpo, e o anel chega por último.
- Ela reage em menos de 100 ms ao ponteiro, ao clique e à rolagem.
- Parada, ela faz algo de vez em quando, sem chamar mais atenção que o conteúdo da página.
- Num print parado, ela continua sendo a marca do Giro: o anel, a forma e uma cor.
