import React from 'react';
import { useWorkspace, observer } from '@package/snwit-context';
import { ContextAction } from '@package/snwit-ui';
import { CopyOutlined } from '@ant-design/icons';

export const CopyNodeContextAction = observer(() => {
  const workspace = useWorkspace();
  return (
    <ContextAction
      icon={<CopyOutlined />}
      hotkey="Command+C"
      onClick={() => {
        workspace.copySelectedNode();
      }}
    >
      复制节点
    </ContextAction>
  );
});
