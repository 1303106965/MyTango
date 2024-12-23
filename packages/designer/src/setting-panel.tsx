import React from 'react';
import { Box } from 'coral-system';
import { SettingForm, FormModel, SettingFormProps } from '@package/snwit-setting-form';
import { Panel } from '@package/snwit-ui';
import { clone, Dict, parseDndId } from '@package/snwit-helpers';
import { observer, useDesigner, useWorkspace } from '@package/snwit-context';
import { registerBuiltinSetters } from './setters';
import { updateBasic, updateEvents, updateStyles } from '@package/snwit-core';
import { useDispatch } from 'react-redux';
let registered = false;
if (!registered) {
  // 注册setter组件
  registerBuiltinSetters();
  registered = true;
}

export interface SettingPanelProps extends SettingFormProps {
  title?: React.ReactNode;
}

const headerProps = {
  fontSize: '18px',
};

export const SettingPanel = observer((props: SettingPanelProps) => {
  const workspace = useWorkspace();
  const designer = useDesigner();
  const dispatch = useDispatch();
  if (!designer.showRightPanel) {
    return <Box className="SettingPanel" />;
  }

  let display = 'flex';
  if (designer.activeView !== 'design' || designer.isPreview) {
    display = 'none';
  }

  const getSettingValue = (attributes: Record<string, string>) => {
    const ret: Dict = {};
    const keys = Object.keys(attributes);
    for (const key of keys) {
      if (/^data-/.test(key)) {
        continue;
      }
      ret[key] = attributes[key];
    }
    return ret;
  };

  const selectNode = workspace.selectSource.firstNode;
  const formValue = getSettingValue(workspace.selectSource.firstNode?.props || {});
  console.log(formValue, 'formValueformValueformValueformValue');
  // 边栏值发生改变时会触发模型更新,但是由于保存问题需要在此处解构
  const formModel = new FormModel(formValue, {
    onChange(name, value, field) {
      if (!name) {
        return;
      }
      if (name === 'tid' && workspace.activeViewModule.hasNodeByCodeId(value)) {
        // 存在重复的 tid，不支持修改
        return;
      }

      let firstName = name;
      let realValue = value;
      const namePaths = name.split('.');
      if (namePaths.length > 1) {
        firstName = namePaths[0];
        realValue = clone(formModel.getValue(firstName), false);
        if (!Object.keys(realValue).length) {
          realValue = undefined;
        }
      }
      // 分边栏配置的类型(属性,事件,样式)Redux和传递给组件
      const { detail } = field;
      switch (detail?.groupType) {
        case 'basic':
          dispatch(updateBasic({ id: selectNode.id, basic: { [firstName]: field.detail } }));
          break;
        case 'event':
          dispatch(updateEvents({ id: selectNode.id, events: { [firstName]: field.detail } }));
          break;
        case 'style':
          dispatch(updateStyles({ id: selectNode.id, styles: { [firstName]: field.detail } }));
          break;
        default:
          break;
      }
      if (!field) {
        // 针对 Form.Object 清空的情况
        workspace.updateSelectedNodeAttributes({ [firstName]: realValue });
      } else if (!field.error) {
        // 针对 Form.Item 变化的情况
        workspace.updateSelectedNodeAttributes(
          { [firstName]: realValue },
          field.detail?.relatedImports,
        );
      }
    },
  });

  const prototype = workspace.componentPrototypes.get(workspace.selectSource.first?.name);

  return (
    <Panel
      display={display}
      flexDirection="column"
      width="320px"
      borderLeft="solid"
      borderLeftColor="line2"
      bg="white"
      headerProps={headerProps}
      bodyProps={{
        overflowY: 'hidden',
      }}
      className="SettingPanel"
    >
      {prototype ? (
        <SettingForm
          key={workspace.selectSource.first.id}
          model={formModel}
          prototype={prototype}
          showIdentifier={{
            identifierKey: 'tid',
            getIdentifier: () => {
              // 直接拿当前的虚拟 id 作为 tid
              const { codeId } = parseDndId(workspace.selectSource.first.id);
              return codeId;
            },
          }}
          {...props}
        />
      ) : (
        <Box p="m">没有找到与该组件相关的配置信息</Box>
      )}
    </Panel>
  );
});
