// import React from "react";
// import { definePage } from "@music163/tango-boot"; // import * as Snwit from 'snwit-android-components';
// import {
//   Page,
//   Section,
//   Button,
//   List,
//   ListItem,
// } from "snwit-android-components";
// console.log(
//   Page,
//   "snwit-android-componentssnwit-android-componentssnwit-android-components"
// );
// export default function App() {
//   return (
//     <Page>
//       <Button children="按钮" tid="button1" />
//       <List
//         dataSource={[
//           { id: "bd7acbea-c1b1-46c2-aed5-3ad53abb28ba", title: "First Item" },
//           { id: "3ac68afc-c605-48d3-a4f8-fbd91aa97f63", title: "Second Item" },
//           { id: "58694a0f-3da1-471f-bd96-145571e29d72", title: "Third Item" },
//         ]}
//         tid="list1"
//       >
//         <ListItem />
//         <ListItem />
//       </List>
//     </Page>
//   );
// }
import React from 'react';
// import { definePage } from '@music163/tango-boot'; // import * as Snwit from 'snwit-android-components';
import { Page, Button } from 'snwit-android-components';
// import { Button } from '../../node_modules/snwit-android-components/lib/esm/components/index.js';
// import { Section } from '../../node_modules/snwit-android-components/lib/esm/components/section.js';
// import { Page } from '../../node_modules/snwit-android-components/lib/esm/components/page.js';
// import {
//   List,
//   ListItem,
// } from '../../node_modules/snwit-android-components/lib/esm/components/list.js';
export default function App() {
  return (
    <Page title="123" subTitle="啊打发">
      <Button children="按钮" />
      {/* <Section title="啊手动阀">
      </Section> */}
      {/* <List
        dataSource={[
          {
            id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
            title: 'First Ite123m',
          },
          { id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63', title: 'Second Item' },
          { id: '58694a0f-3da1-471f-bd96-145571e29d72', title: 'Third Item' },
        ]}
        tid="list1"
      >
        <ListItem />
        <ListItem />
      </List> */}
    </Page>
  );
}
