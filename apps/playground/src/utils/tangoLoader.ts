// utils/tangoLoader.ts
import { sampleFiles } from '../helpers';
import { transformSync } from '@babel/core';
import * as React from 'react';

export function extractFileMap() {
  const fileMap: Record<string, string> = {};
  sampleFiles.forEach(file => {
    fileMap[file.filename] = file.code;
  });
  return fileMap;
}

export function getComponentFromFile(fileContent: string): React.FC | null {
  const exports:any = {};
  try {
    const transformedCode = transformSync(fileContent, {
      presets: ['@babel/preset-react', '@babel/preset-typescript'],
      plugins: [],
    })?.code;
    const func = new Function('exports', 'require', 'module', '__filename', '__dirname', transformedCode || '');
    func(exports, require, { exports }, '', '');
    return exports.default;
  } catch (err) {
    console.error('组件转换失败：', err);
    return null;
  }
}
