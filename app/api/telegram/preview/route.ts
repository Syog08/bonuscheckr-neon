// Dry run: shows the reply the bot would send for ?text=..., without calling Telegram.
// Used to test bot changes on a preview deployment.
import { NextRequest, NextResponse } from "next/server";
import { analyse, formatVerdict, isNotBonus } from "@/lib/telegram";

export const maxDuration = 60;
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const text = req.nextUrl.searchParams.get("text") ?? "";
  if (text.length < 20) return NextResponse.json({ error: "text too short" }, { status: 400 });
  const { status, data } = await analyse(text.slice(0, 6000));
  return NextResponse.json({ status, notBonus: isNotBonus(data), reply: formatVerdict(status === 200 ? data : { error: "x" }), raw: data });
}
