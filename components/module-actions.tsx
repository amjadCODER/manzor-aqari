import { Download, Filter, Plus } from "lucide-react";

export function ModuleActions() {
    return (
        <div className="flex gap-2">
            <button className="btn-secondary"><Filter size={16} />تصفية</button>
            <button className="btn-secondary"><Download size={16} />تصدير</button>
            <button className="btn-primary"><Plus size={16} />إضافة جديد</button>
        </div>
    );
}
