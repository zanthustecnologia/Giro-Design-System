import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

import { SITE } from './ai-prompt';

describe('robots.txt', () => {
  const robots = () => readFileSync(new URL('../../public/robots.txt', import.meta.url), 'utf8');

  it('libera o site inteiro para os buscadores e as IAs', () => {
    assert.match(robots(), /^User-agent: \*\r?\nAllow: \/\r?$/m);
    assert.doesNotMatch(robots(), /^Disallow/im);
  });

  it('aponta para o mapa do site', () => {
    assert.ok(robots().includes(`Sitemap: ${SITE}/sitemap-index.xml`));
  });
});
