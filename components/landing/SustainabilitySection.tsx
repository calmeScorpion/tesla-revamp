'use client';

import { motion } from 'framer-motion';

export default function SustainabilitySection() {
  return (
    <section id="sustainability" className="min-h-screen py-32 bg-bg-secondary relative overflow-hidden flex items-center">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px]" />

      <div className="section-padding relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase bg-accent/10 text-accent border border-accent/20 mb-8">
            Sustainability
          </span>

          <h2 className="text-4xl sm:text-6xl font-bold leading-tight mb-8">
            <span className="gradient-text">Driving Towards a</span>
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent to-emerald-300">
              Sustainable Future
            </span>
          </h2>

          <p className="text-lg text-white/40 leading-relaxed max-w-2xl mx-auto mb-12">
            Every Tesla vehicle is a step towards zero emissions. Our mission is
            to accelerate the world&apos;s transition to sustainable energy —
            through electric vehicles, solar panels, and integrated renewable
            energy solutions for homes and businesses.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16">
            {[
              { value: '0', label: 'Tailpipe Emissions', suffix: 'g CO₂' },
              { value: '6B+', label: 'Miles Driven Electric', suffix: '' },
              { value: '4M+', label: 'Metric Tons CO₂ Saved', suffix: '' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="glass-card p-6"
              >
                <p className="text-3xl font-bold text-accent">
                  {stat.value}
                  {stat.suffix && (
                    <span className="text-sm text-accent/60 ml-1">{stat.suffix}</span>
                  )}
                </p>
                <p className="text-sm text-white/40 mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
