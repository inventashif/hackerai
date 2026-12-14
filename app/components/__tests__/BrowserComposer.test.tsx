import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { BrowserComposer } from "../BrowserComposer";
import type { useBrowserPanel } from "@/app/hooks/useBrowserPanel";

jest.mock("@/app/contexts/GlobalState", () => ({
  useGlobalState: () => ({ subscription: "free" }),
}));
jest.mock("../ModelSelector", () => ({ ModelSelector: () => null }));

it("renews the pairing before confirming it and keeps reviewed links local", async () => {
  const panel: ReturnType<typeof useBrowserPanel> = {
    connected: true,
    linking: false,
    busy: false,
    notice: "",
    checking: false,
    connect: jest.fn(),
    disconnect: jest.fn(),
    checkConnection: jest.fn(),
    send: jest.fn().mockResolvedValue(true),
  };
  const view = () => <BrowserComposer panel={panel} stop={jest.fn()} />;
  const { rerender, container } = render(view());
  const input = screen.getByLabelText("Message in browser chat");
  const dialog = container.querySelector("dialog")!;
  dialog.showModal = () => dialog.setAttribute("open", "");
  dialog.close = () => dialog.removeAttribute("open");
  const submit = (value: string) => {
    fireEvent.change(input, { target: { value } });
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));
  };
  panel.checkConnection = jest.fn(() => {
    panel.checking = true;
  });
  submit("hi do you have access to browser");
  expect(panel.checkConnection).toHaveBeenCalledTimes(1);
  expect(screen.getByRole("status")).toHaveTextContent("Checking Chrome");
  panel.checking = false;
  rerender(view());
  expect(screen.getByRole("status")).toHaveTextContent("Chrome verified");
  submit("open https://user@example.org");
  expect(screen.getByRole("alert")).toHaveTextContent("HTTPS website");
  expect(dialog.open).toBe(false);
  submit("open example.org");
  const link = screen.getByRole("link", { name: "Open in new tab" });
  expect(link).toHaveAttribute("href", "https://example.org/");
  expect(link).toHaveAttribute("target", "_blank");
  expect(link).toHaveAttribute("rel", "noopener noreferrer");
  fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
  expect(input).toHaveValue("open example.org");
  expect(panel.send).not.toHaveBeenCalled();
  submit("Explain the shared excerpt");
  expect(panel.send).toHaveBeenCalledWith("Explain the shared excerpt");
  await waitFor(() => expect(input).toHaveValue(""));
});
