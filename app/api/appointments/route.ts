import { NextResponse } from "next/server";
import { z } from "zod";
import { requireApiPermission } from "@/lib/api-auth";
import { handleApiError } from "@/lib/api-response";
import { prisma } from "@/lib/prisma";
import { getClientIp } from "@/lib/request";
const createAppointmentSchema = z.object({
    beneficiaryId: z.string().min(1),
    planId: z.string().min(1).optional(),
    serviceId: z.string().min(1),
    specialistId: z.string().min(1),
    roomId: z.string().min(1),
    startsAt: z.coerce.date(),
    endsAt: z.coerce.date(),
    notes: z.string().trim().max(1000).optional()
}).refine((value) => value.endsAt > value.startsAt, {
    message: "وقت نهاية الموعد يجب أن يكون بعد وقت البداية",
    path: ["endsAt"]
});
export async function GET() {
    const authorization = await requireApiPermission("appointments:view");
    if (authorization.response)
        return authorization.response;
    const data = await prisma.appointment.findMany({
        include: { beneficiary: true, specialist: true, room: true, service: true },
        orderBy: { startsAt: "asc" }
    });
    return NextResponse.json(data);
}
export async function POST(request: Request) {
    const authorization = await requireApiPermission("appointments:create");
    if (authorization.response)
        return authorization.response;
    try {
        const input = createAppointmentSchema.parse(await request.json());
        const conflict = await prisma.appointment.findFirst({
            where: {
                status: { notIn: ["CANCELLED", "POSTPONED", "RESCHEDULED"] },
                startsAt: { lt: input.endsAt },
                endsAt: { gt: input.startsAt },
                OR: [{ specialistId: input.specialistId }, { roomId: input.roomId }]
            },
            select: { id: true, specialistId: true, roomId: true }
        });
        if (conflict) {
            return NextResponse.json({ error: "يتعارض الموعد مع حجز قائم للأخصائي أو الغرفة" }, { status: 409 });
        }
        const created = await prisma.$transaction(async (tx) => {
            const appointment = await tx.appointment.create({ data: input });
            await tx.auditLog.create({
                data: {
                    userId: authorization.session.userId,
                    action: "CREATE",
                    entity: "Appointment",
                    entityId: appointment.id,
                    ip: getClientIp(request)
                }
            });
            return appointment;
        });
        return NextResponse.json(created, { status: 201 });
    }
    catch (error) {
        return handleApiError(error);
    }
}
