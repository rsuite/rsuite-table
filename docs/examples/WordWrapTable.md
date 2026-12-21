### Word wrap

<!--start-code-->

```js
import React from 'react';
import { Table, Column, HeaderCell, Cell } from 'rsuite-table';
import 'rsuite-table/dist/css/rsuite-table.css';
const fakeData = mockUsers(20).map(user => ({
  ...user,
  street: user.street + ', Floor 2, West Building, Lakeside Business Park'
}));

const App = () => {
  const [data, setData] = React.useState(fakeData);
  const [wordWrap, setWordWrap] = React.useState('break-all');
  return (
    <div>
      <button
        onClick={() => {
          setData([]);
        }}
      >
        Clear
      </button>
      {' | '}
      <button
        onClick={() => {
          setData(fakeData);
        }}
      >
        Reset
      </button>
      <select
        aria-label="Word wrapping"
        value={wordWrap}
        onChange={e => {
          let value = e.target.value;

          if (value === '' || value == 'true') {
            value = Boolean(value);
          }

          setWordWrap(value);
        }}
      >
        <option value="">false</option>
        <option value={true}>true</option>
        <option value="break-all">break-all</option>
        <option value="break-word">break-word</option>
        <option value="keep-all">keep-all</option>
      </select>
      <hr />
      <Table wordWrap={wordWrap} height={400} data={data}>
        <Column width={70} align="center" fixed>
          <HeaderCell>ID</HeaderCell>
          <Cell dataKey="id" />
        </Column>

        <Column width={140} fixed>
          <HeaderCell>First Name</HeaderCell>
          <Cell dataKey="firstName" />
        </Column>

        <Column width={130}>
          <HeaderCell>Last Name</HeaderCell>
          <Cell dataKey="lastName" />
        </Column>

        <Column width={130}>
          <HeaderCell>City</HeaderCell>
          <Cell dataKey="city" />
        </Column>

        <Column width={130}>
          <HeaderCell>Street</HeaderCell>
          <Cell dataKey="street" />
        </Column>

        <Column width={130}>
          <HeaderCell>Company</HeaderCell>
          <Cell dataKey="company" />
        </Column>

        <Column width={100}>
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
