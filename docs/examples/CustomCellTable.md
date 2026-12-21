### Custom Cell

<!--start-code-->

```js
import React from 'react';
import { Table, Column, HeaderCell, Cell } from 'rsuite-table';
import { Popover, Whisper } from 'rsuite';
import 'rsuite/dist/rsuite.min.css';
import 'rsuite-table/dist/css/rsuite-table.css';
const CheckCell = ({ rowData, onChange, checkedKeys, dataKey, ...props }) => {
  return (
    <Cell {...props} style={{ padding: 0 }}>
      <div style={{ lineHeight: '46px' }}>
        <input
          type="checkbox"
          aria-label={'Select row ' + rowData.id}
          value={rowData[dataKey]}
          onChange={onChange}
          checked={checkedKeys.some(item => item === rowData[dataKey])}
        />
      </div>
    </Cell>
  );
};

const NameCell = ({ rowData, dataKey, ...props }) => {
  const speaker = (
    <Popover title="Description">
      <p>
        <b>Name:</b> {`${rowData.firstName} ${rowData.lastName}`}{' '}
      </p>
      <p>
        <b>Email:</b> {rowData.email}{' '}
      </p>
      <p>
        <b>Company:</b> {rowData.company}{' '}
      </p>
      <p>
        <b>City:</b> {rowData.city}{' '}
      </p>
    </Popover>
  );

  return (
    <Cell rowData={rowData} {...props}>
      <Whisper placement="top" speaker={speaker}>
        <button type="button">{rowData[dataKey]}</button>
      </Whisper>
    </Cell>
  );
};

const InputCell = React.memo(({ rowData, data, value, onChange, ...props }) => {
  function handleChange(event) {
    onChange(rowData.id, event.target.value);
  }

  return (
    <Cell {...props}>
      <input
        aria-label={'Email for ' + rowData.firstName}
        value={data[rowData.id]}
        onChange={handleChange}
      />
    </Cell>
  );
});

const data = mockUsers(1000);
const App = () => {
  const [checkedKeys, setCheckedKeys] = React.useState([]);
  const [emailList, setEmailList] = React.useState(
    Object.fromEntries(data.map(item => [item.id, item.email]))
  );

  const handleCheckAll = React.useCallback(event => {
    const checked = event.target.checked;
    const keys = checked ? data.map(item => item.id) : [];
    setCheckedKeys(keys);
  }, []);

  const handleCheck = React.useCallback(
    event => {
      const checked = event.target.checked;
      const value = +event.target.value;
      const keys = checked ? [...checkedKeys, value] : checkedKeys.filter(item => item !== value);

      setCheckedKeys(keys);
    },
    [checkedKeys]
  );

  const handleEmailChange = React.useCallback((id, value) => {
    setEmailList(prevEmailList => {
      const nextMailList = { ...prevEmailList };
      nextMailList[id] = value;
      return nextMailList;
    });
  }, []);

  const [columnWidths, setColumnWidths] = React.useState({
    id: 80,
    firstName: 150,
    lastName: 150,
    email: 300
  });

  const handleColumnResize = (columnWidth, dataKey) => {
    setColumnWidths(prevColumnWidths => {
      const nextColumnWidths = { ...prevColumnWidths };
      nextColumnWidths[dataKey] = columnWidth;
      return nextColumnWidths;
    });
  };

  return (
    <Table height={400} data={data} headerHeight={50} virtualized>
      <Column width={50} align="center">
        <HeaderCell style={{ padding: 0 }}>
          <div style={{ lineHeight: '40px' }}>
            <input
              type="checkbox"
              aria-label="Select all rows"
              onChange={handleCheckAll}
              checked={checkedKeys.length === data.length}
            />
          </div>
        </HeaderCell>
        <CheckCell dataKey="id" checkedKeys={checkedKeys} onChange={handleCheck} />
      </Column>
      <Column width={columnWidths.id} align="center" resizable onResize={handleColumnResize}>
        <HeaderCell>ID</HeaderCell>
        <Cell dataKey="id" />
      </Column>
      <Column width={columnWidths.firstName} resizable onResize={handleColumnResize}>
        <HeaderCell>First Name</HeaderCell>
        <NameCell dataKey="firstName" />
      </Column>
      <Column width={columnWidths.lastName} resizable onResize={handleColumnResize}>
        <HeaderCell>Last Name</HeaderCell>
        <Cell dataKey="lastName" />
      </Column>

      <Column width={columnWidths.email} resizable onResize={handleColumnResize}>
        <HeaderCell>Email</HeaderCell>
        <InputCell dataKey="email" data={emailList} onChange={handleEmailChange} />
      </Column>
    </Table>
  );
};

export default App;
```

<!--end-code-->

Use a function inside `Cell` for a simple transformation. Create a separate cell component when it needs interactive controls or a popover.

```js
<Column width={200}>
  <HeaderCell>Contact</HeaderCell>
  <Cell>{row => <a href={'mailto:' + row.email}>{row.firstName}</a>}</Cell>
</Column>
```

When combining a custom `rowHeight` function with `renderRowExpanded`, include the height of the expanded content in the result for open rows.
