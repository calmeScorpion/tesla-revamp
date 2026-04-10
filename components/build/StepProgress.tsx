'use client';

import { motion } from 'framer-motion';

interface StepProgressProps {
  currentStep: number;
  totalSteps: number;
  labels: string[];
}

export default function StepProgress({
  currentStep,
  totalSteps,
  labels,
}: StepProgressProps) {
  return (
    <div className="flex items-center justify-center gap-2 mb-12">
      {labels.map((label, i) => {
        const step = i + 1;
        const isActive = step === currentStep;
        const isCompleted = step < currentStep;

        return (
          <div key={label} className="flex items-center">
            <div className="flex flex-col items-center">
              <motion.div
                animate={{
                  scale: isActive ? 1.1 : 1,
                  backgroundColor: isCompleted
                    ? '#E31937'
                    : isActive
                    ? '#E31937'
                    : '#222222',
                }}
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
                  isCompleted || isActive ? 'text-white' : 'text-white/40'
                }`}
              >
                {isCompleted ? (
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.5 12.75l6 6 9-13.5"
                    />
                  </svg>
                ) : (
                  step
                )}
              </motion.div>
              <span
                className={`text-xs mt-2 ${
                  isActive ? 'text-tesla-white' : 'text-white/30'
                }`}
              >
                {label}
              </span>
            </div>

            {step < totalSteps && (
              <div className="w-16 sm:w-24 h-0.5 mx-2 mb-6">
                <div className="h-full bg-bg-elevated rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: isCompleted ? '100%' : '0%' }}
                    transition={{ duration: 0.5 }}
                    className="h-full bg-tesla-red rounded-full"
                  />
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
