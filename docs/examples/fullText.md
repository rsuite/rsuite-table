### Show full text of cells

<!--start-code-->

```js
import React from 'react';
import { Table, Column, HeaderCell, Cell } from 'rsuite-table';
import 'rsuite-table/dist/css/rsuite-table.css';
const data = mockUsers(20).map(user => ({
  ...user,
  note: user.firstName + ' requested a delivery update by email before the next shipment.'
}));

const App = () => {
  return (
    <div>
      <Table height={400} data={data} cellBordered rowHeight={34}>
        <Column width={130} fixed fullText>
          <HeaderCell>Name</HeaderCell>
          <Cell dataKey="name" />
        </Column>

        <Column width={300} fullText verticalAlign="middle">
          <HeaderCell>Contact note</HeaderCell>
          <Cell dataKey="note" />
        </Column>

        <Column width={130} fullText>
          <HeaderCell>City</HeaderCell>
          <Cell dataKey="city" />
        </Column>

        <Column width={130} fullText>
          <HeaderCell>Street</HeaderCell>
          <Cell dataKey="street" />
        </Column>

        <Column width={130} fullText>
          <HeaderCell>Company</HeaderCell>
          <Cell dataKey="company" />
        </Column>

        <Column width={130} fullText>
          <HeaderCell>Email</HeaderCell>
          <Cell dataKey="email" />
        </Column>
      </Table>
    </div>
  );
};

export default App;
```

<!--end-code-->
