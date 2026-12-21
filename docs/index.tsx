import React, { StrictMode } from 'react';
import ReactDOM from 'react-dom/client';
import {
  Popover,
  Whisper,
  Toggle,
  Button,
  ButtonGroup,
  Checkbox,
  Stack,
  Divider,
  Input,
  Loader,
  Placeholder,
  Tabs,
  VStack,
  HStack
} from 'rsuite';
import isFunction from 'lodash/isFunction';
import get from 'lodash/get';
import without from 'lodash/without';
import App from './App';
import { Table, Column, Cell, HeaderCell, ColumnGroup } from '../src';
import ArrowDownIcon from '@rsuite/icons/ArrowDown';
import ArrowUpIcon from '@rsuite/icons/ArrowUp';
import SortIcon from '@rsuite/icons/Sort';
import { useDrag, useDrop, DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';

import 'rsuite/Popover/styles/index.less';
import 'rsuite/Toggle/styles/index.less';
import 'rsuite/Grid/styles/index.less';
import 'rsuite/Button/styles/index.less';
import 'rsuite/ButtonGroup/styles/index.less';
import 'rsuite/Checkbox/styles/index.less';
import 'rsuite/Nav/styles/index.less';
import 'rsuite/Input/styles/index.less';
import 'rsuite/Stack/styles/index.less';
import 'rsuite/Divider/styles/index.less';
import 'rsuite/Tabs/styles/index.less';
import './less/index.less';

const dependencies = {
  Checkbox,
  Button,
  ButtonGroup,
  Popover,
  Whisper,
  Toggle,
  Table,
  Column,
  ColumnGroup,
  Cell,
  HeaderCell,
  isFunction,
  get,
  without,
  useDrag,
  useDrop,
  HTML5Backend,
  DndProvider,
  Stack,
  Divider,
  Input,
  Loader,
  ArrowDownIcon,
  ArrowUpIcon,
  SortIcon,
  Placeholder,
  Tabs,
  VStack,
  HStack
};

const root = ReactDOM.createRoot(document.getElementById('app') as HTMLDivElement);

root.render(
  <StrictMode>
    <App dependencies={dependencies} />
  </StrictMode>
);
