import { NativeModule, requireNativeModule } from 'expo';

import { RnPhoneModuleEvents } from './RnPhoneModule.types';

declare class RnPhoneModule extends NativeModule<RnPhoneModuleEvents> {
  PI: number;
  hello(): string;
  setValueAsync(value: string): Promise<void>;
}

// This call loads the native module object from the JSI.
export default requireNativeModule<RnPhoneModule>('RnPhoneModule');
