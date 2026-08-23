import { NextResponse } from "next/server";
import { requireApiPermission } from "@/lib/api-auth";
import { prisma } from "@/lib/prisma";
export async function GET() {
    const authorization = await requireApiPermission("goals:view");
    if (authorization.response)
        return authorization.response;
    const goals = await prisma.goal.findMany({
        orderBy: [{ specialty: "asc" }, { code: "asc" }]
    });
    return NextResponse.json(goals);
}
