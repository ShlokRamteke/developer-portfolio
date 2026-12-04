
  import { defineConfig, type Plugin } from 'vite';
  import react from '@vitejs/plugin-react-swc';
  import tailwindcss from '@tailwindcss/vite';
  import path from 'path';
  import fs from 'fs';
  import { createRequire } from 'module';
  import * as esbuild from 'esbuild';

  /** Prerenders Vertical Mode App markup into build/index.html so non-JS crawlers & AI agents receive full content. */
  function prerenderRootPlugin(): Plugin {
    let outDir = 'build';
    return {
      name: 'prerender-root-shell',
      apply: 'build',
      configResolved(config) {
        outDir = config.build.outDir || 'build';
      },
      async closeBundle() {
        const result = await esbuild.build({
          entryPoints: [path.resolve(__dirname, 'src/App.tsx')],
          bundle: true,
          write: false,
          platform: 'node',
          format: 'cjs',
          jsx: 'automatic',
          external: ['react', 'react-dom', 'react/jsx-runtime', 'react/jsx-dev-runtime'],
          define: {
            'import.meta.env': '{}',
          },
          plugins: [
            {
              name: 'stub-webgl-terrain',
              setup(build) {
                build.onResolve({ filter: /TerrainCanvas$/ }, () => ({
                  path: 'terrain-stub',
                  namespace: 'terrain-stub',
                }));
                build.onLoad({ filter: /.*/, namespace: 'terrain-stub' }, () => ({
                  contents: 'export function TerrainCanvas() { return null; }',
                  loader: 'js',
                }));
              },
            },
          ],
        });

        const nodeRequire = createRequire(import.meta.url);
        const mod = { exports: {} as { default?: unknown } };
        const fn = new Function('exports', 'require', 'module', result.outputFiles[0].text);
        fn(mod.exports, nodeRequire, mod);

        const React = nodeRequire('react');
        const { renderToString } = nodeRequire('react-dom/server');
        const App = mod.exports.default;
        const html = renderToString(React.createElement(App));

        const htmlPath = path.resolve(__dirname, outDir, 'index.html');
        const rawHtml = fs.readFileSync(htmlPath, 'utf-8');
        if (!rawHtml.includes('<div id="root"></div>')) {
          throw new Error('Could not find <div id="root"></div> placeholder in built index.html');
        }
        fs.writeFileSync(htmlPath, rawHtml.replace('<div id="root"></div>', `<div id="root">${html}</div>`));
      },
    };
  }

  export default defineConfig({
    plugins: [tailwindcss(), react(), prerenderRootPlugin()],
    resolve: {
      extensions: ['.js', '.jsx', '.ts', '.tsx', '.json'],
      alias: {
        'vaul@1.1.2': 'vaul',
        'sonner@2.0.3': 'sonner',
        'recharts@2.15.2': 'recharts',
        'react-resizable-panels@2.1.7': 'react-resizable-panels',
        'react-hook-form@7.55.0': 'react-hook-form',
        'react-day-picker@8.10.1': 'react-day-picker',
        'next-themes@0.4.6': 'next-themes',
        'lucide-react@0.487.0': 'lucide-react',
        'input-otp@1.4.2': 'input-otp',
        'embla-carousel-react@8.6.0': 'embla-carousel-react',
        'cmdk@1.1.1': 'cmdk',
        'class-variance-authority@0.7.1': 'class-variance-authority',
        '@radix-ui/react-tooltip@1.1.8': '@radix-ui/react-tooltip',
        '@radix-ui/react-toggle@1.1.2': '@radix-ui/react-toggle',
        '@radix-ui/react-toggle-group@1.1.2': '@radix-ui/react-toggle-group',
        '@radix-ui/react-tabs@1.1.3': '@radix-ui/react-tabs',
        '@radix-ui/react-switch@1.1.3': '@radix-ui/react-switch',
        '@radix-ui/react-slot@1.1.2': '@radix-ui/react-slot',
        '@radix-ui/react-slider@1.2.3': '@radix-ui/react-slider',
        '@radix-ui/react-separator@1.1.2': '@radix-ui/react-separator',
        '@radix-ui/react-select@2.1.6': '@radix-ui/react-select',
        '@radix-ui/react-scroll-area@1.2.3': '@radix-ui/react-scroll-area',
        '@radix-ui/react-radio-group@1.2.3': '@radix-ui/react-radio-group',
        '@radix-ui/react-progress@1.1.2': '@radix-ui/react-progress',
        '@radix-ui/react-popover@1.1.6': '@radix-ui/react-popover',
        '@radix-ui/react-navigation-menu@1.2.5': '@radix-ui/react-navigation-menu',
        '@radix-ui/react-menubar@1.1.6': '@radix-ui/react-menubar',
        '@radix-ui/react-label@2.1.2': '@radix-ui/react-label',
        '@radix-ui/react-hover-card@1.1.6': '@radix-ui/react-hover-card',
        '@radix-ui/react-dropdown-menu@2.1.6': '@radix-ui/react-dropdown-menu',
        '@radix-ui/react-dialog@1.1.6': '@radix-ui/react-dialog',
        '@radix-ui/react-context-menu@2.2.6': '@radix-ui/react-context-menu',
        '@radix-ui/react-collapsible@1.1.3': '@radix-ui/react-collapsible',
        '@radix-ui/react-checkbox@1.1.4': '@radix-ui/react-checkbox',
        '@radix-ui/react-avatar@1.1.3': '@radix-ui/react-avatar',
        '@radix-ui/react-aspect-ratio@1.1.2': '@radix-ui/react-aspect-ratio',
        '@radix-ui/react-alert-dialog@1.1.6': '@radix-ui/react-alert-dialog',
        '@radix-ui/react-accordion@1.2.3': '@radix-ui/react-accordion',
        '@': path.resolve(__dirname, './src'),
      },
    },
    build: {
      target: 'esnext',
      outDir: 'build',
      rollupOptions: {
        output: {
          manualChunks: {
            three: ['three'],
            motion: ['motion'],
          },
        },
      },
    },
    server: {
      open: true,
    },
  });