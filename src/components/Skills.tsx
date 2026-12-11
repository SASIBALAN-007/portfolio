import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { IconType } from 'react-icons';
import {
  SiHtml5, SiCss, SiJavascript, SiNodedotjs, SiReact, SiNextdotjs,
  SiTypescript, SiTailwindcss, SiMongodb, SiExpress, SiGit, SiGithub,
} from 'react-icons/si';

interface Skill {
  name: string;
  icon: IconType;
  iconColor: string; // logo colour
  accent: string;    // glow / button colour (6-digit hex)
  onAccent: string;  // text colour on top of the accent
  desc: string;
}

const SKILLS: Skill[] = [
  { name: 'HTML5', icon: SiHtml5, iconColor: '#E34F26', accent: '#E34F26', onAccent: '#fff',
    desc: 'Semantic, accessible markup that gives every page a solid foundation.' },
  { name: 'CSS', icon: SiCss, iconColor: '#2D8CFF', accent: '#2D8CFF', onAccent: '#fff',
    desc: 'Responsive layouts, smooth animations and clean modern styling.' },
  { name: 'JavaScript', icon: SiJavascript, iconColor: '#F7DF1E', accent: '#F7C81E', onAccent: '#111',
    desc: 'The language of the web, powering dynamic and interactive experiences.' },
  { name: 'Node.js', icon: SiNodedotjs, iconColor: '#6CC24A', accent: '#6CC24A', onAccent: '#08130a',
    desc: 'Server-side JavaScript for fast, scalable back-ends and APIs.' },
  { name: 'React', icon: SiReact, iconColor: '#61DAFB', accent: '#38C8F0', onAccent: '#06202a',
    desc: 'Component-driven interfaces with hooks, state and reusable patterns.' },
  { name: 'Next.js', icon: SiNextdotjs, iconColor: '#FFFFFF', accent: '#9CA3AF', onAccent: '#0c1117',
    desc: 'Full-stack React with routing, server rendering and great performance.' },
  { name: 'TypeScript', icon: SiTypescript, iconColor: '#3178C6', accent: '#3B82F6', onAccent: '#fff',
    desc: 'Typed JavaScript that keeps larger codebases safe and maintainable.' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, iconColor: '#38BDF8', accent: '#22B8E0', onAccent: '#04202a',
    desc: 'Utility-first styling for building custom designs quickly.' },
  { name: 'MongoDB', icon: SiMongodb, iconColor: '#47A248', accent: '#3FB950', onAccent: '#06140a',
    desc: 'A flexible NoSQL database for modern, document-based apps.' },
  { name: 'Express', icon: SiExpress, iconColor: '#E5E7EB', accent: '#A78BFA', onAccent: '#fff',
    desc: 'A minimal Node framework for building REST APIs and servers.' },
  { name: 'Git', icon: SiGit, iconColor: '#F05032', accent: '#F05032', onAccent: '#fff',
    desc: 'Version control to track changes and collaborate with confidence.' },
  { name: 'GitHub', icon: SiGithub, iconColor: '#FFFFFF', accent: '#7C3AED', onAccent: '#fff',
    desc: 'Code hosting, reviews and automation to ship projects with teams.' },
];

const STEP = 30;          // degrees between icons on the arc
const ICON = 56;          // icon button size (px)
const AUTOPLAY_MS = 2000; // time between automatic rotations
const RESUME_MS = 2500;   // how long auto-rotate waits after you click/drag/press a key

interface SkillsProps {
  contactHref?: string;
  seeMoreHref?: string;
}

export const Skills = ({ contactHref = '#contact', seeMoreHref = '#projects' }: SkillsProps) => {
  const n = SKILLS.length;
  const [active, setActive] = useState(2); // start on JavaScript
  const [R, setR] = useState(250);         // arc radius
  const holderRef = useRef<HTMLDivElement>(null);
  const lastTouch = useRef(0);

  const skill = SKILLS[active];
  const Active = skill.icon;
  const H = R + 110; // arc container height

  const go = useCallback((dir: number) => setActive((a) => (a + dir + n) % n), [n]);

  // user actions: briefly hold off the auto-rotation, then it carries on
  const select = (i: number) => {
    lastTouch.current = Date.now();
    setActive(i);
  };
  const step = (dir: number) => {
    lastTouch.current = Date.now();
    go(dir);
  };

  // automatic rotation
  useEffect(() => {
    const id = setInterval(() => {
      if (Date.now() - lastTouch.current < RESUME_MS) return; // user just interacted
      go(1);
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [go]);

  // arc radius follows available width
  useEffect(() => {
    const el = holderRef.current;
    if (!el) return;
    const update = () => setR(Math.max(150, Math.min(260, (el.clientWidth - 140) / 2)));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };

  return (
    <section id="skills" className="relative overflow-hidden bg-[#0c1117] text-white pt-24 border-y border-gray-900">
      {/* colour glow, top right — changes with the selected skill */}
      <motion.div
        aria-hidden
        animate={{ backgroundColor: skill.accent }}
        transition={{ duration: 0.9 }}
        className="pointer-events-none absolute -top-48 -right-32 h-[460px] w-[760px] rounded-full opacity-60 blur-[130px]"
      />

      {/* text block */}
      <div className="relative mx-auto max-w-6xl px-6">
        <h2 className="text-4xl font-bold md:text-5xl">My Skills</h2>
        <p className="mt-6 max-w-3xl text-xs leading-relaxed text-gray-300 md:text-sm">
          These are the technologies I use to design, build and ship fast, responsive and
          scalable web applications, from the interface all the way to the database. Select
          a skill on the arc to see what I use it for.
        </p>
        <motion.a
          href={contactHref}
          animate={{ backgroundColor: skill.accent, color: skill.onAccent }}
          transition={{ duration: 0.6 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="mt-8 inline-block rounded-full px-7 py-2 text-lg font-medium"
        >
          contact me
        </motion.a>
      </div>

      {/* arc */}
      <div ref={holderRef} className="relative mx-auto mt-6 w-full max-w-6xl px-6">
        <motion.div
          tabIndex={0}
          role="group"
          aria-label="Skills carousel. Use left and right arrow keys."
          onKeyDown={onKeyDown}
          onPanEnd={(_, info) => {
            if (info.offset.x < -40) step(1);
            else if (info.offset.x > 40) step(-1);
          }}
          style={{ width: 2 * R + 140, height: H, touchAction: 'pan-y' }}
          className="relative mx-auto max-w-full cursor-grab overflow-hidden outline-none active:cursor-grabbing"
        >
          {/* soft light at the base of the arc */}
          <motion.div
            aria-hidden
            animate={{ backgroundColor: skill.accent }}
            transition={{ duration: 0.9 }}
            className="pointer-events-none absolute bottom-[-60px] left-1/2 h-[200px] w-[360px] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
          />

          {/* rings */}
          <div
            aria-hidden
            style={{ width: 2 * R, height: 2 * R, top: H - R, marginLeft: -R }}
            className="pointer-events-none absolute left-1/2 rounded-full border border-white/25"
          />
          <motion.div
            aria-hidden
            animate={{ rotate: 360 }}
            transition={{ duration: 160, repeat: Infinity, ease: 'linear' }}
            style={{ width: 2 * R + 44, height: 2 * R + 44, top: H - R - 22, marginLeft: -R - 22 }}
            className="pointer-events-none absolute left-1/2 rounded-full border border-dashed border-white/10"
          />

          {/* marker at the top of the ring */}
          <motion.span
            aria-hidden
            animate={{ backgroundColor: skill.accent, boxShadow: `0 0 16px 4px ${skill.accent}aa` }}
            transition={{ duration: 0.6 }}
            style={{ top: H - R - 4, marginLeft: -4 }}
            className="pointer-events-none absolute left-1/2 h-2 w-2 rounded-full"
          />

          {/* icons on the arc */}
          {SKILLS.map((s, i) => {
            let d = i - active;
            d = ((d % n) + n) % n;
            if (d > n / 2) d -= n;

            const angle = -90 + d * STEP;
            const rad = (angle * Math.PI) / 180;
            const visible = Math.abs(d) * STEP <= 92;
            const isActive = d === 0;
            const Icon = s.icon;

            return (
              <motion.button
                key={s.name}
                type="button"
                aria-label={s.name}
                aria-pressed={isActive}
                onClick={() => select(i)}
                initial={false}
                animate={{
                  x: Math.cos(rad) * R,
                  y: Math.sin(rad) * R,
                  rotate: angle + 90,
                  scale: isActive ? 1.5 : 1 - Math.abs(d) * 0.06,
                  opacity: visible ? (isActive ? 1 : 0.85) : 0,
                }}
                whileHover={visible ? { scale: isActive ? 1.6 : 1.25 } : undefined}
                transition={{ type: 'spring', stiffness: 110, damping: 18 }}
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: H,
                  width: ICON,
                  height: ICON,
                  marginLeft: -ICON / 2,
                  marginTop: -ICON / 2,
                  pointerEvents: visible ? 'auto' : 'none',
                }}
                className="flex items-center justify-center outline-none"
              >
                <motion.span
                  animate={{ filter: `drop-shadow(0 0 ${isActive ? 14 : 0}px ${s.accent}${isActive ? 'cc' : '00'})` }}
                  transition={{ duration: 0.5 }}
                  className="flex"
                >
                  <Icon size={ICON - 8} color={s.iconColor} />
                </motion.span>
              </motion.button>
            );
          })}

          {/* selected skill in the centre */}
          <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2">
            <AnimatePresence mode="wait">
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 18, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                className="flex items-center gap-4"
              >
                <div className="relative shrink-0">
                  <motion.div
                    aria-hidden
                    animate={{ opacity: [0.35, 0.65, 0.35], scale: [1, 1.15, 1] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ backgroundColor: skill.accent }}
                    className="absolute inset-0 rounded-full blur-2xl"
                  />
                  <Active
                    size={R < 200 ? 72 : 96}
                    color={skill.iconColor}
                    className="relative"
                    style={{ filter: `drop-shadow(0 0 20px ${skill.accent}aa)` }}
                  />
                </div>
                <div className="max-w-[190px]">
                  <h3 className="text-2xl font-bold md:text-3xl">{skill.name}</h3>
                  <p className="mt-1 text-[11px] leading-snug text-gray-300">{skill.desc}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* "see more" */}
        <a
          href={seeMoreHref}
          className="group absolute right-6 top-0 hidden items-center gap-3 text-lg text-gray-400 transition-colors hover:text-white md:flex lg:right-[14%]"
        >
          <svg
            width="36" height="24" viewBox="0 0 36 24" fill="none" stroke="currentColor" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round"
            className="transition-transform duration-300 group-hover:translate-x-1.5"
          >
            <path d="M2 12h30M23 3l9 9-9 9" />
          </svg>
          see more
        </a>
      </div>
    </section>
  );
};