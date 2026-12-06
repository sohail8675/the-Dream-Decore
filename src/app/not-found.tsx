import Link from "next/link";
import { Confetti, HiBadge } from "@/components/decor";
import { Img } from "@/components/Img";
import { Logo } from "@/components/Logo";
import { site, telHref } from "@/lib/site";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-sunburst">
      <Confetti />
      <header className="container-x relative flex h-20 items-center">
        <Link href="/">
          <Logo />
        </Link>
      </header>
      <div className="container-x relative grid flex-1 items-end gap-8 lg:grid-cols-2">
        <div className="self-center pb-10">
          <p className="font-display text-8xl font-bold text-maroon-700 sm:text-9xl">404</p>
          <h1 className="mt-2 font-display text-4xl font-bold uppercase text-ink sm:text-5xl">Oops! This page floated away</h1>
          <p className="mt-3 max-w-md text-lg text-ink/75">Like a balloon on a windy day — but don&apos;t worry, the celebration continues right here.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/" className="btn btn-maroon">
              Back to home
            </Link>
            <Link href="/services" className="btn btn-ghost">
              Our services
            </Link>
            <a href={telHref} className="btn btn-sun">
              Call {site.phoneDisplay}
            </a>
          </div>
        </div>
        <div className="relative mx-auto w-72 sm:w-96">
          <HiBadge className="absolute -left-6 top-4 z-10" size="text-6xl" />
          <Img src="/images/home-team-cutout.webp" alt="The Dream Decors team" className="relative w-full" loading="eager" />
        </div>
      </div>
    </div>
  );
}
