import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { ImageViewer } from "../ImageViewer";

function Preview() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}>View attachment</button>
      <ImageViewer
        isOpen={open}
        imageSrc="/sample.png"
        imageAlt="Example"
        onClose={() => setOpen(false)}
      />
    </>
  );
}

it("keeps image controls in the dialog and returns focus to the attachment", async () => {
  const user = userEvent.setup();
  render(<Preview />);
  const trigger = screen.getByText("View attachment");
  await user.click(trigger);
  expect(screen.getByRole("dialog", { name: "Image Viewer" })).toHaveFocus();
  await user.tab({ shift: true });
  expect(
    screen.getByRole("button", { name: "Close image viewer" }),
  ).toHaveFocus();
  await user.tab();
  expect(screen.getByRole("button", { name: "Download image" })).toHaveFocus();
  await user.keyboard("{Escape}");
  expect(trigger).toHaveFocus();
});
