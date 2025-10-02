import type { Meta, StoryObj } from "@storybook/react";
import { DataTable } from "../components/components";

interface RowData {
  id: number;
  name: string;
  age: number;
}

const data: RowData[] = [
  { id: 1, name: "Alice", age: 24 },
  { id: 2, name: "Bob", age: 30 },
  { id: 3, name: "Charlie", age: 28 },
];

const columns = [
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "age", title: "Age", dataIndex: "age", sortable: true },
];

const meta: Meta<typeof DataTable<RowData>> = {
  title: "Components/DataTable",
  component: DataTable<RowData>,
};
export default meta;

type Story = StoryObj<typeof DataTable<RowData>>;

export const Default: Story = {
  args: {
    data,
    columns,
    selectable: true,
  },
};
