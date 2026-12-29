# Diretrizes de Componentização (React — Monorepo @giro-ds)

Estas diretrizes se aplicam aos componentes da biblioteca `@giro-ds/react` e, no que couber, ao Storybook que a consome. IDs e severidade: ver [general.md](./general.md). Estrutura de pastas, exportação, Radix e Storybook: [design-system.md](./design-system.md).

## 1. Implementação

- 🔴 **CMP-03 · Componentes funcionais:** todos os componentes devem ser funcionais, utilizando React Hooks de forma performática.
- 🟡 **CMP-04 · Isolamento de lógica:** mantenha os componentes focados na renderização de interface. Regras complexas ou manipulação de dados pesados devem ser extraídas para Custom Hooks ([architecture.md](./architecture.md) ARQ-10).
- CSS inline: [scss.md](./scss.md) CSS-03.

## 2. Compound Components (componentes compostos)

Vale para componentes novos. Transformar um componente existente em compound muda a API pública e segue [design-system.md](./design-system.md) DS-01 a DS-03.

🔴 **CMP-05 · Quando aplicar:** o padrão **deve** ser adotado quando o componente atender a **dois ou mais** dos critérios abaixo:

- Possui **3 ou mais seções visuais distintas** (ex: thumbnail, info, métricas, ações)
- É consumido em **contextos diferentes com composições diferentes** (ex: com menu de ações em uma tela, sem menu em outra)
- Usa **props booleanas para ocultar seções** (`hideMenu`, `showFooter`, `hideHeader`) — esse é o principal sinal de alerta
- Possui **funções de render internas** (`renderHeader`, `renderBody`, `renderFooter`) no corpo do componente
- Recebe **callbacks de sub-seções que nem sempre são renderizadas** (ex: `onRemove` chegando ao root mesmo quando o menu não aparece)

🔴 **CMP-06 · Estrutura obrigatória de pastas:**

```
ComponentName/
  ComponentName.context.ts     ← Interface do contexto, createContext e hook de consumo
  ComponentName.tsx            ← Root: Provider + Object.assign com subcomponentes
  ComponentName.types.ts       ← Props do root e dos subcomponentes
  ComponentName.module.scss    ← Estilos
  components/
    SubComponentA.tsx          ← Cada subcomponente em seu próprio arquivo
    SubComponentB.tsx
```

🔴 **CMP-07 · Regras de implementação:**

1. **Arquivo de contexto separado (`ComponentName.context.ts`)** — Obrigatório. Evita dependência circular entre o root e os subcomponentes, que precisam importar o hook de contexto.

2. **Subcomponentes em `./components/`** — Cada subcomponente deve ter seu próprio arquivo na pasta `./components/` interna ao componente. É proibido definir subcomponentes como funções inline dentro do arquivo root.

3. **Exportação via `Object.assign`** — O componente root é exportado com os subcomponentes anexados:
   ```tsx
   const ComponentName = Object.assign(ComponentNameRoot, {
     SubA,
     SubB,
   });

   export default ComponentName;
   ```

4. **`useMemo` obrigatório no valor do Provider** — Estabiliza a referência do objeto de contexto, evitando re-renders desnecessários nos subcomponentes quando o root re-renderiza por causas alheias ao `item`/estado compartilhado:
   ```tsx
   const contextValue = useMemo(() => ({ item }), [item]);
   <ComponentNameContext.Provider value={contextValue}>
   ```

5. **Hook de contexto com guard** — O hook de consumo deve lançar erro descritivo se usado fora do Provider:
   ```ts
   export const useComponentName = (): IComponentNameContext => {
     const ctx = useContext(ComponentNameContext);
     if (!ctx) throw new Error('useComponentName must be used within ComponentName');
     return ctx;
   };
   ```

6. **Props de composição condicional são proibidas no root** — Props como `hideMenu` ou `showFooter` não devem existir. A ausência de uma seção é expressa pela omissão do subcomponente filho pelo consumer:
   ```tsx
   {/* Contexto com ações */}
   <ComponentName item={item}>
     <ComponentName.SubA />
     <ComponentName.Actions onRemove={handleRemove} />
   </ComponentName>

   {/* Contexto somente-leitura — Actions simplesmente omitido */}
   <ComponentName item={item}>
     <ComponentName.SubA />
   </ComponentName>
   ```

7. **Props próprias nos subcomponentes** — Callbacks e configurações exclusivos de uma sub-seção devem ser props do subcomponente, não do root:
   ```tsx
   <ComponentName.Actions onRemove={handleRemove} onDiscount={handleDiscount} />
   ```

## 3. Subcomponentes, ícones e props

🔴 **CMP-08 · Subcomponentes: arquivo solto ou pasta própria.** Vale para qualquer componente dentro de `components/` de um componente (compound ou não):

- **Com SCSS próprio ou lógica própria (hook, teste, subcomponentes):** ganha **pasta própria** com o mesmo nome (`components/SelectItem/SelectItem.tsx`, `SelectItem.module.scss`, `hooks/`, `__tests__/`). O `.tsx` e o `.module.scss` ficam sempre na mesma pasta.
- **Sem SCSS próprio:** pode ficar solto em `components/` (`components/SelectItem.tsx`) e pode importar o `.module.scss` do componente pai (`import styles from '../Select.module.scss'`).

🔴 **CMP-09 · SCSS de componente irmão:** é proibido importar o `.module.scss` de um componente **irmão**; estilo compartilhado entre irmãos sobe para o pai ou vira mixin.

🔴 **CMP-10 · Ícones SVG:** ícones e ilustrações SVG em arquivo `.tsx` usados por mais de um componente ficam em `packages/react/src/shared/icons/`. Usados por um único componente, ficam em `components/` desse componente.

🔴 **CMP-11 · Cores em SVG:** cores hexadecimais são **permitidas apenas dentro do SVG** de ícone ou ilustração (fill, stroke, `stopColor`). Fora dele, vale [scss.md](./scss.md) CSS-07.

🔴 **CMP-12 · Prefixo `I` em interfaces novas:** interfaces **novas** de props, de contexto e de retorno de hook usam o prefixo `I` (`ITooltipProps`, `IComponentNameContext`, `IUseSelectLogicReturn`). As interfaces existentes (`ButtonProps` e demais) **não são renomeadas**: o nome do tipo exportado faz parte da API pública e renomeá-lo é MAJOR ([design-system.md](./design-system.md) DS-01). Prop nova num componente existente entra na interface que já existe.

## 4. Testes de componentes

🔴 **CMP-13 · Compound Components nos testes:** em **Compound Components**, teste a composição real (`<ComponentName><ComponentName.SubA /></ComponentName>`), incluindo o erro do hook de contexto fora do Provider. Subcomponentes não precisam de teste próprio, salvo lógica independente.

Localização do teste, queries e o que não testar: [testing.md](./testing.md) TEST-01 e TEST-02.

## 5. Hooks, efeitos e renderização

- 🔴 **CMP-14 · Regras dos Hooks:** hooks só são chamados no nível superior de componentes e de outros hooks, nunca dentro de condição, laço ou função aninhada. `react-hooks/rules-of-hooks` está como erro no ESLint. `react-hooks/exhaustive-deps` está como aviso, mas na revisão vale como bloqueante para código novo; desabilitá-lo exige comentário na linha explicando por quê.
- 🟡 **CMP-15 · `useEffect` só para sincronizar com algo externo:** efeitos servem para sincronizar com sistemas fora do React (DOM, timers, APIs do navegador, bibliotecas de terceiros). Não use efeito para:
  - calcular estado derivado: calcule durante o render (com `useMemo` se for custoso);
  - reagir a uma ação do usuário: trate no handler do evento;
  - resetar estado quando uma prop muda: use `key` no componente.
- 🔴 **CMP-16 · Limpeza de efeitos:** efeito que cria assinatura, listener, timer ou observer retorna a função de limpeza correspondente.
- 🔴 **CMP-17 · Keys em listas:** a `key` é um identificador estável e único do dado (id, `value`). O índice do array só é aceito quando a lista é estática: não reordena, não filtra, não insere nem remove itens, e os itens não têm estado próprio.

## 6. Acessibilidade

Responsabilidade do componente no design system: [design-system.md](./design-system.md) DS-13.

- 🔴 **CMP-18 · HTML semântico:** ações usam `<button>`, navegação usa `<a>`. Nada de `<div onClick>` como botão.
- 🔴 **CMP-19 · Rótulos e textos alternativos:** campos de formulário têm `<label>` associado (ou `aria-label` quando não há texto visível); imagens têm `alt` (vazio, `alt=""`, quando são decorativas); ícones sem texto ao lado têm nome acessível.
- 🔴 **CMP-20 · Foco em modais e overlays:** ao abrir, o foco vai para dentro do modal, drawer ou popover; ao fechar, volta para o elemento que o abriu. `Esc` fecha quando ele pode ser fechado.
- 🔴 **CMP-21 · Lint de acessibilidade:** o `eslint-plugin-jsx-a11y` já está configurado no monorepo. Avisos de acessibilidade em código novo são corrigidos, não ignorados.
