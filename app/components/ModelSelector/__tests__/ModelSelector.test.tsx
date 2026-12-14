import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, jest, beforeEach } from "@jest/globals";
import type { SubscriptionTier } from "@/types/chat";

let mockSubscription: SubscriptionTier;
let mockMaxEntitlement: unknown;
let mockIsMobile: boolean;
const mockUseQuery = jest.fn((_query: unknown, args: unknown) =>
  args === "skip" ? undefined : mockMaxEntitlement,
);
const mockRedirectToPricing = jest.fn();
const mockOpenSettingsDialog = jest.fn();

Object.defineProperty(globalThis, "ResizeObserver", {
  configurable: true,
  value: class ResizeObserverMock {
    observe() {
      return undefined;
    }

    unobserve() {
      return undefined;
    }

    disconnect() {
      return undefined;
    }
  },
});

jest.mock("@workos-inc/authkit-nextjs/components", () => ({
  useAuth: () => ({ user: { id: "user-test" } }),
}));

jest.mock("@/app/contexts/GlobalState", () => ({
  useGlobalState: () => ({
    subscription: mockSubscription,
  }),
}));

jest.mock("@/hooks/use-mobile", () => ({
  useIsMobile: () => mockIsMobile,
}));

jest.mock("@/app/hooks/usePricingDialog", () => ({
  redirectToPricing: (...args: unknown[]) => mockRedirectToPricing(...args),
}));

jest.mock("@/lib/utils/settings-dialog", () => ({
  openSettingsDialog: (...args: unknown[]) => mockOpenSettingsDialog(...args),
}));

jest.mock("convex/react", () => ({
  useQuery: (...args: unknown[]) => mockUseQuery(...args),
}));

const { ModelSelector } = jest.requireActual<
  typeof import("../../ModelSelector")
>("../../ModelSelector");

describe("ModelSelector", () => {
  beforeEach(() => {
    mockSubscription = "pro-plus";
    mockMaxEntitlement = undefined;
    mockIsMobile = false;
    mockUseQuery.mockClear();
    mockRedirectToPricing.mockClear();
    mockOpenSettingsDialog.mockClear();
  });

  it("remembers favorites on this device without changing the selection", () => {
    const change = jest.fn();
    const { unmount } = render(
      <ModelSelector value="auto" onChange={change} mode="agent" />,
    );
    fireEvent.click(screen.getByRole("button", { name: /^Auto$/i }));
    fireEvent.click(screen.getByRole("button", { name: "Star selected" }));
    unmount();
    render(<ModelSelector value="auto" onChange={change} mode="agent" />);
    fireEvent.click(screen.getByRole("button", { name: /^Auto$/i }));
    fireEvent.click(screen.getByRole("button", { name: "Favorites" }));
    expect(screen.queryByText("Inventashif Pro")).toBeNull();
    expect(
      screen.getByText(
        "Balanced quality and speed, recommended for most tasks",
      ),
    ).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Unstar selected" }));
    expect(change).not.toHaveBeenCalled();
  });

  it("skips the Max entitlement query until a paid user opens the selector", () => {
    render(<ModelSelector value="auto" onChange={jest.fn()} mode="agent" />);

    expect(mockUseQuery).toHaveBeenLastCalledWith(expect.anything(), "skip");

    fireEvent.click(screen.getByRole("button", { name: /^Auto$/i }));

    expect(mockUseQuery).toHaveBeenLastCalledWith(expect.anything(), {});
  });

  it("shows model choices immediately while Auto is selected", () => {
    render(<ModelSelector value="auto" onChange={jest.fn()} mode="ask" />);

    fireEvent.click(screen.getByRole("button", { name: /^Auto$/i }));

    expect(
      screen.getByText(
        "Balanced quality and speed, recommended for most tasks",
      ),
    ).toBeVisible();
    expect(screen.getByText("Inventashif Standard")).toBeVisible();
    expect(screen.getByText("Inventashif Pro")).toBeVisible();
    expect(screen.getByText("Inventashif Max")).toBeVisible();

    expect(
      screen.getByRole("button", { name: /Inventashif Standard/i }),
    ).toHaveAttribute("aria-pressed", "false");
  });

  it("discloses the Agent Standard and Pro providers", async () => {
    const user = userEvent.setup();
    render(<ModelSelector value="auto" onChange={jest.fn()} mode="agent" />);

    fireEvent.click(screen.getByRole("button", { name: /^Auto$/i }));

    await user.hover(
      screen.getByRole("button", { name: /Inventashif Standard/i }),
    );
    expect(
      await screen.findAllByText("Powered by DeepSeek V4 Flash 0731"),
    ).not.toHaveLength(0);

    await user.unhover(
      screen.getByRole("button", { name: /Inventashif Standard/i }),
    );
    await user.hover(screen.getByRole("button", { name: /Inventashif Pro/i }));
    expect(
      await screen.findAllByText("Powered by DeepSeek V4 Pro 0813"),
    ).not.toHaveLength(0);
  });

  it("selects Auto as a first-class option", () => {
    const onChange = jest.fn();
    render(
      <ModelSelector value="hackerai-pro" onChange={onChange} mode="ask" />,
    );

    fireEvent.click(screen.getByRole("button", { name: /Inventashif Pro/i }));
    fireEvent.click(
      screen.getByRole("button", {
        name: /Auto Balanced quality and speed/i,
      }),
    );

    expect(onChange).toHaveBeenCalledWith("auto");
  });

  it("selects Inventashif Pro in ask mode without a high-cost warning", () => {
    const onChange = jest.fn();
    render(<ModelSelector value="auto" onChange={onChange} mode="ask" />);

    fireEvent.click(screen.getByRole("button", { name: /^Auto$/i }));
    fireEvent.click(screen.getByRole("button", { name: /Inventashif Pro/i }));

    expect(
      screen.queryByTestId("high-cost-model-warning"),
    ).not.toBeInTheDocument();
    expect(onChange).toHaveBeenCalledWith("hackerai-pro");
  });

  it("selects Inventashif Pro in agent mode without a high-cost warning", () => {
    const onChange = jest.fn();
    render(<ModelSelector value="auto" onChange={onChange} mode="agent" />);

    fireEvent.click(screen.getByRole("button", { name: /^Auto$/i }));
    fireEvent.click(screen.getByRole("button", { name: /Inventashif Pro/i }));

    expect(
      screen.queryByTestId("high-cost-model-warning"),
    ).not.toBeInTheDocument();
    expect(onChange).toHaveBeenCalledWith("hackerai-pro");
  });

  it("opens the Max access dialog when a Pro Plus user clicks the locked desktop row", () => {
    mockMaxEntitlement = {
      extraUsageAvailable: false,
      reason: "disabled",
      hasBalance: false,
      autoReloadEnabled: false,
    };
    const onChange = jest.fn();
    render(<ModelSelector value="auto" onChange={onChange} mode="agent" />);

    fireEvent.click(screen.getByRole("button", { name: /^Auto$/i }));
    const maxButton = screen.getByRole("button", { name: /Inventashif Max/i });

    expect(maxButton).toHaveAccessibleName(
      "Inventashif Max. Use Extra Usage or upgrade to Ultra for Max mode.",
    );

    fireEvent.click(maxButton);

    expect(onChange).not.toHaveBeenCalled();
    expect(
      screen.getByRole("dialog", { name: "Unlock Inventashif Max" }),
    ).toBeVisible();
    expect(
      screen.getByText(/pay for Max as you go, or upgrade to Ultra/i),
    ).toBeVisible();
    expect(mockOpenSettingsDialog).not.toHaveBeenCalled();
    expect(mockRedirectToPricing).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: "Use Extra Usage" }));

    expect(mockOpenSettingsDialog).toHaveBeenCalledWith("Extra Usage");
  });

  it("does not reveal inline Max access actions on desktop hover", async () => {
    mockMaxEntitlement = {
      extraUsageAvailable: false,
      reason: "disabled",
      hasBalance: false,
      autoReloadEnabled: false,
    };
    const user = userEvent.setup();
    render(<ModelSelector value="auto" onChange={jest.fn()} mode="agent" />);

    fireEvent.click(screen.getByRole("button", { name: /^Auto$/i }));
    await user.hover(screen.getByRole("button", { name: /Inventashif Max/i }));

    expect(
      screen.queryByRole("group", {
        name: "Choose how to access Inventashif Max",
      }),
    ).not.toBeInTheDocument();
  });

  it("can upgrade to Ultra from the locked Max desktop dialog", () => {
    mockMaxEntitlement = {
      extraUsageAvailable: false,
      reason: "disabled",
      hasBalance: false,
      autoReloadEnabled: false,
    };
    render(<ModelSelector value="auto" onChange={jest.fn()} mode="agent" />);

    fireEvent.click(screen.getByRole("button", { name: /^Auto$/i }));
    fireEvent.click(screen.getByRole("button", { name: /Inventashif Max/i }));
    fireEvent.click(screen.getByRole("button", { name: "Upgrade to Ultra" }));

    expect(mockRedirectToPricing).toHaveBeenCalledWith({
      surface: "model_selector",
      source: "max_model_gate",
      from_tier: "pro-plus",
      cta_text: "Upgrade to Ultra",
    });
    expect(mockOpenSettingsDialog).not.toHaveBeenCalled();
  });

  it("shows both Max access choices after a locked mobile selection", () => {
    mockIsMobile = true;
    mockMaxEntitlement = {
      extraUsageAvailable: false,
      reason: "disabled",
      hasBalance: false,
      autoReloadEnabled: false,
    };
    const onChange = jest.fn();
    render(<ModelSelector value="auto" onChange={onChange} mode="agent" />);

    fireEvent.click(screen.getByRole("button", { name: /^Auto$/i }));
    fireEvent.click(screen.getByRole("button", { name: /Inventashif Max/i }));

    expect(
      screen.getByRole("dialog", { name: "Unlock Inventashif Max" }),
    ).toBeVisible();
    expect(
      screen.getByText(/pay for Max as you go, or upgrade to Ultra/i),
    ).toBeVisible();
    expect(onChange).not.toHaveBeenCalled();
    expect(mockOpenSettingsDialog).not.toHaveBeenCalled();
    expect(mockRedirectToPricing).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: "Use Extra Usage" }));

    expect(mockOpenSettingsDialog).toHaveBeenCalledWith("Extra Usage");
    expect(mockRedirectToPricing).not.toHaveBeenCalled();
  });

  it("can upgrade to Ultra from the locked Max mobile dialog", () => {
    mockIsMobile = true;
    mockMaxEntitlement = {
      extraUsageAvailable: false,
      reason: "empty",
      hasBalance: false,
      autoReloadEnabled: false,
    };
    render(<ModelSelector value="auto" onChange={jest.fn()} mode="agent" />);

    fireEvent.click(screen.getByRole("button", { name: /^Auto$/i }));
    fireEvent.click(screen.getByRole("button", { name: /Inventashif Max/i }));
    fireEvent.click(screen.getByRole("button", { name: "Upgrade to Ultra" }));

    expect(mockRedirectToPricing).toHaveBeenCalledWith({
      surface: "model_selector_mobile",
      source: "max_model_gate",
      from_tier: "pro-plus",
      cta_text: "Upgrade to Ultra",
    });
    expect(mockOpenSettingsDialog).not.toHaveBeenCalled();
  });

  it("shows a checking state while lazy Max entitlement is loading", () => {
    const onChange = jest.fn();
    render(<ModelSelector value="auto" onChange={onChange} mode="agent" />);

    fireEvent.click(screen.getByRole("button", { name: /^Auto$/i }));

    const maxButton = screen.getByRole("button", { name: /Inventashif Max/i });
    expect(maxButton).toHaveAccessibleName(
      "Inventashif Max. Checking Extra Usage for Max mode.",
    );
    expect(maxButton).toBeDisabled();

    fireEvent.click(maxButton);

    expect(onChange).not.toHaveBeenCalled();
    expect(mockOpenSettingsDialog).not.toHaveBeenCalled();
  });

  it("selects Inventashif Max on Pro Plus when extra usage is available", () => {
    mockMaxEntitlement = {
      extraUsageAvailable: true,
      reason: "available",
      hasBalance: true,
      autoReloadEnabled: false,
    };
    const onChange = jest.fn();
    render(<ModelSelector value="auto" onChange={onChange} mode="agent" />);

    fireEvent.click(screen.getByRole("button", { name: /^Auto$/i }));
    fireEvent.click(screen.getByRole("button", { name: /Inventashif Max/i }));

    expect(onChange).toHaveBeenCalledWith("hackerai-max");
    expect(mockRedirectToPricing).not.toHaveBeenCalled();
  });

  it("selects Inventashif Max for Ultra users", () => {
    mockSubscription = "ultra";
    const onChange = jest.fn();
    render(<ModelSelector value="auto" onChange={onChange} mode="agent" />);

    fireEvent.click(screen.getByRole("button", { name: /^Auto$/i }));
    fireEvent.click(screen.getByRole("button", { name: /Inventashif Max/i }));

    expect(onChange).toHaveBeenCalledWith("hackerai-max");
  });

  it("locks Inventashif Max for team users", () => {
    mockSubscription = "team";
    const onChange = jest.fn();
    render(<ModelSelector value="auto" onChange={onChange} mode="agent" />);

    fireEvent.click(screen.getByRole("button", { name: /^Auto$/i }));
    fireEvent.click(screen.getByRole("button", { name: /Inventashif Max/i }));

    expect(onChange).not.toHaveBeenCalled();
    expect(mockOpenSettingsDialog).toHaveBeenCalledWith("Extra Usage");
    expect(mockRedirectToPricing).not.toHaveBeenCalled();
  });

  it("does not display a stale paid model as selected for free users", () => {
    mockSubscription = "free";

    render(
      <ModelSelector value="hackerai-pro" onChange={jest.fn()} mode="agent" />,
    );

    expect(screen.getByRole("button", { name: /^Auto$/i })).toBeVisible();
  });

  it("does not display stale Max as selected outside Ultra", () => {
    mockSubscription = "pro";
    mockMaxEntitlement = {
      extraUsageAvailable: false,
      reason: "empty",
      hasBalance: false,
      autoReloadEnabled: false,
    };

    render(
      <ModelSelector value="hackerai-max" onChange={jest.fn()} mode="agent" />,
    );

    fireEvent.click(screen.getByRole("button", { name: /Inventashif Pro/i }));

    const proButton = screen
      .getAllByRole("button", { name: /Inventashif Pro/i })
      .find((button) => button.hasAttribute("aria-pressed"));
    const maxButton = screen.getByRole("button", { name: /Inventashif Max/i });

    expect(proButton).toBeDefined();
    expect(proButton).toHaveAttribute("aria-pressed", "true");
    expect(maxButton).toHaveAttribute("aria-pressed", "false");
  });

  it("displays stale Max as selected for Pro users with extra usage available", () => {
    mockSubscription = "pro";
    mockMaxEntitlement = {
      extraUsageAvailable: true,
      reason: "available",
      hasBalance: false,
      autoReloadEnabled: true,
    };

    render(
      <ModelSelector value="hackerai-max" onChange={jest.fn()} mode="agent" />,
    );

    fireEvent.click(screen.getByRole("button", { name: /Inventashif Max/i }));

    const maxButton = screen
      .getAllByRole("button", { name: /Inventashif Max/i })
      .find((button) => button.hasAttribute("aria-pressed"));

    expect(maxButton).toBeDefined();
    expect(maxButton).toHaveAttribute("aria-pressed", "true");
  });
});

it("opens the selected account model for text only and keeps the main selection", async () => {
  const previous = process.env;
  const fetchBefore = global.fetch;
  process.env = {
    ...previous,
    NEXT_PUBLIC_CHATGPT_VM: "true",
    NEXT_PUBLIC_PERSONAL_MODE: "true",
  };
  const sent: unknown[] = [];
  global.fetch = (async (url, init) => {
    const body = url === "/api/chatgpt" ? JSON.parse(String(init?.body)) : {};
    if (body.action === "chat") sent.push(body);
    return {
      ok: true,
      status: 200,
      headers: new Headers({ "content-type": "application/json" }),
      json: async () =>
        url !== "/api/chatgpt"
          ? {}
          : {
              waiting: false,
              accounts: [
                {
                  id: "owner",
                  label: "Personal",
                  active: true,
                  connected: true,
                  permitted: true,
                },
              ],
              models: [
                { slug: "one", name: "First" },
                { slug: "two", name: "Second" },
              ],
              text: "Reply from model",
            },
    } as Response;
  }) as typeof fetch;
  try {
    mockSubscription = "ultra";
    mockIsMobile = false;
    const change = jest.fn();
    render(<ModelSelector value="auto" onChange={change} mode="ask" />);
    fireEvent.click(screen.getByRole("button", { name: "Auto" }));
    fireEvent.change(screen.getByLabelText("Search models"), {
      target: { value: "OpenAI second" },
    });
    fireEvent.click(await screen.findByRole("button", { name: "Second" }));
    expect(screen.getByLabelText("ChatGPT model")).toHaveValue("two");
    fireEvent.change(screen.getByLabelText("Message"), {
      target: { value: "hi" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(await screen.findByText("Reply from model")).toBeVisible();
    expect(sent).toEqual([
      {
        action: "chat",
        id: "owner",
        model: "two",
        input: [{ role: "user", content: "hi" }],
      },
    ]);
    expect(change).not.toHaveBeenCalled();
  } finally {
    global.fetch = fetchBefore;
    process.env = previous;
  }
});
