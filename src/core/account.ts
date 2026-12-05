// Rules for accounts on a shared device. Pure: no storage or network calls.

/** The first account on a device keeps the plain storage names; any other account gets its own. */
export const storageSuffix = (account: string | null, owner: string | null) =>
  account && account !== owner ? `.${account}` : '';

/** The made-up demo person, Ayesha: their account opens with the demo details. */
export const isDemoAccount = (email?: string, fullName?: unknown) =>
  [email, fullName].some((v) => typeof v === 'string' && /^ayesha/i.test(v.trim()));

const MESSAGES: Record<string, string> = {
  invalid_credentials: 'That email and password do not match.',
  user_already_exists: 'That email already has an account. Sign in instead.',
  email_exists: 'That email already has an account. Sign in instead.',
  weak_password: 'Choose a longer password, at least 6 characters.',
  email_address_invalid: 'Check the email address.',
  validation_failed: 'Check the email address and password.',
  email_not_confirmed: 'Open the confirmation link in your email first.',
  email_address_not_authorized: 'This project cannot email that address yet. Ask whoever set up the app to add your account.',
  over_email_send_rate_limit: 'Too many emails sent. Wait an hour, or use your password or Google.',
  over_request_rate_limit: 'Too many tries. Wait a few minutes.',
  signup_disabled: 'New accounts are switched off.',
  otp_expired: 'That link has expired or was already used.',
  same_password: 'Choose a password you have not used before.',
};

/** A sentence for a Supabase sign-in error code. */
export const authMessage = (code: unknown) => MESSAGES[String(code)] ?? 'Something went wrong. Try again.';
