import { NextResponse } from "next/server";
import { requireApiPermission } from "@/lib/api-auth";
import { prisma } from "@/lib/prisma";
export async function GET() {
    const authorization = await requireApiPermission("invoices:view");
    if (authorization.response)
        return authorization.response;
    const data = await prisma.invoice.findMany({
        include: { beneficiary: true, items: true, payments: true },
        orderBy: { issuedAt: "desc" }
    });
    return NextResponse.json(data);
}
