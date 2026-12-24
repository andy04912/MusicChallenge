import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import RotateNotice from "../components/RotateNotice.jsx";

let orientation, coarse, standalone;
function device(width, height, type) {
  orientation = Object.assign(new EventTarget(), {
    type,
    lock: vi.fn(async () => {}),
  });
  vi.stubGlobal("screen", { width, height, orientation });
  viewport(width, height);
}
function viewport(width, height) {
  vi.stubGlobal("innerWidth", width);
  vi.stubGlobal("innerHeight", height);
}
function rotate(type) {
  act(() => {
    viewport(window.innerHeight, window.innerWidth);
    orientation.type = type;
    orientation.dispatchEvent(new Event("change"));
  });
}
beforeEach(() => {
  coarse = true;
  standalone = false;
  vi.stubGlobal("matchMedia", (query) => ({
    matches: query.includes("coarse")
      ? coarse
      : query.includes("standalone") && standalone,
    addEventListener() {},
    removeEventListener() {},
  }));
});
afterEach(() => vi.unstubAllGlobals());

test("a rotated phone asks to turn back and recovers", () => {
  device(390, 844, "portrait-primary");
  render(<RotateNotice />);
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  rotate("landscape-primary");
  expect(screen.getByRole("alert")).toHaveTextContent("請把手機轉直");
  rotate("portrait-primary");
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
});
test("a portrait keyboard that shrinks the viewport is not a rotation", () => {
  device(360, 640, "portrait-primary");
  render(<RotateNotice />);
  viewport(360, 300);
  act(() => void window.dispatchEvent(new Event("resize")));
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
});
test("a portrait page is never covered when the device misreports landscape", () => {
  device(390, 844, "landscape-primary");
  render(<RotateNotice />);
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
});
test("tablets, computers and the admin area keep landscape", () => {
  device(1024, 768, "landscape-primary");
  const tablet = render(<RotateNotice />);
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  tablet.unmount();
  coarse = false;
  device(844, 390, "landscape-primary");
  const desktop = render(<RotateNotice />);
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  desktop.unmount();
  coarse = true;
  render(<RotateNotice enabled={false} />);
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
});
test("older Safari without screen.orientation uses the window angle", () => {
  vi.stubGlobal("screen", { width: 390, height: 844 });
  vi.stubGlobal("orientation", 90);
  viewport(844, 390);
  render(<RotateNotice />);
  expect(screen.getByRole("alert")).toBeInTheDocument();
});
test("only an installed phone app requests the portrait lock, and refusal is harmless", async () => {
  device(390, 844, "portrait-primary");
  const browser = render(<RotateNotice />);
  expect(orientation.lock).not.toHaveBeenCalled();
  browser.unmount();
  standalone = true;
  orientation.lock.mockRejectedValue(new Error("NotSupportedError"));
  await act(async () => void render(<RotateNotice />));
  expect(orientation.lock).toHaveBeenCalledWith("portrait");
});
