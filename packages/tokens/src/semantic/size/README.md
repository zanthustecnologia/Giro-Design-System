# Semantic Size

Tokens que mapeiam a escala de tamanhos do core em papéis de dimensão.

---

## Component

Altura de controles e elementos interativos.

| Token | Alias | Valor |
| --- | --- | --- |
| `size.component.xs` | `size.24` | 24px |
| `size.component.sm` | `size.32` | 32px |
| `size.component.md` | `size.36` | 36px |
| `size.component.lg` | `size.44` | 44px |
| `size.component.xl` | `size.48` | 48px |
| `size.component.2xl` | `size.56` | 56px |

---

## Icon

Tamanho de ícones.

| Token | Alias | Valor |
| --- | --- | --- |
| `size.icon.xs` | `size.12` | 12px |
| `size.icon.sm` | `size.16` | 16px |
| `size.icon.md` | `size.20` | 20px |
| `size.icon.lg` | `size.24` | 24px |

---

## Regras

- `component` define a altura de controles; `icon` define o tamanho de ícones — não são intercambiáveis.
- Componentes não referenciam a escala do core (`size.16`) diretamente.
