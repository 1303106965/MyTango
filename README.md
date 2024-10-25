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
