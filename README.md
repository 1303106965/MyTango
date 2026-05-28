# MyTango - 零代码 Android 应用设计器

基于网易 [Tango 低代码框架](https://netease.github.io/tango-site/zh-Hans/docs/intro) 二次开发，用于可视化搭建 Android 应用界面，支持一键打包 APK。

## 与 Tango 的关系

Tango 是网易云音乐开源的"源码进、源码出"低代码设计器框架。本项目在 Tango 基础上做了以下定制：

- 移除 `packages/sandbox` 独立包，沙箱代码合并到设计器内部，减少包依赖层级
- 新增 `server/` 目录，提供 Express 后端，支持将设计器项目打包为 Android APK
- 精简 UI：移除右边栏部分面板（Code 切换、ID Setter 等），优化交互流程
- 定制组件库：添加了 `snwit-android-components` 等自定义组件
- 使用 Redux Toolkit 管理应用层组件状态

## 项目结构

```
MyTango/
├── apps/
│   └── playground/          # 【主应用】低代码设计器的 Web 界面
│       ├── src/pages/       #   页面入口，组装设计器布局
│       ├── src/helpers/     #   示例文件、原型定义、辅助函数
│       └── src/components/  #   自定义组件
├── packages/                # 【框架核心】Tango 引擎的各模块
│   ├── core/                #   引擎内核：文件和节点模型、AST 操作、撤销重做
│   ├── designer/            #   设计器 UI：拖拽引擎、面板、工具栏、设置器
│   │   └── src/sandbox/     #   (原 packages/sandbox) 沙箱渲染，已合并到设计器
│   ├── context/             #   React Context 状态共享
│   ├── helpers/             #   公共工具函数和类型定义
│   ├── ui/                  #   公共 UI 组件
│   └── setting-form/        #   属性设置表单组件
├── server/                  # 【Android 构建服务】独立的 Express 后端
│   ├── server.js            #   SSE 推送构建进度 + APK 打包 API
│   └── RNProject/           #   React Native 项目模板
├── lerna.json               # Monorepo 管理（Lerna + Yarn Workspaces）
└── tsconfig.json            # 全局 TypeScript 路径别名
```

## 核心概念

### 设计器如何工作？

Tango 的核心理念是 **"源码进，源码出"**：

1. 源码文件（JSX/TSX/CSS）被加载到工作区
2. 引擎将代码解析为 AST（抽象语法树）
3. 画布上的拖拽、修改等操作会转化为对 AST 的增删改查
4. 修改后的 AST 重新生成代码，同步给沙箱渲染
5. 你看到的就是真实代码运行效果，保存的就是真实源码

### 沙箱是什么？

沙箱负责在浏览器中编译和运行应用代码，让画布能实时预览。工作原理：

- 页面嵌入 `<iframe>`，加载远程打包服务（`https://sanbox.snwit.com/`）
- 源代码通过 `postMessage` 发送给打包服务
- 打包服务编译代码后渲染在 iframe 中
- 设计器通过 `DndQuery` 查询 iframe 内 DOM 实现选中、拖拽

**本次改造**：沙箱代码已从独立包 `packages/sandbox` 迁移到 `packages/designer/src/sandbox/code-sandbox/`，不再作为单独包存在。

### server/ 是干什么的？

`server/` **不是**沙箱，是一个独立的后端服务，用于把设计器的项目打包成 Android APK：

| 步骤 | 说明 |
|------|------|
| 接收项目文件 | 设计器把当前工作区所有文件 POST 发给 server |
| 写入 RN 工程 | 将文件写入 `RNProject/` 目录 |
| 安装依赖 | 执行 `yarn install` |
| 打包 APK | 执行 Gradle `assembleRelease` |
| 推送进度 | 通过 SSE 实时把进度推回前端展示 |

简单说：**画布上拖拽做界面 → 点"发布"按钮 → server 打包成安卓 APK**。

### apps/playground 是什么？

这是**真正的项目入口**。`yarn start` 启动的就是它：

```
浏览器访问 https://local.snwit.com:6006/
     ↓
 apps/playground (React 应用)
     ↓
 组装 packages/ 各模块 → 显示可视化设计器界面
     ↓
 用户拖拽组件搭建界面
     ↓
 点击"发布" → server/ → 打包 APK
```

## 本地开发

### 环境要求

- Node.js >= 16
- Yarn >= 1.22
- HTTPS 证书（需配置本地域名 `local.snwit.com`）

### 安装和启动

```bash
# 安装依赖
yarn install

# 启动设计器
yarn start
# 访问 https://local.snwit.com:6006/

# 启动 Android 打包服务（另一个终端）
node server/server.js
# 运行在 http://localhost:3001
```

### 证书配置

开发环境使用 HTTPS，需要本地自签名证书并将 `local.snwit.com` 映射到 `127.0.0.1`。

生成证书：

```bash
# 生成私钥和 CSR
openssl req -newkey rsa:2048 -nodes -keyout local.snwit.com-key.pem -out local.snwit.com.csr

# 自签名生成证书
openssl x509 -req -in local.snwit.com.csr -signkey local.snwit.com-key.pem -out local.snwit.com.pem
```

将生成的 `.pem` 文件放到 `apps/playground/` 目录下，并在 `/etc/hosts` 中添加：

```
127.0.0.1 local.snwit.com
```

## 组件开发流程

1. 在 `snwit-android-components` 项目中进行组件开发（基于 React Native）
2. 在 `apps/playground/src/components/` 下创建组件的结构代码
3. 在 `apps/playground/src/helpers/prototypes.ts` 下配置组件的属性面板信息
4. 配置项 `IComponentProp` 主要包括：属性名、分组(basic/style/event/data/advanced)、默认值、设置器类型等

## 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | React 18 + TypeScript |
| 状态管理 | MobX (引擎层) + Redux Toolkit (应用层) |
| UI 组件 | Ant Design 4 + coral-system |
| 构建工具 | Umi + Lerna (Monorepo) |
| 代码处理 | Babel (AST 解析/生成) |
| 后端 | Express + SSE (APK 打包服务) |
| 沙箱渲染 | Sandpack (iframe + postMessage + 远程打包) |

## 参考

- [Tango 官方文档](https://netease.github.io/tango-site/zh-Hans/docs/intro)
- [Tango GitHub](https://github.com/netease/tango)
