import { Select } from '@giro-ds/react';
import { useEffect, useState } from 'react';

interface Props {
  packages: string[];
}

const ALL = 'todos';
const PARAM = 'pacote';

/**
 * Filtro do changelog por pacote. A lista é renderizada no build; o filtro só esconde
 * as versões dos outros pacotes (e as datas e gerações que ficam vazias). O pacote vai
 * para a URL (`?pacote=@giro-ds/tokens`), então o link filtrado pode ser compartilhado.
 */
export default function ChangelogFilter({ packages }: Props) {
  const [value, setValue] = useState(ALL);

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get(PARAM);
    if (fromUrl && packages.includes(fromUrl)) setValue(fromUrl);
  }, [packages]);

  useEffect(() => {
    const show = (element: Element, visible: boolean) => ((element as HTMLElement).hidden = !visible);
    document.querySelectorAll('[data-pkg]').forEach((entry) => {
      show(entry, value === ALL || entry.getAttribute('data-pkg') === value);
    });
    document.querySelectorAll('[data-day], [data-generation]').forEach((group) => {
      show(group, Boolean(group.querySelector('[data-pkg]:not([hidden])')));
    });

    const url = new URL(window.location.href);
    if (value === ALL) url.searchParams.delete(PARAM);
    else url.searchParams.set(PARAM, value);
    window.history.replaceState(null, '', url);
  }, [value]);

  return (
    <Select
      label="Pacote"
      value={value}
      items={[{ value: ALL, text: 'Todos os pacotes' }, ...packages.map((pkg) => ({ value: pkg, text: pkg }))]}
      onValueChange={(next) => {
        const selected = Array.isArray(next) ? next[0] : next;
        setValue(selected || ALL);
      }}
    />
  );
}
