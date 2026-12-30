// Gera os ícones Fluent do Compose: os que os componentes do Giro desenham por dentro (GiroIcons) e
// os dos exemplos do showcase (ShowcaseIcons). O desenho vem do @fluentui/react-icons do pacote React,
// para os dois mostrarem o mesmo ícone. Precisa de outro? Ponha o nome na lista e rode:
//   pnpm --filter giro_compose generate-icons
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SETS = [
  {
    object: 'GiroIcons',
    doc: 'Os ícones que os componentes do Giro desenham por dentro. O app usa os ícones dele.',
    package: 'com.zanthus.giro.icons',
    file: 'src/commonMain/kotlin/com/zanthus/giro/icons/GiroIcons.kt',
    icons: [
      'Add16Regular',
      'ArrowLeft24Regular',
      'ArrowSort16Regular',
      'ArrowSortDown16Regular',
      'ArrowSortUp16Regular',
      'Calendar16Regular',
      'Checkmark12Filled',
      'Checkmark16Regular',
      'CheckmarkCircle20Filled',
      'ChevronDown16Regular',
      'ChevronLeft16Regular',
      'ChevronRight16Regular',
      'ChevronUp16Regular',
      'Dismiss16Filled',
      'Dismiss16Regular',
      'Dismiss24Regular',
      'DismissCircle16Regular',
      'Document24Regular',
      'DocumentAdd24Regular',
      'Filter16Regular',
      'Info20Filled',
      'Navigation24Regular',
      'Search16Regular',
      'SpinnerIos16Regular',
      'Subtract12Filled',
      'Subtract16Regular',
      'Warning20Filled',
      'Warning24Regular',
    ],
  },
  {
    object: 'ShowcaseIcons',
    doc: 'Os ícones dos exemplos e da moldura do showcase.',
    package: 'com.zanthus.giro.showcase',
    file: '../../apps/showcase-compose/src/commonMain/kotlin/com/zanthus/giro/showcase/ShowcaseIcons.kt',
    icons: [
      'Add20Regular',
      'ArrowRight20Regular',
      'Calendar20Regular',
      'Clock20Regular',
      'CheckmarkCircle24Regular',
      'Color24Filled',
      'Color24Regular',
      'Delete20Regular',
      'Folder20Regular',
      'Grid16Regular',
      'Home24Filled',
      'Home24Regular',
      'Info24Regular',
      'List16Regular',
      'Mail20Regular',
      'MoreVertical24Regular',
      'Person20Regular',
      'Person24Filled',
      'Person24Regular',
      'PuzzlePiece24Filled',
      'PuzzlePiece24Regular',
      'Search24Regular',
      'Settings24Filled',
      'Settings24Regular',
      'Tag16Regular',
      'Warning24Regular',
      'WeatherMoon20Regular',
      'WeatherSunny20Regular',
    ],
  },
];

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(join(root, '../react/package.json'));
const svg = join(dirname(require.resolve('@fluentui/react-icons')), '../lib/atoms/svg');

const read = (name) => {
  const [, base, size] = name.match(/^(.+?)(\d+)(Regular|Filled)$/);
  const file = `${base.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()}.js`;
  const source = readFileSync(join(svg, file), 'utf8');
  const paths = source.match(new RegExp(`'${name}', "\\d+", \\[([^\\]]+)\\]`))?.[1];
  if (!paths) throw new Error(`${name} não está em ${file}.`);
  return { name, size, paths: JSON.parse(`[${paths}]`) };
};

const kotlin = (set) => `// Gerado por packages/compose/scripts/generate-icons.mjs, do @fluentui/react-icons (licença MIT).
// Não edite: mude a lista no script e rode \`pnpm --filter giro_compose generate-icons\`.

package ${set.package}

import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.graphics.vector.addPathNodes
import androidx.compose.ui.unit.dp

/** ${set.doc} */
internal object ${set.object} {
${set.icons
  .map(read)
  .map(
    ({ name, size, paths }) => `    val ${name}: ImageVector by lazy {
        icon("${name}", ${size}, ${paths.map((d) => `"${d}"`).join(', ')})
    }`,
  )
  .join('\n\n')}
}

private fun icon(name: String, size: Int, vararg paths: String): ImageVector =
    ImageVector.Builder(name, size.dp, size.dp, size.toFloat(), size.toFloat()).apply {
        paths.forEach { addPath(addPathNodes(it), fill = SolidColor(Color.Black)) }
    }.build()
`;
for (const set of SETS) {
  writeFileSync(join(root, set.file), kotlin(set));
  console.log(`${set.object}: ${set.icons.length} ícones.`);
}
