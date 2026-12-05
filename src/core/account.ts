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
  passkey_disabled: 'Fingerprint sign-in is not switched on yet.',
  webauthn_credential_not_found: 'No fingerprint is saved for this account. Use your password.',
  webauthn_credential_exists: 'This device is already set up.',
  ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED: 'This device is already set up.',
  webauthn_challenge_expired: 'That took too long. Try again.',
  ERROR_CEREMONY_ABORTED: 'Fingerprint was cancelled.',
  ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY: 'Fingerprint was cancelled.',
  refresh_token_not_found: 'Sign in with your password, then turn fingerprint on again.',
  refresh_token_already_used: 'Sign in with your password, then turn fingerprint on again.',
  session_not_found: 'Sign in with your password, then turn fingerprint on again.',
  same_password: 'Choose a password you have not used before.',
};

// The Android fingerprint check reports numbers.
const NATIVE = 'Fingerprint did not work. Try again or use your password.';

/** A sentence for a Supabase sign-in error code. */
export const authMessage = (code: unknown) =>
  /^\d+$/.test(String(code)) ? NATIVE : MESSAGES[String(code)] ?? 'Something went wrong. Try again.';
