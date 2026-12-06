import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";
import { BrushStroke, CheckItem, Confetti, HeartGlyph, HiBadge, Stars, Wave } from "@/components/decor";
import { Img } from "@/components/Img";
import { LogoMark } from "@/components/Logo";
import { WhatsAppIcon } from "@/components/icons";
import { site, telHref, waHref } from "@/lib/site";

function Balloon({ color, className, delayS = 0 }: { color: string; className: string; delayS?: number }) {
  return (
    <svg viewBox="0 0 40 72" className={`pointer-events-none absolute animate-float-slow ${className}`} style={{ animationDelay: `${delayS}s` }} aria-hidden>
      <path d="M20 44 Q 15 56 22 72" stroke="rgba(0,0,0,0.28)" strokeWidth="1" fill="none" />
      <ellipse cx="20" cy="22" rx="16" ry="20" fill={color} />
      <ellipse cx="13.5" cy="14" rx="4" ry="6.5" fill="#fff" opacity="0.45" />
      <path d="M17 44.5 L20 41 L23 44.5 Z" fill={color} />
    </svg>
  );
}

/** The visiting card, brought to life: characters + "Hi!" on the left, brand + Event Management on the right. */
export function Hero({ rating, reviewCount }: { rating: number; reviewCount: number }) {
  return (
    <section className="relative overflow-hidden bg-sunburst">
      <Confetti />
      <Balloon color="#4FA3E0" className="right-[3%] top-16 hidden w-10 sm:block" />
      <Balloon color="#F06292" className="right-[9%] top-[42%] hidden w-8 lg:block" delayS={1.5} />
      <Balloon color="#8E6CC9" className="left-[48%] top-10 hidden w-7 lg:block" delayS={3} />
      <Balloon color="#7BC043" className="left-[2%] top-[55%] hidden w-8 xl:block" delayS={2} />

      <div className="container-x relative grid grid-cols-12 items-end gap-x-3 pt-6 sm:pt-8 lg:gap-x-10 lg:pt-10">
        {/* Uploaded team portrait, framed independently of the other site images. */}
        <div className="relative col-span-7 self-center py-4 lg:col-span-6 lg:row-span-2 lg:py-10">
          <HiBadge className="absolute -left-1 top-0 z-20 sm:left-2 lg:left-0" size="text-4xl sm:text-6xl lg:text-7xl" />
          <div className="absolute inset-x-[6%] bottom-[4%] top-[14%] rounded-full bg-maroon-700/15 blur-2xl" aria-hidden />
          <div className="relative z-10 mx-auto w-full max-w-[300px] overflow-hidden rounded-[1.5rem] border-4 border-white bg-white shadow-[0_20px_50px_-20px_rgba(94,22,27,0.4)] sm:max-w-[420px] sm:rounded-[2.5rem] sm:border-[6px] lg:max-w-[480px] xl:max-w-[520px]">
            <Img
              src="/images/home-team.webp"
              alt="The Dream Decors team — illustrated portrait of a woman in a black abaya and beige scarf beside a man in a blue checked shirt"
              loading="eager"
              fetchPriority="high"
              width={1000}
              height={1110}
              className="block h-auto w-full"
            />
          </div>
        </div>

        {/* Brand block */}
        <div className="col-span-5 self-center pb-6 text-center lg:col-span-6 lg:self-end lg:pb-0 lg:text-left" data-reveal="right">
          <div className="flex flex-col items-center gap-2 lg:flex-row lg:gap-5">
            <LogoMark className="w-20 animate-float-slow sm:w-28 lg:w-36" />
            <div>
              <p className="font-brand text-[1.65rem] leading-[1.05] text-ink sm:text-5xl lg:text-6xl">The Dream Decors</p>
              <div className="mx-auto my-2 h-[3px] w-4/5 rounded-full bg-ink/80 lg:mx-0" />
              <p className="text-[11px] font-semibold leading-snug text-ink sm:text-base lg:text-lg">
                Change your dreams into <br className="sm:hidden" />
                Balloons Decoration
              </p>
            </div>
          </div>
        </div>

        {/* Event Management + CTAs */}
        <div className="col-span-12 pb-20 pt-4 lg:col-span-6 lg:col-start-7 lg:pb-28 lg:pt-6">
          <h1 className="sr-only">The Dream Decors — Event Management &amp; Balloon Decoration in Kadapa</h1>
          <div className="relative mx-auto w-full max-w-[540px] lg:mx-0" data-reveal="zoom">
            <BrushStroke className="absolute inset-0 h-full w-full drop-shadow-[0_10px_14px_rgba(67,15,19,0.35)]" color="#7A1E24" />
            <div className="relative px-8 py-5 text-center sm:px-12 sm:py-7">
              <span className="block font-script text-6xl leading-[0.9] text-white sm:text-7xl lg:text-8xl">Event</span>
              <span className="mt-1 block font-display text-3xl font-bold uppercase tracking-wide text-sun-400 sm:text-5xl">Management</span>
            </div>
          </div>
          <p className="mx-auto mt-5 flex max-w-[540px] items-center justify-center gap-2 text-center font-display text-lg font-semibold text-maroon-700 sm:text-2xl lg:mx-0" data-reveal>
            <HeartGlyph className="h-5 w-5 shrink-0 text-maroon-700" />
            {site.promise}
            <HeartGlyph className="h-5 w-5 shrink-0 text-maroon-700" />
          </p>
          <ul className="mx-auto mt-5 grid max-w-md grid-cols-2 gap-x-4 gap-y-2 text-sm font-semibold text-ink sm:text-base lg:mx-0" data-reveal>
            {site.highlights.map((h) => (
              <CheckItem key={h}>{h}</CheckItem>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start" data-reveal>
            <Link href="/book" className="btn btn-maroon">
              <CalendarCheck className="h-5 w-5" /> Book Your Event
            </Link>
            <a href={waHref()} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
              <WhatsAppIcon className="h-5 w-5" /> WhatsApp
            </a>
            <a href={telHref} className="btn btn-ghost">
              <Phone className="h-5 w-5" /> {site.phoneDisplay}
            </a>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm text-ink/80 lg:justify-start">
            <div className="flex -space-x-2">
              {["#E5487D", "#8E44C9", "#2B4FC9", "#1E9E5A"].map((c, i) => (
                <span key={c} className="grid h-8 w-8 place-items-center rounded-full text-xs font-bold text-white ring-2 ring-sun" style={{ background: c }}>
                  {"HSAV"[i]}
                </span>
              ))}
            </div>
            <Stars rating={rating} />
            <span>
              <b className="text-ink">{rating.toFixed(1)}/5</b> · loved by {reviewCount > 50 ? reviewCount : "350"}+ families
            </span>
          </div>
        </div>
      </div>
      <Wave />
    </section>
  );
}
