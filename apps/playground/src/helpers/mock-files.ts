const packageJson = {
  name: 'demo',
  private: true,
  dependencies: {
    'snwit-android-components': 'latest',
    '@music163/tango-boot': '0.3.5',
    react: '18.2.0',
    'react-dom': '18.2.0',
    'prop-types': '15.7.2',
    tslib: '2.5.0',
  },
};

const tangoConfigJson = {
  designerConfig: {
    autoGenerateComponentId: true,
  },
  packages: {
    react: {
      version: '17.0.2',
      library: 'React',
      type: 'dependency',
      resources: ['https://unpkg.com/react@{{version}}/umd/react.development.js'],
    },
    'react-dom': {
      version: '17.0.2',
      library: 'ReactDOM',
      type: 'dependency',
      resources: ['https://unpkg.com/react-dom@{{version}}/umd/react-dom.development.js'],
    },
    'react-is': {
      version: '16.13.1',
      library: 'ReactIs',
      type: 'dependency',
      resources: ['https://unpkg.com/react-is@{{version}}/umd/react-is.production.min.js'],
    },
    'styled-components': {
      version: '5.3.5',
      library: 'styled',
      type: 'dependency',
      resources: ['https://unpkg.com/styled-components@{{version}}/dist/styled-components.min.js'],
    },
    moment: {
      version: '2.29.4',
      library: 'moment',
      type: 'dependency',
      resources: ['https://unpkg.com/moment@{{version}}/moment.js'],
    },
    '@music163/tango-boot': {
      description: '云音乐低代码运行时框架',
      version: '0.3.5',
      library: 'TangoBoot',
      type: 'baseDependency',
      resources: ['https://unpkg.com/@music163/tango-boot@{{version}}/dist/boot.js'],
      // resources: ['http://localhost:9001/boot.js'],
    },
    'snwit-android-components': {
      description: '安卓低代码中后台应用基础物料',
      version: 'latest',
      library: 'TangoAntd',
      type: 'baseDependency',
      resources: [
        'https://unpkg.com/snwit-android-components@latest/dist/index.js',
        // 'http://localhost:9002/designer.js',
        'https://unpkg.com/antd@4.24.13/dist/antd.css',
      ],
      designerResources: [
        'https://unpkg.com/snwit-android-components@latest/dist/designer.js',
        'https://unpkg.com/antd@4.24.13/dist/antd.css',
      ],
    },
  },
};

const helperCode = `
export function registerComponentPrototype(proto) {
  if (!proto) return;
  if (!window.localTangoComponentPrototypes) {
    window.localTangoComponentPrototypes = {};
  }
  if (proto.name) {
    window.localTangoComponentPrototypes[proto.name] = proto;
  }
}
`;

const routesCode = `
import Index from "./pages/list";
import Detail from "./pages/detail";

const routes = [
  {
    path: '/',
    exact: true,
    component: Index
  },
  {
    path: '/detail',
    exact: true,
    component: Detail
  },
];

export default routes;
`;

const storeIndexCode = `
export { default as app } from './app';
// export { default as counter } from './counter';
`;

const entryCode = `
import { runApp } from '@music163/tango-boot';
import routes from './routes';
// import './services';
import './stores';
import './index.less';

runApp({
  boot: {
    mountElement: document.querySelector('#root'),
    qiankun: false,
  },

  router: {
    type: 'browser',
    config: routes,
  },
});
`;

const viewHomeCode = `
import React,{useState,useEffect} from "react";
import tango,{ definePage } from "@music163/tango-boot";
import { Page } from 'snwit-android-components';
import '../stores/app';
const App = ()=>{
  return (<Page title="Page">
  </Page>)
}
export default definePage(App);
`;

export const emptyPageCode = `
import React from "react";
import { definePage } from "@music163/tango-boot";
import {
  Page,
  Section,
} from "snwit-android-components";

function App() {
  return (<Page title="Detail Page">
    <Section></Section>
  </Page>)
}

export default definePage(App);
`;


const storeApp = `
import { defineStore } from '@music163/tango-boot';

export default defineStore({
  title: 'Page Title',

  array: [1, 2, 3],
}, 'app');
`;

const lessCode = `
body {
  font-size: 12px;
}
`;

const cssCode = `
* {
  margin: 0;
  padding: 0;
}

p {
  color: red;
}
`;

export const sampleFiles = [
  { filename: '/package.json', code: JSON.stringify(packageJson) },
  { filename: '/tango.config.json', code: JSON.stringify(tangoConfigJson) },
  { filename: '/README.md', code: '# readme' },
  { filename: '/src/index.less', code: lessCode },
  { filename: '/src/style.css', code: cssCode },
  { filename: '/src/index.js', code: entryCode },
  { filename: '/src/pages/list.js', code: viewHomeCode },
  { filename: '/src/pages/detail.js', code: emptyPageCode },
  { filename: '/src/routes.js', code: routesCode },
  { filename: '/src/stores/index.js', code: storeIndexCode },
  { filename: '/src/stores/app.js', code: storeApp },
  // { filename: '/src/stores/counter.js', code: storeCounter },
  // { filename: '/src/services/index.js', code: serviceCode },
  // { filename: '/src/services/sub.js', code: subServiceCode },
  { filename: '/src/utils/index.js', code: helperCode },
];

export const genDefaultPage = (index: number) => ({
  name: 'new-page',
  code: `
  import React from 'react';
  import tango, { definePage } from '@music163/tango-boot';
  import { Page, Section } from 'snwit-android-components';

  function App() {
    return (
      <Page title="空白模板${index}">
        <Section></Section>
      </Page>
    )
  }

  export default definePage(App);
  `,
});
