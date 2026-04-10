'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-primary">
      <div className="text-center">
        <h2 className="text-4xl font-bold text-tesla-white mb-4">
          Something went wrong
        </h2>
        <p className="text-white/50 mb-8">
          An unexpected error occurred. Please try again.
        </p>
        <button
          onClick={reset}
          className="px-8 py-3 bg-tesla-red text-white font-medium rounded-full hover:bg-tesla-red/90 transition-colors"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
