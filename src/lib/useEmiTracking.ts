import { useEffect, useRef } from 'react';
import { trackEvent } from './analytics';

export function useEmiTracking(
  calculator: 'standalone' | 'embedded',
  inputs: readonly (string | number)[],
  valid: boolean,
  edited = true,
) {
  const tracked = useRef(false);
  const revision = JSON.stringify(inputs);

  useEffect(() => {
    if (!edited || !valid || tracked.current) return;
    const timer = window.setTimeout(() => {
      tracked.current = true;
      trackEvent('emi_calculation', { calculator });
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [calculator, edited, revision, valid]);
}
