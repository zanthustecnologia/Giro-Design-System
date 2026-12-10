import {
  ArrowDownload16Regular,
  ArrowSync16Regular,
  ArrowUpload16Regular,
  ChevronDown16Regular,
  Copy16Regular,
} from '@fluentui/react-icons';
import { Button, Callout, Checkbox, Menu, Select, Switch, TextField, ToggleButton, useToast } from '@giro-ds/react';
import { useEffect, useRef, useState } from 'react';

import tokensPkg from '../../../../../packages/tokens/package.json';
import {
  BRAND_CONTRACT_VERSION,
  BRAND_SCALES,
  FEEDBACK_SCALES,
  FONT_OPTIONS,
  GIRO_BRAND,
  GIRO_PALETTE,
  HEX,
  MIN_CONTRAST,
  SCALES,
  brandBlocks,
  brandDartConst,
  clonePalette,
  cloneBrand,
  contrastChecks,
  cssVar,
  darkNeedsOwnValues,
  editStep,
  failedChecks,
  feedbackClashes,
  formatRatio,
  generateScale,
  googleFontsUrl,
  isDefaultBrand,
  isDefaultFont,
  isValidBrand,
  isValidFont,
  isValidScale,
  normalizeBrand,
  paletteFor,
  presetsFor,
  sameScale,
} from '../../lib/brand';

/* ---------- Arquivos ---------- */

const headerTitle = () => [
  'Marca do produto — gerado pelo Giro Theme Playground',
  `Contrato de marca v${BRAND_CONTRACT_VERSION} · @giro-ds/tokens ${tokensPkg.version} · ${new Date().toISOString().slice(0, 10)}`,
];

/** O aviso dos pares reprovados, igual no CSS e no Dart. */
function contrastWarning(brand) {
  const failed = failedChecks(brand);
  if (!failed.length) return [];
  return [
    '',
    `AVISO: ${failed.length} par(es) abaixo de 4,5:1 de contraste:`,
    ...failed.map(({ scaleTitle, label, ratio }) => `- ${scaleTitle}: ${label} — ${formatRatio(ratio)}`),
  ];
}

function fileHeader(brand) {
  const lines = [...headerTitle(), 'Importe depois de @giro-ds/tokens/build/css/giro-tokens.css'];
  if (brand.dark) {
    lines.push('', 'O tema escuro tem cores próprias: o bloco [data-theme="dark"] traz só o que muda nele.');
  }
  if (!isDefaultFont(brand.font) && !brand.font.googleFonts) {
    lines.push(
      '',
      `Fonte "${brand.font.family.trim()}": o produto carrega os arquivos (@font-face) com os pesos 400, 500 e 700.`,
    );
  }
  lines.push(...contrastWarning(brand));
  return `/*\n${lines.map((line) => ` * ${line}`.trimEnd()).join('\n')}\n */\n`;
}

/** CSS que o produto importa, depois do Giro. */
function brandCss(brand) {
  const fontImport =
    !isDefaultFont(brand.font) && brand.font.googleFonts ? `@import url('${googleFontsUrl(brand.font)}');\n\n` : '';
  return `${fileHeader(brand)}${fontImport}${brandBlocks(brand)}`;
}

/** A marca no Flutter: o GiroBrand que o app passa para o applyGiroTheme. */
function brandDart(brand) {
  const lines = [
    ...headerTitle(),
    '',
    'Use nos dois temas do app:',
    '  theme: applyGiroTheme(ThemeData.light(), brand: appBrand),',
    '  darkTheme: applyGiroTheme(ThemeData.dark(), brand: appBrand),',
  ];
  if (!isDefaultFont(brand.font)) {
    lines.push(
      '',
      `Fonte "${brand.font.family.trim()}": declare os arquivos no pubspec.yaml do app (fonts:), com os pesos 400, 500 e 700.`,
    );
  }
  lines.push(...contrastWarning(brand));
  const header = lines.map((line) => `// ${line}`.trimEnd()).join('\n');
  return `${header}\n\nimport 'package:flutter/painting.dart';\nimport 'package:flutter_giro/flutter_giro.dart';\n\n${brandDartConst(brand)}`;
}

/** Configuração que reabre no playground para edição. */
function brandJson(brand) {
  return `${JSON.stringify(
    {
      contract: BRAND_CONTRACT_VERSION,
      giroTokens: tokensPkg.version,
      generatedAt: new Date().toISOString(),
      brand: cloneBrand(brand),
    },
    null,
    2,
  )}\n`;
}

function downloadFile(name, content, type) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

/* ---------- Cor ---------- */

/** Os tons da escala numa faixa; o "on" aparece como texto sobre o 500. */
function ScaleStrip({ def, colors }) {
  return (
    <ol
      className="pg-scaleStrip"
      aria-label="Tons gerados"
      style={{ gridTemplateColumns: `repeat(${def.steps.length}, 1fr)` }}
    >
      {def.steps.map(([step, role]) => (
        <li
          key={step}
          title={`${step} · ${role} · ${colors[step]}`}
          style={step === 'on' ? { background: colors[500], color: colors.on } : { background: colors[step] }}
        >
          {step === 'on' ? 'Aa' : <span className="sr-only">{`${step}: ${colors[step]}`}</span>}
        </li>
      ))}
    </ol>
  );
}

function StepField({ scale, step, role, value, onChange }) {
  const valid = HEX.test(value);
  return (
    <div className="pg-stepRow">
      <input
        type="color"
        className="pg-stepSwatch"
        aria-label={`Escolher a cor ${step}`}
        value={valid ? value.toLowerCase() : '#000000'}
        onChange={(event) => onChange(event.target.value.toUpperCase())}
      />
      <div className="pg-stepInfo" title={cssVar(scale, step)}>
        <strong>{step}</strong>
        <span>{role}</span>
      </div>
      <TextField
        aria-label={`Hex do ${step}`}
        value={value}
        onChange={(next) => onChange(next.trim().toUpperCase())}
        error={!valid}
        errorMessage="Use #RRGGBB"
        maxLength={7}
      />
    </div>
  );
}

/**
 * Uma escala: escolha uma cor pronta ou informe a principal (500) e o Giro gera os outros
 * tons. Em "Ajustar tons", cada tom pode ser trocado à mão.
 */
function ScaleField({ def, colors, onChange }) {
  const [hex, setHex] = useState(colors[500]);
  const presets = presetsFor(def.id);
  const custom = !presets.some(([, preset]) => sameScale(def.id, preset, colors));
  // Os tons já são os que o 500 gera: não há o que refazer.
  const generated = HEX.test(colors[500]) && sameScale(def.id, generateScale(def.id, colors[500]), colors);

  // O 500 mudou por fora (cor pronta, ajuste fino, importação): o campo acompanha.
  useEffect(() => {
    if (HEX.test(colors[500])) setHex(colors[500]);
  }, [colors[500]]);

  const pickBase = (value) => {
    setHex(value);
    if (HEX.test(value)) onChange(generateScale(def.id, value));
  };

  return (
    <fieldset className="pg-field">
      <legend className="pg-fieldTitle">{def.title}</legend>
      <div className="pg-swatches">
        {presets.map(([name, preset]) => (
          <button
            key={name}
            type="button"
            className="pg-swatch"
            style={{ background: preset[500] }}
            aria-label={name}
            title={name}
            aria-pressed={sameScale(def.id, preset, colors)}
            onClick={() => onChange({ ...preset })}
          />
        ))}
        <label className="pg-swatch pg-swatch--custom" title="Outra cor" data-active={custom || undefined}>
          <input
            type="color"
            aria-label={`Outra cor: ${def.title.toLowerCase()}`}
            value={HEX.test(colors[500]) ? colors[500].toLowerCase() : '#000000'}
            onChange={(event) => pickBase(event.target.value.toUpperCase())}
          />
        </label>
      </div>
      <TextField
        label="Cor principal (500)"
        value={hex}
        onChange={(next) => pickBase(next.trim().toUpperCase())}
        error={!HEX.test(hex)}
        errorMessage="Use #RRGGBB"
        maxLength={7}
      />
      {isValidScale(def.id, colors) && <ScaleStrip def={def} colors={colors} />}
      <details className="pg-disclosure">
        <summary>
          Ajustar tons
          <ChevronDown16Regular aria-hidden="true" />
        </summary>
        <div className="pg-steps">
          <div className="pg-regenerate">
            <Button
              variant="outlined"
              size="sm"
              icon={<ArrowSync16Regular />}
              disabled={!HEX.test(colors[500]) || generated}
              onClick={() => onChange(generateScale(def.id, colors[500]))}
            >
              Gerar a partir do 500
            </Button>
            <p className="pg-hint">
              {generated ? 'Os tons já seguem o 500.' : 'Refaz os outros tons a partir do 500 atual e desfaz os ajustes à mão.'}
            </p>
          </div>
          {def.steps.map(([step, role]) => (
            <StepField
              key={step}
              scale={def.id}
              step={step}
              role={role}
              value={colors[step]}
              onChange={(value) => onChange(editStep(def.id, colors, step, value))}
            />
          ))}
        </div>
      </details>
    </fieldset>
  );
}

/* ---------- Fonte ---------- */

const FONT_OTHER = '__other__';

function FontField({ font, fontError, onChange }) {
  const [other, setOther] = useState(!FONT_OPTIONS.includes(font.family));
  const [name, setName] = useState(font.family);

  useEffect(() => {
    if (!FONT_OPTIONS.includes(font.family)) setOther(true);
    setName(font.family);
  }, [font.family]);

  // Nome digitado: só pede a fonte quando a pessoa para de digitar.
  useEffect(() => {
    if (!other || name === font.family) return undefined;
    const timer = setTimeout(() => onChange({ ...font, family: name }), 600);
    return () => clearTimeout(timer);
  }, [name, other]);

  return (
    <div className="pg-field">
      <span className="pg-fieldTitle">Fonte</span>
      <Select
        variant="text"
        search
        aria-label="Família tipográfica"
        items={[
          ...FONT_OPTIONS.map((option) => ({ text: option, value: option })),
          { text: 'Outra (Google Fonts ou fonte própria)', value: FONT_OTHER },
        ]}
        value={other ? FONT_OTHER : font.family}
        onValueChange={(value) => {
          if (value === FONT_OTHER) {
            setOther(true);
            return;
          }
          setOther(false);
          onChange({ family: value, googleFonts: true });
        }}
      />
      {other && (
        <TextField
          label="Nome da família"
          placeholder="Ex.: Lexend"
          value={name}
          onChange={setName}
          error={!isValidFont({ family: name })}
          errorMessage="Use letras, números, espaços ou hífen"
        />
      )}
      {!isDefaultFont(font) && (
        <>
          <Checkbox
            label="Carregar do Google Fonts"
            checked={font.googleFonts}
            onCheckedChange={(checked) => onChange({ ...font, googleFonts: checked })}
          />
          <p className="pg-hint">Desmarque se o produto hospeda a fonte. Pesos usados pelo Giro: 400, 500 e 700.</p>
        </>
      )}
      {fontError && (
        <Callout
          variant="alert"
          text={`"${font.family.trim()}" não foi encontrada no Google Fonts com os pesos 400, 500 e 700.`}
        />
      )}
    </div>
  );
}

/* ---------- Contraste ---------- */

function ContrastSummary({ brand }) {
  const failed = failedChecks(brand);
  return (
    <details className="pg-disclosure pg-contrast">
      <summary>
        <span className="pg-contrastStatus" data-ok={failed.length === 0 || undefined} aria-hidden="true" />
        {failed.length === 0
          ? 'Contraste ok nos dois temas'
          : `${failed.length} ${failed.length === 1 ? 'par abaixo' : 'pares abaixo'} de 4,5:1`}
        <ChevronDown16Regular aria-hidden="true" />
      </summary>
      {SCALES.map(({ id, title }) => (
        <div key={id} className="pg-contrastGroup">
          <span className="pg-contrastTitle">{title}</span>
          {contrastChecks(brand, id).map(({ label, fg, bg, ratio }) => (
            <div key={label} className="pg-contrastRow">
              <span className="pg-contrastSample" style={{ color: fg, background: bg }}>
                Aa
              </span>
              <span className="pg-contrastLabel">{label}</span>
              <span className="pg-contrastRatio" data-low={ratio < MIN_CONTRAST || undefined}>
                {formatRatio(ratio)}
                <span className="sr-only">{ratio < MIN_CONTRAST ? ', abaixo do mínimo' : ', ok'}</span>
              </span>
            </div>
          ))}
        </div>
      ))}
      {failed.length > 0 && (
        <p className="pg-hint">Você pode exportar mesmo assim: o aviso vai como comentário no topo do brand.css e do giro_brand.dart.</p>
      )}
    </details>
  );
}

/* ---------- Painel ---------- */

const EXPORT_ITEMS = [
  { id: 'css', value: 'css', text: 'Baixar brand.css', subText: 'Vai para o produto', icon: <ArrowDownload16Regular /> },
  { id: 'dart', value: 'dart', text: 'Baixar giro_brand.dart', subText: 'Vai para o app Flutter', icon: <ArrowDownload16Regular /> },
  { id: 'json', value: 'json', text: 'Baixar brand.json', subText: 'Reabre aqui para ajustar', icon: <ArrowDownload16Regular /> },
  { id: 'copy', value: 'copy', text: 'Copiar CSS', icon: <Copy16Regular /> },
  { id: 'import', value: 'import', text: 'Importar brand.json', icon: <ArrowUpload16Regular /> },
];

const THEME_TABS = [
  { value: 'light', label: 'Claro' },
  { value: 'dark', label: 'Escuro' },
];

const isDefaultFeedback = (palette) =>
  FEEDBACK_SCALES.every(({ id }) => sameScale(id, palette[id], GIRO_PALETTE[id]));

/**
 * Painel da marca, ao lado da vitrine: cada mudança válida já vale no Hub (sem botão
 * "Aplicar") e fica salva no navegador. Por padrão as cores valem nos dois temas; com o
 * escuro separado, as abas Claro e Escuro editam cada um. No celular, vira uma seção
 * recolhível.
 */
export default function BrandPanel({ brand, fontError, onChange }) {
  const { showToast } = useToast();
  const fileInputRef = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const [tab, setTab] = useState('light');
  const valid = isValidBrand(brand);
  const isDefault = valid && isDefaultBrand(brand);
  const separate = Boolean(brand.dark);
  const editing = separate ? tab : 'light';
  const palette = paletteFor(brand, editing);
  const clashes = feedbackClashes(palette);
  const feedbackOpen = !isDefaultFeedback(palette) || clashes.length > 0;

  const setScale = (scale, colors) =>
    editing === 'dark'
      ? onChange({ ...brand, dark: { ...brand.dark, [scale]: colors } })
      : onChange({ ...brand, [scale]: colors });

  const setSeparate = (on) => {
    // Ligado: o escuro começa igual ao claro. Desligado: o claro volta a valer nos dois.
    onChange({ ...brand, dark: on ? clonePalette(brand) : null });
    setTab(on ? 'dark' : 'light');
  };

  const copyCss = async () => {
    try {
      await navigator.clipboard.writeText(brandCss(brand));
      showToast({ title: 'CSS da marca copiado.', iconType: 'Success' });
    } catch {
      showToast({ title: 'Não foi possível copiar. Baixe o brand.css.', iconType: 'Alert' });
    }
  };

  const importJson = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      const raw = data?.brand ?? data;
      if (!raw?.primary || !raw?.secondary) throw new Error('formato');
      const imported = normalizeBrand(raw);
      if (!isValidBrand(imported)) throw new Error('formato');
      onChange(imported);
      setTab('light');
      const note =
        data?.contract && data.contract !== BRAND_CONTRACT_VERSION
          ? ` Arquivo do contrato v${data.contract}; revise antes de exportar.`
          : '';
      showToast({ title: `Marca importada de ${file.name}.${note}`, iconType: note ? 'Alert' : 'Success' });
    } catch {
      showToast({ title: 'Arquivo inválido: use um brand.json baixado do playground.', iconType: 'Alert' });
    }
  };

  const onExport = (item) => {
    if (item.value === 'import') return fileInputRef.current?.click();
    if (!valid) {
      showToast({ title: 'Corrija as cores marcadas antes de exportar.', iconType: 'Alert' });
      return undefined;
    }
    if (item.value === 'css') downloadFile('brand.css', brandCss(brand), 'text/css');
    if (item.value === 'dart') downloadFile('giro_brand.dart', brandDart(brand), 'text/plain');
    if (item.value === 'json') downloadFile('brand.json', brandJson(brand), 'application/json');
    if (item.value === 'copy') copyCss();
    return undefined;
  };

  return (
    <aside className="pg-brand" aria-labelledby="pg-brand-title" data-expanded={expanded || undefined}>
      <div className="pg-brandHead">
        <span className="pg-brandDots" aria-hidden="true">
          <i style={{ background: brand.primary[500] }} />
          <i style={{ background: brand.secondary[500] }} />
        </span>
        <div className="pg-brandTitleGroup">
          <h2 className="pg-brandTitle" id="pg-brand-title">
            Marca do produto
          </h2>
          <p className="pg-brandStatus" aria-live="polite">
            {isDefault ? 'Padrão do Giro' : 'Ativa no Hub inteiro'}
          </p>
        </div>
        <Button
          className="pg-brandToggle"
          variant="text"
          size="sm"
          iconOnly
          icon={<ChevronDown16Regular />}
          ariaLabel={expanded ? 'Recolher a marca' : 'Editar a marca'}
          aria-expanded={expanded}
          onClick={() => setExpanded((open) => !open)}
        />
      </div>

      <div className="pg-brandBody">
        <section className="pg-group pg-themeMode" aria-label="Tema escuro">
          <div className="pg-switchRow">
            <div>
              <span className="pg-fieldTitle" id="pg-dark-own">
                Escuro com cores próprias
              </span>
              <p className="pg-hint">Por padrão, as mesmas cores valem nos dois temas.</p>
            </div>
            <Switch checked={separate} onCheckedChange={setSeparate} aria-labelledby="pg-dark-own" />
          </div>
          {valid && darkNeedsOwnValues(brand) && (
            <Callout
              variant="alert"
              text="No tema escuro, a marca perde contraste ou some no fundo. Ative o escuro com cores próprias e ajuste os tons dele."
            />
          )}
          {separate && (
            <ToggleButton
              mode="combined"
              selectionType="single"
              requireSelection
              size="sm"
              items={THEME_TABS}
              value={tab}
              onValueChange={(value) => value && setTab(value)}
            />
          )}
        </section>

        <section className="pg-group pg-scales" aria-label="Cores da marca">
          {BRAND_SCALES.map((def) => (
            <div key={`${editing}-${def.id}`} className="pg-scaleItem">
              <ScaleField def={def} colors={palette[def.id]} onChange={(colors) => setScale(def.id, colors)} />
            </div>
          ))}
        </section>

        <section className="pg-group">
        <details key={`feedback-${editing}`} className="pg-disclosure pg-feedback" open={feedbackOpen || undefined}>
          <summary>
            Cores de feedback
            <ChevronDown16Regular aria-hidden="true" />
          </summary>
          <div className="pg-feedbackBody">
            <p className="pg-hint">
              Sucesso e alerta. Troque quando a marca for verde ou vermelha, para a mensagem não parecer ação.
            </p>
            {clashes.map(({ scale, with: brandTitle }) => (
              <Callout
                key={`${scale}-${brandTitle}`}
                variant="alert"
                text={`${scale === 'success' ? 'Sucesso' : 'Alerta'} está perto da cor ${brandTitle.toLowerCase()}. Escolha outra cor para não confundir.`}
              />
            ))}
            {FEEDBACK_SCALES.map((def) => (
              <div key={`${editing}-${def.id}`} className="pg-scaleItem">
                <ScaleField def={def} colors={palette[def.id]} onChange={(colors) => setScale(def.id, colors)} />
              </div>
            ))}
          </div>
        </details>
        </section>

        <section className="pg-group">
          <FontField font={brand.font} fontError={fontError} onChange={(font) => onChange({ ...brand, font })} />
        </section>

        <section className="pg-group pg-group--foot" aria-label="Conferir e exportar">
        {valid && <ContrastSummary brand={brand} />}

        <div className="pg-brandActions">
          <input ref={fileInputRef} type="file" accept=".json,application/json" hidden onChange={importJson} />
          <Menu items={EXPORT_ITEMS} onItemSelect={onExport}>
            <Button variant="outlined" size="sm" icon={<ChevronDown16Regular />} iconPosition="right">
              Exportar
            </Button>
          </Menu>
          <Button
            variant="text"
            size="sm"
            disabled={isDefault}
            onClick={() => {
              onChange(cloneBrand(GIRO_BRAND));
              setTab('light');
            }}
          >
            Restaurar Giro
          </Button>
        </div>
        <p className="pg-hint">
          O produto importa o <code>brand.css</code> depois do Giro; no Flutter, passa o <code>giro_brand.dart</code> para o
          <code>applyGiroTheme</code>. O <code>brand.json</code> guarda a configuração para reabrir aqui.
        </p>
        </section>
      </div>
    </aside>
  );
}
