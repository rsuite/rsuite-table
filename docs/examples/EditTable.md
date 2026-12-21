### Editable

<!--start-code-->

```js
import React from 'react';
import { Table, Column, HeaderCell, Cell } from 'rsuite-table';
import 'rsuite-table/dist/css/rsuite-table.css';
const EditCell = ({ rowData, dataKey, onChange, ...props }) => {
  return (
    <Cell {...props}>
      {rowData.status === 'EDIT' ? (
        <input
          aria-label={dataKey}
          style={{ width: '100%' }}
          defaultValue={rowData[dataKey]}
          onChange={event => {
            onChange && onChange(rowData.id, dataKey, event.target.value);
          }}
        />
      ) : (
        rowData[dataKey]
      )}
    </Cell>
  );
};

const ActionCell = ({ rowData, dataKey, onClick, ...props }) => {
  return (
    <Cell {...props}>
      <button
        type="button"
        onClick={() => {
          onClick && onClick(rowData.id);
        }}
      >
        {rowData.status === 'EDIT' ? 'Save' : 'Edit'}
      </button>
    </Cell>
  );
};

const fakeData = mockUsers(20);

const App = () => {
  const [data, setData] = React.useState(fakeData);
  const handleChange = (id, key, value) => {
    setData(rows => rows.map(row => (row.id === id ? { ...row, [key]: value } : row)));
  };

  const handleEditState = id => {
    setData(rows =>
      rows.map(row => (row.id === id ? { ...row, status: row.status ? null : 'EDIT' } : row))
    );
  };

  return (
    <Table height={400} data={data} shouldUpdateScroll={false}>
      <Column width={200}>
        <HeaderCell>First Name</HeaderCell>
        <EditCell dataKey="firstName" onChange={handleChange} />
      </Column>

      <Column width={200}>
        <HeaderCell>Last Name</HeaderCell>
        <EditCell dataKey="lastName" onChange={handleChange} />
      </Column>

      <Column width={300}>
        <HeaderCell>Email</HeaderCell>
        <EditCell dataKey="email" onChange={handleChange} />
      </Column>

      <Column flexGrow={1}>
        <HeaderCell>Action</HeaderCell>
        <ActionCell dataKey="id" onClick={handleEditState} />
      </Column>
    </Table>
  );
};

export default App;
```

<!--end-code-->
