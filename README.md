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

证书=》
生成证书和密钥： 使用 OpenSSL 来生成证书和密钥。打开终端并执行以下命令：

openssl req -x509 -nodes -days 365 -newkey rsa:2048 -keyout server.key -out server.crt
这会生成一个私钥文件 (server.key) 和证书文件 (server.crt)。你可以根据需要修改文件名。

合并证书和私钥为一个 .pem 文件： 如果你的项目需要 .pem 文件，你可以将 .key 和 .crt 合并成一个 .pem 文件：

cat server.crt server.key > server.pem
配置项目使用 .pem 文件： 具体的配置方式取决于你使用的开发环境和工具。假设你是在本地使用一个 Node.js 服务器，你可以像这样在代码中引用 .pem 文件：
如果你只有 local.snwit.com.pem 文件（证书文件），但没有对应的 local.snwit.com-key.pem（私钥文件），那通常说明你丢失了私钥，或者在生成证书时没有妥善保存私钥。

私钥通常是由你在生成证书时一同创建的，因此如果没有备份私钥，就无法生成完整的证书链。在这种情况下，你可以考虑以下两种方法：

方法一：重新生成证书和私钥
删除现有的证书和私钥文件（如果你没有备份私钥的话）。

重新生成新的证书和私钥：

使用 OpenSSL 重新生成新的私钥和证书，可以按以下步骤操作：

openssl req -newkey rsa:2048 -nodes -keyout local.snwit.com-key.pem -out local.snwit.com.csr
这个命令会创建一个新的私钥文件 local.snwit.com-key.pem 和一个证书签署请求文件 local.snwit.com.csr。

获取证书：

你可以将 local.snwit.com.csr 文件提交给一个证书颁发机构（CA），让他们签发一个正式的证书。

如果只是用于开发或测试，可以使用自签名证书：

openssl x509 -req -in local.snwit.com.csr -signkey local.snwit.com-key.pem -out local.snwit.com.pem
这条命令会使用私钥 local.snwit.com-key.pem 为证书签名并生成 local.snwit.com.pem 文件。