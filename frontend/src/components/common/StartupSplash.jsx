import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import '../../styles/splash.css';

const SPLASH_SESSION_KEY = '3w-socials-splash-seen';
const SPLASH_DURATION_MS = 1080; // Exit completes ~1.38s (strictly < 1.5s)

function shouldShowSplash() {
  if (typeof window === 'undefined') return false;
  try {
    if (window.sessionStorage.getItem(SPLASH_SESSION_KEY) === 'true') return false;
    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      window.sessionStorage.setItem(SPLASH_SESSION_KEY, 'true');
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

/**
 * Non-blocking animated startup splash overlay (< 1.5s total).
 * Plays once per browser session while the app loads simultaneously beneath it.
 */
export function StartupSplash() {
  const [visible, setVisible] = useState(shouldShowSplash);

  useEffect(() => {
    if (!visible) return undefined;

    try {
      window.sessionStorage.setItem(SPLASH_SESSION_KEY, 'true');
    } catch {
      // ignore storage errors
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, SPLASH_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="splash-overlay"
          role="status"
          aria-label="Loading 3W Socials"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="splash-stage">
            <div className="splash-logo-wrap">
              {/* Cyan -> Blue -> Purple ambient halo */}
              <motion.div
                className="splash-glow-ring"
                initial={{ opacity: 0, scale: 0.72, rotate: -16 }}
                animate={{ opacity: 1, scale: 1.04, rotate: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* Original 3W Socials logo with smooth left-to-right reveal */}
              <motion.img
                src="/logo-3w-socials.png"
                alt="3W Socials"
                className="splash-logo-img"
                initial={{ opacity: 0, scale: 0.84, clipPath: 'inset(0 100% 0 0 round 28px)' }}
                animate={{ opacity: 1, scale: 1, clipPath: 'inset(0 0% 0 0 round 28px)' }}
                transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* Paper plane flying into position */}
              <motion.svg
                className="splash-plane-svg"
                viewBox="0 0 48 48"
                fill="none"
                aria-hidden="true"
                initial={{ opacity: 0, x: -72, y: 58, scale: 0.55, rotate: -22 }}
                animate={{ opacity: [0, 1, 1, 0.92], x: 0, y: 0, scale: 1, rotate: 0 }}
                transition={{ duration: 0.58, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              >
                <defs>
                  <linearGradient id="splashPlaneGrad" x1="4" y1="44" x2="44" y2="6" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#00D4FF" />
                    <stop offset="52%" stopColor="#2563EB" />
                    <stop offset="100%" stopColor="#C084FC" />
                  </linearGradient>
                </defs>
                <path
                  d="M42 7L6 22.5L19.5 27.5L26 41L42 7Z"
                  fill="url(#splashPlaneGrad)"
                  stroke="rgba(255,255,255,0.65)"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
                <path
                  d="M42 7L19.5 27.5"
                  stroke="rgba(255,255,255,0.85)"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </motion.svg>

              {/* Subtle primary sparkle matching logo accent */}
              <motion.svg
                className="splash-sparkle-svg"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0, rotate: -35 }}
                animate={{ opacity: [0, 1, 0.85], scale: [0, 1.2, 1], rotate: 0 }}
                transition={{ duration: 0.42, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
              >
                <path
                  d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z"
                  fill="#D9F99D"
                />
              </motion.svg>

              {/* Secondary subtle cyan glint */}
              <motion.svg
                className="splash-sparkle-secondary"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: [0, 0.9, 0.65], scale: [0, 1.1, 0.95] }}
                transition={{ duration: 0.38, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
              >
                <path
                  d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"
                  fill="#35B5FF"
                />
              </motion.svg>
            </div>

            {/* Wordmark fading upward */}
            <motion.div
              className="splash-wordmark"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="splash-wordmark-3w">3W</span>
              <span className="splash-wordmark-socials">Socials</span>
            </motion.div>

            {/* Hairline loading sweep */}
            <div className="splash-progress-track" aria-hidden="true">
              <motion.div
                className="splash-progress-fill"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
