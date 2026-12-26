import { revalidatePath } from 'next/cache';
import { Timestamp } from 'firebase-admin/firestore';
import { verifySuperAdmin } from '@/lib/verifySuperAdmin';
import { safeErrorResponse } from '@/lib/apiError';
import { notConfigured } from '@/lib/notConfigured';
import { adminDb } from '@/lib/firebaseAdmin';
import { cleanGiftSettings } from '@/lib/giftCards';
import { giftSettingsRef, readGiftSettings } from '@/lib/giftSettings';

export async function GET(request) {
    try {
        if (!adminDb) return notConfigured('admin/gift-settings');
        if (!(await verifySuperAdmin(request))) return Response.json({ error: 'Unauthorized.' }, { status: 401 });
        return Response.json({ settings: await readGiftSettings() });
    } catch (error) {
        return safeErrorResponse('Gift settings GET error:', error, 'Failed to load gift card settings.');
    }
}

export async function PUT(request) {
    try {
        if (!adminDb) return notConfigured('admin/gift-settings');
        const admin = await verifySuperAdmin(request);
        if (!admin) return Response.json({ error: 'Unauthorized.' }, { status: 401 });

        const settings = cleanGiftSettings((await request.json()).settings);
        await giftSettingsRef().set({ ...settings, updatedAt: Timestamp.now(), updatedBy: admin.email });
        revalidatePath('/gift');
        revalidatePath('/');
        return Response.json({ settings });
    } catch (error) {
        return safeErrorResponse('Gift settings PUT error:', error, 'Failed to save gift card settings.');
    }
}
