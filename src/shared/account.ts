// Remembers which account is signed in, so each one reads only its own data on this device.
import { storageSuffix } from '../core/account';
import { authConfigured } from './supabase';

const ACCOUNT = 'my-helper.account';
const OWNER = 'my-helper.owner';

const suffix = () => storageSuffix(localStorage.getItem(ACCOUNT), localStorage.getItem(OWNER));
export const dataKey = () => `my-helper.data${suffix()}`;
export const documentsName = () => `my-helper${suffix()}`;

export function rememberAccount(uid: string) {
  if (!localStorage.getItem(OWNER)) localStorage.setItem(OWNER, uid);
  localStorage.setItem(ACCOUNT, uid);
}
export const currentAccount = () => localStorage.getItem(ACCOUNT);
export const forgetAccount = () => localStorage.removeItem(ACCOUNT);
export const signedOut = () => authConfigured && !localStorage.getItem(ACCOUNT);
