// Someone who picks a paid plan before having an account signs up first, then
// comes back to the pricing page to finish. The way back is carried in ?next=.
import { msg } from '@/app/i18n/msg';

/** Where to return to, keeping what was picked. `finish` is 'premium' or 'tutor'. */
export const planReturnPath = (finish, billing, currency) =>
    `/pricing?finish=${finish}&billing=${billing}&currency=${currency}`;

/** The steps to show when `path` leads back to a plan, otherwise null. */
export function planSteps(path) {
    const finish = /^\/pricing\?finish=(premium|tutor)\b/.exec(path || '')?.[1];
    if (!finish) return null;
    return [msg('Create account'), msg('Verify email'), finish === 'tutor' ? msg('Add AI Tutor') : msg('Start Premium')];
}
