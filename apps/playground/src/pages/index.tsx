import React, { useEffect, useState } from 'react';
import { Box } from 'coral-system';
import { Button, Form, Input, Modal, Space, Steps, message } from 'antd';
import {
  Designer,
  DesignerPanel,
  SettingPanel,
  Sidebar,
  Toolbar,
  WorkspacePanel,
  WorkspaceView,
  CodeEditor,
  Sandbox,
  DndQuery,
  themeLight,
} from '@package/snwit-designer';
import { createEngine, Workspace, store } from '@package/snwit-core';
import prototypes from '../helpers/prototypes';
import { Logo, ProjectDetail, bootHelperVariables, emptyPageCode, sampleFiles } from '../helpers';
import {
  ApiOutlined,
  AppstoreAddOutlined,
  BuildOutlined,
  FunctionOutlined,
  PlusOutlined,
  createFromIconfontCN,
} from '@ant-design/icons';
import { Action, PackageOutlined } from '@package/snwit-ui';
import { Provider } from 'react-redux';
const { Step } = Steps;

const menuData = {
  common: [
    {
      title: '常用',
      items: [
        'Button',
        'Section',
        // 'Columns',
        // 'Column',
        'List',
        // 'Space',
        // 'Typography',
        // 'Title',
        // 'Paragraph',
        // 'Table',
        // 'Each',
      ],
    },
    // {
    //   title: '输入',
    //   items: ['Input', 'InputNumber', 'Select'],
    // },
    // {
    //   title: 'Formily表单',
    //   items: ['FormilyForm', 'FormilyFormItem', 'FormilySubmit', 'FormilyReset'],
    // },
    // {
    //   title: '数据展示',
    //   items: ['Comment'],
    // },
  ],
};

// 1. 实例化工作区
const workspace = new Workspace({
  entry: '/src/index.js',
  files: sampleFiles,
  prototypes,
});

// inject workspace to window for debug
(window as any).__workspace__ = workspace;

// 2. 引擎初始化
const engine = createEngine({
  workspace,
  menuData,
  defaultActiveView: 'design', // dual code design
});

// @ts-ignore
window.__workspace__ = workspace;

// 3. 沙箱初始化
const sandboxQuery = new DndQuery({
  context: 'iframe',
});

// 4. 图标库初始化（物料面板和组件树使用了 iconfont 里的图标）
createFromIconfontCN({
  scriptUrl: '//at.alicdn.com/t/c/font_2891794_151xsllxqd7.js',
});

/**
 * 5. 平台初始化，访问 https://local.snwit.com:6006/
 */
export default function App() {
  const [showNewPageModal, setShowNewPageModal] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [form] = Form.useForm();
  const publishApk = async () => {
    let projectFiles = workspace.listFiles();
    console.log(projectFiles);
    // setModalVisible(true);
    // await fetch('http://localhost:3001/create-expo-project', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ projectFiles: projectFiles /* 传入的文件数据 */ }),
    // }).catch((error) => console.error('请求失败', error));
  };

  const CreateExpoProjectModal = ({ visible, onClose }: any) => {
    const [current, setCurrent] = useState(0); // 当前步骤
    const [statusMessage, setStatusMessage] = useState(''); // 状态信息
    const [stepDescription, setStepDescription] = useState(''); // 步骤描述信息

    useEffect(() => {
      if (!visible) return;

      const eventSource = new EventSource('http://localhost:3001/event-stream');
      eventSource.onerror = (event) => {
        console.error('EventSource failed:', event);
        message.error('连接失败，请稍后重试。');
        eventSource.close();
        onClose();
      };

      eventSource.onmessage = (event) => {
        const data = JSON.parse(event.data);
        setStatusMessage(data.message); // 更新状态信息
        setStepDescription(data.message); // 更新当前步骤的描述信息
        if (data.step === 'create') {
          setCurrent(1);
          setStepDescription('正在创建 Expo 项目...');
        } else if (data.step === 'writeFiles') {
          setCurrent(2);
          setStepDescription('正在写入项目文件...');
        } else if (data.step === 'done') {
          setCurrent(3);
          setStepDescription('项目创建完成！');
          message.success('项目创建成功');
          eventSource.close();
          onClose();
        } else if (data.step === 'error') {
          setCurrent(0);
          setStepDescription('发生错误，请重试');
          message.error(data.message);
          eventSource.close();
        }
      };

      return () => {
        eventSource.close(); // 组件卸载时关闭连接
      };
    }, [visible, onClose]);

    return (
      <Modal title="发布安卓应用" visible={visible} onCancel={onClose} footer={null}>
        <Steps direction="vertical" current={current}>
          <Step title="初始化" description={current >= 1 ? '准备创建 Expo 项目' : '等待中...'} />
          <Step title="创建项目" description={current >= 1 ? stepDescription : '等待中...'} />
          <Step title="写入文件" description={current >= 2 ? stepDescription : '等待中...'} />
          <Step title="完成" description={current === 3 ? stepDescription : '等待中...'} />
        </Steps>
      </Modal>
    );
  };

  return (
    <Provider store={store}>
      <Designer
        theme={themeLight}
        engine={engine}
        config={{
          customActionVariables: bootHelperVariables,
          customExpressionVariables: bootHelperVariables,
        }}
        sandboxQuery={sandboxQuery}
      >
        <DesignerPanel
          logo={<Logo />}
          description={<ProjectDetail />}
          actions={
            <Box px="l">
              <Toolbar>
                <Toolbar.Item key="routeSwitch" placement="left" activeViews={['design']} />
                <Toolbar.Item key="addPage" placement="left" activeViews={['design']}>
                  <Action
                    tooltip="添加页面"
                    shape="outline"
                    icon={<PlusOutlined />}
                    onClick={() => setShowNewPageModal(true)}
                  />
                </Toolbar.Item>
                <Toolbar.Item key="history" placement="left" activeViews={['design']} />
                <Toolbar.Item key="preview" placement="left" activeViews={['design']} />
                <Toolbar.Item key="togglePanel" placement="right" activeViews={['design']} />
                <Toolbar.Item key="modeSwitch" placement="right" />
                <Toolbar.Separator />
                <Toolbar.Item placement="right">
                  <Space>
                    <Button type="primary" onClick={publishApk}>
                      发布
                    </Button>
                  </Space>
                </Toolbar.Item>
              </Toolbar>
              <Modal
                title="添加新页面"
                open={showNewPageModal}
                onCancel={() => setShowNewPageModal(false)}
                footer={null}
              >
                <Form
                  form={form}
                  onFinish={(values) => {
                    workspace.addViewFile(values.name, emptyPageCode);
                    setShowNewPageModal(false);
                  }}
                  layout="vertical"
                >
                  <Form.Item label="文件名" name="name" required rules={[{ required: true }]}>
                    <Input placeholder="请输入文件名" />
                  </Form.Item>
                  <Form.Item>
                    <Button type="primary" htmlType="submit">
                      提交
                    </Button>
                  </Form.Item>
                </Form>
              </Modal>
            </Box>
          }
        >
          <Sidebar>
            <Sidebar.Item
              key="components"
              label="组件"
              icon={<AppstoreAddOutlined />}
              widgetProps={{
                menuData,
              }}
            />
            <Sidebar.Item key="outline" label="结构" icon={<BuildOutlined />} />
            <Sidebar.Item
              key="variables"
              label="变量"
              icon={<FunctionOutlined />}
              isFloat
              width={800}
            />
            {/* <Sidebar.Item key="dataSource" label="接口" icon={<ApiOutlined />} isFloat width={800} />
          <Sidebar.Item
            key="dependency"
            label="依赖"
            icon={<PackageOutlined />}
            isFloat
            width={800}
          /> */}
          </Sidebar>
          <WorkspacePanel>
            {/* <WorkspaceView mode="code">
            <CodeEditor />
          </WorkspaceView> */}
            <WorkspaceView mode="design">
              <Sandbox
                bundlerURL="https://sanbox.snwit.com/"
                onMessage={(e: any) => {
                  if (e.type === 'done') {
                    const sandboxWindow: any = sandboxQuery.window;
                    if (sandboxWindow.TangoAntd) {
                      // if (sandboxWindow.TangoAntd.menuData) {
                      //   setMenuData(sandboxWindow.TangoAntd.menuData);
                      // }
                      if (sandboxWindow.TangoAntd.prototypes) {
                        workspace.setComponentPrototypes(sandboxWindow.TangoAntd.prototypes);
                      }
                    }
                    if (sandboxWindow.localTangoComponentPrototypes) {
                      workspace.setComponentPrototypes(sandboxWindow.localTangoComponentPrototypes);
                    }
                  }
                }}
                navigatorExtra={<Button size="small">保存</Button>}
              />
            </WorkspaceView>
          </WorkspacePanel>
          <SettingPanel />
        </DesignerPanel>
        <CreateExpoProjectModal visible={modalVisible} onClose={() => setModalVisible(false)} />
      </Designer>
    </Provider>
  );
}
