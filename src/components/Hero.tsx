import React from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowUpRight, Download, Github, Linkedin } from 'lucide-react';

const NAME = 'SASIBALAN';
const TECH = [
  'HTML5', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js',
  'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'Git', 'GitHub',
];

// Set to true if /myimage.png is a transparent cut-out of you (no background).
// The arch frame is removed so your head overlaps the big name, like the reference.
const CUTOUT = false;

export const Hero = () => {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1, 0.96]);

  // mouse parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const nameX = useTransform(sx, [-0.5, 0.5], [26, -26]);
  const nameY = useTransform(sy, [-0.5, 0.5], [10, -10]);
  const photoX = useTransform(sx, [-0.5, 0.5], [-14, 14]);
  const photoY = useTransform(sy, [-0.5, 0.5], [-6, 6]);
  const arcX = useTransform(sx, [-0.5, 0.5], [-40, 40]);

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      id="home"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative flex min-h-screen flex-col overflow-hidden bg-[#0c1117] pt-24"
    >
      {/* faint grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 40%, black 20%, transparent 70%)',
          maskImage: 'radial-gradient(ellipse at 50% 40%, black 20%, transparent 70%)',
        }}
      />

      <motion.div style={{ opacity, scale }} className="relative flex flex-1 flex-col justify-center">
        <div className="relative mx-auto w-full max-w-7xl px-6">
          {/* ---------- stage ---------- */}
          <div className="relative h-[560px] sm:h-[640px] lg:h-[min(86vh,760px)]">
            {/* orange arc of light */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[64%] overflow-hidden">
              <motion.div style={{ x: arcX }} className="absolute inset-0 flex justify-center">
                <div className="absolute top-0 left-1/2 aspect-square w-[min(1200px,150vw)] -translate-x-1/2 rounded-full border border-[#ff5733]/30 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,87,51,0.30),transparent_55%)]" />
                <div className="absolute top-14 left-1/2 aspect-square w-[min(900px,115vw)] -translate-x-1/2 rounded-full border border-white/10" />
              </motion.div>
            </div>

            {/* availability pill */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="absolute inset-x-0 top-0 z-20 flex justify-center"
            >
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs text-gray-300 backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff5733] opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ff5733]" />
                </span>
                Available for work
              </div>
            </motion.div>

            {/* giant name (behind the photo) */}
            <div className="pointer-events-none absolute inset-x-0 top-[7%] z-0 flex justify-center">
              <motion.h1
                aria-label="SASIBALAN"
                style={{ x: nameX, y: nameY }}
                className="flex whitespace-nowrap text-[clamp(52px,13.5vw,180px)] font-black uppercase leading-[0.9] tracking-tight text-white"
              >
                {NAME.split('').map((ch, i) => (
                  <motion.span
                    key={i}
                    aria-hidden
                    initial={{ opacity: 0, y: 70 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.15 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -14, color: '#ff5733' }}
                    className="pointer-events-auto inline-block cursor-default"
                  >
                    {ch}
                  </motion.span>
                ))}
              </motion.h1>
            </div>

            {/* photo */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center">
              <motion.div
                style={{ x: photoX, y: photoY }}
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.3 }}
                className="pointer-events-auto relative w-[min(70vw,300px)] lg:w-[min(460px,56vh)]"
              >
                <div
                  className={`aspect-[4/5] overflow-hidden ${
                    CUTOUT
                      ? ''
                      : 'rounded-t-[999px] border border-b-0 border-[#ff5733]/25 bg-gradient-to-b from-[#ff5733]/15 via-[#ff5733]/5 to-transparent'
                  }`}
                  style={{
                    WebkitMaskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)',
                    maskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)',
                  }}
                >
                  <img
                    src="/myimage.png"
                    alt="SASIBALAN.P"
                    className="h-full w-full object-cover object-top grayscale transition-all duration-500 hover:grayscale-0"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* rotating badge */}
                <motion.a
                  href="#projects"
                  whileHover={{ scale: 1.1 }}
                  aria-label="See my projects"
                  className="absolute -right-6 bottom-24 hidden h-28 w-28 items-center justify-center rounded-full border border-white/10 bg-[#0c1117]/80 backdrop-blur transition-colors hover:border-[#ff5733] md:flex"
                >
                  <motion.svg
                    viewBox="0 0 100 100"
                    className="absolute inset-0"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                  >
                    <defs>
                      <path id="hero-badge-circle" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
                    </defs>
                    <text fill="#9ca3af" fontSize="8" fontWeight="600" textLength={228} lengthAdjust="spacing">
                      <textPath href="#hero-badge-circle">MERN STACK • FULL-STACK DEV • </textPath>
                    </text>
                  </motion.svg>
                  <ArrowUpRight className="relative text-[#ff5733]" size={26} />
                </motion.a>
              </motion.div>
            </div>

            {/* role title split around the photo (desktop) */}
            <div className="pointer-events-none absolute inset-x-0 top-[44%] z-20 hidden items-center lg:grid lg:grid-cols-[1fr_min(460px,56vh)_1fr]">
              <motion.span
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9, duration: 0.7 }}
                className="justify-self-end pr-8 text-2xl font-light tracking-[0.25em] text-gray-200 xl:text-[28px]"
              >
                FULL-STACK
              </motion.span>
              <span />
              <motion.span
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.0, duration: 0.7 }}
                className="pl-8 text-2xl font-light tracking-[0.25em] text-gray-200 xl:text-[28px]"
              >
                WEB <span className="text-[#ff5733]">DEV</span>ELOPER
              </motion.span>
            </div>
          </div>

          {/* ---------- intro + buttons (left) ---------- */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-8 text-center lg:absolute lg:bottom-4 lg:left-6 lg:mt-0 lg:max-w-[300px] lg:text-left"
          >
            <p className="mb-4 text-sm font-light tracking-[0.3em] text-gray-300 lg:hidden">
              FULL-STACK WEB DEVELOPER
            </p>
            <p className="text-sm leading-relaxed text-gray-400">
              Hey there! I'm a full-stack web developer building fast, responsive and scalable
              apps with the MERN stack, from clean interfaces to solid back-ends.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#ff5733] px-6 py-2.5 text-sm font-bold text-white"
              >
                Contact <ArrowUpRight size={16} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/SasiMERNresume.pdf"
                download="SASIBALAN.P_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-gray-700 px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/5"
              >
                My resume <Download size={16} />
              </motion.a>
            </div>
          </motion.div>

          {/* ---------- socials (right) ---------- */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-6 flex items-center justify-center gap-3 lg:absolute lg:bottom-4 lg:right-6 lg:mt-0 lg:flex-col lg:items-end"
          >
            <span className="hidden text-[10px] font-semibold uppercase tracking-[0.3em] text-gray-500 lg:block">
              Find me
            </span>
            <div className="flex gap-3">
              {[
                { Icon: Github, href: 'https://github.com/', label: 'GitHub' },     // TODO: your GitHub URL
                { Icon: Linkedin, href: 'https://linkedin.com/', label: 'LinkedIn' }, // TODO: your LinkedIn URL
              ].map(({ Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  whileHover={{ y: -4, scale: 1.1 }}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-800 text-gray-400 transition-colors hover:border-[#ff5733] hover:text-[#ff5733]"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* ---------- tech marquee ---------- */}
      <div className="relative mt-10 overflow-hidden border-t border-gray-900 py-4">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#0c1117] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#0c1117] to-transparent" />
        <motion.div
          className="flex w-max"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
        >
          {[...TECH, ...TECH].map((t, i) => (
            <span key={i} className="flex items-center pr-12 text-xs font-bold uppercase tracking-[0.3em] text-gray-600">
              {t}
              <span className="ml-12 h-1.5 w-1.5 rotate-45 bg-[#ff5733]" />
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};