# Diretrizes de Estilização (SCSS / Sass — Monorepo @giro-ds)

O projeto adota CSS Modules com SCSS, tokens de design centralizados e classes utilitárias. IDs e severidade: ver [general.md](./general.md).

## 1. Prioridade de Estilização

- 🟡 **CSS-01 · Classes utilitárias:** dê prioridade às classes utilitárias do pacote `@giro-ds/utilities` (`packages/utilities/`). Evite escrever SCSS customizado se o layout puder ser resolvido com utilitários.

## 2. Estrutura e Escopo de Arquivos SCSS

- 🔴 **CSS-02 · CSS Modules (obrigatório):** todo arquivo `.scss` de componente DEVE usar a extensão `.module.scss` e ser importado como CSS Module (`import styles from './Componente.module.scss'`). As classes são referenciadas via objeto `styles` (`className={styles.minhaClasse}`). Isso garante escopo local e evita colisão de nomes globais.
- 🔴 **CSS-03 · Proibição de CSS inline:** não utilize estilos inline (`style="..."` ou `style={{...}}`) nos elementos JSX/TSX. Toda a estilização fica nas classes utilitárias do `@giro-ds/utilities` ou nos arquivos de estilo do componente. **Única exceção:** valores estritamente dinâmicos calculados em tempo de execução (ex: coordenadas de posicionamento ou transições controladas por estado). Nesse caso, só a propriedade dinâmica vai inline; o resto fica no SCSS.
- 🔴 **CSS-04 · Arquivos locais:** arquivos `.scss` de componente ficam dentro da pasta do respectivo componente em `packages/react/src/components/`.
- 🟡 **CSS-05 · Estilos reutilizáveis:** estilos estruturantes e variáveis reutilizadas por vários componentes ficam em `packages/react/src/styles/` (`global.scss`); lógica reutilizável vira mixin em `packages/react/src/styles/mixins/`.

## 3. Boas Práticas de Escrita

- 🔴 **CSS-06 · Aninhamento limitado (nesting):** o limite máximo é de 3 níveis de profundidade, para manter a especificidade sob controle e evitar problemas de performance de renderização. Cada `&__elemento`, `&--modificador` e `@include` conta como um nível.
- 🔴 **CSS-07 · Uso de design tokens:** nunca insira cores em hexadecimal (`#FFF`), valores de `px` ou espaçamentos estáticos diretamente. Use os tokens do pacote `@giro-ds/tokens` (`packages/tokens/`, fonte da verdade para cores, espaçamentos, tipografia e bordas) ou as variáveis já definidas em `packages/react/src/styles/`. A exceção de cor em SVG está em [components.md](./components.md) CMP-11.
- 🟡 **CSS-08 · Valor sem token equivalente:** se não houver token para o valor necessário, use o valor literal com um comentário curto justificando e **alerte o time** para criar o token; não crie variáveis locais paralelas.

## 4. Padrão de Escrita de Classes (BEM adaptado para CSS Modules)

🟡 **CSS-13 · BEM com `&` em arquivos novos:** o pacote ainda mistura padrões de nome de classe. Arquivos `.module.scss` **novos** seguem a variação do BEM abaixo; arquivos existentes mantêm o padrão que já usam, porque renomear classes pode mudar o visual de quem sobrescreve estilos.

| Conceito | Sintaxe SCSS | Classe gerada | Uso |
|---|---|---|---|
| **Bloco** | `.root { }` | `.root` | Raiz do componente |
| **Elemento** | `&__nomeElemento { }` | `.root__nomeElemento` | Parte interna do bloco |
| **Modificador** | `&--nomeModificador { }` | `.root--disabled` | Variação de estado ou aparência |

- **Bloco:** a classe raiz é curta e descreve o componente (`root`, `button`, `card`).
- **Elementos (`__`):** filhos do bloco são escritos como `&__nomeElemento` dentro do bloco, usando `camelCase` após `__`. Não aninhe elementos dentro de elementos (`&__header__title` é proibido — use `&__headerTitle`).
- **Modificadores (`--`):** variações de estado ou aparência são escritas com `&--nomeModificador` dentro do elemento ou bloco que sofre a variação, usando `camelCase` após `--`.
- **Profundidade máxima:** CSS-06.
- **Nomes descritivos:** o nome descreve o papel do elemento, não sua aparência.

| Prática | Exemplo correto | Exemplo incorreto |
|---|---|---|
| camelCase após `__` ou `--` | `&__iconLeft` | `&__icon-left`, `&__IconLeft` |
| Elemento descreve papel | `&__closeButton` | `&__blueButton` |
| Modificador descreve estado | `&--disabled`, `&--selected` | `&--paddingTop62` |
| Sem elementos dentro de elementos | `&__headerTitle` | `&__header__title` |

🔴 **CSS-14 · Sem IDs para estilo:** IDs são reservados para referências funcionais (`aria-labelledby`, `htmlFor`). Nunca para estilização.
