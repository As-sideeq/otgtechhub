import { capabilities } from "../content/site";

export function Marquee() {
  const items = [...capabilities, ...capabilities];
  return (
    <div className="bg-vellum-white border-y border-hairline py-6 overflow-hidden group">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {items.map((c, i) => (
          <span key={i} className="flex items-center px-8 text-[15px] text-graphite/70 whitespace-nowrap">
            {c}
            <span className="mx-8 h-1 w-1 rounded-full bg-brass/50" aria-hidden />
          </span>
        ))}
      </div>
    </div>
  );
}
