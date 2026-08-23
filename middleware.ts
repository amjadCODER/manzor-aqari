import { jwtVerify } from "jose";
import { NextRequest, NextResponse } from "next/server";
const SESSION_COOKIE_NAME = "erp_session";
async function hasValidSession(request: NextRequest) {
    const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
    const secret = process.env.AUTH_SECRET;
    if (!token || !secret || secret.length < 32)
        return false;
    try {
        await jwtVerify(token, new TextEncoder().encode(secret));
        return true;
    }
    catch {
        return false;
    }
}
export async function middleware(request: NextRequest) {
    const authenticated = await hasValidSession(request);
    if (!authenticated) {
        const loginUrl = new URL("/login", request.url);
        loginUrl.searchParams.set("next", request.nextUrl.pathname);
        return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
}
export const config = {
    matcher: [
        "/dashboard/:path*",
        "/beneficiaries/:path*",
        "/assessments/:path*",
        "/treatment-plans/:path*",
        "/supporters/:path*"
        "/appointments/:path*",
        "/billing/:path*"
        "/billing/:path""/hr/:path**",
        {}
        "/supporters/:path*",
        "/hr/:path*",
        "/finance/:path*",
        "/inventory/:path*",
        "/operations/:path*",
        "/reports/:path*",
        "/access/:path*"
    ]
};
