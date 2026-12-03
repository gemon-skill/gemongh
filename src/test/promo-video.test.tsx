import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { PromoVideo } from "@/components/promo-video";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Promotional video playback", () => {
  it("pauses an automatically playing video", () => {
    const pause = vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    render(<PromoVideo src="/promo.mp4" poster="/poster.jpg" />);
    const video = screen.getByLabelText("GEMON advertising video");
    Object.defineProperty(video, "paused", { value: false, configurable: true });
    fireEvent.play(video);
    fireEvent.click(screen.getByRole("button", { name: "Pause video" }));
    expect(pause).toHaveBeenCalledOnce();
  });

  it("resumes a paused video", () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    render(<PromoVideo src="/promo.mp4" poster="/poster.jpg" />);
    fireEvent.click(screen.getByRole("button", { name: "Play video" }));
    expect(play).toHaveBeenCalledOnce();
  });
});