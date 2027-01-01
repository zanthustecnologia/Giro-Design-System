import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

import { COMPONENTS } from '../../../../packages/mcp/src/data/react/components';

const ROOT = new URL('../../../../', import.meta.url);
const STORIES = new URL('apps/storybook-react/src/stories/Components/', ROOT);

/** Nomes de fora do pacote que a documentação pode citar: atributo do HTML e a API do `register` (react-hook-form). */
const OUTSIDE = ['tabIndex', 'setFocus'];

/** O texto que a IA lê: o MDX sem imports, sem os exemplos de código e sem os blocos ao vivo. */
const prose = (mdx: string) => mdx.replace(/```[\s\S]*?```/g, '').replace(/^import .*$/gm, '');

/** Os nomes em camelCase citados como código: `prop`, `prop=valor`, `funcao()`, `funcao<T>()`. */
const namesIn = (text: string) =>
  [...text.matchAll(/(?:`|<code>)([a-z]+[A-Z]\w*)(?:=[^`<]*|(?:<T>|&lt;T&gt;)?\(\))?(?:`|<\/code>)/g)].map(([, name]) => name);

/**
 * Nomes errados que já estavam na documentação e esperam correção. O teste também falha quando
 * um deles sai do texto: aí ele sai daqui.
 */
const PENDING: Record<string, string[]> = {
  Chips: ['foregroundColor'],
  FileUpload: ['maxSize', 'maxFiles'],
};

describe('Documentação dos componentes para IA', () => {
  const exported = readFileSync(new URL('packages/react/src/components/index.ts', ROOT), 'utf8').replace(/\b\w+ as /g, '');
  const known = new Set([...OUTSIDE.map((name) => [name]), ...JSON.stringify(COMPONENTS).matchAll(/\w+/g), ...exported.matchAll(/\w+/g)].map(([word]) => word));

  const folders = readdirSync(STORIES, { withFileTypes: true }).filter((entry) => entry.isDirectory());

  for (const { name: folder } of folders) {
    const files = readdirSync(new URL(`${folder}/`, STORIES)).filter((file) => file.endsWith('.mdx'));
    for (const file of files) {
      it(`${folder}: só cita props e funções que existem`, () => {
        const mdx = readFileSync(new URL(`${folder}/${file}`, STORIES), 'utf8');

        const invented = [...new Set(namesIn(prose(mdx)))].filter((name) => !known.has(name));

        assert.deepEqual(invented, PENDING[folder] ?? []);
      });
    }
  }
});
