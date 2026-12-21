### Fill height

Force the height of the table to be equal to the height of its parent container. Cannot be used together with `autoHeight`.

<!--start-code-->

```js
import React from 'react';
import { Table, Column, HeaderCell, Cell } from 'rsuite-table';
import { Checkbox, Divider, Input, HStack } from 'rsuite';
import 'rsuite/dist/rsuite.min.css';
import 'rsuite-table/dist/css/rsuite-table.css';
const data = mockUsers(50);

const App = () => {
  const [height, setHeight] = React.useState(30);
  const [fillHeight, setFillHeight] = React.useState(false);

  return (
    <div>
      <HStack spacing={10} divider={<Divider vertical />}>
        <Checkbox
          checked={fillHeight}
          onChange={(_v, checked) => {
            setFillHeight(checked);
          }}
        >
          fillHeight
        </Checkbox>

        <HStack>
          <span>Container height:</span>
          <Input
            size="sm"
            style={{ width: 100, display: 'inline-block' }}
            onChange={setHeight}
            value={height}
          /> rem
        </HStack>
      </HStack>
      <hr />
      <div style={{ border: '1px solid red', height: `${height}rem` }}>
        <Table height={400} fillHeight={fillHeight} data={data}>
          <Column width={70} align="center">
            <HeaderCell>ID</HeaderCell>
            <Cell dataKey="id" />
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

          <Column width={200}>
            <HeaderCell>Company</HeaderCell>
            <Cell dataKey="company" />
          </Column>

          <Column width={200}>
            <HeaderCell>Email</HeaderCell>
            <Cell dataKey="email" />
          </Column>

          <Column width={200}>
            <HeaderCell>Phone</HeaderCell>
            <Cell dataKey="phone" />
          </Column>

          <Column width={200}>
            <HeaderCell>Age</HeaderCell>
            <Cell dataKey="age" />
          </Column>

          <Column width={200}>
            <HeaderCell>Amount</HeaderCell>
            <Cell dataKey="amount" />
          </Column>
        </Table>
      </div>
    </div>
  );
};
export default App;
```

<!--end-code-->
