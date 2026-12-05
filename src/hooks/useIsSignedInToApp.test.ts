import { afterEach, describe, expect, it } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { hasSignedInCookie, useIsSignedInToApp } from './useIsSignedInToApp';

const clearCookies = () => {
  document.cookie.split(';').forEach((c) => {
    const name = c.split('=')[0].trim();
    if (name) document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
  });
};

describe('hasSignedInCookie', () => {
  it('is true when ps_signed_in=1 is present', () => {
    expect(hasSignedInCookie('ps_signed_in=1')).toBe(true);
  });

  it('is false when the cookie is absent', () => {
    expect(hasSignedInCookie('')).toBe(false);
    expect(hasSignedInCookie('_ga=GA1.1.123; theme=dark')).toBe(false);
  });

  it('finds it among other cookies', () => {
    expect(hasSignedInCookie('_ga=GA1.1.123; ps_signed_in=1; theme=dark')).toBe(true);
    expect(hasSignedInCookie('_ga=GA1.1.123;ps_signed_in=1')).toBe(true);
  });

  it('ignores other values and look-alike names', () => {
    expect(hasSignedInCookie('ps_signed_in=0')).toBe(false);
    expect(hasSignedInCookie('ps_signed_in=')).toBe(false);
    expect(hasSignedInCookie('xps_signed_in=1; ps_signed_in_old=1')).toBe(false);
  });
});

describe('useIsSignedInToApp', () => {
  afterEach(clearCookies);

  it('is false without the cookie', () => {
    const { result } = renderHook(() => useIsSignedInToApp());
    expect(result.current).toBe(false);
  });

  it('is true with the cookie, after mount', () => {
    document.cookie = 'other=x; path=/';
    document.cookie = 'ps_signed_in=1; path=/';
    const { result } = renderHook(() => useIsSignedInToApp());
    expect(result.current).toBe(true);
  });

  it('updates when the page is shown again after the cookie changes', () => {
    const { result } = renderHook(() => useIsSignedInToApp());
    expect(result.current).toBe(false);
    document.cookie = 'ps_signed_in=1; path=/';
    act(() => { window.dispatchEvent(new Event('pageshow')); });
    expect(result.current).toBe(true);
    clearCookies();
    act(() => { window.dispatchEvent(new Event('pageshow')); });
    expect(result.current).toBe(false);
  });
});
