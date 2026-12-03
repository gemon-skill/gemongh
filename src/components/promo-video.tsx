import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PromoVideo({ src, poster }: { src: string; poster: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (video) setPlaying(!video.paused);
  }, []);

  async function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) {
      video.pause();
      return;
    }
    try {
      await video.play();
    } catch {
      setPlaying(false);
    }
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-card shadow-glow">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        aria-label="GEMON advertising video"
        autoPlay
        muted
        playsInline
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        className="absolute inset-0 h-full w-full object-contain"
      />
      <Button
        type="button"
        variant="secondary"
        size="icon"
        className="absolute bottom-3 left-3 h-11 w-11 border border-border bg-background/80 text-foreground backdrop-blur"
        aria-label={playing ? "Pause video" : "Play video"}
        title={playing ? "Pause video" : "Play video"}
        onClick={() => void togglePlayback()}
      >
        {playing ? <Pause /> : <Play />}
      </Button>
    </div>
  );
}