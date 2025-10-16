import { registerWebModule, NativeModule } from 'expo';

import { RnPhoneModuleEvents } from './RnPhoneModule.types';

class RnPhoneModule extends NativeModule<RnPhoneModuleEvents> {
  PI = Math.PI;
  async setValueAsync(value: string): Promise<void> {
    this.emit('onChange', { value });
  }
  hello() {
    return 'Hello world! 👋';
  }
}

export default registerWebModule(RnPhoneModule, 'RnPhoneModule');
