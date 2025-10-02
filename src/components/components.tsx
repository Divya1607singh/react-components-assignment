import React from "react";

// InputField Props
export interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: "filled" | "outlined" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const InputField: React.FC<InputFieldProps> = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled,
  invalid,
  variant = "outlined",
  size = "md",
}) => {
  const baseStyles =
    "rounded-md border focus:outline-none w-full transition";
  const sizeStyles =
    size === "sm" ? "px-2 py-1 text-sm" :
    size === "lg" ? "px-4 py-3 text-lg" :
    "px-3 py-2";
  const variantStyles =
    variant === "filled"
      ? "bg-gray-100 border-gray-300 focus:ring-2 focus:ring-blue-400"
      : variant === "ghost"
      ? "bg-transparent border-none border-b focus:ring-1 focus:ring-blue-400"
      : "border-gray-300 focus:ring-2 focus:ring-blue-400";
  const invalidStyles = invalid ? "border-red-500 focus:ring-red-500" : "";
  const disabledStyles = disabled ? "bg-gray-100 cursor-not-allowed opacity-60" : "";

  return (
    <div className="flex flex-col gap-1">
      {label && <label className="font-medium">{label}</label>}
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={[baseStyles, sizeStyles, variantStyles, invalidStyles, disabledStyles].join(" ")}
        aria-invalid={invalid}
        aria-disabled={disabled}
      />
      {helperText && !invalid && <p className="text-xs text-gray-500">{helperText}</p>}
      {invalid && errorMessage && <p className="text-xs text-red-500">{errorMessage}</p>}
    </div>
  );
};

// DataTable Props
export interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
}

export function DataTable<T extends { id: string | number }>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
}: DataTableProps<T>) {
  const [selected, setSelected] = React.useState<T[]>([]);
  const [sortKey, setSortKey] = React.useState<string | null>(null);
  const [sortAsc, setSortAsc] = React.useState(true);

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  const sortedData = React.useMemo(() => {
    if (!sortKey) return data;
    return [...data].sort((a, b) => {
      const valA = a[sortKey as keyof T];
      const valB = b[sortKey as keyof T];
      if (valA < valB) return sortAsc ? -1 : 1;
      if (valA > valB) return sortAsc ? 1 : -1;
      return 0;
    });
  }, [data, sortKey, sortAsc]);

  const toggleSelect = (row: T) => {
    let updated: T[];
    if (selected.includes(row)) {
      updated = selected.filter(r => r !== row);
    } else {
      updated = selectable === "single" ? [row] : [...selected, row];
    }
    setSelected(updated);
    onRowSelect?.(updated);
  };

  if (loading) return <div className="p-4 text-center">Loading...</div>;
  if (!data.length) return <div className="p-4 text-center">No data available</div>;

  return (
    <table className="min-w-full border border-gray-200">
      <thead className="bg-gray-100">
        <tr>
          {selectable && <th className="px-2 py-2"></th>}
          {columns.map(col => (
            <th
              key={col.key}
              className="px-4 py-2 text-left cursor-pointer select-none"
              onClick={() => col.sortable && handleSort(col.key)}
            >
              {col.title}
              {sortKey === col.key && (sortAsc ? " ↑" : " ↓")}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {sortedData.map(row => (
          <tr key={row.id} className="border-t">
            {selectable && (
              <td className="px-2 py-2">
                <input
                  type="checkbox"
                  checked={selected.includes(row)}
                  onChange={() => toggleSelect(row)}
                />
              </td>
            )}
            {columns.map(col => (
              <td key={col.key} className="px-4 py-2">
                {String(row[col.dataIndex])}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
