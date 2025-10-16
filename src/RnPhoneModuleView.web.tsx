import * as React from 'react';

import { RnPhoneModuleViewProps } from './RnPhoneModule.types';

export default function RnPhoneModuleView(props: RnPhoneModuleViewProps) {
  return (
    <div>
      <iframe
        style={{ flex: 1 }}
        src={props.url}
        onLoad={() => props.onLoad({ nativeEvent: { url: props.url } })}
      />
    </div>
  );
}
