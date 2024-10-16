import React from 'react';
import { useWorkspace, observer } from '@package/snwit-context';
import { ContextAction } from '@package/snwit-ui';
import { DeleteOutlined } from '@ant-design/icons';

export const DeleteNodeContextAction = observer(() => {
  const workspace = useWorkspace();
  return (
    <ContextAction
      icon={<DeleteOutlined />}
      hotkey="Backspace"
      onClick={() => {
        workspace.removeSelectedNode();
      }}
    >
      删除节点
    </ContextAction>
  );
});
