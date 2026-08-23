import { Sidebar } from "@/components/sidebar";
export default function DashboardLayout({ children }: {
    children: React.ReactNode;
}) {
    return (<div className="min-h-screen">
      <Sidebar />
      <div className="mr-[280px] min-h-screen">{children}</div>
    </div>);
}
