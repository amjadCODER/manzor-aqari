import { Prisma } from "@prisma/client";
import { NextResponse } from "next/server";
import { ZodError } from "zod";
export function handleApiError(error: unknown) {
    if (error instanceof ZodError) {
        return NextResponse.json({ error: error.flatten() }, { status: 400 });
    }
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === "P2002") {
            return NextResponse.json({ error: "توجد بيانات مسجلة بالقيمة نفسها" }, { status: 409 });
        }
    }
    console.error(error);
    return NextResponse.json({ error: "تعذر إكمال الطلب" }, { status: 500 });
}
