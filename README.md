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

发布npm包,本地登录 npm login (如果本地镜像源有修改改为官方镜像源)
本地登录可以 禁用 SSL 检查（只在信任网络环境下使用） npm config set strict-ssl false
如果提示一直超时或者代理问题可以 直接在命令中提供凭据 有时可以将用户名、密码和邮箱直接传入登录命令，以减少交互性输入引发的超时问题：npm login --registry=https://registry.npmjs.org --scope=@your-scope --always-auth
其中 @your-scope 是你的 npm 作用域。如果你的账号没有作用域，可以省略 --scope。
if(typeof window === "undefined"){
return false
}
页面状态 tango\packages\designer\src\sidebar\outline-panel\index.tsx StateTree

变量
packages\designer\src\components\variable-tree-modal.tsx
-VariableTree

事件层级关系
设置变量
SettingPanel => SettingForm(form.tsx) => form-item => event-setter => selstore-setter
保存的事件数据通过SettingPanel的getSettingValue获取到选中节点的相关数据后在form-model管理
为什么会触发

表单验证
form-model中的validate()

在 MobX 中，makeObservable 是一个用于将类中的字段和方法变成响应式的函数。它的作用是让 MobX 能够追踪该类中哪些属性是响应式的（observable），哪些方法是可以修改状态的（action），哪些属性是衍生计算出来的（computed）。

makeObservable 的作用
声明响应式属性 (observable)： 使用 observable 可以让 MobX 追踪对象的属性，以便在这些属性发生变化时，相关的组件或计算属性能够重新渲染或更新。

声明计算属性 (computed)： 使用 computed 可以声明那些基于其他响应式数据计算得出的值。这些值会在依赖的响应式数据变化时自动更新。

声明动作方法 (action)： 使用 action 声明方法，表示该方法会修改状态。MobX 会优化这些方法的执行，确保在执行时不会产生不必要的副作用（例如不必要的计算或渲染）。
