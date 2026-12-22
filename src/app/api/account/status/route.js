import { getToken, passedLoginCheck } from '@/lib/session';
import { getAccountStatus, requestApproval } from '@/lib/accountStatus';
import { safeErrorResponse } from '@/lib/apiError';

// What a signed-in parent still has to do before the workspace opens. Answers
// even when the sign-in code is outstanding, because it is how the app knows.
export async function GET(request) {
    try {
        const token = await getToken(request);
        if (!token) return Response.json({ error: 'Unauthorized.' }, { status: 401 });

        if (!(await passedLoginCheck(token))) return Response.json({ state: 'code' });

        const { state, user } = await getAccountStatus(token.uid);
        if (state === 'pending') await requestApproval(user);
        return Response.json({ state });
    } catch (error) {
        return safeErrorResponse('Account status error:', error, 'Could not check your account.');
    }
}
