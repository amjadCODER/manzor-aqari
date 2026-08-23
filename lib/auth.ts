import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { getServerEnv } from "@/lib/env";
export const SESSION_COOKIE_NAME = "erp_session";
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 8;
export type SessionPayload = {
    userId: string;
    role: string;
    branchId?: string | null;
};
function getSecret() {
    return new TextEncoder().encode(getServerEnv().AUTH_SECRET);
}
export async function signSession(payload: SessionPayload) {
    return new SignJWT(payload)
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime("8h")
        .sign(getSecret());
}
export async function verifySessionToken(token: string): Promise<SessionPayload | null> {
    try {
        const { payload } = await jwtVerify(token, getSecret());
        return payload as SessionPayload;
    }
    catch {
        return null;
    }
}
export async function getSession(): Promise<SessionPayload | null> {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    return token ? verifySessionToken(token) : null;
}
