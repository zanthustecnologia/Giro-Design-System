// Roda um comando do Flutter pelo pipeline (pnpm lint, pnpm test), no pacote de onde foi chamado.
// Sem o Flutter instalado, avisa e pula, para não travar quem só mexe no React ou no Hub.
// Com GIRO_REQUIRE_FLUTTER=1, a falta do Flutter vira erro (use onde o Flutter precisa rodar).
import { spawnSync } from 'node:child_process';

const args = process.argv.slice(2);
const windows = process.platform === 'win32';
const run = (cmd, list) => spawnSync(cmd, list, { stdio: 'inherit', shell: windows });

const found = spawnSync('flutter', ['--version'], { stdio: 'ignore', shell: windows }).status === 0;
if (!found) {
  if (process.env.GIRO_REQUIRE_FLUTTER) {
    console.error('Flutter não encontrado, e GIRO_REQUIRE_FLUTTER pede que ele rode.');
    process.exit(1);
  }
  console.warn(`Flutter não encontrado: "flutter ${args.join(' ')}" foi pulado.`);
  process.exit(0);
}

process.exit(run('flutter', args).status ?? 1);
