/** Leaving the parent area locks it (docs/design/03-user-flows.md, F6). */
import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const response = NextResponse.next();
  if (request.cookies.has("parent-unlock")) response.cookies.delete("parent-unlock");
  return response;
}

export const config = {
  matcher: [
    {
      // Any page outside /parent. Files and link prefetches do not count as leaving.
      source: "/((?!parent|_next/|.*\\..*).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
