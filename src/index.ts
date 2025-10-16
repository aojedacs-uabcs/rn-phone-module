// Reexport the native module. On web, it will be resolved to RnPhoneModule.web.ts
// and on native platforms to RnPhoneModule.ts
export { default } from './RnPhoneModule';
export { default as RnPhoneModuleView } from './RnPhoneModuleView';
export * from  './RnPhoneModule.types';
