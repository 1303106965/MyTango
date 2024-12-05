import React, { useState, useEffect } from 'react';
import { Box } from 'coral-system';
import { Button } from 'antd';
import { Panel, DragPanel } from '@package/snwit-ui';
import { useWorkspace, useWorkspaceData } from '@package/snwit-context';
import { VariableTree, useSandboxQuery } from '@package/snwit-designer';
import { interpolate, getValue } from '@package/snwit-helpers';
export interface ExpressionPopoverProps {
  title?: string;
  subTitle?: string;
  placeholder?: string;
  defaultValue?: string;
  value?: string;
  onOk?: (path: string, value: any) => void;
  dataSource?: any[];
  autoCompleteOptions?: string[];
  /**
   * 值的模板，一般用于定义函数模板
   */
  template?: string;
  /**
   * 新建 store 的模板代码
   */
  newStoreTemplate?: string;
  /**
   * 表达式类型指定为 css object
   */
  expressionType?: 'cssObject';
  children?: React.ReactNode;
}
/**
 * 拼装回调函数
 * @param value 回调函数体
 * @param template 回调函数模板
 * @returns
 */
// 移除掉不必要的属性
const shapeServiceValues = (val: any) => {
  const shapeValues = { ...val };
  delete shapeValues.type;
  return shapeValues;
};
export function getCallbackValue(value: string, template?: string) {
  if (!value) {
    return;
  }
  return template ? interpolate(template, { content: value }) : `() => {\n  ${value}\n}`;
}
export function ExpressionPopover({
  title,
  onOk,
  defaultValue,
  value,
  dataSource,
  template,
  newStoreTemplate,
  children,
}: ExpressionPopoverProps) {
  const [exp, setExp] = useState(value ?? defaultValue);
  const [error, setError] = useState('');
  const workspace = useWorkspace();
  const selectNodePath = workspace.selectSource.selected[0]?.codeId;

  const { expressionVariables } = useWorkspaceData();
  const serviceModules = Object.keys(workspace.serviceModules).map((key) => ({
    label: key === 'index' ? '默认模块' : key,
    value: key,
  }));

  const sandbox = useSandboxQuery();
  const evaluateContext: any = sandbox.window;

  useEffect(() => {
    setExp(value);
  }, [value]);
  return (
    <DragPanel
      width={700}
      height={615}
      resizeable
      title={`使用变量设置 ${selectNodePath} 组件的 ${title}`}
      onOpenChange={(open) => {
        if (!open) {
          setExp(undefined);
          setError('');
        }
      }}
      body={
        <Box display="flex" flexDirection="column">
          <Panel
            title="从变量列表中选中"
            shape="solid"
            borderLeft="0"
            borderRight="0"
            flex={1}
            bodyProps={{
              style: {
                overflow: 'hidden',
              },
            }}
          >
            <VariableTree
              height="100%"
              showViewButton
              dataSource={dataSource || expressionVariables}
              appContext={evaluateContext?.['tango']}
              getStoreNames={() => Object.keys(workspace.storeModules)}
              serviceModules={serviceModules}
              getServiceData={(serviceKey) => {
                const data = workspace.getServiceFunction(serviceKey);
                return {
                  name: data.name,
                  moduleName: data.moduleName,
                  method: 'get',
                  ...data.config,
                };
              }}
              onSelect={(node) => {
                if (!node.key) {
                  return;
                }
                if (node.key.split('.').length < 2) {
                  return;
                }
                let str;
                if (/^(stores|services)\./.test(node.key)) {
                  // 从匹配到的第二个点开始替换为 ?.，因为第一个点是 stores 或 services
                  str = `tango.${node.key.replace(/(?<=\..*?)\./g, '?.')}`;
                  if (node.type === 'function') {
                    str = getCallbackValue(`${str}();`, template);
                  }
                } else {
                  str = `${node.key}`;
                }
                setExp(str);
              }}
              onAddStoreVariable={(storeName, data) => {
                workspace.addStoreState(storeName, data.name, data.initialValue);
              }}
              onUpdateStoreVariable={(variableKey, code) => {
                workspace.updateStoreVariable(variableKey, code);
              }}
              onAddStore={(storeName) => {
                workspace.addStoreFile(storeName, newStoreTemplate);
              }}
              onRemoveStoreVariable={(variableKey) => {
                workspace.removeStoreVariable(variableKey);
              }}
              onRemoveService={(serviceKey) => {
                workspace.removeServiceFunction(serviceKey);
              }}
              onAddService={(data) => {
                const { name, moduleName, ...payload } = shapeServiceValues(data);
                workspace.addServiceFunction(name, payload, moduleName);
              }}
              onUpdateService={(data) => {
                const { name, moduleName, ...payload } = shapeServiceValues(data);
                workspace.updateServiceFunction(name, payload, moduleName);
              }}
              getPreviewValue={(node) => {
                if (!node || !node.key) {
                  return;
                }

                if (node.type === 'function') {
                  return;
                }
                return getValue(evaluateContext['tango'], node.key);
              }}
            />
          </Panel>
        </Box>
      }
      footer={(close) => (
        <Box display="flex" width="100%" justifyContent="flex-end" gap="5px">
          <Button
            type="primary"
            size="small"
            onClick={() => {
              if (!error) {
                onOk(exp, getValue(evaluateContext['tango'], exp));
                close();
              }
            }}
          >
            确认
          </Button>
          <Button size="small" onClick={close}>
            取消
          </Button>
        </Box>
      )}
    >
      {children || <Button block>{value ? value : '打开变量弹窗选择变量'}</Button>}
    </DragPanel>
  );
}
