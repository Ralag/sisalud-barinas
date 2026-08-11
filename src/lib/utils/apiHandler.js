import { createServerClient, serializeCookieHeader } from '@supabase/ssr';
import { resolveUserProfile } from '@/lib/utils/resolveUserProfile';
import { logger } from '@/lib/utils/logger';

export function apiHandler(handlers) {
    return async function(req, res) {
        const supabase = createServerClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL,
            process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
            {
                cookies: {
                    getAll() {
                        return Object.keys(req.cookies || {}).map(name => ({
                            name,
                            value: req.cookies[name] || ''
                        }));
                    },
                    setAll(cookiesToSet) {
                        cookiesToSet.forEach(({ name, value, options }) =>
                            res.appendHeader('Set-Cookie', serializeCookieHeader(name, value, options))
                        );
                    }
                }
            }
        );

        const { data: { user }, error: authError } = await supabase.auth.getUser();
        if (authError || !user) {
            return res.status(401).json({ error: 'No autorizado' });
        }

        const { profile, error: profileError } = await resolveUserProfile(
            supabase,
            user,
            req.cookies['active_cues'],
            req.cookies
        );

        if (profileError || !profile) {
            return res.status(403).json({ error: 'Usuario inactivo' });
        }

        const method = req.method;
        if (!handlers[method]) {
            res.setHeader('Allow', Object.keys(handlers).join(', '));
            return res.status(405).json({ error: 'Método no permitido' });
        }

        try {
            await handlers[method](req, res, supabase, user, profile);
        } catch (err) {
            logger.error('API Error:', err);
            
            const isForm = req.headers['content-type']?.includes('application/x-www-form-urlencoded');
            if (isForm) {
                const referer = req.headers.referer || '/';
                try {
                    const url = new URL(referer, `http://${req.headers.host}`);
                    url.searchParams.set('error', err.message);
                    return res.redirect(303, url.toString());
                } catch (e) {
                    return res.redirect(303, referer);
                }
            }
            
            return res.status(400).json({ error: err.message || 'Error interno del servidor' });
        }
    };
}
