"use client";

import {
  Star,
  Search,
  Brain,
  Check,
  ChevronDown,
  ChevronRight,
  Loader2,
  Lock,
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { useEffect, useState, useRef } from "react";
import { useAuth } from "@workos-inc/authkit-nextjs/components";
import { toast } from "sonner";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import {
  canUseMaxModel,
  normalizeMaxModelForSubscription,
  normalizeSelectedModelForSubscription,
  type ChatMode,
  type SelectedModel,
  type SubscriptionTier,
} from "@/types/chat";
import { isAgentMode } from "@/lib/utils/mode-helpers";
import { useGlobalState } from "@/app/contexts/GlobalState";
import { useIsMobile } from "@/hooks/use-mobile";
import { redirectToPricing } from "@/app/hooks/usePricingDialog";
import { openSettingsDialog } from "@/lib/utils/settings-dialog";

import {
  TextChat,
  useChatGPTChoices,
  type ChatGPTSelection,
} from "./ChatGPTTextChat";
import { CostIndicator } from "./ModelSelector/CostIndicator";
import {
  ASK_MODEL_OPTIONS,
  AGENT_MODEL_OPTIONS,
  getDefaultModelForMode,
  type ModelOption,
} from "./ModelSelector/constants";
import {
  getChatGPTModelSelection,
  isAbliteratorModel,
  isChatGPTModel,
  isCoarenaModel,
  isCustomModel,
  isInferwayModel,
  isKiroModel,
  toChatGPTModelKey,
} from "@/types/chat";

// ── Kiro models (fetched from the local Kiro Gateway via /api/kiro/status) ──
function useKiroModels(open: boolean, enabled: boolean) {
  const [models, setModels] = useState<ModelOption[] | null>(null);

  useEffect(() => {
    if (!open || !enabled) return;
    let cancelled = false;
    fetch("/api/kiro/status")
      .then((r) =>
        r.ok ? r.json() : Promise.reject(new Error(String(r.status))),
      )
      .then(
        (json: {
          available?: boolean;
          models?: { id: string; modelId: string; name: string }[];
        }) => {
          if (cancelled) return;
          if (!json.available) {
            setModels([]);
            return;
          }
          const list = Array.isArray(json.models) ? json.models : [];
          setModels(
            list.map((m) => ({
              id: m.id as SelectedModel,
              // The section header already says Kiro, so drop the suffix.
              label: m.name.replace(/\s*\(Kiro\)$/, ""),
              description: "Via local Kiro Gateway",
              poweredBy: m.modelId,
            })),
          );
        },
      )
      .catch(() => {
        if (!cancelled) setModels([]);
      });
    return () => {
      cancelled = true;
    };
  }, [open, enabled]);

  // Derived rather than a second piece of state: we are loading exactly when
  // the catalog is wanted but has not arrived. Tracking it separately would
  // mean calling setState synchronously inside the effect, which triggers a
  // cascading re-render (react-hooks/set-state-in-effect).
  const loading = open && enabled && models === null;

  return { models, loading };
}

function useCoarenaModels(open: boolean, enabled: boolean) {
  const [models, setModels] = useState<ModelOption[] | null>(null);

  useEffect(() => {
    if (!open || !enabled) return;
    let cancelled = false;
    fetch("/api/coarena/status")
      .then((r) =>
        r.ok ? r.json() : Promise.reject(new Error(String(r.status))),
      )
      .then(
        (json: {
          available?: boolean;
          models?: {
            id: string;
            modelId: string;
            name: string;
            supportsThinking: boolean;
          }[];
        }) => {
          if (cancelled) return;
          if (!json.available) {
            setModels([]);
            return;
          }
          const list = Array.isArray(json.models) ? json.models : [];
          setModels(
            list.map((model) => ({
              id: model.id as SelectedModel,
              label: model.name.replace(/\s*\(CoArena\)$/, ""),
              description: "Via CoArena",
              poweredBy: model.modelId,
              thinking: model.supportsThinking,
            })),
          );
        },
      )
      .catch(() => {
        if (!cancelled) setModels([]);
      });
    return () => {
      cancelled = true;
    };
  }, [open, enabled]);

  return { models, loading: open && enabled && models === null };
}

// ── Abliterator models (fetched from /api/abliterator/status) ──
function useAbliteratorModels(open: boolean, enabled: boolean) {
  const [models, setModels] = useState<ModelOption[] | null>(null);

  useEffect(() => {
    if (!open || !enabled) return;
    let cancelled = false;
    fetch("/api/abliterator/status")
      .then((r) =>
        r.ok ? r.json() : Promise.reject(new Error(String(r.status))),
      )
      .then(
        (json: {
          available?: boolean;
          models?: {
            id: string;
            modelId: string;
            name: string;
            supportsThinking: boolean;
          }[];
        }) => {
          if (cancelled) return;
          if (!json.available) {
            setModels([]);
            return;
          }
          const list = Array.isArray(json.models) ? json.models : [];
          setModels(
            list.map((model) => ({
              id: model.id as SelectedModel,
              label: model.name.replace(/\s*\(Abliterator\)$/, ""),
              description: "Via Abliterator",
              poweredBy: model.modelId,
              thinking: model.supportsThinking,
            })),
          );
        },
      )
      .catch(() => {
        if (!cancelled) setModels([]);
      });
    return () => {
      cancelled = true;
    };
  }, [open, enabled]);

  return { models, loading: open && enabled && models === null };
}

// ── Inferway models (fetched from /api/inferway/status) ──
function useInferwayModels(open: boolean, enabled: boolean) {
  const [models, setModels] = useState<ModelOption[] | null>(null);

  useEffect(() => {
    if (!open || !enabled) return;
    let cancelled = false;
    fetch("/api/inferway/status")
      .then((r) =>
        r.ok ? r.json() : Promise.reject(new Error(String(r.status))),
      )
      .then(
        (json: {
          available?: boolean;
          models?: {
            id: string;
            modelId: string;
            name: string;
            supportsThinking: boolean;
          }[];
        }) => {
          if (cancelled) return;
          if (!json.available) {
            setModels([]);
            return;
          }
          const list = Array.isArray(json.models) ? json.models : [];
          setModels(
            list.map((model) => ({
              id: model.id as SelectedModel,
              label: model.name.replace(/\s*\(Inferway\)$/, ""),
              description: "Via Inferway",
              poweredBy: model.modelId,
              thinking: model.supportsThinking,
            })),
          );
        },
      )
      .catch(() => {
        if (!cancelled) setModels([]);
      });
    return () => {
      cancelled = true;
    };
  }, [open, enabled]);

  return { models, loading: open && enabled && models === null };
}

// ── Custom provider models (fetched from the user's saved endpoint) ──
function useCustomModels(open: boolean, enabled: boolean) {
  const [models, setModels] = useState<ModelOption[] | null>(null);

  useEffect(() => {
    // Unlike the gateway hooks, an empty list refetches on the next open:
    // the user typically saves their endpoint in Settings after first
    // opening the picker, and the section must appear without a reload.
    if (!open || !enabled || (models !== null && models.length > 0)) return;
    let cancelled = false;
    fetch("/api/custom-provider/models")
      .then((r) =>
        r.ok ? r.json() : Promise.reject(new Error(String(r.status))),
      )
      .then(
        (json: {
          available?: boolean;
          models?: { id: string; modelId: string; name: string }[];
        }) => {
          if (cancelled) return;
          if (!json.available) {
            setModels([]);
            return;
          }
          const list = Array.isArray(json.models) ? json.models : [];
          setModels(
            list.map((m) => ({
              id: m.id as SelectedModel,
              label: m.name
                .split(/[-_/]/)
                .map((w) => (w ? w.charAt(0).toUpperCase() + w.slice(1) : w))
                .join(" "),
              description: "Via custom provider",
              poweredBy: m.modelId,
            })),
          );
        },
      )
      .catch(() => {
        if (!cancelled) setModels([]);
      });
    return () => {
      cancelled = true;
    };
  }, [open, enabled, models]);

  return { models, loading: open && enabled && models === null };
}

function useSubqModel(open: boolean) {
  const [models, setModels] = useState<ModelOption[] | null>(null);

  useEffect(() => {
    if (!open || models !== null) return;
    let cancelled = false;
    fetch("/api/subq/status")
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((result: { models?: { id: string; name: string }[] }) => {
        if (!cancelled) {
          setModels(
            (result.models ?? []).map((model) => ({
              id: model.id,
              label: model.name,
              description: "Long-context reasoning via SubQ.ai",
              poweredBy: model.id,
              thinking: true,
            })),
          );
        }
      })
      .catch(() => {
        if (!cancelled) setModels([]);
      });
    return () => {
      cancelled = true;
    };
  }, [open, models]);

  return models;
}

// ── Shared sub-components ──────────────────────────────────────────

interface ModelSelectorProps {
  value: SelectedModel;
  onChange: (model: SelectedModel) => void;
  mode: ChatMode;
}

const AUTO_MODEL_DESCRIPTION =
  "Balanced quality and speed, recommended for most tasks";

const isMaxModel = (model: SelectedModel): boolean => model === "hackerai-max";

const canUnlockMaxWithExtraUsage = (subscription: SubscriptionTier): boolean =>
  subscription !== "free" && subscription !== "ultra";

const canChoosePersonalMaxAccessPath = (
  subscription: SubscriptionTier,
): boolean => subscription === "pro" || subscription === "pro-plus";

const isModelLockedForSubscription = (
  subscription: SubscriptionTier,
  model: SelectedModel,
  extraUsageAvailable = false,
): boolean =>
  (subscription === "free" && model !== "subq-savant-1.4") ||
  (isMaxModel(model) && !canUseMaxModel(subscription, { extraUsageAvailable }));

const getLockedModelCta = (
  model: SelectedModel,
  subscription: SubscriptionTier,
): string => {
  if (isMaxModel(model) && canUnlockMaxWithExtraUsage(subscription)) {
    return "Set up Extra Usage";
  }
  return isMaxModel(model) ? "Upgrade to Ultra" : "Upgrade your plan";
};

const getLockedModelAnnouncement = (
  model: SelectedModel,
  subscription: SubscriptionTier,
): string => {
  if (isMaxModel(model) && canChoosePersonalMaxAccessPath(subscription)) {
    return "Use Extra Usage or upgrade to Ultra for Max mode";
  }

  return `${getLockedModelCta(model, subscription)}${
    isMaxModel(model) ? " for Max mode" : " to unlock"
  }`;
};

const openMaxUltraUpgrade = ({
  mobile,
  subscription,
}: {
  mobile: boolean;
  subscription: SubscriptionTier;
}) => {
  redirectToPricing({
    surface: mobile ? "model_selector_mobile" : "model_selector",
    source: "max_model_gate",
    from_tier: subscription,
    cta_text: "Upgrade to Ultra",
  });
};

const handleLockedModelCta = ({
  mobile,
  option,
  subscription,
}: {
  mobile: boolean;
  option: ModelOption;
  subscription: SubscriptionTier;
}) => {
  const maxLocked = isMaxModel(option.id);
  if (maxLocked && canUnlockMaxWithExtraUsage(subscription)) {
    openSettingsDialog("Extra Usage");
    return;
  }

  redirectToPricing({
    surface: mobile ? "model_selector_mobile" : "model_selector",
    source: maxLocked ? "max_model_gate" : "locked_model_option",
    from_tier: subscription,
    cta_text: getLockedModelCta(option.id, subscription),
  });
};

const AutoOptionButton = ({
  isSelected,
  onSelect,
  mobile = false,
}: {
  isSelected: boolean;
  onSelect: () => void;
  mobile?: boolean;
}) => (
  <button
    type="button"
    onClick={onSelect}
    aria-pressed={isSelected}
    className={`group w-full flex items-center gap-2.5 px-2.5 rounded-lg text-left transition-colors select-none cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring ${
      mobile ? "py-2.5" : "py-2"
    } ${isSelected ? "bg-accent" : "hover:bg-muted/50 active:bg-muted/50"}`}
  >
    <div className="flex-1 min-w-0">
      <span
        className={`text-sm font-medium transition-colors ${
          isSelected
            ? "text-accent-foreground"
            : "text-muted-foreground group-hover:text-foreground"
        }`}
      >
        Auto
      </span>
      <p className="text-xs text-muted-foreground leading-snug mt-0.5">
        {AUTO_MODEL_DESCRIPTION}
      </p>
    </div>
    {isSelected ? <Check className="h-3.5 w-3.5 shrink-0" /> : null}
  </button>
);

const ModelOptionButton = ({
  option,
  isSelected,
  isLocked,
  isPending,
  subscription,
  onSelect,
  mobile = false,
}: {
  option: ModelOption;
  isSelected: boolean;
  isLocked: boolean;
  isPending: boolean;
  subscription: SubscriptionTier;
  onSelect: (option: ModelOption) => void;
  mobile?: boolean;
}) => {
  const button = (
    <button
      type="button"
      onClick={() => onSelect(option)}
      disabled={isPending}
      aria-busy={isPending || undefined}
      aria-pressed={isSelected}
      aria-label={
        isPending
          ? `${option.label}. Checking Extra Usage for Max mode.`
          : isLocked
            ? `${option.label}. ${getLockedModelAnnouncement(
                option.id,
                subscription,
              )}.`
            : undefined
      }
      className={`group w-full flex items-center gap-2.5 px-2.5 rounded-lg text-left transition-colors select-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring ${
        mobile ? "py-2.5" : "py-1.5"
      } ${
        isPending
          ? `cursor-wait opacity-80 ${isSelected ? "bg-accent" : ""}`
          : isSelected
            ? "cursor-pointer bg-accent"
            : "cursor-pointer hover:bg-muted/50 active:bg-muted/50"
      }`}
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5">
          <span
            className={`text-sm transition-colors ${
              isSelected
                ? "text-accent-foreground"
                : "text-muted-foreground group-hover:text-foreground"
            }`}
          >
            {option.label}
          </span>
          {option.thinking && (
            <Brain className="h-3 w-3 text-muted-foreground/60" />
          )}
          {option.id !== "auto" && <CostIndicator modelId={option.id} />}
        </div>
      </div>
      {isPending ? (
        <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-muted-foreground" />
      ) : isLocked ? (
        <Lock className="h-3.5 w-3.5 shrink-0 text-muted-foreground group-hover:text-foreground transition-colors" />
      ) : isSelected ? (
        <Check className="h-3.5 w-3.5 shrink-0" />
      ) : null}
    </button>
  );

  // Locked options get the upgrade tooltip from the parent ModelOptionList; skipping
  // the inner one prevents a flicker where both nested tooltips race to render.
  if (mobile || !option.description || isLocked) return button;

  return (
    <Tooltip delayDuration={150}>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      <TooltipContent
        side="right"
        sideOffset={12}
        align="start"
        className="bg-popover text-popover-foreground border border-border shadow-lg rounded-xl px-4 py-3 max-w-[240px] space-y-1.5 [&_svg]:!hidden"
      >
        <p className="text-sm font-semibold text-foreground leading-snug">
          {option.description}
        </p>
        {option.poweredBy && (
          <p className="text-xs text-muted-foreground">
            Powered by {option.poweredBy}
          </p>
        )}
      </TooltipContent>
    </Tooltip>
  );
};

// ── Model option list ──────────────────────────────────────────────

function readFavorites(key: string | null): string[] {
  if (!key) return [];
  try {
    const ids: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(ids) ? ids.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}

const ModelOptionList = ({
  options: allOptions,
  onTextChat,
  value,
  isAuto,
  isFreeUser,
  subscription,
  maxModelExtraUsageAvailable,
  maxModelEntitlementLoading,
  onAutoSelect,
  onSelect,
  onClose,
  mobile = false,
  kiroModels: allKiro,
  kiroModelsLoading,
  coarenaModels: allCoarena,
  coarenaModelsLoading,
  abliteratorModels: allAbliterator,
  abliteratorModelsLoading,
  inferwayModels: allInferway,
  inferwayModelsLoading,
  customModels: allCustom,
  customModelsLoading,
  subqModels: allSubq,
}: {
  options: ModelOption[];
  onTextChat: (selection: ChatGPTSelection) => void;
  value: SelectedModel;
  isAuto: boolean;
  isFreeUser: boolean;
  subscription: SubscriptionTier;
  maxModelExtraUsageAvailable: boolean;
  maxModelEntitlementLoading: boolean;
  onAutoSelect: () => void;
  onSelect: (option: ModelOption) => void;
  onClose: () => void;
  mobile?: boolean;
  kiroModels?: ModelOption[] | null;
  kiroModelsLoading?: boolean;
  coarenaModels?: ModelOption[] | null;
  coarenaModelsLoading?: boolean;
  abliteratorModels?: ModelOption[] | null;
  abliteratorModelsLoading?: boolean;
  inferwayModels?: ModelOption[] | null;
  inferwayModelsLoading?: boolean;
  customModels?: ModelOption[] | null;
  customModelsLoading?: boolean;
  subqModels?: ModelOption[] | null;
}) => {
  // Keep search local to the open list. It must never change the active
  // model or the catalogue used by the subscription checks.
  const [search, setSearch] = useState("");
  const { user } = useAuth();
  const key = user?.id ? "inventashif-model-favorites:" + user.id : null;
  const [saved, setSaved] = useState(() => ({ key, ids: readFavorites(key) }));
  const favorites = saved.key === key ? saved.ids : readFavorites(key);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const currentId = isAuto ? "auto" : value;
  const starred = favorites.includes(currentId);
  function toggleFavorite() {
    if (!key) return;
    const ids = starred
      ? favorites.filter((id) => id !== currentId)
      : [...favorites, currentId];
    try {
      localStorage.setItem(key, JSON.stringify(ids));
      setSaved({ key, ids });
    } catch {
      toast.error("Could not save favorites on this device.");
    }
  }
  const query = search.trim().toLowerCase();
  const words = query.split(/\s+/);
  function filter(provider: string, models?: ModelOption[] | null) {
    if (!query && !favoritesOnly) return models ?? [];
    return (models ?? []).filter(({ id, label, poweredBy }) => {
      if (favoritesOnly && !favorites.includes(id)) return false;
      const text = [provider, label, poweredBy].join(" ").toLowerCase();
      return words.every((word) => text.includes(word));
    });
  }
  const options = filter("Inventashif", allOptions);
  const subqModels = filter("SubQ.ai", allSubq);
  const kiroModels = filter("Kiro", allKiro);
  const coarenaModels = filter("CoArena", allCoarena);
  const abliteratorModels = filter("Abliterator", allAbliterator);
  const inferwayModels = filter("Inferway", allInferway);
  const customModels = filter("Custom provider", allCustom);
  const chatGPTEnabled =
    process.env.NEXT_PUBLIC_CHATGPT_VM === "true" &&
    process.env.NEXT_PUBLIC_PERSONAL_MODE === "true";
  const catalog = useChatGPTChoices(chatGPTEnabled);
  const chatGPTModels =
    catalog?.models.filter(({ name, slug }) =>
      words.every((word) =>
        ("openai chatgpt codex " + name + " " + slug)
          .toLowerCase()
          .includes(word),
      ),
    ) ?? [];
  const showChatGPT =
    chatGPTEnabled &&
    !favoritesOnly &&
    (chatGPTModels.length > 0 ||
      (!catalog?.models.length &&
        words.every((word) => "openai chatgpt codex gpt".includes(word))));
  const showAuto =
    !isFreeUser &&
    "auto".includes(query) &&
    (!favoritesOnly || favorites.includes("auto"));
  const showUpgrade = isFreeUser && !query && !favoritesOnly;
  const noMatches =
    !showChatGPT &&
    !showAuto &&
    ![
      options,
      subqModels,
      kiroModels,
      coarenaModels,
      abliteratorModels,
      inferwayModels,
      customModels,
    ].some((group) => group.length) &&
    !kiroModelsLoading &&
    !coarenaModelsLoading &&
    !abliteratorModelsLoading &&
    !inferwayModelsLoading &&
    !customModelsLoading &&
    allSubq !== null;
  return (
    <>
      <label className="mb-1 flex shrink-0 items-center gap-2 rounded-xl bg-muted px-3 text-muted-foreground focus-within:ring-2 focus-within:ring-ring">
        <Search className="size-4 shrink-0" aria-hidden />
        <input
          type="search"
          aria-label="Search models"
          placeholder="Search models or providers…"
          autoComplete="off"
          spellCheck={false}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-10 w-full min-w-0 bg-transparent text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-none md:text-sm"
        />
      </label>
      {key && !isFreeUser && (
        <div className="flex shrink-0 items-center justify-between gap-1 p-1 text-xs">
          <button
            type="button"
            aria-pressed={favoritesOnly}
            onClick={() => setFavoritesOnly(!favoritesOnly)}
            className="rounded-full px-3 py-2 font-medium hover:bg-muted aria-pressed:bg-accent"
          >
            Favorites
          </button>
          <button
            type="button"
            aria-pressed={starred}
            onClick={toggleFavorite}
            className="flex items-center gap-1 rounded-full px-2 py-2 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <Star
              aria-hidden
              className={starred ? "size-4 fill-current text-link" : "size-4"}
            />
            {starred ? "Unstar selected" : "Star selected"}
          </button>
        </div>
      )}
      <div className="min-h-0 overflow-y-auto overscroll-contain p-1">
        {query && allSubq === null && (
          <p className="p-2 text-sm text-muted-foreground" role="status">
            Loading SubQ models…
          </p>
        )}
        {noMatches && (
          <div
            role="status"
            className="space-y-2 px-2 py-6 text-center text-sm"
          >
            <p>
              {favoritesOnly && !query
                ? favorites.length
                  ? "No favorites available in this mode"
                  : "Star the selected model to save it here"
                : "No matching models"}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setFavoritesOnly(false);
              }}
              className="rounded text-link underline underline-offset-4 hover:text-foreground"
            >
              {favoritesOnly ? "Show all models" : "Clear search"}
            </button>
          </div>
        )}
        {showUpgrade ? (
          <>
            <a
              href="#pricing"
              onClick={(event) => {
                event.preventDefault();
                onClose();
                redirectToPricing({
                  surface: mobile ? "model_selector_mobile" : "model_selector",
                  source: "model_gate",
                  from_tier: "free",
                  cta_text: "Get access to paid models",
                });
              }}
              className="flex items-center justify-between rounded-lg border border-primary/40 bg-primary/10 px-2.5 py-2 transition-colors hover:bg-primary/20 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              <span className="text-sm font-semibold text-foreground">
                Get access to paid models
              </span>
              <ChevronRight className="h-4 w-4 text-link shrink-0" />
            </a>
            <div className="my-1.5 border-b border-border/50" />
          </>
        ) : showAuto ? (
          <>
            <AutoOptionButton
              isSelected={isAuto}
              onSelect={onAutoSelect}
              mobile={mobile}
            />
            <div className="my-1 border-b border-border/50" />
          </>
        ) : null}

        {options.map((option) => {
          const isSelected = value === option.id;
          const isLocked = isModelLockedForSubscription(
            subscription,
            option.id,
            maxModelExtraUsageAvailable,
          );
          const isPending = isMaxModel(option.id) && maxModelEntitlementLoading;
          const showUpgradeTooltip =
            isLocked &&
            !mobile &&
            !(isMaxModel(option.id) && maxModelEntitlementLoading);

          if (!showUpgradeTooltip) {
            return (
              <div key={option.id}>
                <ModelOptionButton
                  option={option}
                  isSelected={isSelected}
                  isLocked={isLocked}
                  isPending={isPending}
                  subscription={subscription}
                  onSelect={onSelect}
                  mobile={mobile}
                />
              </div>
            );
          }

          return (
            <Tooltip key={option.id}>
              <TooltipTrigger asChild>
                <div>
                  <ModelOptionButton
                    option={option}
                    isSelected={isSelected}
                    isLocked={isLocked}
                    isPending={false}
                    subscription={subscription}
                    onSelect={onSelect}
                    mobile={mobile}
                  />
                </div>
              </TooltipTrigger>
              <TooltipContent
                side="right"
                sideOffset={12}
                align="start"
                className="bg-popover text-popover-foreground border border-border shadow-lg rounded-xl px-4 py-3 max-w-[240px] space-y-1.5 [&_svg]:!hidden"
              >
                {option.description ? (
                  <p className="text-sm font-semibold text-foreground leading-snug">
                    {option.description}
                  </p>
                ) : (
                  <p className="text-sm font-semibold text-foreground leading-snug">
                    {option.label}
                  </p>
                )}
                {option.poweredBy && (
                  <p className="text-xs text-muted-foreground">
                    Powered by {option.poweredBy}
                  </p>
                )}
                <p className="text-xs text-muted-foreground leading-relaxed pt-1">
                  <a
                    href={
                      isMaxModel(option.id) &&
                      canUnlockMaxWithExtraUsage(subscription)
                        ? "#extra-usage"
                        : "#pricing"
                    }
                    onClick={(event) => {
                      event.preventDefault();
                      onClose();
                      handleLockedModelCta({
                        mobile,
                        option,
                        subscription,
                      });
                    }}
                    className="text-foreground underline underline-offset-2 hover:text-foreground/80"
                    tabIndex={0}
                  >
                    {getLockedModelCta(option.id, subscription)}
                  </a>
                  {isMaxModel(option.id) ? " for Max mode." : " to unlock."}
                </p>
              </TooltipContent>
            </Tooltip>
          );
        })}

        {showChatGPT && (
          <section className="mt-1 border-t pt-2" aria-label="OpenAI models">
            <div className="px-2 pb-1 text-[11px] font-semibold tracking-wide text-muted-foreground">
              OPENAI · CHATGPT PLAN
            </div>
            {!catalog ? (
              <p
                role="status"
                className="px-2 py-2 text-xs text-muted-foreground"
              >
                Loading ChatGPT models…
              </p>
            ) : catalog.account && chatGPTModels.length ? (
              <>
                {chatGPTModels.map((model) => {
                  const option: ModelOption = {
                    id: toChatGPTModelKey(catalog.account!.id, model.slug),
                    label: model.name,
                    description: "Use your connected ChatGPT plan in Agent",
                    poweredBy: model.slug,
                  };
                  return (
                    <div key={model.slug}>
                      <ModelOptionButton
                        option={option}
                        isSelected={value === option.id}
                        isLocked={false}
                        isPending={false}
                        subscription={subscription}
                        onSelect={onSelect}
                        mobile={mobile}
                      />
                    </div>
                  );
                })}
                <button
                  type="button"
                  className="w-full rounded-lg px-2.5 py-2 text-left text-xs text-link hover:bg-muted"
                  onClick={() =>
                    onTextChat({
                      id: catalog.account!.id,
                      label: catalog.account!.label,
                      models: catalog.models,
                      model: chatGPTModels[0].slug,
                    })
                  }
                >
                  Open temporary text chat
                </button>
              </>
            ) : (
              <>
                {catalog.error && (
                  <p className="px-2 text-xs text-muted-foreground">
                    {catalog.error}
                  </p>
                )}
                <button
                  type="button"
                  className="w-full rounded-lg px-2.5 py-2.5 text-left text-sm text-link hover:bg-muted"
                  onClick={() => {
                    onClose();
                    openSettingsDialog("OpenAI Accounts");
                  }}
                >
                  {catalog.account || catalog.error
                    ? "Manage OpenAI accounts"
                    : "Connect ChatGPT"}
                </button>
              </>
            )}
          </section>
        )}

        {subqModels && subqModels.length > 0 ? (
          <>
            <div className="my-1 border-b border-border/50" />
            <div className="px-2 pt-1 pb-0.5 text-[11px] font-semibold tracking-wider text-muted-foreground">
              SUBQ.AI
            </div>
            {subqModels.map((option) => (
              <ModelOptionButton
                key={option.id}
                option={option}
                isSelected={value === option.id}
                isLocked={false}
                isPending={false}
                subscription={subscription}
                onSelect={onSelect}
                mobile={mobile}
              />
            ))}
          </>
        ) : null}

        {/* Kiro models — served by the local Kiro Gateway */}
        {kiroModels && kiroModels.length > 0 ? (
          <>
            <div className="my-1 border-b border-border/50" />
            <div className="px-2 pt-1 pb-0.5">
              <span className="text-[11px] font-semibold tracking-wider text-muted-foreground">
                KIRO GATEWAY — FREE-TIER MODELS
              </span>
            </div>
            {kiroModels.map((option) => (
              <div key={option.id}>
                <ModelOptionButton
                  option={option}
                  isSelected={value === option.id}
                  isLocked={false}
                  isPending={false}
                  subscription={subscription}
                  onSelect={onSelect}
                  mobile={mobile}
                />
              </div>
            ))}
          </>
        ) : kiroModelsLoading ? (
          <>
            <div className="my-1 border-b border-border/50" />
            <div className="flex items-center gap-2 px-2.5 py-2 text-xs text-muted-foreground">
              <Loader2 className="h-3 w-3 animate-spin" /> Loading Kiro models…
            </div>
          </>
        ) : null}

        {coarenaModels && coarenaModels.length > 0 ? (
          <>
            <div className="my-1 border-b border-border/50" />
            <div className="px-2 pt-1 pb-0.5">
              <span className="text-[11px] font-semibold tracking-wider text-muted-foreground">
                COARENA — FREE-PLAN MODELS
              </span>
              <p className="mt-1 text-xs leading-snug text-muted-foreground">
                CoArena stores prompts and replies and may use them in datasets.{" "}
                <a
                  href="https://coarena.ai/developers"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Details
                </a>
              </p>
            </div>
            {coarenaModels.map((option) => (
              <div key={option.id}>
                <ModelOptionButton
                  option={option}
                  isSelected={value === option.id}
                  isLocked={false}
                  isPending={false}
                  subscription={subscription}
                  onSelect={onSelect}
                  mobile={mobile}
                />
              </div>
            ))}
          </>
        ) : coarenaModelsLoading ? (
          <>
            <div className="my-1 border-b border-border/50" />
            <div className="flex items-center gap-2 px-2.5 py-2 text-xs text-muted-foreground">
              <Loader2 className="h-3 w-3 animate-spin" /> Loading CoArena
              models…
            </div>
          </>
        ) : null}

        {abliteratorModels && abliteratorModels.length > 0 ? (
          <>
            <div className="my-1 border-b border-border/50" />
            <div className="px-2 pt-1 pb-0.5">
              <span className="text-[11px] font-semibold tracking-wider text-muted-foreground">
                ABLITERATOR
              </span>
            </div>
            {abliteratorModels.map((option) => (
              <div key={option.id}>
                <ModelOptionButton
                  option={option}
                  isSelected={value === option.id}
                  isLocked={false}
                  isPending={false}
                  subscription={subscription}
                  onSelect={onSelect}
                  mobile={mobile}
                />
              </div>
            ))}
          </>
        ) : abliteratorModelsLoading ? (
          <>
            <div className="my-1 border-b border-border/50" />
            <div className="flex items-center gap-2 px-2.5 py-2 text-xs text-muted-foreground">
              <Loader2 className="h-3 w-3 animate-spin" /> Loading Abliterator
              models…
            </div>
          </>
        ) : null}

        {inferwayModels && inferwayModels.length > 0 ? (
          <>
            <div className="my-1 border-b border-border/50" />
            <div className="px-2 pt-1 pb-0.5">
              <span className="text-[11px] font-semibold tracking-wider text-muted-foreground">
                INFERWAY
              </span>
            </div>
            {inferwayModels.map((option) => (
              <div key={option.id}>
                <ModelOptionButton
                  option={option}
                  isSelected={value === option.id}
                  isLocked={false}
                  isPending={false}
                  subscription={subscription}
                  onSelect={onSelect}
                  mobile={mobile}
                />
              </div>
            ))}
          </>
        ) : inferwayModelsLoading ? (
          <>
            <div className="my-1 border-b border-border/50" />
            <div className="flex items-center gap-2 px-2.5 py-2 text-xs text-muted-foreground">
              <Loader2 className="h-3 w-3 animate-spin" /> Loading Inferway
              models…
            </div>
          </>
        ) : null}

        {customModels && customModels.length > 0 ? (
          <>
            <div className="my-1 border-b border-border/50" />
            <div className="px-2 pt-1 pb-0.5">
              <span className="text-[11px] font-semibold tracking-wider text-muted-foreground">
                CUSTOM PROVIDER
              </span>
            </div>
            {customModels.map((option) => (
              <div key={option.id}>
                <ModelOptionButton
                  option={option}
                  isSelected={value === option.id}
                  // The user pays for their own endpoint, so there is no
                  // per-model subscription lock. Free users never reach this
                  // list (see `useCustomModels` gating).
                  isLocked={false}
                  isPending={false}
                  subscription={subscription}
                  onSelect={onSelect}
                  mobile={mobile}
                />
              </div>
            ))}
          </>
        ) : customModelsLoading ? (
          <>
            <div className="my-1 border-b border-border/50" />
            <div className="flex items-center gap-2 px-2.5 py-2 text-xs text-muted-foreground">
              <Loader2 className="h-3 w-3 animate-spin" /> Loading custom
              models…
            </div>
          </>
        ) : null}
      </div>
    </>
  );
};

// ── Main component ─────────────────────────────────────────────────

export function ModelSelector({ value, onChange, mode }: ModelSelectorProps) {
  const [open, setOpen] = useState(false);
  const sheetTitle = useRef<HTMLHeadingElement>(null);
  const [maxAccessDialogOpen, setMaxAccessDialogOpen] = useState(false);
  const { subscription } = useGlobalState();
  const isMobile = Boolean(useIsMobile());

  const isFreeUser = subscription === "free";
  const shouldCheckPersonalMaxExtraUsage =
    (subscription === "pro" || subscription === "pro-plus") &&
    (open || value === "hackerai-max");
  const maxModelEntitlement = useQuery(
    api.extraUsage.getMaxModelExtraUsageEntitlement,
    shouldCheckPersonalMaxExtraUsage ? {} : "skip",
  );
  const maxModelEntitlementLoading =
    shouldCheckPersonalMaxExtraUsage && maxModelEntitlement === undefined;
  const maxModelExtraUsageAvailable =
    maxModelEntitlement?.extraUsageAvailable ?? false;
  const subscriptionValue = normalizeSelectedModelForSubscription(
    value,
    subscription,
  );
  const displayValue =
    value === "hackerai-max" && maxModelEntitlementLoading
      ? subscriptionValue
      : (normalizeMaxModelForSubscription(subscriptionValue, subscription, {
          extraUsageAvailable: maxModelExtraUsageAvailable,
        }) ?? "auto");
  // External provider models are direct selections.
  const isKiroSelected = isKiroModel(displayValue);
  const isCoarenaSelected = isCoarenaModel(displayValue);
  const isAbliteratorSelected = isAbliteratorModel(displayValue);
  const isInferwaySelected = isInferwayModel(displayValue);
  const isCustomSelected = isCustomModel(displayValue);
  const isChatGPTSelected = isChatGPTModel(displayValue);
  const isAuto =
    displayValue === "auto" &&
    !isKiroSelected &&
    !isCoarenaSelected &&
    !isAbliteratorSelected &&
    !isInferwaySelected &&
    !isCustomSelected;

  const options = isAgentMode(mode) ? AGENT_MODEL_OPTIONS : ASK_MODEL_OPTIONS;

  const { models: kiroModels, loading: kiroModelsLoading } = useKiroModels(
    open || isKiroSelected,
    !isFreeUser,
  );
  const { models: coarenaModels, loading: coarenaModelsLoading } =
    useCoarenaModels(open || isCoarenaSelected, !isFreeUser);
  const { models: abliteratorModels, loading: abliteratorModelsLoading } =
    useAbliteratorModels(open || isAbliteratorSelected, !isFreeUser);
  const { models: inferwayModels, loading: inferwayModelsLoading } =
    useInferwayModels(open || isInferwaySelected, !isFreeUser);
  const { models: customModels, loading: customModelsLoading } =
    useCustomModels(open, !isFreeUser);
  const subqModels = useSubqModel(open);

  useEffect(() => {
    if (
      (isKiroSelected &&
        kiroModels !== null &&
        !kiroModels.some((model) => model.id === displayValue)) ||
      (isCoarenaSelected &&
        coarenaModels !== null &&
        !coarenaModels.some((model) => model.id === displayValue)) ||
      (isAbliteratorSelected &&
        abliteratorModels !== null &&
        !abliteratorModels.some((model) => model.id === displayValue)) ||
      (isInferwaySelected &&
        inferwayModels !== null &&
        !inferwayModels.some((model) => model.id === displayValue))
    ) {
      toast.info(
        "The selected provider model is unavailable. Switched to Auto.",
      );
      onChange("auto");
    }
  }, [
    abliteratorModels,
    coarenaModels,
    displayValue,
    inferwayModels,
    isAbliteratorSelected,
    isCoarenaSelected,
    isInferwaySelected,
    isKiroSelected,
    kiroModels,
    onChange,
  ]);

  const effectiveValue = isAuto ? getDefaultModelForMode(mode) : displayValue;
  // Resolve selected label from tier options, or gateway lists
  const selectedFromTier = options.find((opt) => opt.id === effectiveValue);
  const selectedFromKiro = kiroModels?.find((opt) => opt.id === effectiveValue);
  const selectedFromCoarena = coarenaModels?.find(
    (opt) => opt.id === effectiveValue,
  );
  const selectedFromAbliterator = abliteratorModels?.find(
    (opt) => opt.id === effectiveValue,
  );
  const selectedFromInferway = inferwayModels?.find(
    (opt) => opt.id === effectiveValue,
  );
  const selectedFromCustom = customModels?.find(
    (opt) => opt.id === effectiveValue,
  );
  const selectedFromSubq = subqModels?.find((opt) => opt.id === effectiveValue);
  const selectedChatGPTModel =
    getChatGPTModelSelection(effectiveValue)?.modelId;
  const selected =
    selectedFromTier ??
    selectedFromKiro ??
    selectedFromCoarena ??
    selectedFromAbliterator ??
    selectedFromInferway ??
    selectedFromCustom ??
    selectedFromSubq ??
    (isChatGPTSelected && selectedChatGPTModel
      ? {
          id: effectiveValue,
          label: `${selectedChatGPTModel} (ChatGPT)`,
          poweredBy: selectedChatGPTModel,
        }
      : undefined) ??
    (effectiveValue === "subq-savant-1.4"
      ? { id: effectiveValue, label: "SubQ Savant 1.4" }
      : undefined) ??
    (isKiroSelected
      ? {
          // The catalog may not have loaded yet (e.g. restored from
          // localStorage before the popover is opened), so derive a label.
          id: effectiveValue,
          label: effectiveValue
            .replace(/^kiro-/, "")
            .split("-")
            .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
            .join(" "),
          poweredBy: effectiveValue.replace(/^kiro-/, ""),
        }
      : isCoarenaSelected
        ? {
            id: effectiveValue,
            label: effectiveValue
              .replace(/^coarena-/, "")
              .split("-")
              .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
              .join(" "),
            poweredBy: effectiveValue.replace(/^coarena-/, ""),
          }
        : isAbliteratorSelected
          ? {
              id: effectiveValue,
              label: effectiveValue
                .replace(/^abliterator-/, "")
                .split("-")
                .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                .join(" "),
              poweredBy: effectiveValue.replace(/^abliterator-/, ""),
            }
          : isInferwaySelected
            ? {
                id: effectiveValue,
                label: effectiveValue
                  .replace(/^inferway-/, "")
                  .split("-")
                  .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                  .join(" "),
                poweredBy: effectiveValue.replace(/^inferway-/, ""),
              }
            : isCustomSelected
          ? {
              id: effectiveValue,
              label: effectiveValue
                .replace(/^custom-/, "")
                .split(/[-_/]/)
                .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                .join(" "),
              poweredBy: effectiveValue.replace(/^custom-/, ""),
            }
          : options[0]);

  const isFreeAgent = isFreeUser && isAgentMode(mode);
  const triggerLabel = isFreeAgent
    ? displayValue !== "auto"
      ? selected.label
      : "Auto"
    : isFreeUser
      ? displayValue !== "auto"
        ? selected.label
        : "Model"
      : isAuto
        ? "Auto"
        : selected.label;
  const compactTriggerLabel =
    isMobile && !isAuto
      ? triggerLabel.replace(/^Inventashif |^SubQ /, "")
      : triggerLabel;

  const handleAutoSelect = () => {
    onChange("auto");
    setOpen(false);
  };

  const applyModelChoice = (option: ModelOption) => {
    onChange(option.id);
    setOpen(false);
  };

  const handleModelSelect = (option: ModelOption) => {
    if (isMaxModel(option.id) && maxModelEntitlementLoading) {
      return;
    }

    if (
      isModelLockedForSubscription(
        subscription,
        option.id,
        maxModelExtraUsageAvailable,
      )
    ) {
      setOpen(false);
      if (
        isMaxModel(option.id) &&
        canChoosePersonalMaxAccessPath(subscription)
      ) {
        setMaxAccessDialogOpen(true);
        return;
      }

      handleLockedModelCta({
        mobile: isMobile,
        option,
        subscription,
      });
      return;
    }

    applyModelChoice(option);
  };

  const trigger = (
    <Button
      variant="ghost"
      size="sm"
      title={isAuto ? "Auto" : selected.label}
      onClick={isMobile ? () => setOpen(true) : undefined}
      aria-expanded={isMobile ? open : undefined}
      aria-haspopup={isMobile ? "dialog" : undefined}
      className="h-9 max-w-[112px] shrink gap-1 rounded-xl bg-muted px-2.5 text-sm font-medium hover:bg-accent focus-visible:ring-2 sm:max-w-[200px]"
    >
      <span className="truncate">{compactTriggerLabel}</span>
      <ChevronDown
        className={`h-3 w-3 ml-0.5 shrink-0 motion-safe:transition-transform motion-safe:duration-200 ${open ? "rotate-180" : ""}`}
        aria-hidden="true"
      />
    </Button>
  );

  const [textChat, setTextChat] = useState<ChatGPTSelection | null>(null);
  const openTextChat = (selection: ChatGPTSelection) => {
    setOpen(false);
    setTextChat(selection);
  };
  const textChatDialog = textChat && (
    <Dialog
      open
      onOpenChange={(visible) => {
        if (!visible) setTextChat(null);
      }}
    >
      <DialogContent
        className="ph-no-capture ph-mask max-h-[85dvh] w-[min(95vw,38rem)] overflow-y-auto rounded-2xl p-5"
        data-ph-no-capture
      >
        <DialogHeader>
          <DialogTitle>ChatGPT</DialogTitle>
          <DialogDescription className="break-all">
            {textChat.label}
          </DialogDescription>
        </DialogHeader>
        <TextChat id={textChat.id} selection={textChat} />
      </DialogContent>
    </Dialog>
  );

  const maxAccessDialog = (
    <Dialog open={maxAccessDialogOpen} onOpenChange={setMaxAccessDialogOpen}>
      <DialogContent className="w-[calc(100%-2rem)] max-w-sm rounded-2xl p-5">
        <DialogHeader>
          <DialogTitle>Unlock Inventashif Max</DialogTitle>
          <DialogDescription className="leading-relaxed">
            On Pro and Pro+, use Extra Usage to pay for Max as you go, or
            upgrade to Ultra to have Max included.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-2 pt-2">
          <Button
            type="button"
            onClick={() => {
              setMaxAccessDialogOpen(false);
              openSettingsDialog("Extra Usage");
            }}
          >
            Use Extra Usage
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setMaxAccessDialogOpen(false);
              openMaxUltraUpgrade({
                mobile: isMobile,
                subscription,
              });
            }}
          >
            Upgrade to Ultra
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );

  if (isMobile) {
    return (
      <>
        {trigger}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetContent
            side="bottom"
            className="max-h-[85dvh] gap-2 rounded-t-2xl px-3 pb-[max(1rem,env(safe-area-inset-bottom))] pt-0 overscroll-contain"
            onOpenAutoFocus={(event) => {
              event.preventDefault();
              sheetTitle.current?.focus();
            }}
          >
            <SheetHeader className="pb-1 pt-4">
              <SheetTitle ref={sheetTitle} tabIndex={-1} className="text-base">
                Select Model
              </SheetTitle>
              <SheetDescription className="sr-only">
                Choose a model
              </SheetDescription>
            </SheetHeader>
            <ModelOptionList
              onTextChat={openTextChat}
              options={options}
              value={displayValue}
              isAuto={isAuto}
              isFreeUser={isFreeUser}
              subscription={subscription}
              maxModelExtraUsageAvailable={maxModelExtraUsageAvailable}
              maxModelEntitlementLoading={maxModelEntitlementLoading}
              onAutoSelect={handleAutoSelect}
              onSelect={handleModelSelect}
              onClose={() => setOpen(false)}
              mobile
              kiroModels={kiroModels}
              kiroModelsLoading={kiroModelsLoading}
              coarenaModels={coarenaModels}
              coarenaModelsLoading={coarenaModelsLoading}
              abliteratorModels={abliteratorModels}
              abliteratorModelsLoading={abliteratorModelsLoading}
              inferwayModels={inferwayModels}
              inferwayModelsLoading={inferwayModelsLoading}
              customModels={customModels}
              customModelsLoading={customModelsLoading}
              subqModels={subqModels}
            />
          </SheetContent>
        </Sheet>
        {textChatDialog}
        {maxAccessDialog}
      </>
    );
  }

  return (
    <>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>{trigger}</PopoverTrigger>
        <PopoverContent
          className="flex w-[min(21rem,calc(100vw-2rem))] max-h-[min(70dvh,var(--radix-popover-content-available-height))] flex-col rounded-2xl p-2"
          align="end"
          collisionPadding={12}
        >
          <ModelOptionList
            onTextChat={openTextChat}
            options={options}
            value={displayValue}
            isAuto={isAuto}
            isFreeUser={isFreeUser}
            subscription={subscription}
            maxModelExtraUsageAvailable={maxModelExtraUsageAvailable}
            maxModelEntitlementLoading={maxModelEntitlementLoading}
            onAutoSelect={handleAutoSelect}
            onSelect={handleModelSelect}
            onClose={() => setOpen(false)}
            kiroModels={kiroModels}
            kiroModelsLoading={kiroModelsLoading}
            coarenaModels={coarenaModels}
            coarenaModelsLoading={coarenaModelsLoading}
            abliteratorModels={abliteratorModels}
            abliteratorModelsLoading={abliteratorModelsLoading}
            inferwayModels={inferwayModels}
            inferwayModelsLoading={inferwayModelsLoading}
            customModels={customModels}
            customModelsLoading={customModelsLoading}
            subqModels={subqModels}
          />
        </PopoverContent>
      </Popover>
      {textChatDialog}
      {maxAccessDialog}
    </>
  );
}
