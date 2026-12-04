import { Select } from '@giro-ds/react';

interface Props {
  /** Componentes da lista: nome visível e endereço da página. */
  items: { label: string; href: string }[];
  /** Endereço da página atual (o item já selecionado). */
  current: string;
}

/** Troca de componente com o Select do Giro (com busca): escolher já abre a página. */
export default function ComponentSwitch({ items, current }: Props) {
  // Com busca, o Select aberto mostra o placeholder no lugar do valor: usa o nome atual.
  const currentLabel = items.find((item) => item.href === current)?.label;
  return (
    <Select
      variant="text"
      search
      label="Componente"
      placeholder={currentLabel}
      items={items.map((item) => ({ value: item.href, text: item.label }))}
      value={current}
      onValueChange={(value) => {
        const href = Array.isArray(value) ? value[0] : value;
        if (href && href !== current) window.location.href = href;
      }}
    />
  );
}
