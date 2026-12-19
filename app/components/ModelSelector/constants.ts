import type { ChatMode, SelectedModel } from "@/types/chat";
import { isAgentMode } from "@/lib/utils/mode-helpers";

export interface ModelOption {
  id: SelectedModel;
  label: string;
  /** Short tagline shown in the hover popup (e.g. "Maximum intelligence for complex work") */
  description?: string;
  /** "Powered by …" line shown beneath the description in the hover popup */
  poweredBy?: string;
  thinking?: boolean;
}

export const ASK_MODEL_OPTIONS: ModelOption[] = [
  {
    id: "hackerai-standard",
    label: "Inventashif Standard",
    description: "Reliable performance for everyday tasks",
    poweredBy: "DeepSeek V4.1 Flash Abliterated",
  },
  {
    id: "hackerai-pro",
    label: "Inventashif Pro",
    description: "Superior performance for most assignments",
    poweredBy: "DeepSeek V4 Pro 0813",
  },
  {
    id: "hackerai-max",
    label: "Inventashif Max",
    description: "Maximum intelligence for complex work",
    poweredBy: "xAI Grok 4.6",
  },
];

export const AGENT_MODEL_OPTIONS: ModelOption[] = [
  {
    id: "hackerai-standard",
    label: "Inventashif Standard",
    description: "Reliable agent for everyday automation",
    poweredBy: "DeepSeek V4.1 Flash Abliterated",
    thinking: true,
  },
  {
    id: "hackerai-pro",
    label: "Inventashif Pro",
    description: "Superior performance for most assignments",
    poweredBy: "DeepSeek V4 Pro 0813",
    thinking: true,
  },
  {
    id: "hackerai-max",
    label: "Inventashif Max",
    description: "Maximum intelligence for complex work",
    poweredBy: "xAI Grok 4.6",
    thinking: true,
  },
];

// Kiro options are not hardcoded here: the picker fetches the live catalog
// from `/api/kiro/status`, which reads `GET /v1/models` off the gateway.

export const getDefaultModelForMode = (mode: ChatMode): SelectedModel => {
  const options = isAgentMode(mode) ? AGENT_MODEL_OPTIONS : ASK_MODEL_OPTIONS;
  return options[0].id;
};
