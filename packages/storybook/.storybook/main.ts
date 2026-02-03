import type { StorybookConfig } from '@storybook/react-vite';
import { resolve } from 'path';

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  addons: [
    '@storybook/addon-essentials',
    '@storybook/addon-a11y',
    '@storybook/addon-interactions',
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  docs: {
    autodocs: true,
  },

  async viteFinal(viteConfig, { configType }) {
    // configType: 'DEVELOPMENT' | 'PRODUCTION'
    const isProd = configType === 'PRODUCTION';

    viteConfig.resolve = viteConfig.resolve ?? {};
    const existing = viteConfig.resolve.alias ?? [];
    const aliasArray = Array.isArray(existing)
      ? existing
      : Object.entries(existing).map(([find, replacement]) => ({ find, replacement }));

    aliasArray.push(
      {
        find: '@gov-ds/react',
        // DEV: gebruik src voor snelle iteratie
        // PROD build: gebruik dist (voorkomt hangs in bundling/docgen)
        replacement: isProd
          ? resolve(__dirname, '../../react/dist')
          : resolve(__dirname, '../../react/src'),
      },
      {
        find: '@gov-ds/css',
        replacement: isProd
          ? resolve(__dirname, '../../css/dist')
          : resolve(__dirname, '../../css/src'),
      },
      {
        find: '@gov-ds/tokens',
        replacement: isProd
          ? resolve(__dirname, '../../tokens/dist')
          : resolve(__dirname, '../../tokens/src'),
      },
    );

    viteConfig.resolve.alias = aliasArray;

    // Voorkom dat Vite je workspace packages eindeloos probeert te optimaliseren/scannen
    viteConfig.optimizeDeps = viteConfig.optimizeDeps ?? {};
    viteConfig.optimizeDeps.exclude = [
      ...(viteConfig.optimizeDeps.exclude ?? []),
      '@gov-ds/react',
      '@gov-ds/css',
      '@gov-ds/tokens',
    ];

    // Belangrijk in monorepo: Vite mag buiten de package root lezen
    viteConfig.server = viteConfig.server ?? {};
    viteConfig.server.fs = viteConfig.server.fs ?? {};
    viteConfig.server.fs.allow = [
      ...(viteConfig.server.fs.allow ?? []),
      resolve(__dirname, '../../'),
      resolve(__dirname, '../../../'),
    ];

    return viteConfig;
  },
};

export default config;
