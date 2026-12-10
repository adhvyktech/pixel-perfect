import { ArrowUpRight, Film, Instagram } from "lucide-react";
import { images } from "@/content/images";
import { site } from "@/content/site";
import { Reveal, Label } from "./Reveal";
import { cn } from "@/lib/utils";

const instagramUrl = site.socials.find((s) => s.name === "Instagram")?.url ?? "https://www.instagram.com/ddezignzinteriors/";
const pinterestUrl = site.socials.find((s) => s.name === "Pinterest")?.url ?? "https://in.pinterest.com/desdezignz/";

const instagramPosts = [
  {
    src: images.living,
    title: "Site-to-Finish Transformation",
    tag: "Reel",
    href: "https://www.instagram.com/reel/DeClHBZzRDc/",
    featured: true,
  },
  {
    src: images.kitchen,
    title: "Modular Kitchen Precision",
    tag: "Reel",
    href: "https://www.instagram.com/reel/DcduMnNEo_l/",
    featured: false,
  },
  {
    src: images.bedroom,
    title: "Warm Timber & Cove Light",
    tag: "Space",
    href: instagramUrl,
    featured: false,
  },
  {
    src: images.foyer,
    title: "Welcoming Foyer & Dining",
    tag: "Space",
    href: instagramUrl,
    featured: false,
  },
  {
    src: images.partition,
    title: "Bespoke Pooja Partition",
    tag: "Detail",
    href: instagramUrl,
    featured: false,
  },
  {
    src: images.lounge,
    title: "Balanced Living Proportions",
    tag: "Space",
    href: instagramUrl,
    featured: false,
  },
] as const;

const pinterestBoards = [
  {
    src: images.craftJoinery,
    board: "Bespoke Joinery",
    pins: "Fluted profiles & timber",
  },
  {
    src: images.bedroomWardrobe,
    board: "Wardrobe Systems",
    pins: "Floor-to-ceiling storage",
  },
  {
    src: images.residenceLiving,
    board: "Living & Lighting",
    pins: "Layered warm ambience",
  },
  {
    src: images.cabinetryDetail,
    board: "Material Palettes",
    pins: "Veneer, stone & matte",
  },
] as const;

function PinterestMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.6-.299-1.486c0-1.39.806-2.428 1.81-2.428.852 0 1.264.64 1.264 1.408 0 .858-.546 2.14-.828 3.33-.236.995.5 1.807 1.48 1.807 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.177-4.068-2.845 0-4.515 2.135-4.515 4.34 0 .859.331 1.781.745 2.281a.3.3 0 0 1 .069.288l-.278 1.133c-.044.183-.145.223-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.965-.525-2.291-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.523 0 10-4.477 10-10S17.523 2 12 2Z" />
    </svg>
  );
}

export function SocialFeed() {
  return (
    <section aria-label="Studio social feeds" className="bg-paper px-5 py-20 text-graphite md:px-10 md:py-28 border-t border-border">
      <Reveal>
        {/* Instagram Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Label className="text-teal flex items-center gap-2">
              <Instagram className="size-3.5" /> Studio Journal on Instagram
            </Label>
            <h2 className="display-md mt-4 text-graphite">
              Inside our latest <span className="serif-accent text-teal">spaces &amp; reels.</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm text-muted-foreground">
              {site.instagramTagline}
            </p>
          </div>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-line self-start text-graphite md:self-end"
          >
            Follow @ddezignzinteriors <ArrowUpRight className="size-4" />
          </a>
        </div>

        {/* Modern Bento Instagram Grid */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 md:gap-4">
          {instagramPosts.map((post) => (
            <a
              key={post.title}
              href={post.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "group relative overflow-hidden border border-border bg-graphite aspect-[4/5]",
                post.featured && "col-span-2 sm:col-span-2 lg:col-span-2 lg:aspect-auto"
              )}
            >
              <img
                src={post.src}
                alt={post.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 [transition-timing-function:var(--ease-arch)] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-graphite/90 via-graphite/25 to-transparent opacity-75 transition-opacity duration-300 group-hover:opacity-95" />

              <div className="absolute left-3 top-3 flex items-center gap-1.5 bg-graphite/85 px-2.5 py-1 text-[0.65rem] font-mono uppercase tracking-widest text-paper backdrop-blur-xs">
                {post.tag === "Reel" ? <Film className="size-3 text-teal" /> : <Instagram className="size-3 text-teal" />}
                <span>{post.tag}</span>
              </div>

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3.5 text-paper">
                <p className="font-display text-sm font-medium leading-snug text-paper">
                  {post.title}
                </p>
                <ArrowUpRight className="size-4 shrink-0 text-teal transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </a>
          ))}
        </div>

        {/* Pinterest Inspiration Strip */}
        <div className="mt-14 border-t border-border pt-12 grid gap-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-4">
            <p className="label flex items-center gap-2 text-brick">
              <PinterestMark className="size-3.5" /> Pinterest Moodboards
            </p>
            <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-graphite">
              Curated boards &amp; material pins.
            </h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Explore our saved palettes, joinery references, and spatial inspiration on Pinterest.
            </p>
            <a
              href={pinterestUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-line mt-4 text-graphite"
            >
              Explore @desdezignz <ArrowUpRight className="size-4" />
            </a>
          </div>

          <div className="md:col-span-8 grid grid-cols-2 gap-3 sm:grid-cols-4 md:gap-4">
            {pinterestBoards.map((item) => (
              <a
                key={item.board}
                href={pinterestUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden border border-border bg-snow transition-colors hover:border-brick/60"
              >
                <div className="aspect-[4/5] overflow-hidden bg-graphite">
                  <img
                    src={item.src}
                    alt={item.board}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 p-3">
                  <div>
                    <p className="font-display text-xs font-semibold uppercase tracking-wider text-graphite group-hover:text-brick transition-colors">
                      {item.board}
                    </p>
                    <p className="mt-0.5 text-[0.7rem] text-muted-foreground">{item.pins}</p>
                  </div>
                  <PinterestMark className="size-4 shrink-0 text-brick/80 group-hover:text-brick" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
