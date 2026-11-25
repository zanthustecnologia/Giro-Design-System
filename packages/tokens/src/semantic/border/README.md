# Semantic Border

Tokens que mapeiam a escala de espessura de borda do core em papéis de uso.

---

## Width

| Token | Alias | Valor | Descrição |
| --- | --- | --- | --- |
| `border.width.default` | `border.width.1` | 1px | Borda padrão de componentes |
| `border.width.medium` | `border.width.2` | 2px | Borda de ênfase ou seleção |
| `border.width.strong` | `border.width.4` | 4px | Borda de destaque estrutural |
| `border.width.focus` | `border.width.2` | 2px | Anel de foco |

---

## Regras

- `focus` e `medium` compartilham o mesmo valor, mas têm intenções distintas — não são intercambiáveis.
- Componentes não referenciam `border.width.2` diretamente; usam `border.width.medium` ou `border.width.focus` conforme o papel.
