'use client'
import { useEffect, useState } from 'react';

// app.pensphere.ng sets `ps_signed_in=1` on .pensphere.ng while a session is live.
// It is only a hint for which call to action to show: it holds no token, may be
// stale, and must never be used for authorisation or redirects. This site only
// reads it; the app owns setting and clearing it.
export const SIGNED_IN_COOKIE = 'ps_signed_in';

export const hasSignedInCookie = (cookie: string): boolean =>
  cookie.split(';').some((part) => part.trim() === `${SIGNED_IN_COOKIE}=1`);

// Starts false so the server render and first client paint are the signed-out
// version (pages stay static, no hydration mismatch), then updates after mount.
export const useIsSignedInToApp = (): boolean => {
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    const check = () => setSignedIn(hasSignedInCookie(document.cookie));
    check();
    // Re-check when the tab comes back or the page is restored from the
    // back/forward cache, e.g. after signing in or out in another tab.
    const onVisible = () => { if (document.visibilityState === 'visible') check(); };
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('pageshow', check);
    return () => {
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('pageshow', check);
    };
  }, []);

  return signedIn;
};
