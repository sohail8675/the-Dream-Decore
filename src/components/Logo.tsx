"use client";
import { CmsText } from "@/lib/cms/context";
import { useSiteContent } from "@/lib/cms/context";
import { Img } from "./Img";
/** Balloon-cluster + cloud + house logo, recreated in SVG from the visiting card. */
export function LogoMark({ className = "" }: { className?: string }) {
  const balloons = [
    { cx: 60, cy: 16, rx: 9, ry: 10.5, fill: "#4FA3E0" },
    { cx: 45.5, cy: 25, rx: 8.5, ry: 10, fill: "#7BC043" },
    { cx: 74.5, cy: 25, rx: 8.5, ry: 10, fill: "#8E6CC9" },
    { cx: 39, cy: 41, rx: 8, ry: 9.5, fill: "#F4B400" },
    { cx: 81, cy: 41, rx: 8, ry: 9.5, fill: "#FF9F1C" },
    { cx: 60, cy: 35, rx: 9, ry: 10.5, fill: "#F06292" },
  ];
  const { data } = useSiteContent();
  if (data.site.logoImage) return <Img src={data.site.logoImage} alt={data.site.name} className={className} />;
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden role="img">
      <path d="M8 74 A 54 54 0 0 1 112 74" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="0.1 5.5" strokeLinecap="round" />
      <path d="M17 30 l1.4 3.4 3.4 1.4 -3.4 1.4 -1.4 3.4 -1.4 -3.4 -3.4 -1.4 3.4 -1.4z" fill="#fff" />
      <path d="M103 30 l1.4 3.4 3.4 1.4 -3.4 1.4 -1.4 3.4 -1.4 -3.4 -3.4 -1.4 3.4 -1.4z" fill="#fff" />
      <g stroke="#55607a" strokeWidth="0.9" fill="none" opacity="0.85">
        {balloons.map((b, i) => (
          <path key={i} d={`M${b.cx} ${b.cy + b.ry} Q ${(b.cx + 60) / 2 + (b.cx < 60 ? 3 : b.cx > 60 ? -3 : 1)} ${(b.cy + b.ry + 58) / 2} 60 58`} />
        ))}
      </g>
      {balloons.map((b, i) => (
        <g key={i}>
          <ellipse cx={b.cx} cy={b.cy} rx={b.rx} ry={b.ry} fill={b.fill} stroke="rgba(0,0,0,0.18)" strokeWidth="0.8" />
          <ellipse cx={b.cx - b.rx * 0.38} cy={b.cy - b.ry * 0.4} rx={b.rx * 0.22} ry={b.ry * 0.3} fill="#fff" opacity="0.55" />
          <path d={`M${b.cx - 1.6} ${b.cy + b.ry + 1.8} L${b.cx} ${b.cy + b.ry - 0.4} L${b.cx + 1.6} ${b.cy + b.ry + 1.8} Z`} fill={b.fill} />
        </g>
      ))}
      <path
        d="M22 92 C 10 92, 8 79, 19 76 C 17 66, 31 61, 38 67 C 42 57, 58 55, 63 63 C 69 55, 87 57, 87 68 C 96 63, 108 70, 104 78 C 114 80, 112 93, 101 92 Z"
        fill="#fff"
        stroke="#6E7FA8"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M45 74 L60 60 L75 74 L71.5 74 L71.5 89 L48.5 89 L48.5 74 Z" fill="#2D2A4A" />
      <rect x="65" y="62" width="3.6" height="7" fill="#2D2A4A" />
      <rect x="57.2" y="79" width="5.6" height="10" rx="0.8" fill="#FFD21F" />
      <rect x="51" y="76.5" width="4" height="4" rx="0.5" fill="#FFD21F" />
      <rect x="65" y="76.5" width="4" height="4" rx="0.5" fill="#FFD21F" />
    </svg>
  );
}

export function Logo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  const { data } = useSiteContent();
  return (
    <span className={`flex items-center gap-2 ${className}`}>
      <LogoMark className="h-12 w-auto shrink-0 drop-shadow-[0_2px_2px_rgba(0,0,0,0.12)] sm:h-14" />
      <span className="leading-none">
        <span className={`block font-brand text-[1.55rem] sm:text-[1.7rem] ${light ? "text-white" : "text-ink"}`}><CmsText>{data.site.name}</CmsText></span>
        <span className={`mt-1 block font-display text-[10px] font-semibold uppercase tracking-[0.3em] ${light ? "text-sun-300" : "text-maroon-700"}`}>
          <CmsText id="t16j517i">{"Event Management"}</CmsText></span>
      </span>
    </span>
  );
}
