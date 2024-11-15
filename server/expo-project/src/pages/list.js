import React from 'react';
// import { definePage } from '@music163/tango-boot'; // import * as Snwit from 'snwit-android-components';
import { Text } from '../../node_modules/snwit-android-components/lib/cjs/components/text';
import { Button } from '../../node_modules/snwit-android-components/lib/esm/components/button.js';
import { Section } from '../../node_modules/snwit-android-components/lib/esm/components/section.js';
import { Page } from '../../node_modules/snwit-android-components/lib/esm/components/page.js';
import {
  List,
  ListItem,
} from '../../node_modules/snwit-android-components/lib/esm/components/list.js';
import { View } from 'react-native';
// import { Page, Section, Button, List, ListItem } from 'snwit-android-components';
export default function App() {
  return (
    <Page title="asdf" bg="#ce3939">
      <Section title="asdasd">
        <Button children="按钮" tid="button1" />
      </Section>
      <List
        dataSource={[
          {
            id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
            title: 'First Itasdaem',
          },
          { id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63', title: 'Second Item' },
          { id: '58694a0f-3da1-471f-bd96-145571e29d72', title: 'Third Item' },
        ]}
        tid="list1"
      >
        <ListItem />
        <ListItem />
      </List>
    </Page>
  );
  // return (
  //   <View>
  //     <Button children="按钮" tid="button1" />
  //   </View>
  // );
}
