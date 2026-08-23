# نشر النظام على Oracle VM

## البنية المقترحة

```text
Internet
   |
 HTTPS 443
   |
 Nginx
   |
 127.0.0.1:3000
   |
 Next.js
   |
 PostgreSQL 16
```

## متطلبات الخادم

- Ubuntu LTS
- Docker Engine وDocker Compose أو Node.js 22 مع PostgreSQL 16
- نطاق DNS موجه إلى الخادم
- شهادة TLS صالحة
- وصول SSH بالمفاتيح فقط

## قاعدة البيانات

PostgreSQL لا يعرض المنفذ `5432` للعامة. عند تشغيل التطبيق وقاعدة البيانات داخل Docker Compose يستخدم اتصال الخدمة الداخلي:

```text
postgresql://USER:PASSWORD@postgres:5432/DATABASE?schema=public
```

عند تشغيل PostgreSQL على نظام التشغيل مباشرة يستخدم عنوان الشبكة المحلي المناسب بدلا من اسم خدمة Docker.

## الأسرار

يحفظ ملف `.env` على الخادم فقط وبصلاحيات وصول مقيدة. لا ترفع أسرار الإنتاج إلى المستودع. يجب تغيير `AUTH_SECRET` عند الاشتباه في تعرضه، مع العلم أن تدويره ينهي الجلسات الحالية.

## النشر

```bash
docker compose build
docker compose up -d postgres
docker compose run --rm app npx prisma migrate deploy
docker compose run --rm app npm run db:seed
docker compose up -d app
```

## الشبكة

المنافذ العامة المطلوبة عادة:

- `80/tcp` لإعادة التوجيه إلى HTTPS
- `443/tcp` لتطبيق الويب
- `22/tcp` للإدارة مع تقييد المصدر عند الإمكان

لا يفتح `3000` أو `5432` للعامة.

## النسخ الاحتياطي

يشغل `scripts/backup.sh` من مجدول النظام بعد تعريف `DATABASE_URL`. تحفظ نسخة إضافية مشفرة خارج القرص الرئيسي، وتختبر عملية الاستعادة دوريا في بيئة منفصلة.

## فحوص ما بعد النشر

- نجاح `GET /api/health`
- إعادة توجيه HTTP إلى HTTPS
- منع الوصول إلى صفحات النظام دون جلسة
- التحقق من صلاحيات الأدوار
- اختبار إنشاء مستفيد وموعد مع منع التعارض
- اختبار النسخ الاحتياطي والاستعادة
- مراجعة سجلات التدقيق للعمليات الحساسة
