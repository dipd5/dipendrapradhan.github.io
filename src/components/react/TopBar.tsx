import { useEffect, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";

type Tab = { href: string; label: string };

export default function TopBar({ tabs, current, name, home }: { tabs: Tab[]; current: string; name: string; home: string }) {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setSolid(y > 140));
  useEffect(() => setSolid(window.scrollY > 140), []);

  const active = (href: string) =>
    href === home ? current === home || current.startsWith(`${home}visuals`) : current.startsWith(href);

  return (
    <header className="topbar" data-solid={solid}>
      <div className="shell topbar__inner">
        <a className="topbar__name" href={home} tabIndex={solid ? 0 : -1} aria-hidden={!solid}>
          {name}
        </a>
        <nav className="tabs" aria-label="Sections">
          {tabs.map((tab) => {
            const on = active(tab.href);
            return (
              <a key={tab.href} href={tab.href} aria-current={on ? "page" : undefined}>
                {tab.label}
                {on && <motion.span layoutId="tab-line" className="tabs__line" />}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
