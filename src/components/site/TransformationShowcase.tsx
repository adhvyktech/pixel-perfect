import { useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Film, Play } from "lucide-react";
import { imageOf } from "@/content/site";
import { site } from "@/content/site";
import { Reveal, Label } from "./Reveal";
import { cn } from "@/lib/utils";

export function TransformationShowcase() {
  const films = site.transformationReels;
  const [activeIndex, setActiveIndex] = useState(0);
  const [started, setStarted] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeFilm = films[activeIndex]!;

  const selectFilm = (index: number, autoPlay = false) => {
    setActiveIndex(index);
    setStarted(autoPlay);
    if (autoPlay) {
      window.setTimeout(() => {
        void videoRef.current?.play();
      }, 60);
    }
  };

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
          <Label className="text-brick">Transformation Films</Label>
          <h2 className="display-md mt-6 text-graphite">
            From bare shell to <span className="serif-accent text-teal">lived-in calm.</span>
          </h2>
          <p className="mt-6 max-w-md text-muted-foreground leading-relaxed">
            Watch how our in-house team takes a residence from raw civil walls to factory-finished carpentry, layered lighting, and final handover.
          </p>

          <div className="mt-10 border-t border-border pt-6">
            <p className="label text-muted-foreground flex items-center gap-2">
              <Film className="size-3.5 text-teal" /> Select Transformation Film
            </p>
            <ul className="mt-4 divide-y divide-border border-y border-border" role="tablist" aria-label="Transformation films">
              {films.map((reel, i) => {
                const isActive = i === activeIndex;
                return (
                  <li key={reel.id} className={cn("transition-colors", isActive && "bg-paper")}>
                    <div className="flex items-center justify-between gap-3 py-3.5 pr-2">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => selectFilm(i, true)}
                        className={cn(
                          "group flex flex-1 items-baseline gap-3 pl-3 text-left transition-colors cursor-pointer border-l-2",
                          isActive ? "border-teal text-teal" : "border-transparent text-graphite hover:text-teal"
                        )}
                      >
                        <span className={cn("label", isActive ? "text-teal" : "text-muted-foreground")}>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="text-sm font-medium leading-snug">{reel.title}</span>
                        <span className="ml-auto font-mono text-[0.7rem] text-muted-foreground">
                          {reel.duration}
                        </span>
                      </button>

                      <a
                        href={reel.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Watch ${reel.title} on Instagram`}
                        title="Open on Instagram"
                        className="shrink-0 p-1.5 text-muted-foreground transition-colors hover:text-teal"
                      >
                        <ArrowUpRight className="size-4" />
                      </a>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="md:col-span-7">
          <div className="border border-border bg-graphite shadow-lg">
            {/* Top Architectural Player Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-line-dark px-4 py-3 text-paper">
              <div className="flex items-center gap-3 min-w-0">
                <span className="label text-teal shrink-0">
                  Film {String(activeIndex + 1).padStart(2, "0")} / {String(films.length).padStart(2, "0")}
                </span>
                <span className="truncate text-xs text-paper/80">{activeFilm.title}</span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  aria-label="Previous transformation film"
                  onClick={() => selectFilm((activeIndex - 1 + films.length) % films.length, started)}
                  className="border border-line-dark p-1.5 text-paper/80 transition-colors hover:border-teal hover:text-teal cursor-pointer"
                >
                  <ChevronLeft className="size-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Next transformation film"
                  onClick={() => selectFilm((activeIndex + 1) % films.length, started)}
                  className="border border-line-dark p-1.5 text-paper/80 transition-colors hover:border-teal hover:text-teal cursor-pointer"
                >
                  <ChevronRight className="size-3.5" />
                </button>
              </div>
            </div>

            <div className="relative overflow-hidden bg-graphite">
              <video
                key={activeFilm.id}
                ref={videoRef}
                src={activeFilm.videoSrc}
                poster={imageOf(activeFilm.poster)}
                controls
                playsInline
                preload="metadata"
                onPlay={() => setStarted(true)}
                className="max-h-[70vh] w-full bg-graphite object-contain"
                aria-label={`${activeFilm.title} — D’Dezignz Interiors`}
              />
              {!started && (
                <button
                  type="button"
                  onClick={handlePlay}
                  aria-label={`Play ${activeFilm.title}`}
                  className="group absolute inset-0 flex flex-col items-center justify-center gap-4 bg-graphite/45 transition-colors hover:bg-graphite/35 cursor-pointer"
                >
                  <span className="flex size-16 items-center justify-center rounded-full bg-teal text-snow shadow-md transition-transform duration-300 group-hover:scale-110 md:size-20">
                    <Play className="size-6 fill-snow translate-x-0.5 md:size-7" />
                  </span>
                  <span className="label bg-graphite/85 px-3.5 py-1.5 text-paper backdrop-blur-xs">
                    Watch Film {String(activeIndex + 1).padStart(2, "0")} ({activeFilm.duration})
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
