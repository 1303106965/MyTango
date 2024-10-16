import path from 'path';
import { defineConfig } from 'umi';

const resolvePackageIndex = (relativeEntry: string) =>
  path.resolve(__dirname, '../../packages/', relativeEntry);

export default defineConfig({
  routes: [
    { path: '/', component: 'index' },
    { path: '/mail', component: 'mail' },
    { path: '/docs', component: 'docs' },
  ],
  npmClient: 'yarn',
  mfsu: false,
  codeSplitting: false,
  alias: {
    '@package/snwit-helpers': resolvePackageIndex('helpers/src/index.ts'),
    '@package/snwit-core': resolvePackageIndex('core/src/index.ts'),
    '@package/snwit-context': resolvePackageIndex('context/src/index.ts'),
    '@package/snwit-ui': resolvePackageIndex('ui/src/index.ts'),
    '@package/snwit-designer': resolvePackageIndex('designer/src/index.ts'),
    '@package/snwit-sandbox': resolvePackageIndex('sandbox/src/index.ts'),
    '@package/snwit-setting-form': resolvePackageIndex('setting-form/src/index.ts'),
  },
  externals: {
    react: 'React',
    'react-dom': 'ReactDOM',
    'styled-components': 'styled',
    moment: 'moment',
    antd: 'antd',
  },
  headScripts: [
    'https://unpkg.com/react@18.2.0/umd/react.development.js',
    'https://unpkg.com/react-dom@18.2.0/umd/react-dom.development.js',
    'https://unpkg.com/react-is@18.2.0/umd/react-is.production.min.js',
    'https://unpkg.com/moment/min/moment-with-locales.js',
    'https://unpkg.com/styled-components@5.3.11/dist/styled-components.js',
    'https://unpkg.com/antd@4.24.13/dist/antd-with-locales.min.js',
    'https://unpkg.com/prettier@2.6.0/standalone.js',
    'https://unpkg.com/prettier@2.6.0/parser-babel.js',
  ],
  https: {
    key: path.resolve(__dirname, 'local.snwit.com-key.pem'),
    cert: path.resolve(__dirname, 'local.snwit.com.pem'),
    http2: false,
  },
  chainWebpack: (config: any) => {
    // @see https://github.com/graphql/graphql-js/issues/1272#issuecomment-393903706
    config.module
      .rule('mjs')
      .test(/\.mjs$/)
      .include.add(/node_modules/)
      .end()
      .type('javascript/auto');
    config.module.rule('js').include.add(resolvePackageIndex('context/src'));
    config.module.rule('js').include.add(resolvePackageIndex('core/src'));
    config.module.rule('js').include.add(resolvePackageIndex('designer/src'));
    config.module.rule('js').include.add(resolvePackageIndex('helpers/src'));
    config.module.rule('js').include.add(resolvePackageIndex('sandbox/src'));
    config.module.rule('js').include.add(resolvePackageIndex('setting-form/src'));
    config.module.rule('js').include.add(resolvePackageIndex('ui/src'));
    return config;
  },
  monorepoRedirect: {},
});
