import type { LucideIcon } from "lucide-react";
export function StatCard({ label, value, hint, icon: Icon }: {
    label: string;
    value: string;
    hint: string;
    icon: LucideIcon;
}) {
    return (<div className="card p-5">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-sm font-semibold text-slate-500">{label}</div>
          <div className="mt-2 text-3xl font-black text-navy-950">{value}</div>
          <div className="mt-2 text-xs text-slate-400">{hint}</div>
        </div>
        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-navy-50 text-navy-900">
          <Icon size={20}/>
        </div>
      </div>
    </div>);
}
