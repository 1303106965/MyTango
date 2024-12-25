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

组件开发流程
tips: 不管什么组件首先一定是从react-native中导入的组件,自定义组件也要严格按照react-native的要求实现

1. 在项目snwit-android-components中进行组件的开发
2. 在src/components下以组件名称创建文件的前端结构代码并在index文件里导出
3. 在src/prototypes下进行组件边栏配置
4. 主要配置信息export interface IComponentProp<T = any> {
   /**
   _ 属性名
   _/
   name: string;
   /**
   _ 属性中文名
   _/
   title?: string;
   /**
   _ 属性提示信息
   _/
   tip?: string;
   /**
   _ 属性的分组
   _ - basic 常用属性
   _ - style 样式属性
   _ - advanced 高级属性
   _ - event 事件属性
   _ - data 数据属性
   _/
   group?: 'basic' | 'event' | 'style' | 'data' | 'advanced';
   /\*\*
   _ 帮助文档链接地址
   _ @example https://foo.bar/help
   _/
   docs?: string;
   /**
   _ 组件默认展示的值
   _/
   defaultValue?: any;
   /**
   _ 首次拖拽后用来初始化组件的属性值
   _ @example "str" 字符串
   _ @example 1 数字
   _ @example "{() => {}}" 函数
   _ @example "{1}" 表达式
   _ @example "%random()%" 内置命令
   _/
   initValue?: any;
   /\*\*
   _ 如果是对象属性，这里声明子属性列表
   _/
   props?: IComponentProp[];
   /\*\*
   _ 输入提示
   _/
   placeholder?: string;
   /\*\*
   _ 如果没提供 initValue，是否自动初始化
   _/
   autoInitValue?: boolean;
   /\*\*
   _ 自动补全的提示值，仅对 ExpressionSetter 有效
   _/
   autoCompleteOptions?: string[];
   /\*\*
   _ value 的模板，一般用于函数类型的属性，便于 setter 用来拼装返回值
   _ @example "(arg1, arg2, arg3) => { {{content}}}"
   _/
   template?: string;
   /**
   _ 设置器
   _/
   setter?: string;
   /**
   _ 传递给设置器的属性
   _/
   setterProps?: T;
   /**
   _ 动态设置传递给 setter 的属性
   _ @deprecated 请使用 getProp 代替
   \*/
   getSetterProps?: (form: any) => T;
   /**
   _ 动态设置属性，覆盖已有的 prop 对象
   _/
   getProp?: (form: any) => Partial<Omit<IComponentProp<T>, 'getProp'>>;
   /**
   _ 配置项的可选值，setterProps.options 的简写
   _/
   options?: IOptionItem[];
   /**
   _ 是否禁用变量绑定
   _/
   disableVariableSetter?: boolean;
   /**
   _ 动态设置表单项是否展示
   _/
   getVisible?: (form: any) => boolean;
   /**
   _ 表单值校验逻辑
   _/
   validate?: ComponentPropValidate;
   /\*\*
   _ 标记属性是否已废弃
   _/
   deprecated?: boolean | string;
   }
5.

使用redux的状态
添加组件配置
dispatch(addComponent({ id: 'button1' }));
更新组件属性
dispatch(updateAttributes({ id: 'button1', attributes: { text: 'Click me' } }));
更新组件事件
dispatch(updateEvents({ id: 'button1', events: { onClick: () => console.log('Clicked!') } }));
更新组件样式
dispatch(updateStyles({ id: 'button1', styles: { color: 'red', fontSize: '16px' } }));
删除组件
dispatch(removeComponent({ id: 'button1' }));
获取完整组件配置
在需要保存时，可以从 Redux Store 获取所有组件配置：
const componentsConfig = useSelector((state: RootState) => state.components.components);


anzhuang 