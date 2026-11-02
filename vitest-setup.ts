import "@testing-library/jest-dom";
import { vi } from "vitest";

// jsdom implements neither matchMedia nor the observer APIs next-themes
// relies on, so any test rendering a theme provider throws.
if (!window.matchMedia) {
  window.matchMedia = ((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })) as unknown as typeof window.matchMedia;
}
