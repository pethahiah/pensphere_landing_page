import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import AppCta from '.';

const setSignedIn = (on: boolean) => {
  document.cookie = on
    ? 'ps_signed_in=1; path=/'
    : 'ps_signed_in=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
};

describe('AppCta', () => {
  afterEach(() => { cleanup(); setSignedIn(false); });

  it('signed out: shows Sign in and Get started', () => {
    render(<AppCta />);
    expect(screen.getByRole('link', { name: 'Sign in' }).getAttribute('href')).toBe('https://app.pensphere.ng/login');
    expect(screen.getByRole('link', { name: 'Get started' }).getAttribute('href')).toBe('https://app.pensphere.ng/register');
    expect(screen.queryByRole('link', { name: 'Go to dashboard' })).toBeNull();
  });

  it('signed in: shows only Go to dashboard', () => {
    setSignedIn(true);
    render(<AppCta />);
    expect(screen.getByRole('link', { name: 'Go to dashboard' }).getAttribute('href')).toBe('https://app.pensphere.ng/products');
    expect(screen.queryByRole('link', { name: 'Sign in' })).toBeNull();
    expect(screen.queryByRole('link', { name: 'Get started' })).toBeNull();
  });

  it('signed in: does not navigate anywhere by itself', () => {
    setSignedIn(true);
    const before = window.location.href;
    render(<AppCta />);
    expect(window.location.href).toBe(before);
  });

  it('server render is always the signed-out version, so hydration matches', () => {
    setSignedIn(true);
    const html = renderToString(<AppCta />);
    expect(html).toContain('Sign in');
    expect(html).toContain('Get started');
    expect(html).not.toContain('Go to dashboard');
  });

  it('can hide Sign in and wrap links', () => {
    const { container } = render(
      <ul><AppCta showSignIn={false} wrap={(link, key) => <li key={key}>{link}</li>} /></ul>,
    );
    expect(container.querySelectorAll('li')).toHaveLength(1);
    expect(screen.queryByRole('link', { name: 'Sign in' })).toBeNull();
  });
});
