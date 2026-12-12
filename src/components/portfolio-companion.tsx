"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { Bot, Compass, ArrowUpRight, X, Map, Sparkles } from "lucide-react";
import PortfolioWorld from "@/components/portfolio-world";

const destinations = [
  { label: "Start here", detail: "The introduction", target: "top", icon: "✳" },
  { label: "My perspective", detail: "What shapes my thinking", target: "point-of-view", icon: "◌" },
  { label: "Selected work", detail: "Projects and contributions", target: "work", icon: "▧" },
  { label: "Curiosities", detail: "Product, experience and research", target: "curiosity", icon: "⌕" },
  { label: "How I work", detail: "My process", target: "method", icon: "◎" },
  { label: "Say hello", detail: "Contact and socials", target: "contact", icon: "↗" },
];

export default function PortfolioCompanion() {
  const [open, setOpen] = useState(false);
  const [worldOpen, setWorldOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [message, setMessage] = useState("Hi! I'm your little guide. Where shall we go?");
  const reduced = useReducedMotion();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const cursorX = useSpring(x, { stiffness: 420, damping: 34, mass: 0.35 });
  const cursorY = useSpring(y, { stiffness: 420, damping: 34, mass: 0.35 });

  useEffect(() => {
    document.documentElement.classList.add("has-portfolio-companion");
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer || reduced) return () => document.documentElement.classList.remove("has-portfolio-companion");
    const move = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };
    const over = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      setHovered(Boolean(target?.closest("a,button,[role='button']")));
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
    };
  }, [x, y, reduced]);

  const go = (target: string, label: string) => {
    setMessage(`Taking you to ${label.toLowerCase()}!`);
    setOpen(false);
    document.getElementById(target)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  };

  return (
    <>
      {!reduced && (
        <motion.div className={`portfolio-cursor-bot ${hovered ? "is-hovering" : ""}`} style={{ x: cursorX, y: cursorY }} aria-hidden="true">
          <span className="cursor-bot-aura" /><span className="cursor-bot-face"><i /><i /></span><span className="cursor-bot-foot" />
        </motion.div>
      )}

      <div className="portfolio-guide-dock">
        <motion.button
          type="button"
          className={`portfolio-guide-trigger ${open ? "is-open" : ""}`}
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label={open ? "Close portfolio guide" : "Open portfolio guide"}
          whileHover={reduced ? undefined : { y: -4, rotate: -4 }}
          whileTap={{ scale: 0.94 }}
        >
          {open ? <X size={22} /> : <span className="guide-bot-face"><i /><i /></span>}
          <span className="guide-trigger-ping" />
        </motion.button>
        {!open && <span className="portfolio-guide-hint">Need a little direction?</span>}
        {open && (
          <motion.aside className="portfolio-guide-panel" initial={{ opacity: 0, y: 14, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} aria-label="Portfolio guide">
            <div className="guide-panel-head">
              <div className="guide-avatar"><Bot size={21} /></div>
              <div><strong>Dot · your guide</strong><span><i /> Here to help you explore</span></div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close guide"><X size={17} /></button>
            </div>
            <p className="guide-message">{message}</p>
            <div className="guide-destinations">
              {destinations.map((item) => (
                <button key={item.target} type="button" onClick={() => go(item.target, item.label)}>
                  <span className="guide-destination-symbol">{item.icon}</span>
                  <span><strong>{item.label}</strong><small>{item.detail}</small></span>
                  <ArrowUpRight size={15} />
                </button>
              ))}
            </div>
            <button className="guide-world-button" type="button" onClick={() => { setOpen(false); setWorldOpen(true); }}>
              <Compass size={17} /> Explore the 3D world <span>↗</span>
            </button>
            <small className="guide-disclosure"><Sparkles size={11} /> I'm a navigation companion for now—not a generative AI chatbot.</small>
          </motion.aside>
        )}
      </div>

      {worldOpen && <PortfolioWorld onClose={() => setWorldOpen(false)} onNavigate={(target, label) => { setWorldOpen(false); window.setTimeout(() => go(target, label), 80); }} />}
    </>
  );
}
