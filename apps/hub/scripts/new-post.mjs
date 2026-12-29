import { createInterface } from 'node:readline';
import { writeFileSync, existsSync, mkdirSync, readdirSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const BLOG_DIR = join(__dirname, '../src/content/blog');
const AUTHORS_DIR = join(__dirname, '../src/content/authors');

const rl = createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise((res) => rl.question(q, res));

function slugify(text) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function today() {
  return new Date().toISOString().split('T')[0];
}

console.log('\n📝  Novo artigo — Giro DS Blog\n');

const title       = await ask('Título: ');
const description = await ask('Descrição curta: ');
// Autores cadastrados em src/content/authors (um JSON por pessoa).
const authors = readdirSync(AUTHORS_DIR)
  .filter((file) => file.endsWith('.json'))
  .map((file) => ({ id: file.replace(/\.json$/, ''), ...JSON.parse(readFileSync(join(AUTHORS_DIR, file), 'utf-8')) }));
const defaultAuthor = authors.findIndex((a) => a.id === 'time-giro-ds');
console.log('Autores (não está na lista? cadastre em Autores, no /admin):');
authors.forEach((a, i) => console.log(`  ${i + 1}. ${a.name}`));
let author;
while (!author) {
  const answer = (await ask(`Autor (número; Enter para "${authors[defaultAuthor]?.name}"): `)).trim();
  author = answer ? authors[Number(answer) - 1] : authors[defaultAuthor];
}
// Mantenha igual a CATEGORIES em src/content.config.ts.
const CATEGORIES  = ['release', 'guia', 'fundamentos', 'bastidores'];
let category = '';
while (!CATEGORIES.includes(category)) {
  category = (await ask(`Categoria (${CATEGORIES.join(', ')}): `)).trim().toLowerCase();
}
const tagsRaw     = await ask('Tags separadas por vírgula (ex: tokens, react): ');
const coverFile   = await ask('Capa em public/images, 16:9, mín. 1600×900 (ex: capa.png) — Enter para pular: ');
let coverAlt = '';
while (coverFile && !coverAlt.trim()) {
  coverAlt = await ask('Texto alternativo da capa (obrigatório): ');
}
// Todo post nasce como rascunho: aparece no ambiente local, fica fora do site publicado.
const publish     = (await ask('Publicar já? (s/N): ')).toLowerCase() === 's';

rl.close();

const tags = tagsRaw
  ? tagsRaw.split(',').map((t) => t.trim()).filter(Boolean)
  : [];

const slug = slugify(title);
const filename = `${slug}.md`;
const filepath = join(BLOG_DIR, filename);

if (existsSync(filepath)) {
  console.error(`\n❌  Já existe um artigo com esse slug: ${filename}`);
  process.exit(1);
}

const frontmatter = [
  '---',
  `title: "${title}"`,
  `description: "${description}"`,
  `pubDate: ${today()}`,
  `author: src/content/authors/${author.id}.json`,
  `tags: [${tags.map((t) => `"${t}"`).join(', ')}]`,
  `category: ${category}`,
  coverFile ? `cover: /images/${coverFile}` : '',
  coverAlt  ? `coverAlt: "${coverAlt}"` : '',
  publish ? '' : 'draft: true',
  '---',
].filter((line) => line !== '').join('\n');

const template = `${frontmatter}

<!-- Escreva seu artigo aqui em Markdown -->

`;

if (!existsSync(BLOG_DIR)) mkdirSync(BLOG_DIR, { recursive: true });

writeFileSync(filepath, template, 'utf-8');

console.log(`\n✅  Artigo criado em:\n   src/content/blog/${filename}\n`);
if (coverFile) {
  console.log(`⚠️  Lembre de copiar a imagem para:\n   public/images/${coverFile}\n`);
}
