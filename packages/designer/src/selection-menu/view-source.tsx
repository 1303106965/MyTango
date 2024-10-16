import React from 'react';
import { observer, useDesigner } from '@package/snwit-context';
import { SelectAction, CodeOutlined } from '@package/snwit-ui';

export const ViewSourceAction = observer(() => {
  const designer = useDesigner();
  return (
    <SelectAction
      tooltip="查看源码"
      onClick={() => {
        designer.setActiveView('code');
      }}
    >
      <CodeOutlined />
    </SelectAction>
  );
});
