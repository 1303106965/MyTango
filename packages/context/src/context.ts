import type { AbstractCodeWorkspace, Engine } from '@package/snwit-core';
import { IVariableTreeNode, createContext } from '@package/snwit-helpers';
import { observer } from 'mobx-react-lite';
export interface ITangoEngineContext {
  /**
   * 低代码引擎
   */
  engine: Engine;
  /**
   * 自定义配置数据
   */
  config?: {
    customActionVariables?: IVariableTreeNode[];
    customExpressionVariables?: IVariableTreeNode[];
  };
}

const [TangoEngineProvider, useTangoEngine] = createContext<ITangoEngineContext>({
  name: 'TangoEngineContext',
});

export { TangoEngineProvider };

/**
 * 获取 CodeWorkspace 实例
 * @returns
 */
export const useWorkspace = () => {
  return useTangoEngine()?.engine.workspace as AbstractCodeWorkspace;
};

export const useDesigner = () => {
  return useTangoEngine()?.engine.designer;
};

export const useWorkspaceData = () => {
  const ctx = useTangoEngine();
  const workspace = useWorkspace();
  const modelVariables: IVariableTreeNode[] = []; // 绑定变量列表
  const storeActionVariables: IVariableTreeNode[] = []; // 模型中的所有 actions
  const storeVariables: IVariableTreeNode[] = []; // 模型中的所有变量
  const pageStoreVariables: IVariableTreeNode[] = []; // 页面中的组件实例变量
  const serviceVariables: IVariableTreeNode[] = []; // 服务中的所有变量

  pageStoreVariables.push({
    title: 'pageStore',
    key: 'pageStore',
  });

  Object.values(workspace.storeModules).forEach((file) => {
    const prefix = `stores.${file.name}`;
  
    // 从 Redux slice 的解析中获取 states
    const states: IVariableTreeNode[] = file.states.map((item) => ({
      title: item.name,
      key: `${prefix}.${item.name}`,
      raw: item.code,
      showRemoveButton: true,
    }));
  
    modelVariables.push({
      title: file.name,
      key: prefix,
      selectable: false,
      children: states,
      showAddButton: true,
    });
  
    storeActionVariables.push({
      title: file.name,
      key: prefix,
      selectable: false,
    });
  
    storeVariables.push({
      title: file.name,
      key: prefix,
      selectable: false,
      children: [...states],
      showAddButton: true,
    });
  });

  // 路由选项列表
  const routeOptions = workspace.pages?.map((item) => ({
    label: `${item.name}  (${item.path})`,
    value: item.path,
  }));

  let actionVariables: IVariableTreeNode[] = [
    buildVariableOptions('变量数据', '$stores', storeActionVariables),
  ];

  if (ctx.config?.customActionVariables) {
    actionVariables = actionVariables.concat(ctx.config?.customActionVariables);
  }

  let expressionVariables: IVariableTreeNode[] = [
    buildVariableOptions('当前页面组件实例', '$pageStore', pageStoreVariables),
    buildVariableOptions('变量数据', '$stores', storeVariables),
  ];
  if (ctx.config?.customExpressionVariables) {
    expressionVariables = expressionVariables.concat(ctx.config?.customExpressionVariables);
  }

  return {
    modelVariables: [buildVariableOptions('数据模型', 'stores', modelVariables)],
    actionVariables,
    storeVariables,
    serviceVariables,
    expressionVariables,
    routeOptions,
  };
};

function buildVariableOptions(title: string, key: string, children: IVariableTreeNode[]) {
  return {
    key,
    title,
    children,
  };
}
