import { Button, Checkbox, Chips, Switch, TextField } from '@giro-ds/react';

import componentsCss from '@giro-ds/tokens/build/css/components.css?raw';
import semanticCss from '@giro-ds/tokens/build/css/semantic.css?raw';
import darkCss from '@giro-ds/tokens/build/css/themes/dark.css?raw';

import { isValidBrand, scopedPaletteCss } from '../../lib/brand';

/*
 * Tema num pedaço da página: os tokens semânticos e os de componente são resolvidos no
 * :root, então cada amostra declara os dois blocos de novo (e o escuro por cima no
 * escuro). A marca vem do <html> por herança; com o escuro separado, cada amostra recebe
 * a paleta do seu tema.
 */
const SCHEME_CSS = [
  semanticCss.replace(/:root\s*\{/, '.pg-scheme {'),
  darkCss.replace(/\[data-theme="dark"\]\s*\{/, '.pg-scheme[data-scheme="dark"] {'),
  componentsCss.replace(/:root\s*\{/, '.pg-scheme {'),
].join('\n');

const SCHEMES = [
  ['light', 'Claro'],
  ['dark', 'Escuro'],
];

/** Um exemplo pequeno com o que a marca pinta: título, campo, seleção, chip e botões. */
function Sample({ scheme, label }) {
  return (
    <figure className="pg-scheme" data-scheme={scheme}>
      <figcaption className="pg-schemeLabel">{label}</figcaption>
      <div className="pg-schemeBody">
        <div>
          <p className="pg-schemeTitle">Reprocessar movimentos</p>
          <p className="pg-schemeText">
            Loja Centro · 18/11/2026 · <span className="pg-schemeBrand">4 pendentes</span>
          </p>
        </div>
        <TextField label="Loja" value="Loja Centro" readOnly />
        <div className="pg-schemeRow">
          <Checkbox label="Somente ativos" defaultChecked />
          <Switch defaultChecked aria-label="Notificar" />
        </div>
        <div className="pg-schemeRow">
          <Chips variant="brand">Em andamento</Chips>
          <Chips variant="success">Processado</Chips>
          <Chips variant="alert">Cancelado</Chips>
        </div>
        <div className="pg-schemeRow">
          <Button size="sm">Reprocessar</Button>
          <Button size="sm" variant="outlined">
            Cancelar
          </Button>
        </div>
      </div>
    </figure>
  );
}

/** A marca nos dois temas, lado a lado, independente do tema do Hub. */
export default function BrandSample({ brand }) {
  const palette = isValidBrand(brand)
    ? scopedPaletteCss(brand, { light: '.pg-scheme[data-scheme="light"]', dark: '.pg-scheme[data-scheme="dark"]' })
    : '';
  return (
    <section className="pg-sample" aria-label="Amostra nos temas claro e escuro">
      <style>{SCHEME_CSS}</style>
      <style>{palette}</style>
      {SCHEMES.map(([scheme, label]) => (
        <Sample key={scheme} scheme={scheme} label={label} />
      ))}
    </section>
  );
}
