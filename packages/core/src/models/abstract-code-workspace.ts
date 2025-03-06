import {
  isStoreVariablePath,
  parseStoreVariablePath,
} from '@package/snwit-helpers';
import { makeObservable, observable, action } from 'mobx'; // 引入 MobX
import { inferFileType, getFilepath } from '../helpers';
import { TangoFile } from './file';
import { FileType } from '../types';
import { JsRouteConfigFile } from './js-route-config-file';
import { JsStoreEntryFile } from './js-store-entry-file';
import { JsViewFile } from './js-view-file';
import { JsLocalComponentsEntryFile } from './js-local-components-entry-file';
import { JsAppEntryFile } from './js-app-entry-file';
import { JsFile } from './js-file';
import { AbstractWorkspace, IWorkspaceInitConfig } from './abstract-workspace';
import { JsonFile } from './json-file';
import { JsStoreFile } from './js-store-file';

/**
 * 使用 MobX 响应式特性的 CodeWorkspace 抽象类
 */
export abstract class AbstractCodeWorkspace extends AbstractWorkspace {
  /**
   * 模型入口配置模块
   */
  storeEntryModule: JsStoreEntryFile;

  /**
   * 响应式状态管理模块集合
   * 键为模块名称，值为 `JsStoreFile` 实例
   */
  storeModules: Record<string, JsStoreFile>;

  constructor(options: IWorkspaceInitConfig) {
    super(options);
    makeObservable(this,{
      storeEntryModule: observable,
      storeModules: observable,
      addStoreFile: action,
      removeStoreModule: action,
      addStoreState: action,
      removeStoreState: action,
      removeStoreVariable: action,
      updateStoreVariable: action,
    }); // 初始化 MobX 响应式

    if (options?.files) {
      this.addFiles(options.files);
    }
  }


  /**
   * 添加文件到工作区
   * @param filename 文件名
   * @param code 文件内容
   * @param fileType 可选，文件类型
   */
  addFile(filename: string, code: string, fileType?: FileType) {
    if (!fileType && filename === this.entry) {
      fileType = FileType.JsAppEntryFile;
    }
    const moduleType = fileType || inferFileType(filename);
    const props = { filename, code, type: moduleType };
    let module;

    switch (moduleType) {
      case FileType.JsAppEntryFile:
        module = new JsAppEntryFile(this, props);
        this.jsAppEntryFile = module;
        break;
      case FileType.JsStoreEntryFile:
        module = new JsStoreEntryFile(this, props);
        this.storeEntryModule = module;
        break;
      case FileType.JsStoreFile:
         // 使用 MobX 响应式添加模块
         module = new JsStoreFile(this, props);
         this.storeModules = {
          ...this.storeModules,
          [module.name]: module,
        };
        break;
      case FileType.JsFile:
        module = new JsFile(this, props);
        break;
      case FileType.PackageJsonFile:
        module = new JsonFile(this, props);
        this.packageJson = module;
        break;
      case FileType.TangoConfigJsonFile:
        module = new JsonFile(this, props);
        this.tangoConfigJson = module;
        break;
      case FileType.JsonFile:
        module = new JsonFile(this, props);
        break;
      case FileType.JsLocalComponentsEntryFile:
        module = new JsLocalComponentsEntryFile(this, props);
        this.componentsEntryModule = module;
        break;
      case FileType.JsRouteConfigFile: {
        module = new JsRouteConfigFile(this, props);
        this.routeModule = module;
        // check if activeRoute exists
        const route = module.routes.find((item) => item.path === this.activeRoute);
        if (!route) {
          this.setActiveRoute(module.routes[0]?.path);
        }
        break;
      }
      case FileType.JsViewFile:
        module = new JsViewFile(this, props);
        break;
      case FileType.JsonFile:
        module = new JsonFile(this, props);
        break;
      default:
        module = new TangoFile(this, props);
    }
    this.files.set(filename, module);
  }

  /**
   * 添加状态管理模块文件
   * @param storeName 模块名称
   * @param code 模块代码
   */
  addStoreFile(storeName: string, code: string) {
    const filename = `/src/stores/${storeName}.js`;
    this.addFile(filename, code);

    if (!this.storeEntryModule) {
      this.addFile('/src/stores/index.js', '');
    }

    // 使用 MobX 响应式更新入口模块
    this.storeEntryModule.addStore(storeName).update();
  }

  /**
   * 删除模型文件
   * @param name 模型名称
   */
  removeStoreModule(name: string) {
    const filename = getFilepath(name, '/src/stores', '.js');

    // 使用 MobX 响应式更新入口模块和模块集合
    this.storeEntryModule.removeStore(name).update();
    this.removeFile(filename);
    delete this.storeModules[name];
    this.files.delete(filename);
  }

  /**
   * 添加模型属性
   * @param storeName 模型名称
   * @param stateName 状态变量名称
   * @param initValue 初始值
   */
  addStoreState(storeName: string, stateName: string, initValue: string) {
    this.storeModules[storeName]?.addState(stateName, initValue).update();
    console.log(this.storeModules,'this.storeModulesthis.storeModulesthis.storeModules');
  }

  /**
   * 删除模型属性
   * @param storeName 模型名称
   * @param stateName 状态变量名称
   */
  removeStoreState(storeName: string, stateName: string) {
    this.storeModules[storeName]?.removeState(stateName).update();
  }

  /**
   * 根据变量路径删除状态变量
   * @param variablePath
   */
  removeStoreVariable(variablePath: string) {
    const { storeName, variableName } = parseStoreVariablePath(variablePath);
    this.removeStoreState(storeName, variableName);
  }

  /**
   * 根据变量路径更新状态变量的值
   * @param variablePath 变量路径
   * @param code 变量代码
   */
  updateStoreVariable(variablePath: string, code: string) {
    if (isStoreVariablePath(variablePath)) {
      const { storeName, variableName } = parseStoreVariablePath(variablePath);
      this.storeModules[storeName]?.updateState(variableName, code).update();
    }
  }
}
