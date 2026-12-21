### Tree

<!--start-code-->

```js
import React from 'react';
import { Table, Column, HeaderCell, Cell } from 'rsuite-table';
import { Checkbox, Divider, HStack } from 'rsuite';
import 'rsuite/dist/rsuite.min.css';
import 'rsuite-table/dist/css/rsuite-table.css';
const counts = [2, 3, 3];
function vehicles(level = 0, parent = '') {
  return Array.from({ length: counts[level] }, (_, i) => {
    const value = parent + (i + 1);
    return {
      value,
      label: ['Brand', 'Series', 'Model'][level] + ' ' + value,
      price: '$' + (18000 + 2500 * i).toLocaleString('en-US'),
      rating: 2 + (i % 4),
      children: level < counts.length - 1 ? vehicles(level + 1, value + '-') : undefined
    };
  });
}
const data = vehicles();

const App = () => {
  const [tree, setTree] = React.useState(true);
  return (
    <div>
      <HStack spacing={10} divider={<Divider vertical />}>
        <Checkbox
          checked={tree}
          onChange={(_v, checked) => {
            setTree(checked);
          }}
        >
          isTree
        </Checkbox>
      </HStack>
      <hr />
      <Table
        virtualized
        isTree={tree}
        defaultExpandAllRows
        bordered
        cellBordered
        rowKey="value"
        height={400}
        data={data}
        /** shouldUpdateScroll: whether to update the scroll bar after data update **/
        shouldUpdateScroll={false}
      >
        <Column flexGrow={1} minWidth={230}>
          <HeaderCell>Vehicle 🚗</HeaderCell>
          <Cell dataKey="label" />
        </Column>
        <Column width={180}>
          <HeaderCell>Rating ⭐️</HeaderCell>
          <Cell>
            {rowData =>
              Array.from({ length: rowData.rating }).map((_, i) => <span key={i}>⭐️</span>)
            }
          </Cell>
        </Column>
        <Column width={100}>
          <HeaderCell>Price 💰</HeaderCell>
          <Cell dataKey="price" />
        </Column>
      </Table>
    </div>
  );
};

export default App;
```

<!--end-code-->
