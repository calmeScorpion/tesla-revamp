'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';

const HERO_IMAGE =
  'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Tesla_Model_S_2024_Blue.jpg/1280px-Tesla_Model_S_2024_Blue.jpg';

export default function HeroSection() {
  // Use window scroll instead of target ref to avoid SSR hydration issues
  const { scrollY } = useScroll();

  const imageY = useTransform(scrollY, [0, 800], [0, 160]);
  const imageScale = useTransform(scrollY, [0, 800], [1, 1.1]);
  const overlayOpacity = useTransform(scrollY, [0, 400], [0.4, 0.8]);

  return (
    <section className="relative h-screen flex items-end justify-center overflow-hidden max-w-[100vw]">
      {/* Full-bleed background image with parallax */}
      <motion.div
        className="absolute inset-0"
        style={{ y: imageY, scale: imageScale }}
      >
        <img
          src={HERO_IMAGE}
          alt="Tesla Model S"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Dark overlay gradient */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/60 to-transparent"
        style={{ opacity: overlayOpacity }}
      />

      {/* Top vignette for navbar readability */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/60 to-transparent" />

      <div className="relative z-10 text-center section-padding pb-24 w-full">
        <motion.h1
          className="text-5xl sm:text-7xl lg:text-[100px] font-bold tracking-[-0.04em] leading-[0.85] mb-5"
        >
          <span className="block">
            {'Experience the'.split(' ').map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 30, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.12, ease: 'easeOut' }}
                className="inline-block text-white mr-[0.25em] hero-text-glow"
              >
                {word}
              </motion.span>
            ))}
          </span>
          <span className="block">
            <motion.span
              initial={{ opacity: 0, y: 30, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.7, delay: 0.56, ease: 'easeOut' }}
              className="inline-block gradient-text-red"
            >
              Revolution
            </motion.span>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          className="text-base sm:text-lg text-white/70 max-w-xl mx-auto mb-8 leading-relaxed font-light"
        >
          Zero emissions. Maximum performance. Discover Tesla&apos;s lineup of
          electric vehicles engineered for the future.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/cars"
            className="px-8 py-4 bg-tesla-red text-white font-medium rounded-full hover:bg-tesla-red/90 transition-all duration-300 cta-glow text-center"
          >
            Order Now
          </Link>
          <Link
            href="/cars"
            className="px-8 py-4 bg-white/10 text-white font-medium rounded-full border border-white/20 hover:bg-white/20 backdrop-blur-sm transition-all duration-300 text-center"
          >
            Schedule a Test Drive
          </Link>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-12"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-xs text-white/40 uppercase tracking-widest">Scroll</span>
            <div className="w-5 h-8 rounded-full border border-white/30 flex justify-center pt-1.5">
              <motion.div
                animate={{ y: [0, 10, 0], opacity: [1, 0.3, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="w-1 h-1 rounded-full bg-tesla-red"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
