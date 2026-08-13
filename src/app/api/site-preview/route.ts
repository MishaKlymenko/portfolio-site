import { NextRequest, NextResponse } from "next/server";
import { fetchOgImage } from "@/lib/og-image";

export async function GET(request: NextRequest) {
  const url = request.nextUrl.searchParams.get("url");

  if (!url) {
    return NextResponse.json({ image: null }, { status: 400 });
  }

  try {
    new URL(url);
  } catch {
    return NextResponse.json({ image: null }, { status: 400 });
  }

  const image = await fetchOgImage(url);

  return NextResponse.json(
    { image },
    {
      headers: {
        "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
      },
    },
  );
}
