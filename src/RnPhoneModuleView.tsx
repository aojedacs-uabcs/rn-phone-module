import { requireNativeView } from 'expo';
import * as React from 'react';

import { RnPhoneModuleViewProps } from './RnPhoneModule.types';

const NativeView: React.ComponentType<RnPhoneModuleViewProps> =
  requireNativeView('RnPhoneModule');

export default function RnPhoneModuleView(props: RnPhoneModuleViewProps) {
  return <NativeView {...props} />;
}
