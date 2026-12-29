import {
  Add16Regular,
  Alert20Regular,
  ArrowDownload16Regular,
  ArrowUpload16Regular,
  Copy16Regular,
  Delete16Regular,
  Edit16Regular,
  Filter16Regular,
  Grid16Regular,
  Info16Regular,
  MoreHorizontal16Regular,
  Person20Regular,
  Sparkle16Regular,
  Star16Regular,
  TextBulletListLtr16Regular,
  UsbPlug20Regular,
} from '@fluentui/react-icons';
import {
  Avatar,
  Badge,
  Button,
  Calendar,
  Callout,
  Card,
  Checkbox,
  Chips,
  Container,
  DatePicker,
  Dialog,
  Drawer,
  FileUpload,
  Filter,
  ListItem,
  Menu,
  Modal,
  Popover,
  Quantity,
  Radio,
  Search,
  Select,
  Switch,
  TableV2,
  TextArea,
  TextField,
  ToastContainer,
  ToastProvider,
  ToggleButton,
  Tooltip,
  VerificationCode,
  VirtualKeyboard,
  createTableColumnHelper,
  useToast,
} from '@giro-ds/react';
import React, { useEffect, useMemo, useRef, useState } from 'react';

import tokensPkg from '../../../packages/tokens/package.json';

/* ------------------------------------------------------------------ */
/* Estrutura da página                                                 */
/* ------------------------------------------------------------------ */

class SectionBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <pre className="sectionError">
          Erro ao renderizar:{' '}
          {String(this.state.error.message || this.state.error)}
        </pre>
      );
    }
    return this.props.children;
  }
}

function Section({ name, children }) {
  return (
    <section className="component" id={name}>
      <h2 className="componentName">{name}</h2>
      <SectionBoundary>{children}</SectionBoundary>
    </section>
  );
}

function Variant({ name, children, column = false }) {
  return (
    <div className="variant">
      <h3 className="variantName">{name}</h3>
      <div className={column ? 'variantBody isColumn' : 'variantBody'}>
        {children}
      </div>
    </div>
  );
}

const THEME_KEY = 'giro-playground-theme';
const BRAND_KEY = 'giro-playground-brand';

function readTheme() {
  try {
    return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

/* ------------------------------------------------------------------ */
/* Marca (whitelabel): o produto sobrescreve só a escala core da marca */
/* ------------------------------------------------------------------ */

/** Versão do contrato de marca (README do @giro-ds/tokens). Mudou a lista de tokens → nova versão. */
const BRAND_CONTRACT_VERSION = 1;

const SCALES = [
  ['primary', 'Primária'],
  ['secondary', 'Secundária'],
];

const STEPS = [
  ['100', 'Fundo suave'],
  ['300', 'Hover / tom claro'],
  ['500', 'Principal'],
  ['700', 'Pressionado / tom escuro'],
  ['on', 'Conteúdo (texto e ícone) sobre a cor'],
];

/** Família padrão do Giro (já carregada pelo index.html). */
const GIRO_FONT = { family: 'Figtree', googleFonts: true };

/** Fontes do Google Fonts com os 3 pesos usados pelo Giro (400, 500 e 700). */
const FONT_OPTIONS = [
  'Figtree',
  'Inter',
  'Roboto',
  'Open Sans',
  'Montserrat',
  'Poppins',
  'Nunito Sans',
  'DM Sans',
  'Work Sans',
  'IBM Plex Sans',
  'Source Sans 3',
  'Manrope',
  'Rubik',
];
const FONT_OTHER = '__other__';
const FONT_WEIGHTS = '400;500;700';
const FONT_NAME = /^[A-Za-z0-9][A-Za-z0-9 -]*$/;

const GIRO_BRAND = {
  primary: {
    100: '#CADAFF',
    300: '#4F83FB',
    500: '#3B45F2',
    700: '#0D1874',
    on: '#FFFFFF',
  },
  secondary: {
    100: '#EEFFD8',
    300: '#D3FF9A',
    500: '#8CD92A',
    700: '#3C7A2C',
    on: '#111119',
  },
  font: GIRO_FONT,
};

const PRESETS = {
  Giro: GIRO_BRAND.primary,
  Laranja: {
    100: '#FFE3CC',
    300: '#FF8A3D',
    500: '#F25C05',
    700: '#A63B00',
    on: '#FFFFFF',
  },
  Verde: {
    100: '#D1FAE5',
    300: '#34D399',
    500: '#059669',
    700: '#065F46',
    on: '#FFFFFF',
  },
  Roxo: {
    100: '#EDE9FE',
    300: '#A78BFA',
    500: '#7C3AED',
    700: '#4C1D95',
    on: '#FFFFFF',
  },
  Amarelo: {
    100: '#FFF6CC',
    300: '#FFD84D',
    500: '#F2C200',
    700: '#996F00',
    on: '#111119',
  },
};

/** Fundos de página dos dois temas (background.default) e candidatos a "on". */
const PAGE_BACKGROUND = { light: '#FFFFFF', dark: '#111119' };
const ON_CANDIDATES = ['#FFFFFF', '#111119'];
const MIN_CONTRAST = 4.5;

const HEX = /^#[0-9a-f]{6}$/i;
const cssVar = (scale, step) => `--color-brand-${scale}-${step}`;
const cloneBrand = (brand) => ({
  primary: { ...brand.primary },
  secondary: { ...brand.secondary },
  font: { ...GIRO_FONT, ...brand.font },
});
const allSteps = (fn) =>
  SCALES.every(([scale]) => STEPS.every(([step]) => fn(scale, step)));
const isValidFont = (font) => FONT_NAME.test(font?.family?.trim() ?? '');
const isValidBrand = (brand) =>
  Boolean(brand?.primary && brand?.secondary) &&
  allSteps((scale, step) => HEX.test(brand[scale][step] ?? '')) &&
  isValidFont(brand.font ?? GIRO_FONT);
const isDefaultFont = (font) => font.family.trim() === GIRO_FONT.family;
const fontStack = (font) => `"${font.family.trim()}", sans-serif`;
const googleFontsUrl = (font) =>
  `https://fonts.googleapis.com/css2?family=${font.family.trim().replace(/ /g, '+')}:wght@${FONT_WEIGHTS}&display=swap`;

function isDefaultBrand(brand) {
  return (
    allSteps(
      (scale, step) =>
        brand[scale][step].toUpperCase() === GIRO_BRAND[scale][step]
    ) && isDefaultFont(brand.font)
  );
}

function readBrand() {
  try {
    const stored = JSON.parse(localStorage.getItem(BRAND_KEY));
    if (stored?.primary && stored?.secondary) {
      return {
        primary: { ...GIRO_BRAND.primary, ...stored.primary },
        secondary: { ...GIRO_BRAND.secondary, ...stored.secondary },
        font: { ...GIRO_FONT, ...stored.font },
      };
    }
  } catch {
    /* sem storage ou valor inválido */
  }
  return cloneBrand(GIRO_BRAND);
}

/** Carrega a fonte do Google Fonts no playground (o produto faz isso pelo brand.css). */
function loadFont(font, onError) {
  const id = 'brand-font';
  document.getElementById(id)?.remove();
  if (isDefaultFont(font) || !font.googleFonts) return;
  const link = document.createElement('link');
  link.id = id;
  link.rel = 'stylesheet';
  link.href = googleFontsUrl(font);
  link.onerror = onError;
  document.head.appendChild(link);
}

/** Aplica no :root (o <html>) — o único lugar onde a sobrescrita funciona. */
function applyBrand(brand, onFontError) {
  const root = document.documentElement;
  const isDefault = isDefaultBrand(brand);
  SCALES.forEach(([scale]) =>
    STEPS.forEach(([step]) => {
      if (isDefault) root.style.removeProperty(cssVar(scale, step));
      else root.style.setProperty(cssVar(scale, step), brand[scale][step]);
    })
  );
  if (isDefaultFont(brand.font))
    root.style.removeProperty('--font-family-primary');
  else root.style.setProperty('--font-family-primary', fontStack(brand.font));
  loadFont(brand.font, onFontError);
  try {
    if (isDefault) localStorage.removeItem(BRAND_KEY);
    else localStorage.setItem(BRAND_KEY, JSON.stringify(brand));
  } catch {
    /* sem storage: a marca só não persiste no F5 */
  }
}

/* ---------- Cor: contraste WCAG 2.x ---------- */

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a, b) {
  const [x, y] = [luminance(a), luminance(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

const formatRatio = (ratio) => `${ratio.toFixed(2).replace('.', ',')}:1`;

/** Pares que a marca precisa sustentar (mínimo 4,5:1 — texto normal). */
function contrastChecks(scale, colors) {
  const checks = [
    ['Botão (on sobre 500)', colors.on, colors[500]],
    ['Hover (on sobre 300)', colors.on, colors[300]],
    ['Pressionado (on sobre 700)', colors.on, colors[700]],
  ];
  if (scale === 'primary') {
    checks.push(
      [
        'Texto de marca no claro (500 sobre fundo)',
        colors[500],
        PAGE_BACKGROUND.light,
      ],
      [
        'Texto de marca no escuro (300 sobre fundo)',
        colors[300],
        PAGE_BACKGROUND.dark,
      ]
    );
  }
  return checks.map(([label, fg, bg]) => ({
    label,
    fg,
    bg,
    ratio: contrast(fg, bg),
  }));
}

/** Todos os pares reprovados da marca, com o nome da escala. */
function failedChecks(brand) {
  return SCALES.flatMap(([scale, title]) =>
    contrastChecks(scale, brand[scale])
      .filter(({ ratio }) => ratio < MIN_CONTRAST)
      .map((check) => ({ ...check, scaleTitle: title }))
  );
}

/* ---------- Cor: geração da escala em OKLCH ---------- */

const toLinear = (c) =>
  c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
const toGamma = (c) =>
  c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055;

function hexToOklch(hex) {
  const [r, g, b] = [1, 3, 5].map((i) =>
    toLinear(parseInt(hex.slice(i, i + 2), 16) / 255)
  );
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return { L, C: Math.hypot(A, B), H: Math.atan2(B, A) };
}

/** OKLCH → sRGB linear; devolve null se cair fora do gamut. */
function oklchToRgb({ L, C, H }) {
  const A = C * Math.cos(H);
  const B = C * Math.sin(H);
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
  const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
  const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  const rgb = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
  return rgb.every((c) => c >= -0.0001 && c <= 1.0001) ? rgb : null;
}

/** Reduz o croma até a cor caber no sRGB. */
function oklchToHex(color) {
  let { C } = color;
  let rgb = oklchToRgb({ ...color, C });
  while (!rgb && C > 0) {
    C = Math.max(0, C - 0.005);
    rgb = oklchToRgb({ ...color, C });
  }
  return `#${rgb
    .map((c) =>
      Math.round(
        Math.min(1, Math.max(0, toGamma(Math.min(1, Math.max(0, c))))) * 255
      )
    )
    .map((n) => n.toString(16).padStart(2, '0'))
    .join('')}`.toUpperCase();
}

/** "on" com o maior contraste sobre o 500 (a cor do botão). */
function pickOn(colors) {
  return ON_CANDIDATES.reduce((best, on) =>
    contrast(on, colors[500]) > contrast(best, colors[500]) ? on : best
  );
}

/** Gera 100/300/700 e o "on" a partir do 500, mantendo matiz e croma da marca. */
function generateScale(base) {
  const { L, C, H } = hexToOklch(base);
  const colors = {
    100: oklchToHex({ L: 0.94, C: Math.min(C * 0.35, 0.06), H }),
    300: oklchToHex({ L: Math.min(L + 0.12, 0.92), C: C * 0.95, H }),
    500: base.toUpperCase(),
    700: oklchToHex({ L: Math.max(L - 0.22, 0.24), C: C * 0.85, H }),
  };
  return { ...colors, on: pickOn(colors) };
}

/* ---------- Arquivos ---------- */

function fileHeader(brand) {
  const failed = failedChecks(brand);
  const lines = [
    'Marca do produto — gerado pelo Giro Theme Playground',
    `Contrato de marca v${BRAND_CONTRACT_VERSION} · @giro-ds/tokens ${tokensPkg.version} · ${new Date().toISOString().slice(0, 10)}`,
    'Importe depois de @giro-ds/tokens/build/css/giro-tokens.css',
  ];
  if (!isDefaultFont(brand.font) && !brand.font.googleFonts) {
    lines.push(
      '',
      `Fonte "${brand.font.family.trim()}": o produto carrega os arquivos (@font-face) com os pesos 400, 500 e 700.`
    );
  }
  if (failed.length) {
    lines.push(
      '',
      `AVISO: ${failed.length} par(es) abaixo de 4,5:1 de contraste:`
    );
    failed.forEach(({ scaleTitle, label, ratio }) =>
      lines.push(`- ${scaleTitle}: ${label} — ${formatRatio(ratio)}`)
    );
  }
  return `/*\n${lines.map((line) => ` * ${line}`.trimEnd()).join('\n')}\n */\n`;
}

/** CSS que o produto importa, depois do Giro. */
function brandCss(brand) {
  const blocks = SCALES.map(([scale]) =>
    STEPS.map(
      ([step]) => `  ${cssVar(scale, step)}: ${brand[scale][step]};`
    ).join('\n')
  );
  const customFont = !isDefaultFont(brand.font);
  if (customFont)
    blocks.push(`  --font-family-primary: ${fontStack(brand.font)};`);
  const fontImport =
    customFont && brand.font.googleFonts
      ? `@import url('${googleFontsUrl(brand.font)}');\n\n`
      : '';
  return `${fileHeader(brand)}${fontImport}:root {\n${blocks.join('\n\n')}\n}\n`;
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
    2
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

/* ---------- Interface ---------- */

function ContrastPanel({ scale, colors }) {
  const valid = STEPS.every(([step]) => HEX.test(colors[step]));
  if (!valid) return null;

  return (
    <div className="contrastPanel">
      <span className="contrastTitle">Contraste (mínimo 4,5:1)</span>
      {contrastChecks(scale, colors).map(({ label, fg, bg, ratio }) => (
        <div key={label} className="contrastRow">
          <span
            className="contrastSample"
            style={{ color: fg, background: bg }}
          >
            Aa
          </span>
          <span className="contrastLabel">{label}</span>
          <span className="contrastRatio">{formatRatio(ratio)}</span>
          <Chips variant={ratio >= MIN_CONTRAST ? 'success' : 'alert'}>
            {ratio >= MIN_CONTRAST ? 'ok' : 'baixo'}
          </Chips>
        </div>
      ))}
    </div>
  );
}

function ColorRow({ scale, step, role, value, onChange }) {
  const valid = HEX.test(value);
  return (
    <div className="colorRow">
      <input
        type="color"
        className="colorSwatch"
        aria-label={`${scale} ${step}`}
        value={valid ? value.toLowerCase() : '#000000'}
        onChange={(event) => onChange(event.target.value.toUpperCase())}
      />
      <div className="colorInfo">
        <code>{cssVar(scale, step)}</code>
        <span>{role}</span>
      </div>
      <TextField
        aria-label={`Hex ${scale} ${step}`}
        value={value}
        onChange={(next) => onChange(next.trim())}
        error={!valid}
        errorMessage="Use #RRGGBB"
        maxLength={7}
      />
    </div>
  );
}

function FontFields({ font, onChange }) {
  const isListed = FONT_OPTIONS.includes(font.family);
  const [other, setOther] = useState(!isListed);

  useEffect(() => {
    if (!FONT_OPTIONS.includes(font.family)) setOther(true);
  }, [font.family]);

  const valid = isValidFont(font);
  const previewFont = valid ? fontStack(font) : undefined;

  const [notFound, setNotFound] = useState(false);

  // Prévia: carrega a família escolhida sem aplicar na página
  // (com atraso, para não pedir uma fonte a cada letra digitada).
  useEffect(() => {
    setNotFound(false);
    if (!valid || isDefaultFont(font) || !font.googleFonts) return undefined;
    let link;
    const timer = setTimeout(() => {
      link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = googleFontsUrl(font);
      link.onerror = () => setNotFound(true);
      document.head.appendChild(link);
    }, 600);
    return () => {
      clearTimeout(timer);
      link?.remove();
    };
  }, [font, valid]);

  return (
    <fieldset className="colorGroup">
      <legend>Tipografia</legend>
      <div className="fontRow">
        <Select
          variant="text"
          label="Família tipográfica"
          items={[
            ...FONT_OPTIONS.map((name) => ({ text: name, value: name })),
            {
              text: 'Outra (Google Fonts ou fonte própria)',
              value: FONT_OTHER,
            },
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
            value={font.family}
            onChange={(value) => onChange({ ...font, family: value })}
            error={!valid}
            errorMessage="Use letras, números, espaços ou hífen"
          />
        )}
      </div>
      {!isDefaultFont(font) && (
        <Checkbox
          label="Carregar do Google Fonts (desmarque se o produto hospeda a fonte)"
          checked={font.googleFonts}
          onCheckedChange={(checked) =>
            onChange({ ...font, googleFonts: checked })
          }
        />
      )}
      {notFound && (
        <Callout
          variant="alert"
          text={`"${font.family.trim()}" não foi encontrada no Google Fonts com os pesos 400, 500 e 700. Confira o nome ou desmarque o Google Fonts se o produto hospeda a fonte.`}
        />
      )}
      <div className="fontPreview" style={{ fontFamily: previewFont }}>
        <span style={{ fontWeight: 700 }}>Reprocessar movimentos</span>
        <span style={{ fontWeight: 500 }}>Loja Centro · 18/11/2026 12:59</span>
        <span style={{ fontWeight: 400 }}>
          Aa Bb Cc Çç Ãã 0123456789 — o rato roeu a roupa do rei de Roma.
        </span>
      </div>
      <p className="modalHint">
        Variável: <code>--font-family-primary</code>. Pesos usados pelo Giro:
        400, 500 e 700.
      </p>
    </fieldset>
  );
}

function BrandModal({ isOpen, applied, onClose, onApply }) {
  const { showToast } = useToast();
  const fileInputRef = useRef(null);
  const [draft, setDraft] = useState(() => cloneBrand(applied));

  useEffect(() => {
    if (isOpen) setDraft(cloneBrand(applied));
  }, [isOpen, applied]);

  const setColor = (scale, step, value) =>
    setDraft((current) => ({
      ...current,
      [scale]: { ...current[scale], [step]: value },
    }));

  const allValid = isValidBrand(draft);
  const failed = allValid ? failedChecks(draft) : [];

  const generate = (scale) => {
    if (!HEX.test(draft[scale][500])) return;
    setDraft((current) => ({
      ...current,
      [scale]: generateScale(current[scale][500]),
    }));
  };

  const copyCss = async () => {
    try {
      await navigator.clipboard.writeText(brandCss(draft));
      showToast({ title: 'CSS da marca copiado.', iconType: 'Success' });
    } catch {
      showToast({
        title: 'Não foi possível copiar. Use o bloco "Ver CSS".',
        iconType: 'Alert',
      });
    }
  };

  const importJson = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      const brand = data?.brand ?? data;
      if (!isValidBrand(brand)) throw new Error('formato');
      setDraft(cloneBrand(brand));
      const note =
        data?.contract && data.contract !== BRAND_CONTRACT_VERSION
          ? ` Arquivo do contrato v${data.contract}; revise antes de baixar.`
          : '';
      showToast({
        title: `Marca importada de ${file.name}.${note}`,
        iconType: note ? 'Alert' : 'Success',
      });
    } catch {
      showToast({
        title: 'Arquivo inválido: use um brand.json baixado do playground.',
        iconType: 'Alert',
      });
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Marca do produto"
      customWidth="720px"
      customHeight="min(85vh, 880px)"
      footer={
        <div className="modalFooter">
          <Button
            variant="text"
            onClick={() => setDraft(cloneBrand(GIRO_BRAND))}
          >
            Restaurar padrão
          </Button>
          <div className="modalFooterActions">
            <Button variant="outlined" onClick={onClose}>
              Cancelar
            </Button>
            <Button disabled={!allValid} onClick={() => onApply(draft)}>
              Aplicar
            </Button>
          </div>
        </div>
      }
    >
      <div className="stack">
        <p className="modalHint">
          Configure a marca, confira nos dois temas e baixe o arquivo. O produto
          só importa o <code>brand.css</code> depois do Giro.
        </p>

        <div className="presetRow">
          <span>Predefinições da primária:</span>
          {Object.entries(PRESETS).map(([name, scale]) => (
            <Button
              key={name}
              size="sm"
              variant="outlined"
              onClick={() =>
                setDraft((current) => ({ ...current, primary: { ...scale } }))
              }
            >
              {name}
            </Button>
          ))}
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            hidden
            onChange={importJson}
          />
          <Button
            size="sm"
            variant="text"
            icon={<ArrowUpload16Regular />}
            onClick={() => fileInputRef.current?.click()}
          >
            Importar brand.json
          </Button>
        </div>

        {SCALES.map(([scale, title]) => (
          <fieldset key={scale} className="colorGroup">
            <legend>{title}</legend>
            <div className="colorGroupActions">
              <span>Informe o 500 e gere o resto da escala:</span>
              <Button
                size="sm"
                variant="outlined"
                icon={<Sparkle16Regular />}
                disabled={!HEX.test(draft[scale][500])}
                onClick={() => generate(scale)}
              >
                Gerar a partir do 500
              </Button>
            </div>
            {STEPS.map(([step, role]) => (
              <ColorRow
                key={step}
                scale={scale}
                step={step}
                role={role}
                value={draft[scale][step]}
                onChange={(value) => setColor(scale, step, value)}
              />
            ))}
            <ContrastPanel scale={scale} colors={draft[scale]} />
          </fieldset>
        ))}

        <FontFields
          font={draft.font}
          onChange={(font) => setDraft((current) => ({ ...current, font }))}
        />

        <fieldset className="colorGroup">
          <legend>Exportar</legend>
          {failed.length > 0 && (
            <Callout
              variant="alert"
              title={`${failed.length} par(es) abaixo de 4,5:1`}
              text="Você pode baixar mesmo assim; o aviso vai como comentário no topo do arquivo."
            />
          )}
          <div className="exportActions">
            <Button
              icon={<ArrowDownload16Regular />}
              disabled={!allValid}
              onClick={() =>
                downloadFile('brand.css', brandCss(draft), 'text/css')
              }
            >
              Baixar brand.css
            </Button>
            <Button
              variant="outlined"
              icon={<ArrowDownload16Regular />}
              disabled={!allValid}
              onClick={() =>
                downloadFile('brand.json', brandJson(draft), 'application/json')
              }
            >
              Baixar brand.json
            </Button>
            <Button
              variant="text"
              icon={<Copy16Regular />}
              disabled={!allValid}
              onClick={copyCss}
            >
              Copiar CSS
            </Button>
          </div>
          <p className="modalHint">
            <code>brand.css</code> vai para o produto. <code>brand.json</code>{' '}
            guarda a configuração para reabrir aqui e ajustar depois.
          </p>
          {allValid && (
            <details className="cssPreview">
              <summary>Ver CSS</summary>
              <pre>{brandCss(draft)}</pre>
            </details>
          )}
        </fieldset>
      </div>
    </Modal>
  );
}

/* ------------------------------------------------------------------ */
/* Dados de exemplo                                                    */
/* ------------------------------------------------------------------ */

const selectItems = [
  { text: 'Loja Centro', value: 'centro' },
  { text: 'Loja Norte', value: 'norte' },
  { text: 'Loja Sul', value: 'sul' },
];

const selectIconItems = [
  { text: 'Favoritos', value: 'fav', icon: <Star16Regular /> },
  { text: 'Editar', value: 'edit', icon: <Edit16Regular /> },
  { text: 'Excluir', value: 'del', icon: <Delete16Regular /> },
];

const filterItems = [
  { id: 'ativo', text: 'Ativo' },
  { id: 'pendente', text: 'Pendente', subText: 'Aguardando retorno' },
  { id: 'cancelado', text: 'Cancelado' },
  { id: 'bloqueado', text: 'Bloqueado', disabled: true },
];

const menuItems = [
  { id: '1', text: 'Ver detalhes', value: '1' },
  { id: '2', text: 'Editar', subText: 'Altera os dados', value: '2' },
  { id: '3', text: 'Desativado', value: '3', disabled: true },
];

const menuIconItems = [
  { id: '1', text: 'Exportar', icon: <ArrowDownload16Regular />, value: '1' },
  { id: '2', text: 'Editar', icon: <Edit16Regular />, value: '2' },
  { id: '3', text: 'Excluir', icon: <Delete16Regular />, value: '3' },
];

const radioItems = [
  { value: 'a', label: 'Opção A' },
  { value: 'b', label: 'Opção B' },
  { value: 'c', label: 'Desabilitada', disabled: true },
];

const statusVariant = {
  'Sem retorno': 'neutral',
  Processado: 'success',
  Cancelado: 'alert',
  'Em andamento': 'brand',
};

const tableData = [
  {
    id: 1,
    criacao: '18/11/2026 12:59',
    loja: 'Loja Centro',
    tipo: 'Movimento',
    situacao: 'Sem retorno',
  },
  {
    id: 2,
    criacao: '18/11/2026 12:55',
    loja: 'Loja Norte',
    tipo: 'Vendas',
    situacao: 'Processado',
  },
  {
    id: 3,
    criacao: '17/11/2026 15:06',
    loja: 'Loja Sul',
    tipo: 'Movimento',
    situacao: 'Cancelado',
  },
  {
    id: 4,
    criacao: '16/11/2026 12:09',
    loja: 'Loja Centro',
    tipo: 'Estoque',
    situacao: 'Em andamento',
  },
];

const col = createTableColumnHelper();
const tableColumns = [
  col.accessor('criacao', {
    header: 'Criação',
    cell: (info) => info.getValue(),
  }),
  col.accessor('loja', { header: 'Loja', cell: (info) => info.getValue() }),
  col.accessor('tipo', {
    header: 'Tipo de movimento',
    cell: (info) => info.getValue(),
  }),
  col.accessor('situacao', {
    header: 'Situação',
    cell: (info) => (
      <Chips variant={statusVariant[info.getValue()]}>{info.getValue()}</Chips>
    ),
  }),
];

/* ------------------------------------------------------------------ */
/* Componentes com estado                                              */
/* ------------------------------------------------------------------ */

function ToastButtons() {
  const { showToast } = useToast();
  return (
    <>
      <Button
        variant="outlined"
        onClick={() =>
          showToast({
            title: 'Mensagem informativa.',
            iconType: 'Info',
            automaticClose: false,
          })
        }
      >
        Info
      </Button>
      <Button
        variant="outlined"
        onClick={() =>
          showToast({
            title: 'Arquivo exportado com sucesso.',
            iconType: 'Success',
            automaticClose: false,
          })
        }
      >
        Sucesso
      </Button>
      <Button
        variant="outlined"
        onClick={() =>
          showToast({
            title: 'Não foi possível salvar.',
            iconType: 'Alert',
            automaticClose: false,
          })
        }
      >
        Alerta
      </Button>
    </>
  );
}

function Overlays() {
  const [dialog, setDialog] = useState(false);
  const [modal, setModal] = useState(false);
  const [drawer, setDrawer] = useState(false);

  return (
    <>
      <Section name="Dialog">
        <Variant name="Padrão">
          <Button onClick={() => setDialog(true)}>Abrir dialog</Button>
          <Dialog
            show={dialog}
            title="Cancelar reprocessamento?"
            bodyContent="Essa ação não pode ser desfeita."
            textPrimaryAction="Cancelar reprocessamento"
            textSecondaryAction="Voltar"
            onPrimaryAction={() => setDialog(false)}
            onSecondaryAction={() => setDialog(false)}
          />
        </Variant>
      </Section>

      <Section name="Modal">
        <Variant name="Com rodapé">
          <Button onClick={() => setModal(true)}>Abrir modal</Button>
          <Modal
            isOpen={modal}
            onClose={() => setModal(false)}
            title="Importar CSV"
            footer={
              <>
                <Button variant="outlined" onClick={() => setModal(false)}>
                  Cancelar
                </Button>
                <Button onClick={() => setModal(false)}>Importar</Button>
              </>
            }
          >
            <div className="stack">
              <TextField label="Nome do arquivo" placeholder="movimentos.csv" />
              <FileUpload
                description="Arraste o arquivo ou clique para selecionar"
                accept=".csv"
              />
            </div>
          </Modal>
        </Variant>
      </Section>

      <Section name="Drawer">
        <Variant name="Com rodapé">
          <Button onClick={() => setDrawer(true)}>Abrir drawer</Button>
          <Drawer
            isOpen={drawer}
            onClose={() => setDrawer(false)}
            title="Detalhes do reprocessamento"
            footer={<Button onClick={() => setDrawer(false)}>Fechar</Button>}
          >
            <div className="stack">
              <TextField label="Loja" value="Loja Centro" readOnly />
              <Select
                variant="text"
                label="Situação"
                items={selectItems}
                placeholder="Selecione"
              />
              <Callout
                variant="brand"
                text="Os documentos serão reprocessados em segundo plano."
              />
            </div>
          </Drawer>
        </Variant>
      </Section>
    </>
  );
}

function Table() {
  const [search, setSearch] = useState('');
  const data = useMemo(
    () =>
      tableData.filter((row) =>
        row.loja.toLowerCase().includes(search.toLowerCase())
      ),
    [search]
  );

  return (
    <Section name="TableV2">
      <Variant name="Com busca, filtros, seleção e paginação" column>
        <TableV2
          columns={tableColumns}
          data={data}
          enableSorting
          rowSelection={{}}
          header={{
            searchPlaceholder: 'Buscar reprocessamentos',
            onSearchChange: setSearch,
            filterItems: [
              {
                id: 'situacao',
                buttonText: 'Situação',
                type: 'multiple',
                items: filterItems,
              },
              {
                id: 'data',
                buttonText: 'Data de criação',
                type: 'calendar',
                locale: 'pt-br',
              },
            ],
          }}
          footer={{
            totalItems: data.length,
            defaultPageSize: 10,
            pageSizeOptions: [10, 25],
          }}
        />
      </Variant>
      <Variant name="Carregando" column>
        <TableV2 columns={tableColumns} data={[]} loading />
      </Variant>
      <Variant name="Vazia" column>
        <TableV2
          columns={tableColumns}
          data={[]}
          emptyTitle="Nenhum reprocessamento"
          emptyText="Crie um novo reprocessamento para começar."
        />
      </Variant>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

const SECTIONS = [
  'Avatar',
  'Badge',
  'Button',
  'Calendar',
  'Callout',
  'Card',
  'Checkbox',
  'Chips',
  'Container',
  'DatePicker',
  'Dialog',
  'Drawer',
  'FileUpload',
  'Filter',
  'ListItem',
  'Menu',
  'Modal',
  'Popover',
  'Quantity',
  'Radio',
  'Search',
  'Select',
  'Switch',
  'TableV2',
  'TextArea',
  'TextField',
  'Toast',
  'ToggleButton',
  'Tooltip',
  'VerificationCode',
  'VirtualKeyboard',
];

export default function App() {
  const [theme, setTheme] = useState(readTheme);
  const [brand, setBrand] = useState(readBrand);
  const [brandOpen, setBrandOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [quantity, setQuantity] = useState(2);

  useEffect(() => {
    applyBrand(brand);
  }, [brand]);

  useEffect(() => {
    // Mesmo gatilho do Evolution: cresce depois de 40px de rolagem.
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const [range, setRange] = useState({
    from: new Date(2026, 10, 10),
    to: new Date(2026, 10, 14),
  });
  const [single, setSingle] = useState(new Date(2026, 10, 18));

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.setAttribute('data-theme', 'dark');
    else root.removeAttribute('data-theme');
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* sem storage: o tema só não persiste no F5 */
    }
  }, [theme]);

  return (
    <ToastProvider maxToasts={5}>
      {/* Casca isolada: os portais (Modal, Toast, Tooltip…) ficam acima dela, inclusive do header. */}
      <div className="page">
        <BrandModal
          isOpen={brandOpen}
          applied={brand}
          onClose={() => setBrandOpen(false)}
          onApply={(next) => {
            setBrand(cloneBrand(next));
            setBrandOpen(false);
          }}
        />

        <div className="layout">
          <nav className="index" aria-label="Componentes">
            {SECTIONS.map((name) => (
              <a key={name} href={`#${name}`}>
                {name}
              </a>
            ))}
          </nav>
          <div className="column">
            <div className="topBarWrap">
              <header className={scrolled ? 'topBar isScrolled' : 'topBar'}>
                <div>
                  <strong>Giro · Theme Playground</strong>
                  <span className="topBarHint">
                    Todos os componentes e variantes para testar os temas
                  </span>
                </div>
                <div className="topBarActions">
                  {!isDefaultBrand(brand) && (
                    <Chips variant="brand">Marca personalizada</Chips>
                  )}
                  <Button
                    variant="outlined"
                    size="sm"
                    onClick={() => setBrandOpen(true)}
                  >
                    <span className="brandDots" aria-hidden="true">
                      <i style={{ background: brand.primary[500] }} />
                      <i style={{ background: brand.secondary[500] }} />
                    </span>
                    Marca
                  </Button>
                  <div className="themeSwitch" role="group" aria-label="Tema">
                    <button
                      type="button"
                      className={theme === 'light' ? 'isActive' : ''}
                      onClick={() => setTheme('light')}
                    >
                      Claro
                    </button>
                    <button
                      type="button"
                      className={theme === 'dark' ? 'isActive' : ''}
                      onClick={() => setTheme('dark')}
                    >
                      Escuro
                    </button>
                  </div>
                </div>
              </header>
            </div>

            <main className="content">
              <Section name="Avatar">
                <Variant name="Ícone">
                  <Avatar size="sm" icon={<Person20Regular />} />
                  <Avatar size="lg" icon={<Person20Regular />} />
                </Variant>
                <Variant name="Texto">
                  <Avatar size="sm" text="FJ" />
                  <Avatar size="lg" text="FJ" />
                </Variant>
              </Section>

              <Section name="Badge">
                <Variant name="Sobreposto">
                  <Badge badgeValue={3}>
                    <Button
                      variant="outlined"
                      iconOnly
                      icon={<Alert20Regular />}
                      aria-label="Notificações"
                    />
                  </Badge>
                  <Badge badgeValue={120}>
                    <Button
                      variant="outlined"
                      iconOnly
                      icon={<Alert20Regular />}
                      aria-label="Notificações"
                    />
                  </Badge>
                  <Badge badgeValue={null}>
                    <Button
                      variant="outlined"
                      iconOnly
                      icon={<Alert20Regular />}
                      aria-label="Notificações"
                    />
                  </Badge>
                </Variant>
                <Variant name="Inline">
                  <Badge badgeValue={3} />
                  <Badge badgeValue="+5" />
                  <Badge badgeValue={null} />
                  <Badge badgeValue={3} filterVariant />
                </Variant>
              </Section>

              <Section name="Button">
                {['filled', 'outlined', 'text'].map((variant) => (
                  <Variant key={variant} name={variant}>
                    <Button variant={variant} size="lg">
                      Grande
                    </Button>
                    <Button variant={variant} size="sm">
                      Pequeno
                    </Button>
                    <Button variant={variant} icon={<Add16Regular />}>
                      Com ícone
                    </Button>
                    <Button
                      variant={variant}
                      icon={<Add16Regular />}
                      iconPosition="right"
                    >
                      Ícone à direita
                    </Button>
                    <Button
                      variant={variant}
                      iconOnly
                      icon={<Add16Regular />}
                      aria-label="Adicionar"
                    />
                    <Button variant={variant} loading>
                      Carregando
                    </Button>
                    <Button variant={variant} disabled>
                      Desabilitado
                    </Button>
                  </Variant>
                ))}
                <Variant name="Com tooltip">
                  <Button
                    tooltipText="Cria um novo reprocessamento"
                    icon={<Add16Regular />}
                  >
                    Novo reprocessamento
                  </Button>
                </Variant>
              </Section>

              <Section name="Calendar">
                <Variant name="single">
                  <Calendar
                    mode="single"
                    selected={single}
                    onDaySelect={setSingle}
                    defaultMonth={new Date(2026, 10, 1)}
                    locale="pt-br"
                  />
                </Variant>
                <Variant name="range">
                  <Calendar
                    mode="range"
                    selectedRange={range}
                    onRangeSelect={setRange}
                    defaultMonth={new Date(2026, 10, 1)}
                    locale="pt-br"
                  />
                </Variant>
              </Section>

              <Section name="Callout">
                {['neutral', 'brand', 'success', 'alert'].map((variant) => (
                  <Variant key={variant} name={variant} column>
                    <Callout
                      variant={variant}
                      title="Título do aviso"
                      text="Texto de apoio do callout."
                      icon={<Info16Regular />}
                    />
                    <Callout
                      variant={variant}
                      text="Sem título, com botão de fechar."
                      dismiss
                      onDismiss={() => {}}
                    />
                  </Variant>
                ))}
              </Section>

              <Section name="Card">
                <Variant name="Padrão">
                  <Card>
                    <div className="cardBody">Card padrão</div>
                  </Card>
                </Variant>
                <Variant name="Hoverable">
                  <Card hoverable>
                    <div className="cardBody">Passe o mouse</div>
                  </Card>
                </Variant>
                <Variant name="Raios">
                  {[4, 8, 16, 24].map((radius) => (
                    <Card key={radius} borderRadius={radius}>
                      <div className="cardBody">raio {radius}</div>
                    </Card>
                  ))}
                </Variant>
              </Section>

              <Section name="Checkbox">
                <Variant name="Estados">
                  <Checkbox label="Desmarcado" />
                  <Checkbox label="Marcado" defaultChecked />
                  <Checkbox label="Indeterminado" indeterminate />
                  <Checkbox label="Desabilitado" disabled />
                  <Checkbox
                    label="Marcado desabilitado"
                    defaultChecked
                    disabled
                  />
                </Variant>
              </Section>

              <Section name="Chips">
                {['neutral', 'brand', 'success', 'alert'].map((variant) => (
                  <Variant key={variant} name={variant}>
                    <Chips variant={variant}>Sem retorno</Chips>
                    <Chips variant={variant} leftIcon={<Star16Regular />}>
                      Com ícone
                    </Chips>
                    <Chips variant={variant} disabled>
                      Desabilitado
                    </Chips>
                  </Variant>
                ))}
              </Section>

              <Section name="Container">
                <Variant name="Padrão" column>
                  <Container>
                    <div className="containerDemo">
                      Conteúdo dentro do Container (padding lateral responsivo)
                    </div>
                  </Container>
                </Variant>
              </Section>

              <Section name="DatePicker">
                <Variant name="Estados">
                  <DatePicker label="Data inicial" required locale="pt-br" />
                  <DatePicker
                    label="Com ajuda"
                    helperText="Formato DD/MM/AAAA"
                    locale="pt-br"
                  />
                  <DatePicker
                    label="Com erro"
                    error="Data inválida"
                    locale="pt-br"
                  />
                  <DatePicker label="Desabilitado" disabled locale="pt-br" />
                </Variant>
              </Section>

              <Overlays />

              <Section name="FileUpload">
                <Variant name="Padrão" column>
                  <FileUpload
                    description="Arraste o arquivo ou clique para selecionar"
                    helperText="CSV até 5 MB"
                    accept=".csv"
                  />
                </Variant>
                <Variant name="Erro" column>
                  <FileUpload
                    description="Arraste o arquivo ou clique para selecionar"
                    error
                    errorMessage="Arquivo inválido"
                  />
                </Variant>
                <Variant name="Desabilitado" column>
                  <FileUpload
                    description="Arraste o arquivo ou clique para selecionar"
                    disabled
                  />
                </Variant>
              </Section>

              <Section name="Filter">
                <Variant name="single / multiple / calendar">
                  <Filter
                    type="single"
                    items={filterItems}
                    buttonText="Situação"
                    variant="outlined"
                  />
                  <Filter
                    type="multiple"
                    items={filterItems}
                    buttonText="Situações"
                    variant="outlined"
                    enableSearch
                  />
                  <Filter
                    type="calendar"
                    buttonText="Data de criação"
                    variant="outlined"
                    locale="pt-br"
                  />
                </Variant>
                <Variant name="Variantes de botão">
                  <Filter
                    type="multiple"
                    items={filterItems}
                    buttonText="filled"
                    variant="filled"
                  />
                  <Filter
                    type="multiple"
                    items={filterItems}
                    buttonText="text"
                    variant="text"
                  />
                  <Filter
                    type="multiple"
                    items={filterItems}
                    buttonText="Desabilitado"
                    disabled
                  />
                </Variant>
                <Variant name="combined (drawer)">
                  <Filter
                    mode="combined"
                    title="Filtros"
                    buttonText="Filtros"
                    icon={<Filter16Regular />}
                    appliedFilterCount={2}
                  >
                    <div className="stack">
                      <Checkbox label="Somente ativos" defaultChecked />
                      <Select
                        variant="text"
                        label="Loja"
                        items={selectItems}
                        placeholder="Selecione"
                      />
                    </div>
                  </Filter>
                </Variant>
              </Section>

              <Section name="ListItem">
                <Variant name="text / checkbox / icon">
                  <ul className="list">
                    <ListItem variant="text" text="Texto" subText="Subtexto" />
                    <ListItem variant="text" text="Selecionado" selected />
                    <ListItem variant="text" text="Desabilitado" disabled />
                  </ul>
                  <ul className="list">
                    <ListItem variant="checkbox" text="Marcado" checked />
                    <ListItem variant="checkbox" text="Desmarcado" />
                    <ListItem variant="checkbox" text="Desabilitado" disabled />
                  </ul>
                  <ul className="list">
                    <ListItem
                      variant="icon"
                      icon={<UsbPlug20Regular />}
                      text="Com ícone"
                      subText="Subtexto"
                    />
                    <ListItem
                      variant="icon"
                      icon={<UsbPlug20Regular />}
                      text="Expansível"
                      defaultExpanded
                    >
                      <ListItem variant="text" text="Filho A" />
                      <ListItem variant="text" text="Filho B" />
                    </ListItem>
                  </ul>
                </Variant>
              </Section>

              <Section name="Menu">
                <Variant name="text / icon / com busca">
                  <Menu items={menuItems}>
                    <Button
                      variant="text"
                      iconOnly
                      icon={<MoreHorizontal16Regular />}
                      aria-label="Ações"
                    />
                  </Menu>
                  <Menu items={menuIconItems} type="icon">
                    <Button
                      variant="outlined"
                      icon={<MoreHorizontal16Regular />}
                    >
                      Com ícones
                    </Button>
                  </Menu>
                  <Menu items={menuItems} search>
                    <Button variant="outlined">Com busca</Button>
                  </Menu>
                </Variant>
              </Section>

              <Section name="Popover">
                <Variant name="Com e sem seta">
                  <Popover
                    trigger={
                      <Button variant="outlined" icon={<Info16Regular />}>
                        Com seta
                      </Button>
                    }
                    content={
                      <div className="popoverBody">Conteúdo do popover.</div>
                    }
                    showArrow
                  />
                  <Popover
                    trigger={<Button variant="outlined">Sem seta</Button>}
                    content={
                      <div className="popoverBody">Conteúdo do popover.</div>
                    }
                  />
                </Variant>
              </Section>

              <Section name="Quantity">
                <Variant name="Tamanhos">
                  <Quantity size="sm" value={quantity} onChange={setQuantity} />
                  <Quantity size="lg" value={quantity} onChange={setQuantity} />
                </Variant>
                <Variant name="Decimal / Desabilitado">
                  <Quantity decimal decimalPlaces={2} value={1.5} />
                  <Quantity disabled value={1} />
                </Variant>
              </Section>

              <Section name="Radio">
                <Variant name="Vertical">
                  <Radio items={radioItems} defaultValue="a" />
                </Variant>
                <Variant name="Horizontal / Grupo desabilitado">
                  <Radio
                    items={radioItems}
                    defaultValue="b"
                    orientation="horizontal"
                  />
                  <Radio items={radioItems} defaultValue="a" disabled />
                </Variant>
              </Section>

              <Section name="Search">
                <Variant name="Estados">
                  <Search placeholder="Buscar reprocessamentos" />
                  <Search placeholder="Desabilitado" disabled />
                </Variant>
              </Section>

              <Section name="Select">
                <Variant name="text / icon / checkbox">
                  <Select
                    variant="text"
                    label="Loja"
                    items={selectItems}
                    placeholder="Selecionar loja"
                    required
                  />
                  <Select
                    variant="icon"
                    label="Ação"
                    items={selectIconItems}
                    placeholder="Selecionar ação"
                  />
                  <Select
                    variant="checkbox"
                    multiple
                    search
                    label="Lojas"
                    items={selectItems}
                    placeholder="Selecionar lojas"
                  />
                </Variant>
                <Variant name="Ajuda / Erro / Desabilitado">
                  <Select
                    variant="text"
                    label="Com ajuda"
                    helperText="Texto de ajuda"
                    items={selectItems}
                    placeholder="Selecione"
                  />
                  <Select
                    variant="text"
                    label="Com erro"
                    error
                    errorMessage="Campo obrigatório"
                    items={selectItems}
                    placeholder="Selecione"
                  />
                  <Select
                    variant="text"
                    label="Desabilitado"
                    disabled
                    items={selectItems}
                    placeholder="Selecione"
                  />
                </Variant>
              </Section>

              <Section name="Switch">
                <Variant name="Estados">
                  <Switch />
                  <Switch defaultChecked />
                  <Switch disabled />
                  <Switch defaultChecked disabled />
                </Variant>
              </Section>

              <Table />

              <Section name="TextArea">
                <Variant name="Estados">
                  <TextArea
                    label="Observação"
                    placeholder="Digite aqui"
                    helperText="Texto de ajuda"
                    charCount
                    maxLength={200}
                  />
                  <TextArea
                    label="Com erro"
                    error
                    errorMessage="Campo obrigatório"
                  />
                  <TextArea
                    label="Desabilitado"
                    disabled
                    value="Somente leitura"
                  />
                </Variant>
              </Section>

              <Section name="TextField">
                <Variant name="Estados">
                  <TextField label="PDV" placeholder="Ex.: 1" required />
                  <TextField
                    label="Com ajuda"
                    placeholder="Documentos"
                    helperText="Separe por vírgula"
                  />
                  <TextField
                    label="Com erro"
                    value="abc"
                    error
                    errorMessage="Valor inválido"
                  />
                  <TextField label="Desabilitado" value="Bloqueado" disabled />
                </Variant>
                <Variant name="Com ícone / Senha / Tooltip">
                  <TextField
                    label="Com ícone"
                    placeholder="Buscar"
                    icon={<Star16Regular />}
                  />
                  <TextField label="Senha" type="password" value="segredo" />
                  <TextField
                    label="Com tooltip"
                    tooltipText="Explicação do campo"
                    placeholder="Passe o mouse no ícone"
                  />
                </Variant>
              </Section>

              <Section name="Toast">
                <Variant name="Info / Sucesso / Alerta">
                  <ToastButtons />
                </Variant>
              </Section>

              <Section name="ToggleButton">
                <Variant name="simple">
                  <ToggleButton mode="simple" label="Desmarcado" />
                  <ToggleButton mode="simple" label="Marcado" defaultPressed />
                  <ToggleButton
                    mode="simple"
                    label="Com ícone"
                    icon={<Star16Regular />}
                  />
                  <ToggleButton mode="simple" label="Desabilitado" disabled />
                </Variant>
                <Variant name="combined">
                  <ToggleButton
                    mode="combined"
                    defaultValue="lista"
                    items={[
                      {
                        value: 'lista',
                        label: 'Lista',
                        icon: <TextBulletListLtr16Regular />,
                      },
                      {
                        value: 'grade',
                        label: 'Grade',
                        icon: <Grid16Regular />,
                      },
                      { value: 'off', label: 'Desabilitado', disabled: true },
                    ]}
                  />
                  <ToggleButton
                    mode="combined"
                    selectionType="multiple"
                    defaultValue={['a']}
                    items={[
                      { value: 'a', label: 'A' },
                      { value: 'b', label: 'B' },
                      { value: 'c', label: 'C' },
                    ]}
                  />
                </Variant>
              </Section>

              <Section name="Tooltip">
                <Variant name="Lados">
                  {['top', 'right', 'bottom', 'left'].map((side) => (
                    <Tooltip key={side} text={`Tooltip ${side}`} side={side}>
                      <Button variant="outlined">{side}</Button>
                    </Tooltip>
                  ))}
                </Variant>
              </Section>

              <Section name="VerificationCode">
                <Variant name="Padrão / Erro / Desabilitado" column>
                  <VerificationCode length={6} defaultValue="123" />
                  <VerificationCode
                    length={6}
                    defaultValue="123456"
                    hasError
                    errorMessage="Código inválido"
                  />
                  <VerificationCode length={6} disabled />
                </Variant>
              </Section>

              <Section name="VirtualKeyboard">
                <Variant name="fixed · default" column>
                  <VirtualKeyboard
                    variant="fixed"
                    type="default"
                    placeholder="Digite"
                  />
                </Variant>
                <Variant name="fixed · numeric" column>
                  <VirtualKeyboard
                    variant="fixed"
                    type="numeric"
                    placeholder="Quantidade"
                  />
                </Variant>
              </Section>
            </main>
          </div>
        </div>
      </div>

      <ToastContainer />
    </ToastProvider>
  );
}
