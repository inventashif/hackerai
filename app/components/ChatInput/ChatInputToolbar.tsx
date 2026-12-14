"use client";

import { useEffect, useState } from "react";
import { AttachmentButton } from "@/app/components/AttachmentButton";
import { SandboxSelector } from "@/app/components/SandboxSelector";
import { ChatModeSelector } from "./ChatModeSelector";
import { ModelSelector } from "@/app/components/ModelSelector";
import { AgentPermissionSelector } from "@/app/components/AgentPermissionSelector";
import { FileExplorerSheet } from "@/app/components/FileExplorerSheet";
import { ReasoningTierToggle } from "@/app/components/ReasoningTierToggle";
import { RedeemCodeDialog } from "@/app/components/RedeemCodeDialog";
import {
  readReasoningTier,
  writeReasoningTier,
} from "@/lib/utils/client-storage";
import type { ReasoningTier } from "@/types/chat";
import {
  SubmitStopButton,
  type SubmitStopButtonProps,
} from "./SubmitStopButton";
import { useGlobalState } from "@/app/contexts/GlobalState";
import { useAuth } from "@workos-inc/authkit-nextjs/components";
import { isAgentMode } from "@/lib/utils/mode-helpers";
import { FreeAskComputerActivation } from "./FreeAskComputerActivation";

export interface ChatInputToolbarProps extends SubmitStopButtonProps {
  onAttachClick: () => void;
}

export function ChatInputToolbar({
  onAttachClick,
  chatMode,
  isOnline = true,
  ...submitStopProps
}: ChatInputToolbarProps) {
  const {
    chatModeAccessResolved,
    freeDesktopAgentOnlyActive,
    hasLocalSandbox,
    paidAgentOnlyActive,
    sandboxPreference,
    selectedModel,
    setSandboxPreference,
    setSelectedModel,
    subscription,
  } = useGlobalState();
  const { user } = useAuth();
  const [reasoningTier, setReasoningTier] = useState<ReasoningTier | null>(
    null,
  );
  useEffect(() => {
    // The storage value is read after mount to avoid a hydration mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReasoningTier(readReasoningTier());
  }, []);
  const handleReasoningTierChange = (tier: ReasoningTier) => {
    writeReasoningTier(tier);
    setReasoningTier(tier);
  };
  const showFreeAskComputerActivation = Boolean(
    chatModeAccessResolved &&
    user &&
    subscription === "free" &&
    chatMode === "ask" &&
    !hasLocalSandbox,
  );

  return (
    <div className="flex min-w-0 flex-wrap items-center gap-1 px-2.5 sm:px-3">
      <div className="shrink-0">
        <AttachmentButton onAttachClick={onAttachClick} disabled={!isOnline} />
      </div>
      {user &&
      chatModeAccessResolved &&
      !paidAgentOnlyActive &&
      !freeDesktopAgentOnlyActive ? (
        <ChatModeSelector />
      ) : null}
      {showFreeAskComputerActivation ? <FreeAskComputerActivation /> : null}
      {isAgentMode(chatMode) ? (
        <div className="order-2 flex w-full min-w-0 flex-wrap items-center justify-between gap-0.5 md:order-1 md:w-auto md:justify-start">
          <div
            className="hidden min-w-0 md:block"
            data-testid="chat-input-desktop-permission"
          >
            <AgentPermissionSelector analyticsSurface="chat_input" />
          </div>
          <div
            className="hidden min-w-0 md:block"
            data-testid="chat-input-desktop-sandbox"
          >
            <SandboxSelector
              value={sandboxPreference}
              onChange={setSandboxPreference}
              size="toolbar"
            />
          </div>
          <div data-testid="chat-input-desktop-files">
            <FileExplorerSheet triggerClassName="h-9 gap-1.5 rounded-xl px-2 text-[13px] hover:bg-accent" />
          </div>
          <div data-testid="chat-input-reasoning-toggle">
            <ReasoningTierToggle
              value={reasoningTier}
              onChange={handleReasoningTierChange}
              subscription={subscription}
            />
          </div>
        </div>
      ) : null}
      <div className="order-1 ml-auto flex min-w-0 items-center gap-1.5 md:order-2 md:gap-2.5">
        {user ? (
          <ModelSelector
            value={selectedModel}
            onChange={setSelectedModel}
            mode={chatMode}
          />
        ) : null}
        <SubmitStopButton
          {...submitStopProps}
          chatMode={chatMode}
          isPaid={subscription !== "free"}
          useNeutralAgentStyle={freeDesktopAgentOnlyActive}
          isOnline={isOnline}
        />
      </div>
      {selectedModel === "hackerai-max" &&
        (subscription === "pro" || subscription === "pro-plus") && (
          <p
            role="status"
            className="order-last w-full px-2 text-xs text-muted-foreground"
          >
            Max is billed separately through Extra Usage on this plan.
          </p>
        )}
    </div>
  );
}
