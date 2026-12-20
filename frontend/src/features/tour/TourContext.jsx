import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const TOUR_STORAGE_KEY = '3w-social-tour-seen';

const TOUR_STEPS = [
  {
    id: 'header',
    selector: '[data-tour="header"]',
    title: 'Welcome to 3W Social',
    description:
      'Your community feed inspired by TaskPlanet. Search posts or usernames, toggle Dark/Light mode, or open your account menu right from the top bar.',
    badge: '1 of 5 · Header & Theme',
  },
  {
    id: 'composer',
    selector: '[data-tour="composer"]',
    title: 'Share Text, Photos, or Both',
    description:
      'Write a quick update, attach a photo (or drag & drop one on desktop), and pick emojis. Neither field is mandatory — either text or image works!',
    badge: '2 of 5 · Create Post',
  },
  {
    id: 'filters',
    selector: '[data-tour="filters"]',
    title: 'Filter & Discover Posts',
    description:
      'Switch smoothly between All Posts, Most Liked, Most Commented, and My Posts. Scroll sideways on mobile to explore every filter.',
    badge: '3 of 5 · Smart Filters',
  },
  {
    id: 'post-card',
    selector: '[data-tour="post-card"]',
    title: 'Instant Likes, Comments & Zoom',
    description:
      'Tap Like for instant feedback, click the likes count to see who liked it, open Comments to join the thread, or tap any photo for full-screen view.',
    badge: '4 of 5 · Interactions',
  },
  {
    id: 'nav',
    selector: '[data-tour="nav"]',
    title: 'Seamless Navigation',
    description:
      'Jump between Feed, Search, My Posts, Profile, and Settings anytime. You can replay this guided tour whenever you like using the ? icon.',
    badge: '5 of 5 · Navigation',
  },
];

const TourContext = createContext({
  isOpen: false,
  stepIndex: 0,
  totalSteps: TOUR_STEPS.length,
  currentStep: TOUR_STEPS[0],
  hasSeenTour: true,
  startTour: () => {},
  nextStep: () => {},
  prevStep: () => {},
  skipTour: () => {},
  dismissWelcome: () => {},
});

export function TourProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [hasSeenTour, setHasSeenTour] = useState(() => {
    try {
      return window.localStorage.getItem(TOUR_STORAGE_KEY) === 'true';
    } catch {
      return true;
    }
  });

  const markSeen = useCallback(() => {
    setHasSeenTour(true);
    try {
      window.localStorage.setItem(TOUR_STORAGE_KEY, 'true');
    } catch {
      // ignore storage quota errors
    }
  }, []);

  const startTour = useCallback(() => {
    setStepIndex(0);
    setIsOpen(true);
  }, []);

  const skipTour = useCallback(() => {
    setIsOpen(false);
    markSeen();
  }, [markSeen]);

  const dismissWelcome = useCallback(() => {
    markSeen();
  }, [markSeen]);

  const nextStep = useCallback(() => {
    setStepIndex((prev) => {
      if (prev >= TOUR_STEPS.length - 1) {
        setIsOpen(false);
        markSeen();
        return 0;
      }
      return prev + 1;
    });
  }, [markSeen]);

  const prevStep = useCallback(() => {
    setStepIndex((prev) => Math.max(0, prev - 1));
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') skipTour();
      if (e.key === 'ArrowRight') nextStep();
      if (e.key === 'ArrowLeft') prevStep();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, nextStep, prevStep, skipTour]);

  const value = useMemo(
    () => ({
      isOpen,
      stepIndex,
      totalSteps: TOUR_STEPS.length,
      currentStep: TOUR_STEPS[stepIndex] || TOUR_STEPS[0],
      hasSeenTour,
      startTour,
      nextStep,
      prevStep,
      skipTour,
      dismissWelcome,
    }),
    [isOpen, stepIndex, hasSeenTour, startTour, nextStep, prevStep, skipTour, dismissWelcome]
  );

  return <TourContext.Provider value={value}>{children}</TourContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTour() {
  return useContext(TourContext);
}
