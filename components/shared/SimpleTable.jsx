export function SimpleTable({ columns, rows }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase text-slate-500">
          <tr>{columns.map((column) => <th key={column.key} className="px-4 py-3 font-semibold">{column.label}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id || row.name} className="border-t border-slate-100">
              {columns.map((column) => <td key={column.key} className="px-4 py-3 text-slate-700">{row[column.key] ?? "Insufficient data to calculate this metric."}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
