### Column Group

<!--start-code-->

```js
import React from 'react';
import { Table, Column, HeaderCell, Cell, ColumnGroup } from 'rsuite-table';
import 'rsuite-table/dist/css/rsuite-table.css';
const App = () => {
  return (
    <Table
      classPrefix="rs-table"
      bordered
      cellBordered
      height={400}
      headerHeight={100}
      data={mockUsers(20)}
    >
      <Column width={70} fixed align="center" verticalAlign="middle">
        <HeaderCell>ID</HeaderCell>
        <Cell dataKey="id" />
      </Column>

      <ColumnGroup
        header={'Basic Info'}
        align="center"
        verticalAlign="middle"
        groupHeaderHeight={40}
      >
        <Column width={120} resizable>
          <HeaderCell>First name</HeaderCell>
          <Cell dataKey="firstName" />
        </Column>

        <Column width={120} resizable>
          <HeaderCell>Last name</HeaderCell>
          <Cell dataKey="lastName" />
        </Column>

        <Column width={200} resizable>
          <HeaderCell>Email</HeaderCell>
          <Cell dataKey="email" />
        </Column>
      </ColumnGroup>
      <ColumnGroup header="Location" align="center">
        <Column width={130} resizable>
          <HeaderCell>City</HeaderCell>
          <Cell dataKey="city" />
        </Column>
        <Column width={200} resizable>
          <HeaderCell>Street</HeaderCell>
          <Cell dataKey="street" />
        </Column>
      </ColumnGroup>
      <Column width={200} verticalAlign="middle">
        <HeaderCell>Company</HeaderCell>
        <Cell dataKey="company" />
      </Column>
    </Table>
  );
};

export default App;
```

<!--end-code-->
