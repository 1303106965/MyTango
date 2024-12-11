import React, { useEffect, useState } from 'react';
import { useBoolean } from '@package/snwit-helpers';
import { Panel } from '@package/snwit-ui';
import { observer, useWorkspace, useWorkspaceData } from '@package/snwit-context';
import { VariableTree } from '../components';
import { CODE_TEMPLATES } from '../helpers';
import { AddStoreForm } from '../components/variable-tree/add-store';
import { useDispatch, useSelector } from 'react-redux';
export interface VariablePanelProps {
  newStoreTemplate?: string;
}

export const VariablePanel = observer(
  ({ newStoreTemplate = CODE_TEMPLATES.newStoreTemplate }: VariablePanelProps) => {
    const [isAdd, { on, off }] = useBoolean();
    const workspace = useWorkspace();
    const { storeVariables } = useWorkspaceData();
    const storeNames = storeVariables.map((item) => item.title) as string[];
    const user = useSelector((state: any) => state.user);
    const dispatch = useDispatch();
    console.log(storeVariables, '---storeVariablesstoreVariables---');
    const [variables, setVariables] = useState(storeVariables);
    return (
      <Panel
        className="ModelView"
        height="100%"
        title="变量管理"
        // extra={
        //   <Button size="small" type="primary" icon={<FileAddOutlined />} onClick={on}>
        //     新建模型
        //   </Button>
        // }
        bodyProps={{ p: 'm', height: '100%' }}
      >
        {isAdd ? (
          <AddStoreForm
            storeNames={storeNames}
            onCancel={off}
            onSubmit={(values) => {
              workspace.addStoreFile(values.name, newStoreTemplate);
              off();
            }}
          />
        ) : (
          <VariableTree
            height="100%"
            defaultValueDetailMode="define"
            dataSource={variables}
            onAddStoreVariable={(storeName, data) => {
              workspace.addStoreState(storeName, data.name, data.initialValue);
            }}
            onRemoveStoreVariable={(variableKey) => {
              workspace.removeStoreVariable(variableKey);
            }}
            onUpdateStoreVariable={(variableKey, code) => {
              workspace.updateStoreVariable(variableKey, code);
            }}
          />
        )}
      </Panel>
    );
  },
);
