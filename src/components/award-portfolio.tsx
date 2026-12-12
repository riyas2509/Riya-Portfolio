"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Compass,
  Asterisk,
  MoveUpRight,
  Sparkles,
} from "lucide-react";
import { publishedProjects } from "@/data/portfolio";
import { useMotionPreferences } from "@/components/motion-preferences";

const curiosities = [
  {
    id: "product",
    label: "Products",
    title: "Start with the problem.",
    copy: "I like finding the human friction underneath a complicated workflow, then shaping a product direction that makes the next step clearer.",
    proof: "EchoNote · Product direction & UX planning",
    href: "/work/echonote#decisions",
    tint: "lilac",
  },
  {
    id: "experience",
    label: "Experiences",
    title: "Make complexity feel simple.",
    copy: "I think about how people move through a product: what they notice, what they understand, and what helps them move forward.",
    proof: "MallMind AI · Website UX & presentation",
    href: "/work/mallmind-ai#design",
    tint: "pink",
  },
  {
    id: "research",
    label: "Research",
    title: "Look beyond the obvious.",
    copy: "I explore industries, emerging technology and the changing relationship between people and AI—then connect findings to practical questions.",
    proof: "AMA · Industry research internship",
    href: "/work/ama-research#research",
    tint: "mint",
  },
];

const steps = [
  ["01", "Notice", "Find the real friction."],
  ["02", "Question", "Understand before assuming."],
  ["03", "Shape", "Turn insight into direction."],
  ["04", "Make", "Build something testable."],
  ["05", "Learn", "Let evidence change the idea."],
];

export default function AwardPortfolio() {
  const [active, setActive] = useState("product");
  const { reduced } = useMotionPreferences();
  const selected = curiosities.find((item) => item.id === active) ?? curiosities[0];
  const transition = reduced ? { duration: 0 } : { duration: 0.7, ease: "easeOut" as const };

  return (
    <div className="award-world">
      <section className="award-hero" id="top">
        <div className="award-hero-top">
          <span className="award-index"><i /> INDEPENDENTLY CURIOUS, INTENTIONALLY HUMAN</span>
          <span className="award-coordinate">AHMEDABAD, INDIA · 2026</span>
        </div>

        <div className="award-hero-stage">
          <div className="award-hero-copy">
            <motion.p className="award-kicker" initial={reduced ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={transition}>
              <Sparkles size={14} /> HELLO, I'M RIYA
            </motion.p>
            <motion.h1 initial={reduced ? false : { opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ ...transition, delay: reduced ? 0 : 0.08 }}>
              Making sense<br />of <em>what's next.</em>
            </motion.h1>
            <motion.p className="award-lede" initial={reduced ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ ...transition, delay: reduced ? 0 : 0.16 }}>
              I’m Riya Shah — an AI &amp; ML student exploring how thoughtful products, human experience and emerging technology can move ideas forward.
            </motion.p>
            <motion.div className="award-hero-actions" initial={reduced ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ ...transition, delay: reduced ? 0 : 0.24 }}>
              <a className="award-pill award-pill-dark" href="#work">View selected work <ArrowDownRight size={16} /></a>
              <button className="award-pill award-pill-world" type="button" onClick={() => window.dispatchEvent(new Event("portfolio:open-world"))}><Compass size={15} /> Explore the world</button>
              <Link className="award-underlink" href="/about">A little more about me <ArrowUpRight size={15} /></Link>
            </motion.div>
          </div>

          <div className="award-stage-art" aria-label="An abstract layered composition representing ideas becoming products">
            <div className="award-art-backdrop" />
            <div className="award-art-ring ring-one" />
            <div className="award-art-ring ring-two" />
            <div className="award-art-disc"><span>IDEAS<br />IN MOTION</span><Asterisk /></div>
            <div className="award-art-card card-note"><small>FIELD NOTE / 001</small><strong>Stay curious.</strong><span>Good questions change everything.</span></div>
            <div className="award-art-card card-product"><span className="mini-wave">〰</span><small>PRODUCT THINKING</small><strong>From friction<br />to flow.</strong></div>
            <div className="award-art-sticker">MAKE<br />IT<br /><em>matter.</em></div>
            <span className="award-art-spark spark-a">✳</span>
            <span className="award-art-spark spark-b">✧</span>
            <span className="award-art-caption">A MIND THAT CONNECTS THE DOTS <b>↗</b></span>
          </div>
        </div>

        <div className="award-hero-bottom">
          <span>PRODUCT · EXPERIENCE · RESEARCH · AI</span>
          <span className="award-scroll-cue">SCROLL A LITTLE <span>↓</span></span>
          <span>01 / 04</span>
        </div>
      </section>

      <section className="award-intro" id="point-of-view">
        <div className="award-section-label"><span>01</span> A POINT OF VIEW</div>
        <div className="award-intro-content">
          <p className="award-overline">TECHNOLOGY IS THE MEDIUM.</p>
          <h2>The interesting part<br />is <em>what it makes possible.</em></h2>
          <div className="award-intro-foot">
            <p>I’m drawn to the space between a real human need and a new technological possibility. I enjoy asking better questions, connecting evidence and shaping ideas into experiences people can actually use.</p>
            <span className="award-handnote">A little curiosity goes a long way. ♡</span>
          </div>
        </div>
        <div className="award-giant-mark" aria-hidden="true">R.</div>
      </section>

      <section className="award-work" id="work">
        <div className="award-work-heading">
          <div><div className="award-section-label"><span>02</span> SELECTED WORK</div><h2>Less, but<br /><em>with intention.</em></h2></div>
          <p>Three projects. Three different ways of thinking. A closer look at the questions, choices and contributions behind the work.</p>
        </div>
        <div className="award-projects">
          {publishedProjects.map((project, index) => (
            <motion.article
              key={project.slug}
              className={`award-project award-project-${index + 1}`}
              initial={reduced ? false : { opacity: 0, y: 42 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ ...transition, delay: reduced ? 0 : index * 0.1 }}
            >
              <Link href={`/work/${project.slug}`} className="award-project-link">
                <div className="award-project-art">
                  <span className="award-project-number">0{index + 1} / 03</span>
                  {index === 0 ? (
                    <div className="echo-composition"><div className="echo-orbit echo-orbit-a" /><div className="echo-orbit echo-orbit-b" /><div className="echo-core">e<span>.</span></div><div className="echo-signal">VOICE → INTELLIGENCE → ACTION</div></div>
                  ) : index === 1 ? (
                    <div className="mall-composition"><div className="mall-tower"><i /><i /><i /><i /><i /></div><div className="mall-sun" /><span>DISCOVER<br />YOUR WAY</span></div>
                  ) : (
                    <div className="research-composition"><div className="research-paper"><i /><i /><i /><i /><b>FIELD<br />NOTES</b></div><div className="research-orbit">⌕</div><span>OBSERVE · CONNECT · UNDERSTAND</span></div>
                  )}
                  <span className="award-project-open"><ArrowUpRight size={20} /></span>
                </div>
                <div className="award-project-info">
                  <div className="award-project-meta"><span>{project.category}</span><span>{project.status}</span></div>
                  <h3>{project.name}</h3>
                  <p>{project.summary || project.description}</p>
                  <div className="award-project-bottom"><span>{project.contribution}</span><b>EXPLORE STORY <ArrowUpRight size={14} /></b></div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
        <div className="award-work-note"><span>CURATED, NOT COMPREHENSIVE.</span><Link href="/work">Visit the work archive <ArrowUpRight size={15} /></Link></div>
      </section>

      <section className="award-curiosity" id="curiosity">
        <div className="award-section-label"><span>03</span> WHAT I'M CURIOUS ABOUT</div>
        <div className="award-curiosity-grid">
          <div className="award-curiosity-heading"><h2>Three lenses.<br /><em>One curious mind.</em></h2><p>Choose a thread. Follow where it leads.</p><div className="award-curiosity-tabs" role="tablist" aria-label="Areas of curiosity">
            {curiosities.map((item, index) => <button key={item.id} type="button" role="tab" aria-selected={active === item.id} className={active === item.id ? "active" : ""} onClick={() => setActive(item.id)}><span>0{index + 1}</span>{item.label}<ArrowUpRight size={15} /></button>)}
          </div></div>
          <motion.div className={`award-curiosity-panel ${selected.tint}`} key={selected.id} initial={reduced ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={transition} role="tabpanel">
            <span className="award-panel-symbol">{selected.id === "product" ? "✳" : selected.id === "experience" ? "◌" : "⌕"}</span>
            <span className="award-overline">A THREAD TO FOLLOW</span>
            <h3>{selected.title}</h3><p>{selected.copy}</p>
            <div className="award-panel-proof"><span>{selected.proof}</span><Link href={selected.href}>See the evidence <ArrowUpRight size={14} /></Link></div>
          </motion.div>
        </div>
      </section>

      <section className="award-method" id="method">
        <div className="award-section-label"><span>04</span> HOW I WORK</div>
        <div className="award-method-heading"><h2>Good work begins<br />with <em>good questions.</em></h2><p>Not a rigid framework. A way of moving from uncertainty to something useful—and staying open to being wrong.</p></div>
        <div className="award-method-track">
          {steps.map(([number, title, detail], index) => <div className="award-method-step" key={number}><span className="award-step-number">{number}</span><div className={`award-step-shape shape-${index + 1}`}>{["◎", "?", "✳", "▧", "↗"][index]}</div><h3>{title}</h3><p>{detail}</p></div>)}
        </div>
      </section>

      <section className="award-signoff" id="contact">
        <div className="award-signoff-art"><div className="signoff-loop loop-a" /><div className="signoff-loop loop-b" /><span>THE NEXT<br /><em>GOOD THING</em><br />STARTS HERE.</span></div>
        <div className="award-signoff-copy"><div className="award-section-label"><span>05</span> THE NEXT CHAPTER</div><p className="award-overline">OPEN TO GOOD QUESTIONS & GOOD PEOPLE</p><h2>Have something<br /><em>interesting in mind?</em></h2><p>I'm interested in thoughtful teams, meaningful problems and opportunities across product, experience, research and AI.</p><a className="award-pill award-pill-dark" href="mailto:riyamshah2509@gmail.com">Let's start a conversation <MoveUpRight size={16} /></a><div className="award-socials"><a href="https://www.linkedin.com/in/riya-shah-335056290/" target="_blank" rel="noreferrer">LINKEDIN <ArrowUpRight size={13} /></a><a href="https://github.com/riyas2509" target="_blank" rel="noreferrer">GITHUB <ArrowUpRight size={13} /></a><Link href="/contact">CONTACT PAGE <ArrowUpRight size={13} /></Link></div></div>
      </section>
    </div>
  );
}
