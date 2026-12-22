import { postJson } from './apiClient';

// The learning zone's reads and writes of a child's own progress.
const call = (child, action, extra) =>
    postJson('/api/child-data', { parentUid: child.parentUid, childId: child.id, action, ...extra }, child.id);

export const fetchChildStats = async (child) => (await call(child, 'stats')).stats;
export const fetchChildHistory = async (child, limit) => (await call(child, 'history', { limit })).history;
export const addChildTimeUsage = (child, dateKey, minutes) => call(child, 'addTime', { dateKey, minutes });
