import { NextResponse } from "next/server";
import { z } from "zod";
import { requireApiPermission } from "@/lib/api-auth";
import { handleApiError } from "@/lib/api-response";
import { prisma } from "@/lib/prisma";
import { getClientIp } from "@/lib/request";
const createBeneficiarySchema = z.object({
    nationalId: z.string().trim().min(4).max(30),
    fullName: z.string().trim().min(2).max(160),
    birthDate: z.coerce.date(),
    gender: z.enum(["MALE", "FEMALE"]),
    nationality: z.string().trim().max(80).optional(),
    phone: z.string().trim().max(30).optional(),
    branchId: z.string().min(1),
    referralSource: z.string().trim().max(160).optional(),
    requestReason: z.string().trim().max(1000).optional()
});
export async function GET() {
    const authorization = await requireApiPermission("beneficiaries:view");
    if (authorization.response)
        return authorization.response;
    const data = await prisma.beneficiary.findMany({
        orderBy: { createdAt: "desc" },
        include: { guardians: { include: { guardian: true } }, branch: true }
    });
    return NextResponse.json(data);
}
export async function POST(request: Request) {
    const authorization = await requireApiPermission("beneficiaries:create");
    if (authorization.response)
        return authorization.response;
    try {
        const input = createBeneficiarySchema.parse(await request.json());
        const duplicate = await prisma.beneficiary.findUnique({ where: { nationalId: input.nationalId } });
        if (duplicate) {
            return NextResponse.json({ error: "يوجد ملف مسجل بنفس رقم الهوية أو الإقامة" }, { status: 409 });
        }
        const created = await prisma.$transaction(async (tx) => {
            const sequence = await tx.sequenceCounter.upsert({
                where: { key: "beneficiary-file" },
                update: { value: { increment: 1 } },
                create: { key: "beneficiary-file", value: 1001 }
            });
            const beneficiary = await tx.beneficiary.create({
                data: { ...input, fileNo: `M-${String(sequence.value).padStart(6, "0")}` }
            });
            await tx.auditLog.create({
                data: {
                    userId: authorization.session.userId,
                    action: "CREATE",
                    entity: "Beneficiary",
                    entityId: beneficiary.id,
                    ip: getClientIp(request)
                }
            });
            return beneficiary;
        });
        return NextResponse.json(created, { status: 201 });
    }
    catch (error) {
        return handleApiError(error);
    }
}
