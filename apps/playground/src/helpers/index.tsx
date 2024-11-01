import React from 'react';
import { Box, Group, Text } from 'coral-system';
import { Avatar, Space, Switch } from 'antd';
import {
  BranchesOutlined,
  MenuOutlined,
  QuestionCircleOutlined,
  AndroidOutlined,
} from '@ant-design/icons';
import { registerSetter } from '@package/snwit-designer';
import type { IVariableTreeNode } from '@package/snwit-helpers';
import { FooSetter } from '../components';
import { ToggleButton } from '@package/snwit-ui';

export * from './mock-files';

export const bootHelperVariables: IVariableTreeNode[] = [
  // {
  //   key: '$helpers',
  //   title: '工具函数',
  //   children: [
  //     {
  //       title: '设置变量值',
  //       key: '() => tango.setStoreValue("variableName", "variableValue")',
  //       type: 'function',
  //       help: '设置状态值，tango.setStoreValue("variableName", "variableValue")',
  //     },
  //     {
  //       title: '获取变量值',
  //       key: '() => tango.getStoreValue("variableName")',
  //       type: 'function',
  //       help: '获取状态值',
  //     },
  //     { title: '打开弹窗', key: '() => tango.openModal("")', type: 'function' },
  //     { title: '关闭弹窗', key: '() => tango.closeModal("")', type: 'function' },
  //     { title: '切换路由', key: '() => tango.navigateTo("/")', type: 'function' },
  //     {
  //       title: '拷贝到剪贴板',
  //       key: '() => tango.copyToClipboard("hello")',
  //       type: 'function',
  //     },
  //   ],
  // },
];

// 注册自定义 setter
registerSetter({
  name: 'fooSetter',
  component: FooSetter,
});

// // 平台 Logo
export function Logo() {
  return (
    <Box width="50px" display="flex" alignItems="center" justifyContent="center" fontSize="18px">
      {/* <ToggleButton
        shape="text"
        items={[
          { label: '回到首页', key: 'home' },
          { label: '文档', key: 'doc' },
          { label: '设置', key: 'setting' },
        ]}
      > */}
      <AndroidOutlined />
      {/* </ToggleButton> */}
    </Box>
  );
}

// 项目信息
export function ProjectDetail() {
  return (
    <Box display="flex" alignItems="center" columnGap="l">
      <Text className="ProjectName" fontSize="18px" fontWeight="bold" truncated>
        SNWIT 测试Demo
      </Text>
      {/* <Text className="BranchName" as="code" fontSize="14px" truncated>
        <BranchesOutlined /> feature/list
      </Text> */}
    </Box>
  );
}

export function SidebarFooter() {
  return (
    <Space direction="vertical" align="center">
      <QuestionCircleOutlined style={{ fontSize: 20 }} />
      <Avatar src="https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png" />
    </Space>
  );
}

interface ActionsProps {
  defaultChecked?: boolean;
  // eslint-disable-next-line react/no-unused-prop-types
  onChange?: (checked: boolean) => void;
}

// 平台核心行动点
export function Actions({ defaultChecked }: ActionsProps) {
  return (
    <Group spacingX="8px">
      <Switch defaultChecked={defaultChecked} checkedChildren="新版" unCheckedChildren="老版" />
    </Group>
  );
}
