import React, { useState, useEffect } from 'react';
import tango, { definePage } from '@music163/tango-boot';
import { Page, Button } from 'snwit-android-components';
import '../stores/app';
const App = () => {
  console.log(tango, 'm');
  return (
    <Page
      title={tango.stores.app?.title}
      detail={{
        paramType: 'param',
        value: 'tango.stores.app?.title',
        selVar: 'tango.stores.app?.title',
        rawCode: 'tango.stores.app?.title',
      }}
    >
      <Button
        children="按钮"
        tid="button1"
        onClick={() => {
          tango.setStoreValue('app.title', '123123');
        }}
        detail={{
          func: 'setStoreValue',
          storeVar: 'tango.stores.app?.title',
          varValue: '123123',
        }}
      />
    </Page>
  );
};
export default definePage(App);
