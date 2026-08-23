import bcrypt from "bcryptjs";
import { PrismaClient, Role } from "@prisma/client";
const prisma = new PrismaClient();
const goals = [
    ["1.01", "أكاديمي واجتماعي", "أن يتمكن المستفيد من حسن الحضور والانتباه أثناء الجلسة"],
    ["1.02", "أكاديمي واجتماعي", "أن يتمكن المستفيد من أداء التحية"],
    ["1.03", "أكاديمي واجتماعي", "أن يتمكن المستفيد من الاستجابة للنداء عند سماع اسمه"],
    ["1.04", "أكاديمي واجتماعي", "أن يتمكن المستفيد من انتظار العنصر المفضل عندما يعرض عليه من قبل الأخصائي"],
    ["1.05", "أكاديمي واجتماعي", "أن يتمكن المستفيد من التقليد الحركي للحركات المعروضة عليه من قبل الأخصائي"],
    ["1.06", "أكاديمي واجتماعي", "أن يتمكن المستفيد من اتباع التعليمات البسيطة الموجهة إليه من قبل الأخصائي"],
    ["1.07", "أكاديمي واجتماعي", "أن يتمكن المستفيد من التمييز البصري البسيط"],
    ["1.08", "أكاديمي واجتماعي", "أن يتمكن المستفيد من التخطيط باتباع النماذج المقدمة إليه من قبل الأخصائي"],
    ["1.09", "أكاديمي واجتماعي", "أن يتمكن المستفيد من تلوين الأشكال المقدمة إليه مع مراعاة الحدود"],
    ["1.10", "أكاديمي واجتماعي", "أن يتمكن المستفيد من كتابة الحروف الهجائية المحددة مسبقا"],
    ["4.0", "العلاج الوظيفي", "أن يتمكن المستفيد من إكمال خطوات تسلسل مهمة غسل اليدين بنجاح"],
    ["4.01", "العلاج الوظيفي", "أن يتمكن المستفيد من إكمال خطوات تسلسل مهمة غسل الوجه بنجاح"],
    ["4.02", "العلاج الوظيفي", "أن يتمكن المستفيد من إكمال خطوات تسلسل مهمة تفريش الأسنان بنجاح"],
    ["4.03", "العلاج الوظيفي", "أن يتمكن المستفيد من إكمال خطوات تسلسل مهمة قص الأظافر بنجاح"],
    ["4.04", "العلاج الوظيفي", "أن يتمكن المستفيد من إكمال خطوات تسلسل مهمة لبس الملابس بنجاح"],
    ["4.05", "العلاج الوظيفي", "أن يتمكن المستفيد من إكمال خطوات تسلسل مهمة لبس الحذاء بنجاح"],
    ["4.06", "العلاج الوظيفي", "أن يتمكن المستفيد من إكمال خطوات تسلسل مهمة صنع شطيرة الجبنة بنجاح"],
    ["4.07", "العلاج الوظيفي", "أن يتمكن المستفيد من إكمال خطوات تسلسل مهمة تحضير الشاي بنجاح"],
    ["4.08", "العلاج الوظيفي", "أن يتمكن المستفيد من المسك الوظيفي للقلم والتخطيط في عدة اتجاهات"],
    ["6.0", "التخاطب", "أن يتمكن المستفيد من التواصل من خلال نظام تبادل الصور والرموز PECS"],
    ["6.01", "التخاطب", "أن يتمكن المستفيد من طلب العنصر المفضل"],
    ["6.02", "التخاطب", "أن يتمكن المستفيد من طلب وقت للاستراحة"],
    ["6.03", "التخاطب", "أن يتمكن المستفيد من التقليد الحركي للحركات المعروضة عليه من قبل الأخصائي"],
    ["6.04", "التخاطب", "أن يتمكن المستفيد من الاستجابة للتعليمات البسيطة الموجهة إليه من قبل الأخصائي"],
    ["6.05", "التخاطب", "أن يتمكن المستفيد من الإشارة إلى أجزاء الجسم المحددة من قبل الأخصائي"]
] as const;
const services = [
    ["التخاطب والنطق واللغة", "التخاطب", 45, 200],
    ["تعديل السلوك", "تعديل السلوك", 50, 220],
    ["العلاج الوظيفي", "العلاج الوظيفي", 45, 220],
    ["التكامل الحسي", "التكامل الحسي", 45, 220]
] as const;
async function seedReferenceData() {
    await prisma.branch.upsert({
        where: { code: "HAIL-MAIN" },
        update: {},
        create: { name: "حائل الرئيسي", code: "HAIL-MAIN" }
    });
    for (const [code, specialty, title] of goals) {
        await prisma.goal.upsert({
            where: { code },
            update: { specialty, title },
            create: { code, specialty, domain: specialty, title }
        });
    }
    for (const [name, specialty, durationMin, price] of services) {
        const existing = await prisma.service.findFirst({ where: { name } });
        if (!existing) {
            await prisma.service.create({ data: { name, specialty, durationMin, price } });
        }
    }
}
async function seedInitialAdmin() {
    const email = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
    const password = process.env.SEED_ADMIN_PASSWORD;
    if (!email && !password)
        return;
    if (!email || !password || password.length < 12) {
        throw new Error("SEED_ADMIN_EMAIL and a SEED_ADMIN_PASSWORD of at least 12 characters are required together");
    }
    const passwordHash = await bcrypt.hash(password, 12);
    await prisma.user.upsert({
        where: { email },
        update: {},
        create: {
            email,
            fullName: process.env.SEED_ADMIN_NAME?.trim() || "مدير النظام",
            role: Role.SUPER_ADMIN,
            passwordHash
        }
    });
}
async function main() {
    await seedReferenceData();
    await seedInitialAdmin();
}
main()
    .catch((error) => {
    console.error(error);
    process.exitCode = 1;
})
    .finally(async () => prisma.$disconnect());
