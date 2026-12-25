// A gift code opened before the parent had signed in, kept on this device.
const KEY = "wp-gift-code";

export const savedGiftCode = () => {
  try { return localStorage.getItem(KEY); } catch { return null; }
};
export const rememberGiftCode = (code) => {
  try { localStorage.setItem(KEY, code); } catch { }
};
export const forgetGiftCode = () => {
  try { localStorage.removeItem(KEY); } catch { }
};
