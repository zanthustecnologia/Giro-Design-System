// Roda tarefas do Gradle do Compose (packages/compose) pelo pipeline (pnpm lint, pnpm test).
// Sem o Java, avisa e pula, para não travar quem só mexe no React, no Flutter ou no Hub.
// Sem o SDK do Android, o build segue com desktop e web. Com GIRO_REQUIRE_COMPOSE=1, a falta de
// um dos dois vira erro (use onde o Compose inteiro precisa rodar, como na CI).
// O primeiro uso baixa o Gradle, o Kotlin e o Compose, uns minutos. Pelo turbo (pnpm lint, pnpm
// test), isso só acontece em quem já trabalhou no Compose alguma vez (pnpm showcase, por exemplo).
// Com "-p <pasta>" no começo, roda o projeto dessa pasta, com o Gradle dela (o install-test).
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const [folder, tasks] = process.argv[2] === '-p' ? [process.argv[3], process.argv.slice(4)] : ['.', process.argv.slice(2)];
const windows = process.platform === 'win32';
const project = resolve(dirname(fileURLToPath(import.meta.url)), '../packages/compose', folder);
const required = Boolean(process.env.GIRO_REQUIRE_COMPOSE);

const java = process.env.JAVA_HOME ? join(process.env.JAVA_HOME, 'bin/java') : 'java';
if (spawnSync(java, ['-version'], { stdio: 'ignore' }).status !== 0) {
  if (required) {
    console.error('Java não encontrado, e GIRO_REQUIRE_COMPOSE pede que o Compose rode.');
    process.exit(1);
  }
  console.warn(`Java não encontrado (precisa do JDK 17 ou mais novo): "${tasks.join(' ')}" do Compose foi pulado.`);
  process.exit(0);
}

const gradleHome = process.env.GRADLE_USER_HOME ?? join(homedir(), '.gradle');
if (process.env.TURBO_HASH && !required && !existsSync(join(gradleHome, 'wrapper/dists'))) {
  console.warn(`O Gradle nunca rodou nesta máquina: "${tasks.join(' ')}" do Compose foi pulado. Para incluir, rode "pnpm showcase" uma vez.`);
  process.exit(0);
}

// O SDK que o Android Studio instala, quando a variável não está definida.
const home = process.env.LOCALAPPDATA ?? process.env.HOME ?? '';
const sdk = [process.env.ANDROID_HOME, process.env.ANDROID_SDK_ROOT, join(home, 'Android/Sdk'), join(home, 'Library/Android/sdk')].find(
  (path) => path && existsSync(path),
);
if (!sdk) {
  if (required) {
    console.error('SDK do Android não encontrado (ANDROID_HOME), e GIRO_REQUIRE_COMPOSE pede o build do Android.');
    process.exit(1);
  }
  console.warn('SDK do Android não encontrado: o Compose roda só com desktop e web. A CI confere o Android.');
}
const run = tasks.filter((task) => sdk || !/android/i.test(task));
if (!run.length) process.exit(0);

// No Windows, o Java e o Node (que o Gradle baixa para o build web) usam os certificados do sistema:
// a rede da empresa pode ter um próprio.
const args = [...(windows ? ['-Djavax.net.ssl.trustStoreType=WINDOWS-ROOT'] : []), '--console=plain', ...run];
const { status } = spawnSync(join(project, windows ? 'gradlew.bat' : 'gradlew'), args, {
  cwd: project,
  stdio: 'inherit',
  shell: windows,
  env: { ...process.env, ...(windows ? { NODE_USE_SYSTEM_CA: '1' } : {}), ...(sdk ? { ANDROID_HOME: sdk } : {}) },
});
process.exit(status ?? 1);
