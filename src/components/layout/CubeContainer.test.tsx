import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, act } from "@testing-library/react";
import { useTheme } from "next-themes";
import { ThemeProvider } from "../theme-provider";
import { CubeContainer } from "./CubeContainer";

type Call = { op: string; args: unknown[] };

function installCanvasSpy() {
  const calls: Call[] = [];
  let fillStyle = "";

  const ctx = {
    set fillStyle(v: string) {
      fillStyle = v;
      calls.push({ op: "fillStyle", args: [v] });
    },
    get fillStyle() {
      return fillStyle;
    },
    setTransform: vi.fn(),
    clearRect: vi.fn(),
    fillRect: vi.fn(),
    fillText: vi.fn(),
  };

  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(
    () => ctx as unknown as CanvasRenderingContext2D,
  );

  return { calls };
}

function mockRaf() {
  const frames: FrameRequestCallback[] = [];
  vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
    frames.push(cb);
    return frames.length;
  });
  vi.stubGlobal("cancelAnimationFrame", vi.fn());
  return frames;
}

/**
 * Drives the rAF loop. The renderer gates frames on `delta >= frameTime`
 * against a `performance.now()` captured at effect setup, so timestamps must
 * advance monotonically across every call or every frame is skipped.
 */
function runFrames(frames: FrameRequestCallback[]) {
  for (let i = 0; i < 3; i++) {
    const batch = frames.splice(0, frames.length);
    clock += 50;
    act(() => {
      batch.forEach((frame) => frame(clock));
    });
  }
}

let clock = 0;

function paintedColors(calls: Call[]) {
  return new Set(
    calls.filter((c) => c.op === "fillStyle").map((c) => c.args[0]),
  );
}

function ThemeSwitcher() {
  const { setTheme } = useTheme();
  return (
    <>
      <button data-testid="to-light" onClick={() => setTheme("light")}>
        light
      </button>
      <button data-testid="to-dark" onClick={() => setTheme("dark")}>
        dark
      </button>
    </>
  );
}

function click(testId: string) {
  act(() => {
    document.querySelector<HTMLButtonElement>(`[data-testid="${testId}"]`)!.click();
  });
}

describe("CubeContainer theming", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    clock = performance.now() + 200;
    document.documentElement.className = "custom-theme";
  });

  it("repaints the canvas when switching from dark to light", () => {
    const { calls } = installCanvasSpy();
    const frames = mockRaf();

    render(
      <ThemeProvider attribute="class" defaultTheme="dark">
        <ThemeSwitcher />
        <CubeContainer />
      </ThemeProvider>,
    );

    runFrames(frames);
    expect(paintedColors(calls)).toEqual(
      new Set(["#0a0a0a", "rgba(255, 255, 255, 1)"]),
    );

    calls.length = 0;
    click("to-light");
    runFrames(frames);

    expect(paintedColors(calls)).toEqual(
      new Set(["#ffffff", "rgba(0, 0, 0, 1)"]),
    );
  });

  it("repaints the canvas when switching from light to dark", () => {
    const { calls } = installCanvasSpy();
    const frames = mockRaf();

    render(
      <ThemeProvider attribute="class" defaultTheme="light">
        <ThemeSwitcher />
        <CubeContainer />
      </ThemeProvider>,
    );

    runFrames(frames);
    expect(paintedColors(calls)).toEqual(
      new Set(["#ffffff", "rgba(0, 0, 0, 1)"]),
    );

    calls.length = 0;
    click("to-dark");
    runFrames(frames);

    expect(paintedColors(calls)).toEqual(
      new Set(["#0a0a0a", "rgba(255, 255, 255, 1)"]),
    );
  });
});
