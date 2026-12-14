import type { NextRequest } from "next/server";
import {
  browserResponse,
  readBrowserBody,
  panelAllowed,
  requireBrowserOwner,
} from "@/lib/browser-bridge/server";
import { makePanelTicket } from "@/lib/browser-bridge/panel";

export async function GET(request: NextRequest) {
  try {
    return browserResponse({
      enabled: panelAllowed(await requireBrowserOwner(request)),
    });
  } catch {
    return browserResponse({ enabled: false });
  }
}

export async function POST(request: NextRequest) {
  try {
    const owner = await requireBrowserOwner(request);
    const body = await readBrowserBody(request, 2048);
    if (body?.expectedOwner !== owner)
      return browserResponse({ error: "Account changed." }, 403);
    const { chatId, challenge, deviceId } = body;
    return browserResponse({
      ticket: await makePanelTicket(owner, { chatId, challenge, deviceId }),
    });
  } catch {
    return browserResponse(
      { error: "Sign in to an eligible account and reconnect your browser." },
      403,
    );
  }
}
