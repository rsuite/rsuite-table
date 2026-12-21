### Virtualized

<!--start-code-->

```js
import React from 'react';
import { Table, Column, HeaderCell, Cell } from 'rsuite-table';
import 'rsuite-table/dist/css/rsuite-table.css';
const data = mockUsers(10000);

const ImageCell = ({ rowData, dataKey, ...props }) => (
  <Cell {...props} style={{ padding: 0 }}>
    <div
      style={{
        width: 40,
        height: 40,
        background: '#f5f5f5',
        borderRadius: 6,
        marginTop: 2,
        overflow: 'hidden',
        display: 'inline-block'
      }}
    >
      <img alt="" src={rowData.avatar} width="40" />
    </div>
  </Cell>
);

const LargeListsTable = () => {
  const tableRef = React.useRef();
  return (
    <div>
      <Table virtualized height={600} data={data} ref={tableRef}>
        {({ Column, HeaderCell, Cell }) => (
          <>
            <Column width={70} align="center" fixed>
              <HeaderCell>ID</HeaderCell>
              <Cell dataKey="id" />
            </Column>

            <Column width={80} align="center">
              <HeaderCell>Avatar</HeaderCell>
              <ImageCell dataKey="avatar" />
            </Column>

            <Column width={130} fullText>
              <HeaderCell>First Name</HeaderCell>
              <Cell dataKey="firstName" />
            </Column>

            <Column width={130} fullText>
              <HeaderCell>Last Name</HeaderCell>
              <Cell dataKey="lastName" />
            </Column>

            <Column width={200} fullText>
              <HeaderCell>City</HeaderCell>
              <Cell dataKey="city" />
            </Column>

            <Column width={200} fullText>
              <HeaderCell>Street</HeaderCell>
              <Cell dataKey="street" />
            </Column>

            <Column width={200} fullText>
              <HeaderCell>Company</HeaderCell>
              <Cell dataKey="company" />
            </Column>

            <Column width={200} fullText>
              <HeaderCell>Phone</HeaderCell>
              <Cell dataKey="phone" />
            </Column>

            <Column width={200} fullText>
              <HeaderCell>Amount</HeaderCell>
              <Cell dataKey="amount" />
            </Column>

            <Column width={200} fullText>
              <HeaderCell>Age</HeaderCell>
              <Cell dataKey="age" />
            </Column>
          </>
        )}
      </Table>
      <button
        onClick={() => {
          tableRef.current.scrollTop(0);
        }}
      >
        Back to top
      </button>
    </div>
  );
};

export default LargeListsTable;
```

<!--end-code-->
