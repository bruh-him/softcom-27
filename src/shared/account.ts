// Remembers which account is signed in, so each one reads only its own data on this device.
import { storageSuffix } from '../core/account';
import { authConfigured } from './supabase';

const ACCOUNT = 'my-helper.account';
const OWNER = 'my-helper.owner';

// The signed-in account ends with the tab or app; which account owns the plain names is kept.
const suffix = () => storageSuffix(sessionStorage.getItem(ACCOUNT), localStorage.getItem(OWNER));
export const dataKey = () => `my-helper.data${suffix()}`;
export const documentsName = () => `my-helper${suffix()}`;

/** claim=false keeps an account (the demo) in its own storage, away from details already on the device. */
export function rememberAccount(uid: string, claim = true) {
  if (claim && !localStorage.getItem(OWNER)) localStorage.setItem(OWNER, uid);
  sessionStorage.setItem(ACCOUNT, uid);
}
export const currentAccount = () => sessionStorage.getItem(ACCOUNT);
export const forgetAccount = () => sessionStorage.removeItem(ACCOUNT);
export const signedOut = () => authConfigured && !sessionStorage.getItem(ACCOUNT);
