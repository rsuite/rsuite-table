<!--start-code-->

```js
import React from 'react';
import { Table, Column, HeaderCell, Cell } from 'rsuite-table';
import 'rsuite-table/dist/css/rsuite-table.css';

const orders = [
  ['Maya Chen', 'Studio desk', 'Shipped', 840],
  ['Luca Rossi', 'Oak stool', 'Processing', 164],
  ['Ava Patel', 'Task chair', 'Delivered', 395],
  ['Ian Brooks', 'Wall shelf', 'Shipped', 219],
  ['Sofia Park', 'Reading lamp', 'Delivered', 136],
  ['Eli Martin', 'Desk mat', 'Processing', 48],
  ['Amira Reed', 'Storage unit', 'Shipped', 685],
  ['Owen Clark', 'Coat stand', 'Delivered', 195]
].map(([customer, product, status, total], i) => ({
  id: 1382 - i,
  customer,
  product,
  status,
  total
}));

const colors = {
  Delivered: ['#d9f6eb', '#09694d'],
  Shipped: ['#e4efff', '#225cba'],
  Processing: ['#fff0d7', '#905009']
};

function Orders() {
  const [query, search] = React.useState('');
  const [filter, select] = React.useState('All statuses');
  const [sort, orderBy] = React.useState(['id', 'desc']);
  const [key, direction] = sort;
  const rows = orders.filter(
    row =>
      (filter === 'All statuses' || row.status === filter) &&
      [row.customer, row.product, '#' + row.id]
        .join(' ')
        .toLowerCase()
        .includes(query.toLowerCase().trim())
  );
  rows.sort(
    (a, b) =>
      (direction === 'asc' ? 1 : -1) *
      String(a[key]).localeCompare(String(b[key]), 'en', { numeric: true })
  );

  return (
    <div className="orders">
      <div
        style={{
          display: 'flex',
          gap: 10,
          alignItems: 'center',
          flexWrap: 'wrap',
          marginBottom: 16
        }}
      >
        <strong style={{ marginRight: 'auto' }}>
          Orders <span aria-live="polite">({rows.length})</span>
        </strong>
        <input
          aria-label="Search orders"
          type="search"
          value={query}
          placeholder="Find an order…"
          onChange={e => search(e.target.value)}
        />
        <select aria-label="Filter by status" value={filter} onChange={e => select(e.target.value)}>
          {['All statuses', ...Object.keys(colors)].map(s => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <Table
        data={rows}
        height={325}
        rowHeight={53}
        headerHeight={44}
        rowKey="id"
        sortColumn={key}
        sortType={direction}
        onSortColumn={(key, dir) => orderBy([key, dir])}
        locale={{ emptyMessage: 'No matches. Try another name or status.' }}
      >
        <Column width={110} sortable fixed>
          <HeaderCell>Order</HeaderCell>
          <Cell dataKey="id">{row => '#' + row.id}</Cell>
        </Column>
        <Column flexGrow={2} minWidth={180} sortable>
          <HeaderCell>Customer</HeaderCell>
          <Cell dataKey="customer">
            {row => (
              <span>
                <span
                  aria-hidden="true"
                  style={{
                    display: 'inline-block',
                    background: ['#eae4ff', '#d9f6eb', '#fff0d7', '#e1edff'][row.id % 4],
                    color: '#314365',
                    fontSize: 11,
                    fontWeight: 600,
                    textAlign: 'center',
                    lineHeight: '28px',
                    width: 28,
                    borderRadius: '50%',
                    marginRight: 10
                  }}
                >
                  {row.customer
                    .split(' ')
                    .map(n => n[0])
                    .join('')}
                </span>
                {row.customer}
              </span>
            )}
          </Cell>
        </Column>
        <Column flexGrow={1} minWidth={145} sortable>
          <HeaderCell>Product</HeaderCell>
          <Cell dataKey="product" />
        </Column>
        <Column width={149} sortable>
          <HeaderCell>Status</HeaderCell>
          <Cell dataKey="status">
            {row => (
              <span
                style={{
                  background: colors[row.status][0],
                  color: colors[row.status][1],
                  padding: '4px 10px',
                  borderRadius: 15,
                  fontSize: 12,
                  fontWeight: 600
                }}
              >
                {row.status}
              </span>
            )}
          </Cell>
        </Column>
        <Column width={116} align="right" sortable>
          <HeaderCell>Total</HeaderCell>
          <Cell dataKey="total">{row => '$' + row.total.toFixed(2)}</Cell>
        </Column>
      </Table>
    </div>
  );
}

export default Orders;
```

<!--end-code-->
