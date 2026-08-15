import { serialize } from 'cookie';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method not allowed' });
    }

    const { cuesId } = req.body;

    if (!cuesId) {
        return res.status(400).json({ message: 'CUES ID is required' });
    }

    const supabase = createServerSupabaseClient(req, res);
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    const { data: roles, error } = await supabase
        .from('practitioner_roles')
        .select('id')
        .eq('practitioner_id', user.id)
        .eq('health_center_id', cuesId);

    if (error || !roles || roles.length === 0) {
        return res.status(403).json({ message: 'Forbidden' });
    }

    res.setHeader('Set-Cookie', serialize('active_cues', cuesId, {
        path: '/',
        httpOnly: true,
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7 // 1 week
    }));

    return res.status(200).json({ success: true });
}
