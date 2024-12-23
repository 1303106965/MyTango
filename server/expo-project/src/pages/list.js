import React, { useState, useEffect } from "react";
import tango, { definePage } from "snwit-boot";
import { Page, Button, List } from "snwit-android-components";
import "../stores/app";
const App = () => {
  return (
    <Page title="Page">
      <Button
        children="按钮"
        tid="button1"
        style={{ backgroundColor: "#251b1b" }}
        isText={true}
      />
      <List
        dataSource={[
          { id: "bd7acbea-c1b1-46c2-aed5-3ad53abb28ba", title: "First Item" },
          { id: "3ac68afc-c605-48d3-a4f8-fbd91aa97f63", title: "Second Item" },
          { id: "58694a0f-3da1-471f-bd96-145571e29d72", title: "Third Item" },
        ]}
        tid="list1"
        bordered={false}
      ></List>
    </Page>
  );
};
export default definePage(App);
