import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
    const hostname = request.headers.get("host") || "";
    const pathname = request.nextUrl.pathname;
    const searchParams = request.nextUrl.searchParams.toString();

    const encodedPathname = encodeURIComponent(
        `${pathname}${searchParams ? "?" + searchParams : ""}`
    );

    const rewritedUrl = new URL(
        `/client-web/${hostname}?pageSlug=${encodedPathname}`,
        request.url
    );

    return NextResponse.rewrite(rewritedUrl);
}

export const config = {
    matcher: [
        "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
        "/(api|trpc)(.*)",
    ],
};
