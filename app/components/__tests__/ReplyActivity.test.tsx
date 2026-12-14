import "@testing-library/jest-dom";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { ReplyActivity } from "../ReplyActivity";

let mockOnline = true;
let mockResuming = false;
jest.mock("@/app/hooks/useOnlineStatus", () => ({
  useOnlineStatus: () => mockOnline,
}));
jest.mock("../DataStreamProvider", () => ({
  useDataStreamState: () => ({ isAutoResuming: mockResuming }),
}));

it("allows a single reconnect only for an interrupted active reply", async () => {
  const onResume = jest.fn(async () => {});
  const props = {
    status: "error" as const,
    hasActiveStream: true,
    loading: false,
    approval: false,
    stopState: null,
    onResume,
  };
  const { rerender } = render(<ReplyActivity {...props} />);
  fireEvent.click(screen.getByRole("button", { name: "Reconnect" }));
  expect(screen.queryByRole("button")).toBeNull();
  await waitFor(() =>
    expect(screen.getByRole("status")).toHaveTextContent("Reply interrupted"),
  );
  expect(onResume).toHaveBeenCalledTimes(1);
  rerender(<ReplyActivity {...props} hasActiveStream={false} />);
  expect(screen.queryByRole("button")).toBeNull();
  rerender(<ReplyActivity {...props} stopState="stopped" />);
  expect(screen.getByRole("status")).toHaveTextContent("Stopped");
  expect(screen.queryByRole("button")).toBeNull();
  rerender(<ReplyActivity {...props} approval />);
  expect(screen.getByRole("status")).toHaveTextContent("Waiting for approval");
  mockResuming = true;
  rerender(<ReplyActivity {...props} />);
  expect(screen.getByRole("status")).toHaveTextContent("Reconnecting");
  mockOnline = false;
  rerender(<ReplyActivity {...props} />);
  expect(screen.getByRole("status")).toHaveTextContent("Offline");
  expect(screen.queryByRole("button")).toBeNull();
  expect(onResume).toHaveBeenCalledTimes(1);
});
