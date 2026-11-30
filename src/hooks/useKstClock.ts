'use client';

import { useEffect, useState } from 'react';
import { kstIsoDate } from '@/lib/format';

export function useKstClock(buildTime: number) {
  const [now, setNow] = useState(buildTime);

  useEffect(() => {
    const update = () => setNow(Date.now());
    update();
    const timer = window.setInterval(update, 15_000);
    window.addEventListener('pageshow', update);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('pageshow', update);
    };
  }, []);

  return { now, today: kstIsoDate(now) };
}
