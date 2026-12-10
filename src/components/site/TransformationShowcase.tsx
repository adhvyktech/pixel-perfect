import { useRef, useState } from "react";
import { ArrowUpRight, Film, Play } from "lucide-react";
import { images } from "@/content/images";
import { site } from "@/content/site";
import { Reveal, Label } from "./Reveal";

export function TransformationShowcase() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [started, setStarted] = useState(false);

  const handlePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    setStarted(true);
    void el.play();
  };

  return (
    <section className="bg-snow px-5 py-24 text-graphite md:px-10 md:py-36 border-t border-border">
      <Reveal className="grid items-center gap-12 md:grid-cols-12 md:gap-14">
        <div className="md:col-span-5">
          <Label className="text-brick">Transformation Film</Label>
          <h2 className="display-md mt-6 text-graphite">
            From bare shell to <span className="serif-accent text-teal">lived-in calm.</span>
          </h2>
          <p className="mt-6 max-w-md text-muted-foreground leading-relaxed">
            Watch how our in-house team takes a residence from raw civil walls to factory-finished carpentry, layered lighting, and final handover.
          </p>

          <div className="mt-10 border-t border-border pt-6">
            <p className="label text-muted-foreground flex items-center gap-2">
              <Film className="size-3.5 text-teal" /> More Transformation Reels
            </p>
            <ul className="mt-4 divide-y divide-border border-y border-border">
              {site.transformationReels.map((reel, i) => (
                <li key={reel.id}>
                  <a
                    href={reel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-3.5 text-sm font-medium text-graphite transition-colors hover:text-teal"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="label text-muted-foreground">0{i + 1}</span>
                      <span>{reel.title}</span>
                    </span>
                    <ArrowUpRight className="size-4 shrink-0 text-teal transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="md:col-span-7">
          <div className="relative overflow-hidden border border-border bg-graphite shadow-lg">
            <video
              ref={videoRef}
              src="/videos/transformation-reel.mp4"
              poster={images.living}
              controls
              playsInline
              preload="metadata"
              onPlay={() => setStarted(true)}
              className="max-h-[74vh] w-full bg-graphite object-contain"
              aria-label="D’Dezignz Interiors space transformation video"
            />
            {!started && (
              <button
                type="button"
                onClick={handlePlay}
                aria-label="Play transformation video"
                className="group absolute inset-0 flex flex-col items-center justify-center gap-4 bg-graphite/45 transition-colors hover:bg-graphite/35 cursor-pointer"
              >
                <span className="flex size-16 items-center justify-center rounded-full bg-teal text-snow shadow-md transition-transform duration-300 group-hover:scale-110 md:size-20">
                  <Play className="size-6 fill-snow translate-x-0.5 md:size-7" />
                </span>
                <span className="label bg-graphite/85 px-3.5 py-1.5 text-paper backdrop-blur-xs">
                  Watch Transformation (0:30)
                </span>
              </button>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
