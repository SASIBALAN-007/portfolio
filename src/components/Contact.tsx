import React, { useRef } from 'react';
import { motion, useSpring, useMotionValue } from 'motion/react';
import { Mail, Github, Linkedin } from 'lucide-react';

const MagneticButton = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 80, damping: 20 });
  const springY = useSpring(y, { stiffness: 80, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current!.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    x.set((clientX - centerX) * 0.3);
    y.set((clientY - centerY) * 0.3);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const headingFont = {
  fontFamily: '"Cinzel", "Cormorant Garamond", Georgia, "Times New Roman", serif',
};

export const Contact = () => {
  const contactMethods = [
    {
      icon: Mail,
      label: 'Gmail',
      value: 'sasi89810@gmail.com',
      href: 'mailto:sasi89810@gmail.com',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/SASIBALAN-007',
      href: 'https://github.com/SASIBALAN-007',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/sasibalan-p-81466b292',
      href: 'https://www.linkedin.com/in/sasibalan-p-81466b292/',
    },
  ];

  return (
    <section
      id="contact"
      className="relative flex min-h-screen flex-col overflow-hidden border-t border-gray-900 bg-[#0c1117] px-6 pb-10 pt-28 md:px-10"
    >
      {/* loads the heading font, no index.html change needed */}
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500&display=swap');`}</style>

      <div className="grid flex-1 gap-14 lg:grid-cols-[minmax(240px,340px)_1fr] lg:gap-10">
        {/* ---------- left column ---------- */}
        <div className="order-2 flex flex-col justify-between gap-16 lg:order-1">
          {/* contact details with icons */}
          <div className="space-y-7">
            {contactMethods.map((method, idx) => (
              <motion.div
                key={method.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + idx * 0.1, duration: 0.7, ease: 'easeOut' }}
              >
                <MagneticButton className="w-fit">
                  <a
                    href={method.href}
                    target={method.href.startsWith('http') ? '_blank' : undefined}
                    rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="group flex items-center gap-4"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gray-700 text-white transition-all duration-300 group-hover:border-[#ff5733] group-hover:bg-[#ff5733]">
                      <method.icon size={18} />
                    </span>
                    <span className="block text-[11px] font-semibold uppercase leading-[1.6] tracking-[0.12em] md:text-xs">
                      <span className="block text-gray-500 transition-colors group-hover:text-[#ff5733]">
                        {method.label}:
                      </span>
                      <span className="block break-all text-white">{method.value}</span>
                    </span>
                  </a>
                </MagneticButton>
              </motion.div>
            ))}
          </div>

          {/* note */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 0.7 }}
            className="max-w-[300px] text-[10px] font-medium uppercase leading-[1.7] tracking-[0.12em] md:text-[11px]"
          >
            <p className="mb-3 text-white">
              Let's build something <span className="text-[#ff5733]">extraordinary</span> together.
            </p>
            <p className="text-gray-500">
              I'm currently looking for new opportunities. Whether you have a question or just want
              to say hi, I'll try my best to get back to you!
            </p>
          </motion.div>
        </div>

{/* ---------- giant heading ---------- */}
<motion.h2
  style={headingFont}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.3 }}
  className="order-1 flex flex-col items-end justify-center text-right text-[clamp(56px,12.5vw,200px)] font-normal uppercase leading-[0.9] tracking-[-0.01em] text-white lg:order-2"
>
  {['Get in', 'Touch'].map((line, i) => (
    <span key={line} className="block overflow-hidden pb-[0.06em]">
      <motion.span
        variants={{
          hidden: { y: '110%' },
          visible: {
            y: 0,
            transition: { duration: 1.1, delay: 0.1 + i * 0.15, ease: [0.22, 1, 0.36, 1] },
          },
        }}
        className="block"
      >
        {line}
      </motion.span>
    </span>
  ))}
</motion.h2>
      </div>

      {/* ---------- bottom line ---------- */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1 }}
        className="mt-16 flex items-center justify-center gap-4 text-[10px] font-bold uppercase tracking-widest text-gray-600"
      >
        <span className="h-[1px] w-8 bg-gray-800" />
        Open to work !!
        <span className="h-[1px] w-8 bg-gray-800" />
      </motion.div>
    </section>
  );
};