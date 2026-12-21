### Custom Columns

<!--start-code-->

```js
import React from 'react';
import { Table, Column, HeaderCell, Cell, ColumnGroup } from 'rsuite-table';
import { Checkbox } from 'rsuite';
import 'rsuite/dist/rsuite.min.css';
import 'rsuite-table/dist/css/rsuite-table.css';
const App = () => {
  const [showColumns, setShowColumns] = React.useState(false);

  return (
    <div>
      <Checkbox checked={showColumns} onChange={(_, checked) => setShowColumns(checked)}>
        Show email and street
      </Checkbox>
      <Table
        classPrefix="rs-table"
        bordered
        cellBordered
        height={400}
        headerHeight={100}
        data={fakeDataForColSpan}
      >
        <Column width={70} align="center" verticalAlign="middle">
          <HeaderCell>ID</HeaderCell>
          <Cell dataKey="id" />
        </Column>

        <ColumnGroup
          header={'Basic Info'}
          align="center"
          verticalAlign="middle"
          groupHeaderHeight={40}
        >
          <React.Fragment>
            <Column width={120} resizable>
              <HeaderCell>First name</HeaderCell>
              <Cell dataKey="firstName" />
            </Column>

            <Column width={120} resizable>
              <HeaderCell>Last name</HeaderCell>
              <Cell dataKey="lastName" />
            </Column>
          </React.Fragment>

          {showColumns ? (
            <Column width={200} resizable>
              <HeaderCell>Email</HeaderCell>
              <Cell dataKey="email" />
            </Column>
          ) : null}
        </ColumnGroup>

        <Column width={100} resizable colSpan={2} verticalAlign="middle">
          <HeaderCell>City</HeaderCell>
          <Cell dataKey="city" />
        </Column>

        {showColumns ? (
          <Column width={100} resizable>
            <HeaderCell>Street</HeaderCell>
            <Cell dataKey="street" />
          </Column>
        ) : null}
      </Table>
    </div>
  );
};

export default App;
```

<!--end-code-->
