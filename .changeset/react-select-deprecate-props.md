---
"@giro-ds/react": minor
---

### Deprecated

- **Select:** a prop `multiple` passa a ser `@deprecated` e será removida na próxima major. Ela nunca teve efeito: a seleção múltipla é feita por `variant="checkbox"`. Migração: deixe de passar `multiple`.
- **Select:** a prop `enableInfiniteScroll` passa a ser `@deprecated` e será removida na próxima major. O scroll infinito agora é ativado pela presença de `onScrollEnd`: passar `onScrollEnd` sem `enableInfiniteScroll` passa a ligar o recurso (antes ficava desligado). `enableInfiniteScroll={false}` continua desligando. Migração: remova `enableInfiniteScroll`; para desligar o recurso, deixe de passar `onScrollEnd`, e para indicar que não há mais páginas, use `hasMore={false}`.
