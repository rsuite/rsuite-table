### Expandable

<!--start-code-->

```js
import React from 'react';
import { Table, Column, HeaderCell, Cell } from 'rsuite-table';
import { Button, Toggle } from 'rsuite';
import 'rsuite/dist/rsuite.min.css';
import 'rsuite-table/dist/css/rsuite-table.css';
const rowKey = 'id';
const ExpandCell = ({ rowData, dataKey, expandedRowKeys, onChange, ...props }) => (
  <Cell {...props}>
    <Button
      size="xs"
      aria-label={'Toggle details for ' + rowData.firstName}
      aria-expanded={expandedRowKeys.includes(rowData[rowKey])}
      onClick={() => {
        onChange(rowData);
      }}
    >
      {expandedRowKeys.some(key => key === rowData[rowKey]) ? '-' : '+'}
    </Button>
  </Cell>
);

const data = mockUsers(20);

const ExpandedTable = () => {
  const [expandedRowKeys, setExpandedRowKeys] = React.useState([1]);

  const handleExpanded = (rowData, dataKey) => {
    let open = false;
    const nextExpandedRowKeys = [];

    expandedRowKeys.forEach(key => {
      if (key === rowData[rowKey]) {
        open = true;
      } else {
        nextExpandedRowKeys.push(key);
      }
    });

    if (!open) {
      nextExpandedRowKeys.push(rowData[rowKey]);
    }

    setExpandedRowKeys(nextExpandedRowKeys);
  };

  return (
    <Table
      shouldUpdateScroll={false}
      height={400}
      data={data}
      rowKey={rowKey}
      expandedRowKeys={expandedRowKeys}
      renderRowExpanded={rowData => {
        return (
          <div>
            <div
              style={{
                width: 60,
                height: 60,
                float: 'left',
                marginRight: 10,
                background: '#eee'
              }}
            >
              <img alt="" src={rowData.avatar} style={{ width: 60 }} />
            </div>
            <p>{rowData.email}</p>
            <p>{rowData.date}</p>
          </div>
        );
      }}
    >
      <Column width={70} align="center">
        <HeaderCell>#</HeaderCell>
        <ExpandCell dataKey="id" expandedRowKeys={expandedRowKeys} onChange={handleExpanded} />
      </Column>

      <Column width={130}>
        <HeaderCell>First Name</HeaderCell>
        <Cell dataKey="firstName" />
      </Column>

      <Column width={130}>
        <HeaderCell>Last Name</HeaderCell>
        <Cell dataKey="lastName" />
      </Column>

      <Column width={200}>
        <HeaderCell>City</HeaderCell>
        <Cell dataKey="city" />
      </Column>

      <Column width={200}>
        <HeaderCell>Street</HeaderCell>
        <Cell dataKey="street" />
      </Column>

      <Column width={300} verticalAlign="middle">
        <HeaderCell>Company</HeaderCell>
        <Cell dataKey="company" />
      </Column>
    </Table>
  );
};

export default ExpandedTable;
```

<!--end-code-->
