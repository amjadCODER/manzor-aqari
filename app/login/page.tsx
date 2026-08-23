"use client";
import { FormEvent, useState } from "react";
import { ShieldCheck } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
export default function LoginPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError("");
        setSubmitting(true);
        const form = new FormData(event.currentTarget);
        const response = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: form.get("email"), password: form.get("password") })
        });
        if (!response.ok) {
            const body = await response.json().catch(() => ({ error: "تعذر تسجيل الدخول" }));
            setError(body.error || "تعذر تسجيل الدخول");
            setSubmitting(false);
            return;
        }
        const destination = searchParams.get("next") || "/dashboard";
        router.replace(destination.startsWith("/") ? destination : "/dashboard");
        router.refresh();
    }
    return (<main className="grid min-h-screen lg:grid-cols-2">
      <section className="hidden bg-navy-950 p-14 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="text-sm font-bold tracking-wide">نظام إدارة مركز التأهيل</div>
        <div>
          <h1 className="max-w-xl text-5xl font-black leading-[1.35]">
            منصة واحدة لإدارة رحلة المستفيد والتشغيل والمالية
          </h1>
          <p className="mt-6 max-w-lg leading-8 text-slate-300">
            ملفات المستفيدين والتقييمات والخطط العلاجية والجلسات والفوترة والموارد البشرية والمحاسبة والمخزون والتقارير في بيئة موحدة.
          </p>
        </div>
        <div className="text-xs text-slate-400">اتصال آمن • صلاحيات حسب الدور • سجل تدقيق</div>
      </section>

      <section className="grid place-items-center bg-slate-50 p-8">
        <form className="card w-full max-w-md p-8" onSubmit={handleSubmit}>
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-navy-900 text-white">
            <ShieldCheck />
          </div>
          <h2 className="mt-6 text-2xl font-black text-navy-950">تسجيل الدخول</h2>
          <p className="mt-2 text-sm text-slate-500">أدخل بيانات الحساب للوصول إلى النظام</p>
          <div className="mt-7 space-y-4">
            <div>
              <label className="label" htmlFor="email">البريد الإلكتروني</label>
              <input id="email" name="email" className="input mt-2" type="email" autoComplete="username" required/>
            </div>
            <div>
              <label className="label" htmlFor="password">كلمة المرور</label>
              <input id="password" name="password" className="input mt-2" type="password" autoComplete="current-password" required/>
            </div>
            {error ? <p className="text-sm font-medium text-red-600" role="alert">{error}</p> : null}
            <button className="btn-primary mt-2 w-full" type="submit" disabled={submitting}>
              {submitting ? "جار تسجيل الدخول" : "دخول آمن"}
            </button>
          </div>
        </form>
      </section>
    </main>);
}
