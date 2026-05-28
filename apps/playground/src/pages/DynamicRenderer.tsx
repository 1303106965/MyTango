import React from 'react';
import { useEffect, useState } from 'react';
import * as Babel from '@babel/standalone';

export const DynamicRenderer = ({ code }: { code: string }) => {
  const [Component, setComponent] = useState<React.FC | null>(null);

  useEffect(() => {
    try {
      const transformed = Babel.transform(code, {
        presets: ['react'],
      }).code;

      const scope = { React, require };
      const func = new Function('React', 'require', `${transformed}; return App;`);
      const Comp = func(React, require);
      setComponent(() => Comp);
    } catch (e) {
      console.error('渲染失败：', e);
    }
  }, [code]);

  if (!Component) return <div>加载中...</div>;
  return <Component />;
};
