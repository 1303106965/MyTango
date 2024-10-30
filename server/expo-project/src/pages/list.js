import React from "react";
import { definePage } from "@music163/tango-boot";
import {
  Page,
  Section,
  Box,
  Button,
  Input,
  FormilyForm,
  FormilyFormItem,
  Table,
} from "@music163/antd";
import { Space } from "@music163/antd";
class App extends React.Component {
  render() {
    return (
      <Page>
        <Button children="按钮" tid="button1" />
      </Page>
    );
  }
}
export default definePage(App);
