import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Photo = { full: string; alt: string };
const ease = [0.22, 1, 0.36, 1] as const;

/** Full-screen viewer. Opens when any element with data-photo="<index>" is clicked. */
export default function Lightbox({ photos }: { photos: Photo[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const [dir, setDir] = useState(0);

  const go = useCallback(
    (delta: number) => {
      setDir(delta);
      setOpen((i) => (i === null ? i : (i + delta + photos.length) % photos.length));
    },
    [photos.length]
  );

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element).closest?.("[data-photo]") as HTMLElement | null;
      if (!el) return;
      e.preventDefault();
      setDir(0);
      setOpen(Number(el.dataset.photo));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (open === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, go]);

  const photo = open === null ? undefined : photos[open];

  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          className="viewer"
          role="dialog"
          aria-modal="true"
          aria-label="Photograph"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={(e) => e.target === e.currentTarget && setOpen(null)}
        >
          <AnimatePresence initial={false} mode="popLayout">
            <motion.img
              key={photo.full}
              className="viewer__img"
              src={photo.full}
              alt={photo.alt}
              initial={{ opacity: 0, x: dir * 40, scale: dir === 0 ? 0.98 : 1 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: dir * -40 }}
              transition={{ duration: 0.45, ease }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.35}
              onDragEnd={(_, info) => {
                if (info.offset.x < -70) go(1);
                else if (info.offset.x > 70) go(-1);
              }}
            />
          </AnimatePresence>
          <button type="button" className="viewer__btn viewer__close" onClick={() => setOpen(null)} aria-label="Close" autoFocus>
            ✕
          </button>
          <button type="button" className="viewer__btn viewer__prev" onClick={() => go(-1)} aria-label="Previous photograph">
            ‹
          </button>
          <button type="button" className="viewer__btn viewer__next" onClick={() => go(1)} aria-label="Next photograph">
            ›
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
