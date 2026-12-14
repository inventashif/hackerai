"use client";

import { Brain, ChevronDown, Lock } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import type { ReasoningTier, SubscriptionTier } from "@/types/chat";
import {
  canUseReasoningTier,
  normalizeReasoningTierForSubscription,
} from "@/types/chat";

const tiers = [
  { id: "quick", label: "Quick" },
  { id: "thorough", label: "Thorough" },
  { id: "deep", label: "Deep" },
] as const;

export function ReasoningTierToggle({
  value,
  onChange,
  subscription,
}: {
  value: ReasoningTier | null | undefined;
  onChange: (tier: ReasoningTier) => void;
  subscription: SubscriptionTier;
}) {
  const selected = normalizeReasoningTierForSubscription(value, subscription);
  const label = tiers.find((t) => t.id === selected)?.label;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          aria-label={`Reasoning depth, ${label}`}
          title="Reasoning depth"
          className="h-9 gap-1.5 rounded-xl px-2 text-[13px] hover:bg-accent"
        >
          <Brain aria-hidden className="size-4 text-[var(--ice)]" />
          {label}
          <ChevronDown aria-hidden className="size-3.5 text-muted-foreground" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="min-w-48 rounded-2xl p-1.5"
        sideOffset={5}
      >
        <DropdownMenuLabel className="text-xs text-muted-foreground">
          Reasoning depth
        </DropdownMenuLabel>
        <DropdownMenuRadioGroup
          value={selected}
          onValueChange={(id) => {
            const tier = tiers.find((t) => t.id === id);
            if (tier && canUseReasoningTier(tier.id, subscription))
              onChange(tier.id);
          }}
        >
          {tiers.map((tier) => {
            const locked = !canUseReasoningTier(tier.id, subscription);
            return (
              <DropdownMenuRadioItem
                className="min-h-10 rounded-lg"
                key={tier.id}
                value={tier.id}
                disabled={locked}
              >
                {tier.label}
                {locked && (
                  <span className="ml-auto flex items-center gap-1 text-xs">
                    <Lock aria-hidden className="size-3" />
                    Pro
                  </span>
                )}
              </DropdownMenuRadioItem>
            );
          })}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
