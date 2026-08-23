import { Topbar } from "./topbar";
export async function ModuleShell({ title, description, children, actions }: {
    title: string;
    description: string;
    children: React.ReactNode;
    actions?: React.ReactNode;
}) {
    return (<>
      <Topbar title={title}/>
      <main className="p-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black text-navy-950">{title}</h2>
            <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-500">{description}</p>
          </div>
          {actions}
        </div>
        {children}
      </main>
    </>);
}
