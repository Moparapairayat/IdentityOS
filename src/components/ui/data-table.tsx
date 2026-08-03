import type { ReactNode } from "react";

type DataTableColumn<T> = { key: keyof T; header: string; cell?: (item: T) => ReactNode };

export function DataTable<T extends { id: string }>({
  columns,
  data,
  emptyMessage,
}: {
  columns: DataTableColumn<T>[];
  data: T[];
  emptyMessage: string;
}) {
  return (
    <div className="overflow-x-auto rounded-xl border">
      <table className="w-full text-left text-sm">
        <thead className="bg-muted/40 text-muted-foreground border-b text-xs tracking-[0.08em] uppercase">
          <tr>
            {columns.map((column) => (
              <th
                key={String(column.key)}
                className="px-4 py-3 font-medium whitespace-nowrap"
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length ? (
            data.map((item) => (
              <tr key={item.id} className="border-b border-border/80 last:border-0 hover:bg-muted/40 transition-colors">
                {columns.map((column) => (
                  <td key={String(column.key)} className="px-4 py-3 whitespace-nowrap text-foreground">
                    {column.cell ? column.cell(item) : String(item[column.key])}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td
                className="text-muted-foreground px-4 py-10 text-center"
                colSpan={columns.length}
              >
                {emptyMessage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
