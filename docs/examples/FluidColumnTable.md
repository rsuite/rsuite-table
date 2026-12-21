### Fluid column

<!--start-code-->

```js
import React from 'react';
import { Table, Column, HeaderCell, Cell } from 'rsuite-table';
import { Tabs } from 'rsuite';
import 'rsuite/dist/rsuite.min.css';
import 'rsuite-table/dist/css/rsuite-table.css';
const data = mockUsers(20);

const CustomTable = ({ flexGrow }) => {
  return (
    <>
      <Table height={400} data={data}>
        <Column width={50} align="center" fixed>
          <HeaderCell>ID</HeaderCell>
          <Cell dataKey="id" />
        </Column>

        <Column width={100} fixed>
          <HeaderCell>First Name</HeaderCell>
          <Cell dataKey="firstName" />
        </Column>

        <Column width={100} resizable>
          <HeaderCell>Last Name</HeaderCell>
          <Cell dataKey="lastName" />
        </Column>

        <Column
          flexGrow={flexGrow ? 1 : undefined}
          width={flexGrow ? undefined : 200}
          minWidth={130}
        >
          <HeaderCell>City {flexGrow ? <code>(flexGrow={1})</code> : null}</HeaderCell>
          <Cell dataKey="city" />
        </Column>

        <Column
          flexGrow={flexGrow ? 2 : undefined}
          width={flexGrow ? undefined : 200}
          minWidth={130}
        >
          <HeaderCell>Company {flexGrow ? <code>(flexGrow={2})</code> : null}</HeaderCell>
          <Cell dataKey="company" />
        </Column>
      </Table>
    </>
  );
};

const App = () => {
  return (
    <Tabs defaultActiveKey="1">
      <Tabs.Tab eventKey="1" title="flexGrow">
        <CustomTable flexGrow />
      </Tabs.Tab>
      <Tabs.Tab eventKey="2" title="no flexGrow">
        <CustomTable />
      </Tabs.Tab>
    </Tabs>
  );
};

export default App;
```

<!--end-code-->

Use numeric `flexGrow` weights to share the remaining width. In the first tab, Company receives twice the share of City. Set `minWidth` to protect the content on small screens. For user-resizable columns, choose a fixed width instead.

```js
<Column flexGrow={1} minWidth={130}>
  <HeaderCell>City</HeaderCell>
  <Cell dataKey="city" />
</Column>
<Column flexGrow={2} minWidth={130}>
  <HeaderCell>Company</HeaderCell>
  <Cell dataKey="company" />
</Column>
```
