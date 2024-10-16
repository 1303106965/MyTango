import React from 'react';
import { useWorkspace, observer } from '@package/snwit-context';
import { SelectAction } from '@package/snwit-ui';
import { CopyOutlined } from '@ant-design/icons';

export const CopyNodeAction = observer(() => {
  const workspace = useWorkspace();
  return (
    <SelectAction
      tooltip="复制节点"
      onClick={() => {
        workspace.cloneSelectedNode();
      }}
    >
      <CopyOutlined />
    </SelectAction>
  );
});
