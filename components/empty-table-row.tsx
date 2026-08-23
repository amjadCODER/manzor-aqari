export function EmptyTableRow({ colSpan, message = "لا توجد بيانات متاحة" }: {
    colSpan: number;
    message?: string;
}) {
    return (<tr>
      <td colSpan={colSpan} className="py-10 text-center text-sm text-slate-500">{message}</td>
    </tr>);
}
