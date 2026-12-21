/* eslint-disable @typescript-eslint/no-require-imports */
export type Example = {
  id: string;
  title: string;
  group: string;
  description: string;
  content?: { default: string };
};
export const examples: Example[] = [
  {
    id: 'overview',
    title: 'Overview',
    group: 'Get started',
    description: 'Filter and sort a live order history.',
    content: require('./examples/Overview.md')
  },
  {
    id: 'installation',
    title: 'Installation',
    group: 'Get started',
    description: 'Install the package, import the stylesheet and render your first table.',
    content: require('./examples/Installation.md')
  },
  {
    id: 'api',
    title: 'API reference',
    group: 'Get started',
    description: 'Search component props and methods by name, type or behavior.'
  },
  {
    id: 'sort',
    title: 'Sorting',
    group: 'Data and interaction',
    description:
      'Choose a column heading to sort text or numbers. The table reports the sort direction and your app orders the data.',
    content: require('./examples/SortTable.md')
  },
  {
    id: 'editable',
    title: 'Editable rows',
    group: 'Data and interaction',
    description: 'Edit a name, then save the row. Changes stay in local React state.',
    content: require('./examples/EditTable.md')
  },
  {
    id: 'custom-cell',
    title: 'Custom cells',
    group: 'Data and interaction',
    description: 'Select rows, hover over a name for details or edit a contact address in place.',
    content: require('./examples/CustomCellTable.md')
  },
  {
    id: 'expandable',
    title: 'Expandable rows',
    group: 'Data and interaction',
    description:
      'Reveal details without leaving the list. Use a stable row key to track which records are open.',
    content: require('./examples/Expanded.md')
  },
  {
    id: 'tree',
    title: 'Tree data',
    group: 'Data and interaction',
    description:
      'Expand a brand to see its series and models. Toggle tree mode to compare the top-level rows.',
    content: require('./examples/TreeTable.md')
  },
  {
    id: 'draggable-example',
    title: 'Drag and drop',
    group: 'Data and interaction',
    description:
      'Drag a row or column header to reorder the table. This example uses React DnD and its HTML5 backend.',
    content: require('./examples/DraggableTable.md')
  },
  {
    id: 'dynamic',
    title: 'Dynamic tables',
    group: 'Data and interaction',
    description: 'Add a row or column, reset the data and try scrolling with the table ref.',
    content: require('./examples/DynamicTable.md')
  },
  {
    id: 'update-data',
    title: 'Updating data',
    group: 'Data and interaction',
    description: 'Compare scroll behavior after replacing records, with and without fixed columns.',
    content: require('./examples/UpdateData.md')
  },
  {
    id: 'virtualized',
    title: 'Virtualized rows',
    group: 'Large datasets',
    description:
      'Scroll through 10,000 records. Virtualization keeps just the visible rows and a small buffer in the DOM.',
    content: require('./examples/Virtualized.md')
  },
  {
    id: 'big-tree',
    title: 'Virtualized tree',
    group: 'Large datasets',
    description: 'Explore 8,210 nodes in three levels with virtualized rendering.',
    content: require('./examples/BigTreeTable.md')
  },
  {
    id: 'infinite-loader',
    title: 'Infinite loading',
    group: 'Large datasets',
    description:
      'Scroll to the last rows to fetch another batch while retaining the current records.',
    content: require('./examples/InfiniteLoader.md')
  },
  {
    id: 'fixed-column',
    title: 'Fixed columns',
    group: 'Columns and cells',
    description: 'Scroll horizontally to keep identifiers and actions visible at the edges.',
    content: require('./examples/FixedColumnTable.md')
  },
  {
    id: 'fluid',
    title: 'Fluid widths',
    group: 'Columns and cells',
    description: 'Share available space between columns using flexGrow.',
    content: require('./examples/FluidColumnTable.md')
  },
  {
    id: 'resizable',
    title: 'Resizable columns',
    group: 'Columns and cells',
    description: 'Drag a header divider to resize a column.',
    content: require('./examples/ResizableColumnTable.md')
  },
  {
    id: 'column-group',
    title: 'Column groups',
    group: 'Columns and cells',
    description: 'Organize related fields under a shared header.',
    content: require('./examples/ColumnGroupTable.md')
  },
  {
    id: 'custom-column',
    title: 'Reusable columns',
    group: 'Columns and cells',
    description: 'Share alignment, sizing and truncation settings across columns.',
    content: require('./examples/CustomColumnTable.md')
  },
  {
    id: 'custom-columns',
    title: 'Conditional columns',
    group: 'Columns and cells',
    description: 'Toggle a group of optional fields without rebuilding the table.',
    content: require('./examples/CustomColumns.md')
  },
  {
    id: 'colspan-cell',
    title: 'Column spans',
    group: 'Columns and cells',
    description: 'Merge adjacent cells horizontally when the following values are empty.',
    content: require('./examples/ColspanTable.md')
  },
  {
    id: 'rowspan-cell',
    title: 'Row spans',
    group: 'Columns and cells',
    description: 'Group repeated city and street values vertically.',
    content: require('./examples/RowspanTable.md')
  },
  {
    id: 'word-wrap',
    title: 'Word wrap',
    group: 'Columns and cells',
    description: 'Let long values flow onto additional lines.',
    content: require('./examples/WordWrapTable.md')
  },
  {
    id: 'show-full-text',
    title: 'Full text',
    group: 'Columns and cells',
    description: 'Hover over truncated content to read the full value.',
    content: require('./examples/fullText.md')
  },
  {
    id: 'automatic-height',
    title: 'Automatic height',
    group: 'Layout and states',
    description: 'Change the number of records and compare the height constraints.',
    content: require('./examples/AutoHeightTable.md')
  },
  {
    id: 'fill-height',
    title: 'Fill height',
    group: 'Layout and states',
    description: 'Resize the parent and compare the table with fillHeight enabled.',
    content: require('./examples/FillHeightTable.md')
  },
  {
    id: 'affix-header',
    title: 'Sticky header',
    group: 'Layout and states',
    description: 'Scroll the page to keep column names below the documentation toolbar.',
    content: require('./examples/AffixTable.md')
  },
  {
    id: 'affix-horizontal-scrollbar',
    title: 'Sticky scrollbar',
    group: 'Layout and states',
    description: 'Keep the horizontal scrollbar accessible on a long page.',
    content: require('./examples/AffixHorizontalScrollbar.md')
  },
  {
    id: 'hidden-header',
    title: 'Hidden header',
    group: 'Layout and states',
    description: 'Hide column headings for compact, self-explanatory lists.',
    content: require('./examples/HideTableHeader.md')
  },
  {
    id: 'loading',
    title: 'Loading states',
    group: 'Layout and states',
    description: 'Try the built-in indicator, a custom loader and a skeleton placeholder.',
    content: require('./examples/LoadingTable.md')
  },
  {
    id: 'empty',
    title: 'Empty state',
    group: 'Layout and states',
    description: 'Provide a clear message when no records match.',
    content: require('./examples/EmptyDataTable.md')
  }
];
