import { NextRequest, NextResponse } from "next/server";
import { getUserID } from "@/lib/auth/get-user-id";
import {
  getSubqApiKey,
  SUBQ_BASE_URL,
  SUBQ_MODEL_KEY,
} from "@/lib/ai/providers/subq";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    await getUserID(request);
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const apiKey = getSubqApiKey();
  if (!apiKey) {
    return NextResponse.json({ available: false, models: [] });
  }

  try {
    const response = await fetch(`${SUBQ_BASE_URL}/models`, {
      headers: { Authorization: `Bearer ${apiKey}` },
      cache: "no-store",
      signal: AbortSignal.timeout(5_000),
    });
    if (!response.ok) {
      return NextResponse.json({ available: false, models: [] });
    }

    const catalog = (await response.json()) as { data?: { id?: string }[] };
    const available =
      catalog.data?.some((model) => model.id === SUBQ_MODEL_KEY) ?? false;
    return NextResponse.json({
      available,
      models: available
        ? [
            {
              id: SUBQ_MODEL_KEY,
              modelId: SUBQ_MODEL_KEY,
              name: "SubQ Savant 1.4",
            },
          ]
        : [],
    });
  } catch {
    return NextResponse.json({ available: false, models: [] });
  }
}
