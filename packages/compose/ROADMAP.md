# Plano do Giro para Compose

O Giro para Compose tem os mesmos componentes do Flutter e as mesmas regras, sobre os mesmos tokens. É independente de produto: ninguém o usa ainda, e a API pode mudar até a primeira versão.

## Etapas

| Etapa | O que entra | Pronta quando | Situação |
| --- | --- | --- | --- |
| 1. Base | Projeto, tokens em Kotlin, `GiroTheme` (claro, escuro e marca), showcase, testes e CI | O showcase abre com a aparência do Giro, no Android também, e um app vazio instala o pacote | Feita |
| 2. Piloto | Button, TextField, Checkbox e Card | Estão no showcase, com testes | Feita |
| 3. Simples | Os componentes que no Flutter são o widget do Material com o tema do Giro | Estão no showcase, com testes | Feita |
| 4. Próprios | Os demais, como Select, Filter e FileUpload | O `components.json` não tem mais o que o Flutter já tem | Feita |
| 5. Entrega | Showcase no Hub, dados no MCP e publicação | Um app consegue instalar | A fazer |

## Decisões

- **Todo componente é `Giro…`.** No Flutter, o tema do Material ajusta cada widget. No Compose, ele só define cores, textos e cantos: não dá para dizer nele a altura do Switch. Por isso, mesmo os simples têm um componente do Giro.
- **Valor só nos tokens.** Um componente lê o `Giro<Componente>Spec`, gerado dos JSON. Um valor que falta entra no JSON, e as três plataformas ganham juntas.
- **O React é a referência** de visual e comportamento, como no Flutter.
- **O TimePicker segue o Figma**, com colunas que rolam. O React ainda não o tem, e o do Flutter é o relógio do Material.
- **Um build só.** A biblioteca e o showcase são o mesmo projeto Gradle, com as mesmas versões.
- **O mínimo de versões manda.** A biblioteca usa o Compose mais novo que ainda não obriga os apps a trocar de SDK e de plugin do Android. O `install-test` confere.
- **Sem legado.** Enquanto ninguém usa, o que perde uso é apagado, não depreciado.

## A decidir

- Onde publicar: num repositório interno ou no Maven Central.
- O que fazer com a marca exportada pelo Playground de temas, que hoje gera CSS e Dart.
- O Slider com duas bolinhas, para escolher uma faixa, que o Flutter já tem.
- O que o ListItem do React faz a mais: a árvore de caixas, em que a de cima marca as de dentro, e a linha com rádio. Para escolher uma opção, use o `GiroRadioGroup`.
- A aparência do ListItem escolhido (`selected`). Não há token para ela: hoje, só o leitor de tela diz qual é.
- Abas com ícone na TabBar.
- Digitar a data e a hora: hoje, só se escolhe na caixa do seletor. No TimePicker, também o passo dos minutos e o primeiro e o último horário, que estão no Figma.
- Quantas linhas por página na Table.
- O que o Menu do React faz a mais: submenus, a segunda linha do item e a busca.
- O que o Select do React faz a mais: a busca na lista, os itens que se abrem e a lista que carrega aos poucos.
- Arrastar arquivos para o FileUpload, que o React aceita. Hoje o app pode fazer isso com o `add` do estado, mas a área não muda enquanto se arrasta.
- Na web, o Tab que sai de um campo de texto para algo que não é campo tira o foco da página, e as setas param até o próximo Tab ou clique. Acontece com todo campo, porque o Compose usa um `input` do navegador por trás. No desktop não acontece.
