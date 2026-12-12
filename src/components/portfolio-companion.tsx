"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { ArrowUpRight, Compass, MoveRight, X } from "lucide-react";
import PortfolioWorld from "@/components/portfolio-world";

const destinations = [
  { label: "Introduction", detail: "A quick sense of who I am", target: "top", index: "01" },
  { label: "Point of view", detail: "How I think about technology", target: "point-of-view", index: "02" },
  { label: "Selected work", detail: "Projects, decisions and proof", target: "work", index: "03" },
  { label: "Curiosities", detail: "Product, experience and research", target: "curiosity", index: "04" },
  { label: "My approach", detail: "How I move ideas forward", target: "method", index: "05" },
  { label: "Contact", detail: "Start a conversation", target: "contact", index: "06" },
];

export default function PortfolioCompanion() {
  const [open, setOpen] = useState(false);
  const [worldOpen, setWorldOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [message, setMessage] = useState("I can show you around. Or jump straight to the work.");
  const reduced = useReducedMotion();
  const x = useMotionValue(-120);
  const y = useMotionValue(-120);
  const cursorX = useSpring(x, { stiffness: 380, damping: 32, mass: 0.42 });
  const cursorY = useSpring(y, { stiffness: 380, damping: 32, mass: 0.42 });

  useEffect(() => {
    const openWorld = () => setWorldOpen(true);
    window.addEventListener("portfolio:open-world", openWorld);
    return () => window.removeEventListener("portfolio:open-world", openWorld);
  }, []);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer || reduced) return;
    document.documentElement.classList.add("has-portfolio-companion");
    const move = (event: PointerEvent) => { x.set(event.clientX); y.set(event.clientY); };
    const over = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      setHovered(Boolean(target?.closest("a,button,[role='button'],[data-cursor='interactive']")));
    };
    const down = () => setPressed(true);
    const up = () => setPressed(false);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down, { passive: true });
    window.addEventListener("pointerup", up, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    return () => {
      document.documentElement.classList.remove("has-portfolio-companion");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.removeEventListener("pointerover", over);
    };
  }, [x, y, reduced]);

  const go = (target: string, label: string) => {
    setMessage(`Taking you to ${label.toLowerCase()}.`);
    setOpen(false);
    const destination = document.getElementById(target);
    if (destination) destination.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    else window.location.assign(`/#${target}`);
  };

  return (
    <>
      {!reduced && (
        <motion.div className={`portfolio-cursor-bot ${hovered ? "is-hovering" : ""} ${pressed ? "is-pressed" : ""}`} style={{ x: cursorX, y: cursorY }} aria-hidden="true">
          <span className="cursor-bot-orbit" />
          <span className="cursor-bot-core"><i /></span>
          <span className="cursor-bot-trail" />
        </motion.div>
      )}

      <div className="portfolio-guide-dock">
        <motion.button
          type="button"
          className={`portfolio-guide-trigger ${open ? "is-open" : ""}`}
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label={open ? "Close portfolio guide" : "Open portfolio guide"}
          whileHover={reduced ? undefined : { y: -3 }}
          whileTap={{ scale: 0.96 }}
        >
          {open ? <X size={19} /> : <span className="guide-monogram">D<span>.</span></span>}
          <span className="guide-trigger-ping" />
        </motion.button>
        {!open && <span className="portfolio-guide-hint">Explore with Dot</span>}
        {open && (
          <motion.aside className="portfolio-guide-panel" initial={{ opacity: 0, y: 12, scale: 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} aria-label="Portfolio guide">
            <div className="guide-panel-head">
              <div className="guide-avatar"><span>D<span>.</span></span></div>
              <div><strong>Dot / Portfolio guide</strong><span><i /> Available throughout the portfolio</span></div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close guide"><X size={16} /></button>
            </div>
            <p className="guide-message">{message}</p>
            <div className="guide-destinations">
              {destinations.map((item) => (
                <button key={item.target} type="button" onClick={() => go(item.target, item.label)}>
                  <span className="guide-destination-index">{item.index}</span>
                  <span><strong>{item.label}</strong><small>{item.detail}</small></span>
                  <ArrowUpRight size={14} />
                </button>
              ))}
            </div>
            <div className="guide-panel-actions">
              <button className="guide-world-button" type="button" onClick={() => { setOpen(false); setWorldOpen(true); }}>
                <Compass size={15} /> Enter the world <MoveRight size={15} />
              </button>
              <a className="guide-work-link" href="/work">Recruiter? View selected work <ArrowUpRight size={13} /></a>
            </div>
            <small className="guide-disclosure">Dot uses scripted navigation in this release. No conversational AI is connected.</small>
          </motion.aside>
        )}
      </div>

      {worldOpen && <PortfolioWorld onClose={() => setWorldOpen(false)} onNavigate={(target, label) => { setWorldOpen(false); window.setTimeout(() => go(target, label), 80); }} />}
    </>
  );
}
