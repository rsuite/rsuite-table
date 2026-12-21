### Sort

<!--start-code-->

```js
import React from 'react';
import { Table, Column, HeaderCell, Cell, ColumnGroup } from 'rsuite-table';
import ArrowUpIcon from '@rsuite/icons/ArrowUp';
import ArrowDownIcon from '@rsuite/icons/ArrowDown';
import SortIcon from '@rsuite/icons/Sort';
import 'rsuite-table/dist/css/rsuite-table.css';
const data = mockUsers(20);

const App = () => {
  const [sortColumn, setSortColumn] = React.useState('id');
  const [sortType, setSortType] = React.useState('asc');
  const sortData = () => {
    if (!sortColumn || !sortType) return data;
    const order = sortType === 'asc' ? 1 : -1;
    return [...data].sort(
      (a, b) =>
        order *
        String(a[sortColumn]).localeCompare(String(b[sortColumn]), 'en', {
          numeric: true,
          sensitivity: 'base'
        })
    );
  };

  const handleSortColumn = (column, direction) => {
    setSortColumn(column);
    setSortType(direction);
  };

  const renderSortIcon = sortType => {
    const iconStyle = { fontSize: 18 };

    if (sortType === 'asc') {
      return <ArrowUpIcon style={iconStyle} />;
    } else if (sortType === 'desc') {
      return <ArrowDownIcon style={iconStyle} />;
    }

    return <SortIcon style={iconStyle} />;
  };

  return (
    <Table
      height={400}
      headerHeight={80}
      bordered
      cellBordered
      data={sortData()}
      sortColumn={sortColumn}
      sortType={sortType}
      onSortColumn={handleSortColumn}
    >
      <Column width={70} align="center" fixed sortable verticalAlign="middle">
        <HeaderCell>ID</HeaderCell>
        <Cell dataKey="id" />
      </Column>

      <Column width={140} sortable verticalAlign="middle">
        <HeaderCell renderSortIcon={renderSortIcon}>
          First Name
          <p style={{ color: 'blue' }}>Custom sort icon</p>
        </HeaderCell>
        <Cell dataKey="firstName" />
      </Column>
      <Column width={130} sortable verticalAlign="middle">
        <HeaderCell>Last Name</HeaderCell>
        <Cell dataKey="lastName" />
      </Column>
      <ColumnGroup header={'Address'} align="center" verticalAlign="middle" groupHeaderHeight={30}>
        <Column width={200} sortable renderSortIcon={renderSortIcon}>
          <HeaderCell>
            City <span style={{ color: 'blue' }}>Custom sort icon</span>
          </HeaderCell>
          <Cell dataKey="city" />
        </Column>
        <Column width={200} sortable verticalAlign="middle">
          <HeaderCell>Street</HeaderCell>
          <Cell dataKey="street" />
        </Column>
      </ColumnGroup>

      <Column width={200} sortable verticalAlign="middle">
        <HeaderCell>Company</HeaderCell>
        <Cell dataKey="company" />
      </Column>

      <Column width={200} verticalAlign="middle">
        <HeaderCell>Email</HeaderCell>
        <Cell dataKey="email" />
      </Column>
    </Table>
  );
};

export default App;
```

<!--end-code-->
