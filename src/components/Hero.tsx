"use client";

import { motion, useInView } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import { useRef } from "react";

/* ---------- WordsPullUp (inline for this component) ---------- */
interface WordsPullUpProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

const WordsPullUp = ({ text, className = "", style }: WordsPullUpProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const words = text.split(" ");

  return (
    <div ref={ref} className={`inline-flex flex-wrap ${className}`} style={style}>
      {words.map((word, i) => {
        const isLast = i === words.length - 1;
        return (
          <motion.span
            key={i}
            initial={{ y: 40, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="inline-block relative"
            style={{ marginRight: isLast ? 0 : "0.25em" }}
          >
            {word}
          </motion.span>
        );
      })}
    </div>
  );
};

/* ---------- Hero Component ---------- */
const Hero = () => {
  return (
    <section id="home" className="h-screen w-full">
      <div className="relative h-full w-full overflow-hidden">

        {/* ── Background video ── */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4"
        />

        {/* ── Gradient overlay ── */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70" />

        {/* ── Hero content pinned to bottom ── */}
        <div className="absolute bottom-0 left-0 right-0 z-10 px-4 pb-6 sm:px-6 md:px-10">
          <div className="grid grid-cols-12 items-end gap-4">

            {/* Left: Big name */}
            <div className="col-span-12 lg:col-span-8">
              {/* Availability badge */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="mb-3"
              >
                <span
                  className="inline-block rounded-full px-4 py-1.5 text-xs font-medium tracking-wider uppercase backdrop-blur-sm sm:text-sm"
                  style={{ background: "rgba(255,255,255,0.12)", color: "#E1E0CC", border: "1px solid rgba(225,224,204,0.25)" }}
                >
                  Available for Opportunities
                </span>
              </motion.div>

              {/* Name */}
              <h1
                className="font-heading font-black leading-[0.88] tracking-[-0.04em]"
                style={{ color: "#E1E0CC" }}
              >
                <span className="block text-[14vw] sm:text-[12vw] md:text-[10vw] lg:text-[9vw]">
                  <WordsPullUp text="Soumya" />
                </span>
                <span className="block text-[14vw] sm:text-[12vw] md:text-[10vw] lg:text-[9vw]" style={{ color: "#ff4d4d" }}>
                  <WordsPullUp text="Chakraborty" />
                </span>
              </h1>
            </div>

            {/* Right: Description & CTA */}
            <div className="col-span-12 flex flex-col gap-5 pb-2 lg:col-span-4 lg:pb-6">
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="text-sm sm:text-base md:text-lg"
                style={{ color: "rgba(225, 224, 204, 0.8)", lineHeight: 1.35 }}
              >
                A 3rd Year B.Tech CSE Student and{" "}
                <span style={{ color: "#ff4d4d", fontWeight: 700 }}>Full Stack Developer</span>{" "}
                creating intuitive, high-performance digital experiences.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap gap-3"
              >
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 rounded-full py-2 pl-6 pr-2 text-sm font-medium transition-all hover:gap-3 sm:text-base"
                  style={{ background: "#E1E0CC", color: "#1a1a1a" }}
                >
                  View My Work
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-full transition-transform group-hover:scale-110 sm:h-9 sm:w-9"
                    style={{ background: "#1a1a1a" }}
                  >
                    <ArrowRight className="h-4 w-4" style={{ color: "#E1E0CC" }} />
                  </span>
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center rounded-full px-6 py-2 text-sm font-medium backdrop-blur-sm transition-colors hover:bg-white/20 sm:text-base"
                  style={{ color: "#E1E0CC", border: "1px solid rgba(225,224,204,0.35)" }}
                >
                  Contact Me
                </a>
              </motion.div>
            </div>
          </div>
        </div>

        {/* ── Scroll indicator ── */}
        <motion.div
          className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
        >
          <a href="#about" className="block p-2 transition-colors" style={{ color: "rgba(225, 224, 204, 0.5)" }}>
            <ArrowDown size={28} strokeWidth={2} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
