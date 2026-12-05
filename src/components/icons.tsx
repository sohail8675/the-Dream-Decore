import {
  Award, Baby, Briefcase, Camera, Clock, Crown, Drum, Flame, Flower, Gift, GraduationCap, Heart, Home,
  IndianRupee, Lamp, Lightbulb, Mic, Moon, Music, Palette, PartyPopper, Ribbon, ShieldCheck, Signpost,
  Sparkles, Star, Store, Tent, Truck, Users, UtensilsCrossed, Video, Wand2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import type { IconKey } from "@/lib/catalog";

type SvgProps = { className?: string; strokeWidth?: number };

const Svg = ({ className, strokeWidth = 2.6, children }: SvgProps & { children: ReactNode }) => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    {children}
  </svg>
);

/* Hand-drawn icons matching the eight round icons on the visiting card */
const custom: Partial<Record<IconKey, (p: SvgProps) => ReactNode>> = {
  rings: (p) => (
    <Svg {...p}>
      <circle cx="18.5" cy="30" r="10" />
      <circle cx="29.5" cy="30" r="10" />
      <path d="M25.5 13.5 28.5 9.5h6l3 4-6 6.5z" />
    </Svg>
  ),
  flower: (p) => (
    <Svg {...p}>
      {[0, 60, 120, 180, 240, 300].map((r) => (
        <path key={r} transform={`rotate(${r} 24 24)`} d="M24 19c-3.4-4.2-3.4-8.6 0-12 3.4 3.4 3.4 7.8 0 12z" />
      ))}
      <circle cx="24" cy="24" r="4.2" />
    </Svg>
  ),
  cake: (p) => (
    <Svg {...p}>
      <path d="M8 40h32" />
      <rect x="11" y="27" width="26" height="13" rx="2.5" />
      <path d="M11 32.5c3.2 2.4 6.3 2.4 9.5 0s6.3-2.4 9.5 0 4.6 2.2 7 .8" />
      <rect x="15.5" y="18.5" width="17" height="8.5" rx="2" />
      <path d="M24 18.5v-5" />
      <path d="M24 7.5c1.8 1.8 1.8 3.6 0 4.8-1.8-1.2-1.8-3 0-4.8z" />
    </Svg>
  ),
  partyHat: (p) => (
    <Svg {...p}>
      <path d="M24 9 36.5 39h-25z" />
      <path d="M17.6 25.2h12.8M14.8 32h18.4" />
      <circle cx="24" cy="6.2" r="2.6" />
      <path d="M8 14l3 2M40 14l-3 2M9 24h3.5M39 24h-3.5" />
    </Svg>
  ),
  arch: (p) => (
    <Svg {...p}>
      <path d="M10 41V22a14 14 0 0 1 28 0v19" />
      <path d="M17 41V23.5a7 7 0 0 1 14 0V41" />
      <path d="M5 41h38" />
      <circle cx="12.5" cy="15" r="1.4" />
      <circle cx="24" cy="8.6" r="1.4" />
      <circle cx="35.5" cy="15" r="1.4" />
    </Svg>
  ),
  stage: (p) => (
    <Svg {...p}>
      <path d="M5 8h38" />
      <path d="M8 8v28M40 8v28" />
      <path d="M8 8c0 10 4.5 16 11 18M40 8c0 10-4.5 16-11 18" />
      <path d="M5 36h38v5H5z" />
    </Svg>
  ),
  house: (p) => (
    <Svg {...p}>
      <path d="M7 23 24 9l17 14" />
      <path d="M12 19.5V40h24V19.5" />
      <path d="M20 40V30h8v10" />
    </Svg>
  ),
  balloons: (p) => (
    <Svg {...p}>
      <ellipse cx="17" cy="15.5" rx="7" ry="8.5" />
      <ellipse cx="31" cy="13.5" rx="7" ry="8.5" />
      <ellipse cx="24.5" cy="25" rx="6" ry="7.2" />
      <path d="M17 24c.4 6 4 10 6.5 17M31 22c-.4 6-3.6 10-6 19M24.5 32.2c0 3-.4 6-1 8.8" />
    </Svg>
  ),
  fog: (p) => (
    <Svg {...p}>
      <path d="M13 25a8 8 0 0 1 15.5-3.5A6.5 6.5 0 0 1 39 26" />
      <path d="M7 31h24M15 37h26M6 43h18" />
    </Svg>
  ),
  pyro: (p) => (
    <Svg {...p}>
      <path d="M19 43h10l-1.5-9h-7z" />
      <path d="M24 30V10M24 22l-8-10M24 22l8-10M24 27l-12-6M24 27l12-6" />
      <circle cx="13" cy="9" r="1" />
      <circle cx="35" cy="9" r="1" />
      <circle cx="9" cy="18" r="1" />
      <circle cx="39" cy="18" r="1" />
    </Svg>
  ),
  car: (p) => (
    <Svg {...p}>
      <path d="M5 33v-5.5l5-2 5.5-7.5h15l6.5 7.5 6 2V33z" />
      <circle cx="14" cy="34" r="3.6" />
      <circle cx="34" cy="34" r="3.6" />
      <path d="M24 13.5c-1.6-2.2-5-.6-3.4 2.1L24 19l3.4-3.4c1.6-2.7-1.8-4.3-3.4-2.1z" />
    </Svg>
  ),
  bubbles: (p) => (
    <Svg {...p}>
      <circle cx="17" cy="29" r="9" />
      <circle cx="32" cy="17" r="6.5" />
      <circle cx="35" cy="34" r="4" />
      <path d="M12.5 25.5a5 5 0 0 1 3.5-2.5M29 14.5a3.5 3.5 0 0 1 2.5-1.5" />
    </Svg>
  ),
};

const lucideMap: Partial<Record<IconKey, LucideIcon>> = {
  petals: Flower,
  confetti: PartyPopper,
  drum: Drum,
  camera: Camera,
  video: Video,
  neon: Lightbulb,
  lights: Lamp,
  music: Music,
  gift: Gift,
  magic: Wand2,
  mic: Mic,
  board: Signpost,
  tent: Tent,
  food: UtensilsCrossed,
  heart: Heart,
  baby: Baby,
  briefcase: Briefcase,
  store: Store,
  school: GraduationCap,
  diya: Flame,
  moon: Moon,
  crown: Crown,
  sparkles: Sparkles,
  users: Users,
  cradle: Ribbon,
  home: Home,
  palette: Palette,
  shield: ShieldCheck,
  clock: Clock,
  rupee: IndianRupee,
  award: Award,
  truck: Truck,
  star: Star,
};

export function Icon({ name, className = "h-6 w-6", strokeWidth }: { name: IconKey; className?: string; strokeWidth?: number }) {
  const C = custom[name];
  if (C) return <>{C({ className, strokeWidth })}</>;
  const L = lucideMap[name] ?? Sparkles;
  return <L className={className} strokeWidth={strokeWidth ?? 2.2} aria-hidden />;
}

const sizes = {
  sm: { box: "h-11 w-11 ring-[3px]", icon: "h-6 w-6" },
  md: { box: "h-16 w-16 ring-4", icon: "h-8 w-8" },
  lg: { box: "h-24 w-24 ring-[5px]", icon: "h-12 w-12" },
};

/** Coloured circular badge — the signature look of the services on the card. */
export function ServiceBadge({ icon, color, size = "md", className = "" }: { icon: IconKey; color: string; size?: keyof typeof sizes; className?: string }) {
  const s = sizes[size];
  return (
    <span
      className={`relative grid shrink-0 place-items-center rounded-full text-white ring-white shadow-[0_10px_24px_-8px_rgba(0,0,0,0.45)] ${s.box} ${className}`}
      style={{ background: `radial-gradient(circle at 30% 25%, ${color}cc, ${color} 60%)` } as CSSProperties}
    >
      <Icon name={icon} className={s.icon} />
    </span>
  );
}

export function WhatsAppIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden>
      <path d="M16.004 3C9.375 3 4 8.373 4 15c0 2.385.697 4.6 1.893 6.47L4 29l7.74-1.857A11.94 11.94 0 0 0 16.004 27C22.63 27 28 21.627 28 15S22.63 3 16.004 3zm0 21.75c-1.93 0-3.73-.56-5.25-1.53l-.375-.24-4.59 1.1 1.13-4.47-.26-.39A9.7 9.7 0 0 1 6.25 15c0-5.376 4.376-9.75 9.754-9.75 5.376 0 9.746 4.374 9.746 9.75s-4.37 9.75-9.746 9.75zm5.35-7.3c-.293-.147-1.733-.855-2.002-.953-.268-.098-.464-.147-.66.147-.195.293-.757.953-.928 1.148-.171.195-.342.22-.635.073-.293-.147-1.237-.456-2.357-1.454-.871-.777-1.459-1.737-1.63-2.03-.17-.293-.018-.451.129-.597.132-.131.293-.342.44-.513.146-.171.195-.293.293-.488.098-.195.049-.366-.025-.513-.073-.147-.66-1.59-.904-2.177-.238-.572-.48-.494-.66-.503l-.562-.01a1.08 1.08 0 0 0-.782.366c-.268.293-1.025 1.002-1.025 2.443 0 1.441 1.05 2.834 1.196 3.03.147.195 2.066 3.155 5.006 4.424.7.302 1.246.482 1.672.617.703.223 1.342.192 1.848.116.564-.084 1.733-.708 1.978-1.392.244-.684.244-1.27.171-1.392-.073-.122-.268-.195-.562-.342z" />
    </svg>
  );
}

export function InstagramIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.3" />
      <circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}
