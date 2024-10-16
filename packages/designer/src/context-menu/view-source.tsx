import React from 'react';
import { useDesigner, observer } from '@package/snwit-context';
import { ContextAction } from '@package/snwit-ui';
import { CodeOutlined } from '@ant-design/icons';

export const ViewSourceContextAction = observer(() => {
  const designer = useDesigner();
  return (
    <ContextAction
      icon={<CodeOutlined />}
      onClick={() => {
        designer.setActiveView('code');
      }}
    >
      查看源码
    </ContextAction>
  );
});
