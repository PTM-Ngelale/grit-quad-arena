import { NextRequest, NextResponse } from "next/server";
import { waiverService } from "@/services/waiverService";
import type { WaiverInput } from "@/types/waiver";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as WaiverInput;
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      null;
    const result = await waiverService.submit(body, {
      ip,
      userAgent: req.headers.get("user-agent"),
    });

    if (!result.success) {
      return NextResponse.json({ error: result.message }, { status: 400 });
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[waiver API error]", err);
    return NextResponse.json(
      { error: "Failed to submit waiver" },
      { status: 500 },
    );
  }
}
