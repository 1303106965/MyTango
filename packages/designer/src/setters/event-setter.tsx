import React, { useCallback, useMemo, useState, useEffect } from 'react';
import { useMount } from 'ahooks';
import { css, Box } from 'coral-system';
import { AutoComplete, Input } from 'antd';
import { ActionSelect } from '@package/snwit-ui';
import { FormItemComponentProps } from '@package/snwit-setting-form';
import { useWorkspace, useWorkspaceData } from '@package/snwit-context';
import { Dict, wrapCode, interpolate } from '@package/snwit-helpers';
import { SelStoreSetter } from './selstore-setter';
import { value2code } from '@package/snwit-core';
import { useSelector } from 'react-redux';
import { selectComponentEventById, RootState } from '@package/snwit-core'; // 引入获取事件的 selector和store
enum EventAction {
  NoAction = 'noAction',
  ConsoleLog = 'consoleLog',
  BindExpression = 'bindExpression',
  OpenModal = 'openModal',
  CloseModal = 'closeModal',
  NavigateTo = 'navigateTo',
  SetStoreValue = 'setStoreValue',
}

const wrapperStyle = css`
  .ant-select,
  .ant-input {
    width: 100%;
    margin-bottom: 8px;
  }
`;

export type EventSetterProps = FormItemComponentProps<string>;

/**
 * 事件监听函数绑定器
 */
export function EventSetter(props: EventSetterProps) {
  const { value, onChange, modalTitle, modalName, template } = props;
  const [type, setType] = useState<EventAction>(); // 事件类型
  const [temp, setTemp] = useState<any>(''); // 二级暂存值
  const { actionVariables, routeOptions } = useWorkspaceData();
  const workspace = useWorkspace();
  const modalOptions = workspace.activeViewModule.listModals() || [];
  const code = value2code(value);
  const { id } = workspace.selectSource.firstNode;
  const events = useSelector((state: RootState) => selectComponentEventById(state, id));
  console.log(events, modalName, 'workspace.selectSource');
  useMount(() => {
    if (events !== undefined && events[modalName]) {
      setType(events[modalName].func || '');
      setTemp({ ...(events[modalName] || '') });
    }
  });
  const handleChange = useCallback<FormItemComponentProps['onChange']>(
    (nextValue: any, ...args) => {
      debugger;
      if (!nextValue) {
        onChange(undefined);
      }
      if (nextValue !== code) {
        onChange(wrapCode(nextValue), ...args);
      }
    },
    [onChange, code],
  );
  const options = useMemo(
    () => [
      { label: '无动作', value: EventAction.NoAction },
      { label: '打印事件', value: EventAction.ConsoleLog },
      { label: '打开页面', value: EventAction.NavigateTo },
      { label: '设置变量', value: EventAction.SetStoreValue },
    ],
    [modalTitle, value, actionVariables, template, handleChange],
  );

  const onAction = (key: string) => {
    setType(key as EventAction); // 记录事件类型
    setTemp(''); // 重置二级选项值

    if (key === EventAction.NoAction) {
      handleChange(undefined);
      return;
    }
  };

  return (
    <Box css={wrapperStyle}>
      <ActionSelect
        options={options}
        value={type}
        onSelect={onAction}
        defaultText="请选择动作类型"
      />
      {type === EventAction.ConsoleLog && (
        <Input
          placeholder="输入 Console.log 日志内容"
          value={temp}
          onChange={(e) => setTemp(e.target.value)}
          onBlur={() => {
            if (temp) {
              handleChange(getExpressionValue(type, temp));
            }
          }}
        />
      )}
      {type === EventAction.NavigateTo && (
        <AutoComplete
          placeholder="选择或输入页面路由"
          options={routeOptions}
          value={temp}
          onChange={setTemp}
          onBlur={() => {
            if (temp) {
              handleChange(getExpressionValue(type, temp));
            }
          }}
        />
      )}
      {type === EventAction.OpenModal && (
        <AutoComplete
          placeholder="选择或输入弹窗 id"
          options={modalOptions}
          value={temp}
          onChange={setTemp}
          onBlur={() => {
            if (temp) {
              handleChange(getExpressionValue(type, temp));
            }
          }}
        />
      )}
      {type === EventAction.CloseModal && (
        <AutoComplete
          placeholder="选择或输入弹窗 id"
          options={modalOptions}
          value={temp}
          onChange={setTemp}
          onBlur={() => {
            if (temp) {
              handleChange(getExpressionValue(type, temp));
            }
          }}
        />
      )}
      {type === EventAction.SetStoreValue && (
        <SelStoreSetter
          options={modalOptions}
          value={temp}
          onChange={setTemp}
          setValueHandle={() => {
            if (temp) {
              handleChange(getExpressionValue(type, temp), temp);
            }
          }}
        />
      )}
    </Box>
  );
}

const handlerMap: Dict = {
  [EventAction.ConsoleLog]: 'console.log',
  [EventAction.OpenModal]: 'tango.openModal',
  [EventAction.CloseModal]: 'tango.closeModal',
  [EventAction.NavigateTo]: 'tango.navigateTo',
  [EventAction.SetStoreValue]: 'globalTango.setStoreValue',
};
/**
 * 拼装回调函数
 * @param value 回调函数体
 * @param template 回调函数模板
 * @returns
 */
function getCallbackValue(value: string, template?: string) {
  if (!value) {
    return;
  }
  return template ? interpolate(template, { content: value }) : `() => {\n  ${value}\n}`;
}
function getExpressionValue(type: EventAction, value: any = '') {
  const handler = handlerMap[type];
  let path = value.storeVar.replace(/^([^\.]+\.){2}/, '').replace(/\?/g, ''); // 裁剪变量路径给boot的setStoreValue使用
  if (handler) {
    if (handler === 'tango.setStoreValue') {
      debugger;
      console.log(handler, 'handlerhandlerhandlerhandler');

      return getCallbackValue(`${handler}("${path}","${value?.varValue}");`);
    }
    return getCallbackValue(`${handler}("${value}");`);
  }
}
