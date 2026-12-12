"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight, ArrowRight, MoveUpRight, Sparkles } from "lucide-react";
import { publishedProjects, contact } from "@/data/portfolio";
import { MotionToggle, useMotionPreferences } from "@/components/motion-preferences";

const ImmersiveScene = dynamic(() => import("./immersive-scene"), {
  ssr: false,
  loading: () => <div className="scene-fallback" aria-hidden="true"><span /></div>,
});

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function ImmersivePortfolio() {
  const { reduced } = useMotionPreferences();
  const transition = reduced ? { duration: 0 } : { duration: 0.72, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <div className="immersive-site">
      <section className="imm-hero" id="top">
        <div className="imm-grid" aria-hidden="true" />
        <div className="imm-hero-meta">
          <span><i className="imm-live-dot" /> AVAILABLE FOR SELECT OPPORTUNITIES</span>
          <span>INDIA · 2026</span>
        </div>
        <div className="imm-hero-copy">
          <motion.p className="imm-kicker" initial="hidden" animate="visible" variants={reveal} transition={transition}>
            <Sparkles size={14} /> PRODUCT THINKING × HUMAN-CENTRIC AI
          </motion.p>
          <motion.h1 initial="hidden" animate="visible" variants={reveal} transition={{ ...transition, delay: reduced ? 0 : 0.08 }}>
            I turn complex<br />questions into<br /><em>clear possibilities.</em>
          </motion.h1>
          <motion.p className="imm-intro" initial="hidden" animate="visible" variants={reveal} transition={{ ...transition, delay: reduced ? 0 : 0.16 }}>
            I’m Riya Shah — an AI & ML undergraduate, product builder and researcher exploring the space between people, technology and useful ideas.
          </motion.p>
          <motion.div className="imm-hero-actions" initial="hidden" animate="visible" variants={reveal} transition={{ ...transition, delay: reduced ? 0 : 0.24 }}>
            <a className="imm-button imm-button-primary" href="#selected-work">Explore selected work <ArrowUpRight size={16} /></a>
            <Link className="imm-text-link" href="/about">A little about me <ArrowRight size={15} /></Link>
          </motion.div>
        </div>
        <div className="imm-orbit-label imm-orbit-label-top"><span>01 / CURIOSITY</span><b>Start with why.</b></div>
        <div className="imm-scene-wrap">
          <ImmersiveScene />
          <div className="imm-scene-caption"><span>FIG. 01</span> THE IDEA ENGINE <i>INTERACTIVE STUDY</i></div>
          <div className="imm-scene-crosshair" aria-hidden="true">+</div>
        </div>
        <div className="imm-hero-bottom">
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={15} />
          <span className="imm-hero-index">01 — 05</span>
        </div>
        <div className="imm-hero-vertical">RESEARCH · DESIGN · BUILD · LEARN</div>
      </section>

      <section className="imm-manifesto imm-section" id="approach">
        <div className="imm-section-index">01 / THE POINT OF VIEW</div>
        <div className="imm-manifesto-main">
          <p className="imm-eyebrow">A HUMAN-CENTRED WAY OF THINKING</p>
          <h2>Technology is interesting.<br /><em>What it changes for people</em><br />is more interesting.</h2>
          <div className="imm-manifesto-foot">
            <p>I’m drawn to the moments where a real-world problem meets an emerging possibility. I like asking better questions, connecting evidence, shaping the experience and making an idea tangible.</p>
            <Link href="/about" className="imm-arrow-link">How I think & work <MoveUpRight size={16} /></Link>
          </div>
        </div>
        <div className="imm-manifesto-mark" aria-hidden="true">R<span>.</span></div>
      </section>

      <section className="imm-work imm-section" id="selected-work">
        <div className="imm-section-top">
          <div>
            <div className="imm-section-index">02 / SELECTED WORK</div>
            <h2>Ideas, with<br /><em>evidence attached.</em></h2>
          </div>
          <p>Three selected bodies of work across product building, experience design and industry research. Clear about what I owned, what I contributed to, and what is still in progress.</p>
        </div>
        <div className="imm-project-grid">
          {publishedProjects.map((project, index) => (
            <motion.article
              key={project.slug}
              className={`imm-project imm-project-${index + 1}`}
              initial={reduced ? false : "hidden"}
              whileInView={reduced ? undefined : "visible"}
              viewport={{ once: true, amount: 0.18 }}
              variants={reveal}
              transition={{ ...transition, delay: reduced ? 0 : index * 0.08 }}
            >
              <Link href={`/work/${project.slug}`} className="imm-project-link" aria-label={`Explore ${project.name} case study`}>
                <div className="imm-project-visual">
                  <span className="imm-project-number">0{index + 1} / 03</span>
                  <div className="imm-project-glyph" aria-hidden="true">
                    {index === 0 ? <div className="glyph-orbit"><span /><i /><b /></div> : index === 1 ? <div className="glyph-panels"><i /><i /><i /><span /></div> : <div className="glyph-signal"><i /><i /><i /><i /><b /></div>}
                  </div>
                  <span className="imm-project-open"><ArrowUpRight size={20} /></span>
                  <span className="imm-project-type">{project.category}</span>
                </div>
                <div className="imm-project-content">
                  <div className="imm-project-meta"><span>{project.status}</span><span>CASE STUDY ↗</span></div>
                  <h3>{project.name}</h3>
                  <p>{project.summary || project.description}</p>
                  <div className="imm-project-contribution">{project.contribution}</div>
                  <div className="imm-project-tags">{project.skills.slice(0, 3).map((skill) => <span key={skill}>{skill}</span>)}</div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
        <div className="imm-work-bottom"><span>SELECTED, NOT EXHAUSTIVE.</span><Link href="/work">View the full work archive <ArrowUpRight size={15} /></Link></div>
      </section>

      <section className="imm-process imm-section" id="process">
        <div className="imm-section-index">03 / HOW I MOVE AN IDEA FORWARD</div>
        <div className="imm-process-heading"><h2>Curiosity is the<br /><em>starting point.</em></h2><p>A working process, not a rigid formula. Each stage informs the next — and learning often sends me back to the beginning.</p></div>
        <div className="imm-process-track">
          {[
            ["01", "Discover", "Find the friction before choosing a fix.", "◎"],
            ["02", "Research", "Make room for context, evidence and alternatives.", "⌕"],
            ["03", "Design", "Give the idea a useful, human shape.", "▧"],
            ["04", "Build", "Make the thinking tangible and testable.", "✳"],
            ["05", "Evolve", "Learn from what works, what doesn’t and why.", "↗"],
          ].map(([number, title, detail, symbol]) => (
            <div className="imm-process-step" key={number}>
              <div className="imm-process-symbol">{symbol}</div>
              <span>{number}</span><h3>{title}</h3><p>{detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="imm-proof imm-section" id="background">
        <div className="imm-section-index">04 / THE CONTEXT</div>
        <div className="imm-proof-grid">
          <div className="imm-proof-block"><span className="imm-proof-label">EDUCATION</span><strong>B.Tech · Artificial Intelligence & Machine Learning</strong><p>JG University · Expected 2028</p></div>
          <div className="imm-proof-block"><span className="imm-proof-label">RESEARCH EXPERIENCE</span><strong>AI Research Intern</strong><p>Ahmedabad Management Association · Apr–Jun 2026</p><Link href="/work/ama-research">Explore research contributions <ArrowUpRight size={14} /></Link></div>
          <div className="imm-proof-block"><span className="imm-proof-label">INDEPENDENT BUILDING</span><strong>Founder & Solo Builder · EchoTech</strong><p>EchoNote website launched; product development and validation ongoing.</p><a href="https://echotechai.in" target="_blank" rel="noreferrer">Explore EchoTech <ArrowUpRight size={14} /></a></div>
          <div className="imm-proof-block"><span className="imm-proof-label">RECOGNITION</span><strong>Young Turks 2026 · Certificate of Merit</strong><p>98.47 percentile recorded on the supplied certificate.</p><Link href="/achievements">See learning & recognition <ArrowUpRight size={14} /></Link></div>
        </div>
      </section>

      <section className="imm-capabilities imm-section" id="capabilities">
        <div className="imm-section-index">05 / THE INTERSECTION</div>
        <h2>Four lenses.<br /><em>One connected practice.</em></h2>
        <div className="imm-capability-grid">
          <Link href="/work?lens=product"><span>01</span><h3>Product thinking</h3><p>Problem framing, product direction and feature decisions.</p><ArrowUpRight size={17} /></Link>
          <Link href="/work?lens=design"><span>02</span><h3>Experience design</h3><p>UX planning, information structure and workflow design.</p><ArrowUpRight size={17} /></Link>
          <Link href="/work?lens=research"><span>03</span><h3>Research & analysis</h3><p>Industry research, synthesis and evidence-led exploration.</p><ArrowUpRight size={17} /></Link>
          <Link href="/work?lens=solutions"><span>04</span><h3>AI applications</h3><p>AI experimentation, integrations and assisted implementation.</p><ArrowUpRight size={17} /></Link>
        </div>
      </section>

      <section className="imm-contact imm-section" id="contact">
        <div className="imm-contact-orbit" aria-hidden="true"><span /><i /><b /></div>
        <div className="imm-section-index">06 / OPEN THE CONVERSATION</div>
        <p className="imm-eyebrow">HAVE A GOOD QUESTION?</p>
        <h2>Let’s make<br /><em>something matter.</em></h2>
        <p className="imm-contact-copy">I’m interested in thoughtful teams, meaningful problems and opportunities across product, design, research and AI innovation.</p>
        <div className="imm-contact-actions"><a className="imm-button imm-button-primary" href={contact.email}>Start a conversation <ArrowUpRight size={16} /></a><a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} /></a><a href={contact.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a></div>
        <div className="imm-contact-bottom"><span>RIYA SHAH · PRODUCT / AI / RESEARCH</span><MotionToggle /><a href="#top">BACK TO TOP ↑</a><span>BUILT WITH CURIOSITY.</span></div>
      </section>
    </div>
  );
}
