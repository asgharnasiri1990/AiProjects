import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, localeCookie } from "@/lib/i18n";

/**
 * Every page lives under /fa or /en. Locale-less URLs go to the visitor's
 * saved choice, and Persian is the default.
 */
export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length > 0 && isLocale(segments[0])) {
    const locale = segments[0];
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-locale", locale);

    const response = NextResponse.next({
      request: { headers: requestHeaders },
    });

    const isDocument = (request.headers.get("accept") ?? "").includes(
      "text/html",
    );
    if (isDocument && request.cookies.get(localeCookie)?.value !== locale) {
      response.cookies.set(localeCookie, locale, {
        path: "/",
        maxAge: 31536000,
        sameSite: "lax",
      });
    }

    return response;
  }

  const saved = request.cookies.get(localeCookie)?.value;
  const locale = isLocale(saved) ? saved : defaultLocale;

  const url = request.nextUrl.clone();
  url.pathname = segments.length === 0 ? `/${locale}` : `/${locale}${pathname}`;

  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    "/((?!api|_next|favicon.ico|images/|og.png|icon.svg|robots.txt|sitemap.xml).*)",
  ],
};
