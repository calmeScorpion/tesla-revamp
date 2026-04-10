'use client';

import { motion } from 'framer-motion';

const features = [
  {
    title: 'Unmatched Performance',
    description:
      'From 0 to 60 in under 2 seconds. Tesla vehicles deliver breathtaking acceleration with instant torque from dual electric motors.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
  {
    title: 'Autopilot',
    description:
      'Advanced safety and convenience features designed to assist you with the most burdensome parts of driving. Full Self-Driving capability coming soon.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" />
      </svg>
    ),
  },
  {
    title: 'Sustainability',
    description:
      'Every Tesla vehicle is designed to reduce your carbon footprint. Zero tailpipe emissions, powered by renewable energy sources.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
      </svg>
    ),
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="min-h-screen py-32 bg-bg-secondary relative overflow-hidden flex items-center">
      {/* Subtle gradient accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-tesla-red/5 rounded-full blur-[150px]" />

      <div className="section-padding relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-sm text-tesla-red font-medium uppercase tracking-wider">
            Why Tesla
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-4 gradient-text">
            Built for Tomorrow
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="glass-card p-8 hover-lift group"
            >
              <div className="w-14 h-14 rounded-2xl bg-tesla-red/10 flex items-center justify-center text-tesla-red mb-6 group-hover:bg-tesla-red/20 transition-colors duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-tesla-white mb-3">
                {feature.title}
              </h3>
              <p className="text-white/40 leading-relaxed text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
