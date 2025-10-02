import { render, screen } from "@testing-library/react";
import { DataTable } from "../components/components";

interface RowData { id: number; name: string; }

const data: RowData[] = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
];

const columns = [
  { key: "name", title: "Name", dataIndex: "name" as const },
];

test("renders DataTable rows", () => {
  render(<DataTable<RowData> data={data} columns={columns} />);
  expect(screen.getByText("Alice")).toBeInTheDocument();
  expect(screen.getByText("Bob")).toBeInTheDocument();
});
