import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'esbuild';
import { defineConfig } from 'tsup';

function createCssModulesPlugin(): Plugin {
  return {
    name: 'drc-css-modules',
    setup(build) {
      build.onResolve({ filter: /\.css$/ }, (args) => {
        const fullPath = path.resolve(args.resolveDir, args.path);
        return {
          path: `${fullPath}.drc-js`,
          namespace: 'drc-css',
          pluginData: { fullPath },
        };
      });

      build.onLoad({ filter: /.*/, namespace: 'drc-css' }, async (args) => {
        const fullPath = (args.pluginData as { fullPath: string }).fullPath;
        const rawCss = await fs.promises.readFile(fullPath, 'utf8');
        const hash = crypto.createHash('md5').update(fullPath).digest('hex').slice(0, 6);
        const isModule = fullPath.endsWith('.module.css');
        const classMap: Record<string, string> = {};

        const finalCss = isModule
          ? rawCss.replace(/\.([a-zA-Z_][a-zA-Z0-9_-]*)/g, (_, name: string) => {
              const scopedName = `drc_${name}_${hash}`;
              classMap[name] = scopedName;
              return `.${scopedName}`;
            })
          : rawCss;

        const js = `
          if (typeof document !== 'undefined') {
            var id = ${JSON.stringify(`drc-style-${hash}`)};
            if (!document.getElementById(id)) {
              var style = document.createElement('style');
              style.id = id;
              style.textContent = ${JSON.stringify(finalCss)};
              document.head.appendChild(style);
            }
          }
          export default ${JSON.stringify(classMap)};
        `;

        return { contents: js, loader: 'js' };
      });
    },
  };
}

export default defineConfig({
  entry: {
    index: 'src/lib/index.ts',
    headless: 'src/lib/headless.ts',
  },
  format: ['cjs', 'esm'],
  dts: true,
  clean: true,
  sourcemap: false,
  minify: true,
  treeshake: true,
  splitting: false,
  esbuildPlugins: [createCssModulesPlugin()],
  tsconfig: 'tsconfig.build.json',
  banner: {
    js: "'use client';",
  },
  external: [
    'react',
    'react-dom',
    'emoji-picker-react',
  ],
});
