'use client'
import type { ReactNode } from 'react';
import { appLinks } from '@/data/app';
import { useIsSignedInToApp } from '@/hooks/useIsSignedInToApp';

type AppCtaProps = {
  /** Show the "Sign in" link next to "Get started" when signed out. */
  showSignIn?: boolean;
  signInClassName?: string;
  getStartedClassName?: string;
  /** Defaults to getStartedClassName. */
  dashboardClassName?: string;
  getStartedLabel?: ReactNode;
  dashboardLabel?: ReactNode;
  /** Wrap each link, e.g. in an <li>. */
  wrap?: (link: ReactNode, key: string) => ReactNode;
  onClick?: () => void;
};

// Signed out: "Sign in" + "Get started". Signed in (per the ps_signed_in hint):
// a single "Go to dashboard". Never redirects on its own.
const AppCta = ({
  showSignIn = true,
  signInClassName,
  getStartedClassName,
  dashboardClassName,
  getStartedLabel = 'Get started',
  dashboardLabel = 'Go to dashboard',
  wrap = (link) => link,
  onClick,
}: AppCtaProps) => {
  const signedIn = useIsSignedInToApp();

  if (signedIn) {
    return <>{wrap(<a key="dashboard" className={dashboardClassName ?? getStartedClassName} href={appLinks.dashboard} onClick={onClick}>{dashboardLabel}</a>, 'dashboard')}</>;
  }

  return (
    <>
      {showSignIn && wrap(<a key="sign-in" className={signInClassName} href={appLinks.login} onClick={onClick}>Sign in</a>, 'sign-in')}
      {wrap(<a key="get-started" className={getStartedClassName} href={appLinks.register} onClick={onClick}>{getStartedLabel}</a>, 'get-started')}
    </>
  );
};

export default AppCta;
