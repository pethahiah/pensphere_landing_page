// Links into the PenSphere React app. The base URL comes from the environment so
// the landing page never hard-codes where the app is hosted.
const appBase = (process.env.NEXT_PUBLIC_APP_URL ?? '').replace(/\/+$/, '');

export const appLinks = {
  login: `${appBase}/login`,
  register: `${appBase}/register`,
  dashboard: `${appBase}/products`,
  forgotPassword: `${appBase}/forgot-password`,
  resetPassword: `${appBase}/reset-password`,
} as const;
