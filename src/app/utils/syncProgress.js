import { childHeaders, postJson } from './apiClient';
import { ACHIEVEMENTS, loadStats, saveStats, loadUnlockedAchievements, saveUnlockedAchievements } from './achievements';
import { mergeProgress } from './progress';

// Run when the learning zone opens, so a new phone or a cleared browser starts
// from the saved progress and not from zero.
export async function syncProgress(child) {
    const childId = child.uid || child.id;
    const res = await fetch(`/api/child-stats?childId=${childId}&parentUid=${child.parentUid}`, { headers: await childHeaders(childId) });
    if (!res.ok) return;
    const { stats, achievements } = await res.json();

    const { updatedAt: _updatedAt, timeUsage: _timeUsage, timeBonus: _timeBonus, ...saved } = stats;
    if (Object.keys(saved).length) saveStats(childId, mergeProgress(saved, loadStats(childId)));

    const onServer = new Set(achievements.map((a) => a.achievementId));
    const onDevice = loadUnlockedAchievements(childId);
    saveUnlockedAchievements(childId, [...new Set([...onDevice, ...onServer])]);

    // Stickers that only this device knows about are saved for the others.
    const missing = ACHIEVEMENTS.filter((a) => onDevice.includes(a.id) && !onServer.has(a.id))
        .map(({ id, name, emoji }) => ({ id, name, emoji }));
    if (missing.length) await postJson('/api/child-stats', { childId, parentUid: child.parentUid, newAchievements: missing }, childId);
}
