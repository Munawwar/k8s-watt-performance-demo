import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'node:path';
import { copyFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';
import { publicURLPath } from './server/paths.ts';

const __dirname = dirname(fileURLToPath(import.meta.url));

function copyTemplatePlugin() {
  return {
    name: 'copy-template',
    closeBundle() {
      const src = resolve(__dirname, 'client/template.html');
      const dest = resolve(__dirname, 'dist/client/template.html');
      copyFileSync(src, dest);
    }
  };
}

function getPageEntries() {
  return {
    'pages/app/app.page': resolve(__dirname, 'client/pages/app/app.page.tsx')
  };
}

export default defineConfig(({ mode, isSsrBuild }) => {
  const isProduction = mode === 'production';

  const commonConfig = {
    plugins: [preact(), tailwindcss()],
    base: publicURLPath,
    resolve: {
      extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json']
    },
    build: {
      assetsInlineLimit: 0,
      sourcemap: !isProduction
    }
  };

  if (isSsrBuild) {
    return {
      ...commonConfig,
      build: {
        ...commonConfig.build,
        ssr: true,
        outDir: 'dist/server',
        emptyOutDir: true,
        rollupOptions: {
          input: getPageEntries(),
          output: {
            entryFileNames: '[name].js',
            format: 'es'
          }
        }
      },
      ssr: {
        external: ['preact', 'preact-render-to-string'],
        noExternal: []
      }
    };
  }

  return {
    ...commonConfig,
    plugins: [preact(), tailwindcss(), copyTemplatePlugin()],
    publicDir: 'public',
    build: {
      ...commonConfig.build,
      outDir: 'dist/client',
      emptyOutDir: true,
      manifest: true,
      rollupOptions: {
        input: getPageEntries(),
        output: {
          entryFileNames: 'assets/[name]-[hash].js',
          chunkFileNames: 'assets/[name]-[hash].js',
          assetFileNames: 'assets/[name]-[hash].[ext]'
        }
      }
    },
    server: {
      middlewareMode: true,
      hmr: {
        port: 24678
      }
    }
  };
});
