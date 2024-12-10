import React from "react";
import { definePage } from "@music163/tango-boot"; // import * as Snwit from 'snwit-android-components';
import { Page, Section, Button } from "snwit-android-components";
export default function App() {
  return (
    <Page
      title={tango.stores.app?.title}
      detail={{
        paramType: "param",
        value: "tango.stores.app?.title",
        selVar: "tango.stores.app?.title",
        rawCode: "tango.stores.app?.title",
      }}
    >
      <Button
        children="按钮"
        tid="button1"
        onClick={() => {
          tango.setStoreValue("app.title", "123");
        }}
        detail={{
          func: "setStoreValue",
          storeVar: "tango.stores.app?.title",
          varValue: "123",
        }}
      />
    </Page>
  );
}
