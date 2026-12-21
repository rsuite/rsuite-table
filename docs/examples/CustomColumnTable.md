### Custom column

<!--start-code-->

```js
import React from 'react';
import { Table, Column, HeaderCell, Cell } from 'rsuite-table';
import 'rsuite-table/dist/css/rsuite-table.css';
const data = mockUsers(20);

const CustomColumn = React.forwardRef((props, ref) => {
  return <Column ref={ref} align="center" flexGrow={1} fullText {...props} />;
});

const App = () => {
  return (
    <Table height={400} data={data}>
      <CustomColumn align="left">
        <HeaderCell>ID</HeaderCell>
        <Cell dataKey="id" />
      </CustomColumn>

      <CustomColumn fixed>
        <HeaderCell>First Name</HeaderCell>
        <Cell dataKey="firstName" />
      </CustomColumn>

      <CustomColumn>
        <HeaderCell>Last Name</HeaderCell>
        <Cell dataKey="lastName" />
      </CustomColumn>

      <CustomColumn>
        <HeaderCell>City</HeaderCell>
        <Cell dataKey="city" />
      </CustomColumn>

      <Column flexGrow={2}>
        <HeaderCell>
          Company <code>flexGrow={2}</code>
        </HeaderCell>
        <Cell dataKey="company" />
      </Column>
    </Table>
  );
};

export default App;
```

<!--end-code-->
