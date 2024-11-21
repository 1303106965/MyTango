import React from 'react';
import { definePage } from '@music163/tango-boot'; // import * as Snwit from 'snwit-android-components';
import { Page, Section, Button } from 'snwit-android-components';

export default function App() {
  return (
    <Page title="测试apk安装后效果">
      <Section>
        <Button children="按钮" tid="button1" />
      </Section>
    </Page>
  );
}
