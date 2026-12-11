import { Magnetic } from "@/components/motion/magnetic";
import { PressureText } from "@/components/motion/pressure-text";
import { SITE } from "@/config";

export function SiteFooter() {
  return (
    <footer className="overflow-hidden border-t border-line">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-end justify-between gap-8 px-5 pt-20 pb-10 sm:px-8">
        <PressureText
          text={`${SITE.name.toLowerCase()}.`}
          className="font-display text-[clamp(72px,17vw,250px)] leading-[0.8] tracking-[-0.05em] select-none"
        />
        <div className="flex flex-col gap-4 text-sm text-muted">
          <div className="flex gap-2">
            {[
              ["Portfolio", SITE.portfolio],
              ["Buy me a coffee", SITE.coffee],
            ].map(([label, href]) => (
              <Magnetic key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded-full border border-line px-4 py-3 transition-colors hover:border-lime hover:text-paper"
                >
                  {label} ↗
                </a>
              </Magnetic>
            ))}
          </div>
          <p>© {SITE.author}</p>
        </div>
      </div>
    </footer>
  );
}
