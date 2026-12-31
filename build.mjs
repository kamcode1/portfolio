// Builds the site into dist/: bundles the client, prerenders the page to static
// HTML (so it works without JavaScript and is readable by crawlers), and inlines
// the CSS. `--serve` runs the same pipeline in watch mode with live reload.
import { build, context } from 'esbuild';
import { createHash } from 'node:crypto';
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const serve = process.argv.includes('--serve');
process.env.NODE_ENV = serve ? 'development' : 'production';

const define = {
  'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV),
  __BUILD_YEAR__: String(new Date().getFullYear()),
};
const ssrFile = path.resolve('node_modules/.cache/portfolio/app.mjs');
const PRELOAD_FONTS = ['inter-latin-wght-normal', 'instrument-serif-latin-400-italic'];

// Render <App /> to an HTML string in Node, using the same React as the client.
async function prerender() {
  await build({
    entryPoints: ['src/App.jsx'],
    bundle: true,
    platform: 'node',
    format: 'esm',
    packages: 'external',
    outfile: ssrFile,
    define,
    logLevel: 'silent',
  });
  const [{ createElement }, { renderToString }, { default: App }] = await Promise.all([
    import('react'),
    import('react-dom/server'),
    import(`${pathToFileURL(ssrFile).href}?t=${Date.now()}`),
  ]);
  return renderToString(createElement(App));
}

async function writeHtml(metafile) {
  const outputs = Object.keys(metafile.outputs).map(file => path.relative('dist', file).split(path.sep).join('/'));
  const find = test => outputs.find(test);
  const js = find(f => /^assets\/main(-[A-Z0-9]+)?\.js$/.test(f));
  const cssFile = find(f => /^assets\/main(-[A-Z0-9]+)?\.css$/.test(f));
  const css = (await readFile(path.join('dist', cssFile), 'utf8')).trim();
  // The CSS is inlined, so the standalone file is not needed in production.
  if (!serve) await rm(path.join('dist', cssFile));

  const preloads = PRELOAD_FONTS
    .map(name => find(f => f.startsWith(`assets/${name}-`) && f.endsWith('.woff2')))
    .filter(Boolean)
    .map(f => `<link rel="preload" href="/${f}" as="font" type="font/woff2" crossorigin>`);
  const head = [...preloads, `<style>${css}</style>`].join('\n  ');
  const reload = serve ? `\n  <script>new EventSource('/esbuild').addEventListener('change', () => location.reload());</script>` : '';

  const markup = await prerender();
  const template = await readFile('index.html', 'utf8');
  const html = template
    .replace('<!--app-head-->', () => head)
    .replace('<!--app-html-->', () => markup)
    .replace('<script type="module" src="/src/main.jsx"></script>', () => `<script type="module" src="/${js}"></script>${reload}`);
  await writeFile('dist/index.html', html);

  // The only inline script is the theme setter in <head>; allow exactly that
  // script in the Content-Security-Policy by its hash.
  const inline = template.match(/<script>([\s\S]*?)<\/script>/);
  if (!inline) throw new Error('index.html has no inline theme script');
  const hash = `sha256-${createHash('sha256').update(inline[1]).digest('base64')}`;
  const headers = await readFile('public/_headers', 'utf8');
  await writeFile('dist/_headers', headers.replaceAll('__THEME_SCRIPT_HASH__', () => hash));
}

const options = {
  entryPoints: ['src/main.jsx'],
  bundle: true,
  outdir: 'dist',
  entryNames: serve ? 'assets/[name]' : 'assets/[name]-[hash]',
  assetNames: 'assets/[name]-[hash]',
  publicPath: '/',
  loader: { '.woff2': 'file' },
  target: ['es2020', 'chrome90', 'firefox90', 'safari14'],
  minify: !serve,
  sourcemap: serve,
  metafile: true,
  define,
  plugins: [{
    name: 'html',
    setup(b) {
      b.onEnd(async result => {
        if (result.errors.length) return;
        try {
          await writeHtml(result.metafile);
        } catch (error) {
          if (!serve) throw error;
          console.error(error);
        }
      });
    },
  }],
};

await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
await cp('public', 'dist', { recursive: true });

if (serve) {
  const app = await context(options);
  await app.watch();
  const server = await app.serve({ servedir: 'dist', host: '127.0.0.1', port: 4173 });
  console.log(`Local preview: http://127.0.0.1:${server.port}`);
} else {
  await build(options);
  console.log('Built portfolio in dist/');
}
