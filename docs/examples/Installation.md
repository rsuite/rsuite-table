<!--start-code-->

```js
import React from 'react';
import { Table, Column, HeaderCell, Cell } from 'rsuite-table';
import 'rsuite-table/dist/css/rsuite-table.css';

const products = [
  { id: 1, product: 'Oak stool', stock: 14 },
  { id: 2, product: 'Reading lamp', stock: 26 },
  { id: 3, product: 'Task chair', stock: 8 }
];

function Inventory() {
  return (
    <Table data={products} rowKey="id" autoHeight>
      <Column flexGrow={1} minWidth={136}>
        <HeaderCell>Product</HeaderCell>
        <Cell dataKey="product" />
      </Column>
      <Column width={110} align="right">
        <HeaderCell>In stock</HeaderCell>
        <Cell dataKey="stock" />
      </Column>
    </Table>
  );
}

export default Inventory;
```

<!--end-code-->
