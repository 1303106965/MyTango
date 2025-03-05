import {
  isStoreVariablePath,
  parseStoreVariablePath,
} from '@package/snwit-helpers';
import { inferFileType, getFilepath } from '../helpers';
import { makeObservable, observable, action } from 'mobx'; 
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
 * CodeWorkspace 抽象基类
 */
export abstract class AbstractCodeWorkspace extends AbstractWorkspace {
  /**
   * 模型入口配置模块
   */
  storeEntryModule: JsStoreEntryFile;

  /**
   * 状态管理模块
   */
  storeModules: Record<string, JsStoreFile>;

  constructor(options: IWorkspaceInitConfig) {
    super(options);
    this.storeModules = {};
    if (options?.files) {
      this.addFiles(options.files);
    }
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
  }

  /**
   * 添加文件到工作区
   * @param filename 文件名
   * @param code 代码片段
   * @param fileType 模块类型
   */
  addFile(filename: string, code: string, fileType?: FileType) {
    if (!fileType && filename === this.entry) {
      fileType = FileType.JsAppEntryFile;
    }
    const moduleType = fileType || inferFileType(filename);
    const props = {filename,code,type: moduleType,};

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
      default:
        module = new TangoFile(this, props);
    }
    this.files.set(filename, module);
  }

  addStoreFile(storeName: string, code: string) {
    const filename = `/src/stores/${storeName}.js`;
    this.addFile(filename, code);
    if (!this.storeEntryModule) {
      this.addFile('/src/stores/index.js', '');
    }
    this.storeEntryModule.addStore(storeName).update();
  }

  /**
   * 添加新的模型文件
   * @deprecated 使用 addStoreFile 代替
   */
  addStoreModule(name: string, code: string) {
    this.addStoreFile(name, code);
  }

  /**
   * 删除模型文件
   * @param name
   */
  removeStoreModule(name: string) {
    const filename = getFilepath(name, '/src/stores', '.js');
    this.storeEntryModule.removeStore(name).update();
    this.removeFile(filename);
    delete this.storeModules[name];
    this.files.delete(filename);
  }

  /**
   * 添加模型属性
   * @param storeName
   * @param stateName
   * @param initValue
   */
  addStoreState(storeName: string, stateName: string, initValue: string) {
    this.storeModules[storeName]?.addState(stateName, initValue).update();
  }

  /**
   * 删除模型属性
   * @param storeName
   * @param stateName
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
