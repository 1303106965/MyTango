import { createContext } from '@package/snwit-helpers';
import type { DndQuery } from './dnd';

export interface IDesignerContext<S = any> {
  /**
   * 沙箱查询实例
   */
  sandboxQuery: DndQuery;
  /**
   * 预览沙箱查询实例
   */
  previewSandboxQuery: DndQuery;
}

const [DesignerProvider, useDesigner] = createContext<IDesignerContext>({
  name: 'DesignerContext',
});

export { DesignerProvider };

export const useSandboxQuery = () => {
  return useDesigner().sandboxQuery;
};

export const usePreviewSandboxQuery = () => {
  return useDesigner().previewSandboxQuery;
};
