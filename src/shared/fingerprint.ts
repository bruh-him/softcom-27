// Fingerprint sign-in. The website uses a passkey. The Android app keeps a sign-in token, never the
// password, encrypted by the phone, and reads it only after the phone has checked the fingerprint.
import { Capacitor } from '@capacitor/core';
import { BiometryType, NativeBiometric } from '@capgo/capacitor-native-biometric';
import type { Session } from '@supabase/supabase-js';
import { isAndroidApp } from '../notifications/schedule';
import { authConfigured, supabase } from './supabase';

const SERVER = 'my-helper';
const SAVED = 'my-helper.fingerprint'; // the email whose token is saved on this phone
const PROMPT = {
  title: 'My Helper',
  subtitle: 'Touch the fingerprint sensor',
  allowedBiometryTypes: [BiometryType.FINGERPRINT, BiometryType.FACE_AUTHENTICATION, BiometryType.DEVICE_CREDENTIAL],
};

/** True when this phone or computer can check a fingerprint (or face). */
export async function fingerprintReady(): Promise<boolean> {
  if (!authConfigured) return false;
  try {
    // An app installed before this feature has no plugin, so the button stays hidden there.
    if (isAndroidApp()) return Capacitor.isPluginAvailable('NativeBiometric') && (await NativeBiometric.isAvailable()).isAvailable;
    return Boolean(await window.PublicKeyCredential?.isUserVerifyingPlatformAuthenticatorAvailable());
  } catch {
    return false;
  }
}

export const savedFingerprint = () => localStorage.getItem(SAVED);

const store = (session: Session) =>
  NativeBiometric.setCredentials({ server: SERVER, username: session.user.email ?? '', password: session.refresh_token });

export async function turnOnAppFingerprint(): Promise<void> {
  await NativeBiometric.verifyIdentity(PROMPT);
  const { data } = await supabase().auth.getSession();
  if (!data.session) throw new Error('Not signed in');
  await store(data.session);
  localStorage.setItem(SAVED, data.session.user.email ?? '');
}

export async function turnOffAppFingerprint(): Promise<void> {
  localStorage.removeItem(SAVED);
  await NativeBiometric.deleteCredentials({ server: SERVER }).catch(() => {});
}

/** The sign-in token changes while the app is used, so the saved copy follows it. */
export function keepFingerprint(session: Session): void {
  if (isAndroidApp() && savedFingerprint() === session.user.email) void store(session).catch(() => {});
}

export async function signInWithAppFingerprint(): Promise<void> {
  await NativeBiometric.verifyIdentity(PROMPT);
  const { password } = await NativeBiometric.getCredentials({ server: SERVER });
  const { error } = await supabase().auth.refreshSession({ refresh_token: password });
  if (!error) return;
  // A token the server refused is useless. Keep it if the phone was only offline.
  if (error.name !== 'AuthRetryableFetchError') await turnOffAppFingerprint();
  throw error;
}
