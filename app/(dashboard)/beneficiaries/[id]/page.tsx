import { Calendar, FileText, Phone, ShieldCheck, UserRound } from "lucide-react";
import { notFound } from "next/navigation";
import { ModuleShell } from "@/components/module-shell";
import { formatDate } from "@/lib/format";
import { requirePagePermission } from "@/lib/page-auth";
import { labelFor } from "@/lib/labels";
import { prisma } from "@/lib/prisma";
export default async function BeneficiaryProfile({ params }: {
    params: Promise<{
        id: string;
    }>;
}) {
    await requirePagePermission("beneficiaries:view");
    const { id } = await params;
    const beneficiary = await prisma.beneficiary.findUnique({
        where: { id },
        include: {
            guardians: { include: { guardian: true } },
            consents: true,
            assessments: { orderBy: { assessedAt: "desc" }, take: 1 },
            plans: { include: { specialist: true, services: { include: { service: true } } }, orderBy: { createdAt: "desc" }, take: 1 },
            appointments: true
        }
    });
    if (!beneficiary)
        notFound();
    const guardian = beneficiary.guardians[0]?.guardian;
    const consent = beneficiary.consents[0];
    const latestAssessment = beneficiary.assessments[0];
    const currentPlan = beneficiary.plans[0];
    const completedSessions = beneficiary.appointments.filter((item) => item.status === "COMPLETED").length;
    const initials = beneficiary.fullName.split(/\s+/).slice(0, 2).map((part) => part.charAt(0)).join(" ");
    return <ModuleShell title="ملف المستفيد" description="المحور الرئيسي الذي ترتبط به التقييمات والخطط والجلسات والباقات والفواتير."><div className="grid gap-6 xl:grid-cols-[360px_1fr]"><aside className="card p-6"><div className="grid h-20 w-20 place-items-center rounded-3xl bg-navy-100 text-2xl font-black text-navy-900">{initials}</div><h2 className="mt-5 text-xl font-black">{beneficiary.fullName}</h2><div className="mt-1 text-sm text-slate-500">{beneficiary.fileNo} • {labelFor(beneficiary.status)}</div><div className="mt-6 space-y-3 text-sm"><div className="flex gap-3"><UserRound size={17}/>ولي الأمر: {guardian?.fullName || "—"}</div><div className="flex gap-3"><Phone size={17}/>{guardian?.phone || beneficiary.phone || "—"}</div><div className="flex gap-3"><Calendar size={17}/>تاريخ الميلاد: {formatDate(beneficiary.birthDate)}</div><div className="flex gap-3"><ShieldCheck size={17}/>موافقة العلاج: {consent?.treatment ? "معتمدة" : "غير معتمدة"}</div></div></aside><section className="space-y-6"><div className="grid gap-4 md:grid-cols-3">{[["آخر تقييم", latestAssessment?.score == null ? "—" : `${latestAssessment.score}%`], ["الجلسات المكتملة", String(completedSessions)], ["جلسات الخطة", currentPlan ? String(currentPlan.sessionsCount) : "—"]].map(([label, value]) => <div className="card p-5" key={label}><div className="text-xs text-slate-500">{label}</div><div className="mt-2 text-2xl font-black text-navy-950">{value}</div></div>)}</div><div className="card p-6"><div className="flex items-center gap-2"><FileText size={18}/><h3 className="font-black">ملخص الحالة والخطة</h3></div><div className="mt-5 grid gap-4 md:grid-cols-2"><div><div className="label">الخدمات</div><div className="mt-1 font-semibold">{currentPlan?.services.map(({ service }) => service.name).join("، ") || "—"}</div></div><div><div className="label">الأخصائي المسؤول</div><div className="mt-1 font-semibold">{currentPlan?.specialist?.fullName || "—"}</div></div><div><div className="label">تاريخ المراجعة</div><div className="mt-1 font-semibold">{formatDate(currentPlan?.reviewDate)}</div></div><div><div className="label">الجهة الدافعة</div><div className="mt-1 font-semibold">{labelFor(currentPlan?.payerType)}</div></div></div></div></section></div></ModuleShell>;
}
