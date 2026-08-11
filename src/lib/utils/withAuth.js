import { createServerSupabaseClient } from '@/lib/supabase/server';
import { resolveUserProfile } from '@/lib/utils/resolveUserProfile';

export function withAuth(handler, allowedRoles) {
    return async function(context) {
        const supabase = createServerSupabaseClient(context);
        const { data: { user }, error } = await supabase.auth.getUser();

        if (error || !user) {
            return { redirect: { destination: '/login', permanent: false } };
        }

        const { profile, error: profileError } = await resolveUserProfile(
            supabase,
            user,
            context.req.cookies['active_cues'],
            context.req.cookies
        );

        if (profileError || !profile) {
            return { redirect: { destination: '/login', permanent: false } };
        }

        // Check role if allowedRoles specified
        if (allowedRoles && !allowedRoles.includes(profile.role)) {
            return { redirect: { destination: '/?error=sin_permiso', permanent: false } };
        }

        // Clean undefined for Next.js serialization
        Object.keys(profile).forEach(key => {
            if (profile[key] === undefined) {
                profile[key] = null;
            }
        });

        return handler(context, supabase, user, profile);
    };
}
