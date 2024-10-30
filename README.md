二次封装
节点操作
删除节点 core removeSelectedNode()
拖拽
components-panel.tsx handleDragStart =>
选中组件 => workspace.selectSource.select(data)
为什么需要去查找元素和父元素呢?
designer/dnd-query.ts => getDraggableParents
画布结构
workspace-panel -> workspace-view -> Simulator -> Viewport -> DesignSandbox
右边栏结构 SettingPanel => SettingForm(form.tsx) => form-item
画布右侧组件 tango\packages\designer\src\setters\*
注册右边栏组件 registerBuiltinSetters()
右边栏获取setter packages\setting-form\src\form-item.tsx => getSetter
工具函数 apps\playground\src\helpers
变量弹窗 服务函数 packages\context\src\context.ts => IVariableTreeNode,IVariableTreeNode
切换编辑状态 tango\packages\setting-form\src\form-item.tsx => isCodeSetter
变量操作 packages\core\src\models\abstract-code-workspace.ts
