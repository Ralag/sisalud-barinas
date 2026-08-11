import { apiHandler } from '@/lib/utils/apiHandler';
import { logger } from '@/lib/utils/logger';

export default apiHandler({
    POST: async (req, res, supabase, user) => {
        const { preferred_icd_version, theme = 'light', notify_email = true, notify_browser = false } = req.body;

        if (preferred_icd_version && !['10', '11'].includes(preferred_icd_version)) {
            return res.status(400).json({ error: 'Versión CIE no válida' });
        }

        const updateData = {
            theme,
            notify_email,
            notify_browser
        };

        if (preferred_icd_version) {
            updateData.preferred_icd_version = preferred_icd_version;
        }

        const { error } = await supabase
            .from('user_profiles')
            .update(updateData)
            .eq('id', user.id);

        const { serializeCookieHeader } = require('@supabase/ssr');

        if (error) {
            logger.error('Error updating user settings:', JSON.stringify(error), error.message, error.code);
            // Si la columna aún no existe (porque no han corrido la migración), la guardamos en una cookie
            if (error.code === '42703' || error.code === 'PGRST204') {
                const headers = [];
                if (preferred_icd_version) headers.push(serializeCookieHeader('preferred_icd_version', preferred_icd_version, { path: '/', maxAge: 60 * 60 * 24 * 365 }));
                headers.push(serializeCookieHeader('theme', theme, { path: '/', maxAge: 60 * 60 * 24 * 365 }));
                headers.push(serializeCookieHeader('notify_email', String(notify_email), { path: '/', maxAge: 60 * 60 * 24 * 365 }));
                headers.push(serializeCookieHeader('notify_browser', String(notify_browser), { path: '/', maxAge: 60 * 60 * 24 * 365 }));
                
                res.setHeader('Set-Cookie', headers);
                return res.status(200).json({ success: true, warning: 'Columna no existe en BD, guardado en cookie' });
            }
            return res.status(500).json({ error: 'Error al actualizar configuración: ' + error.message });
        }

        // Si tuvo éxito, también guardamos en cookie por si acaso
        const headers = [];
        if (preferred_icd_version) headers.push(serializeCookieHeader('preferred_icd_version', preferred_icd_version, { path: '/', maxAge: 60 * 60 * 24 * 365 }));
        headers.push(serializeCookieHeader('theme', theme, { path: '/', maxAge: 60 * 60 * 24 * 365 }));
        headers.push(serializeCookieHeader('notify_email', String(notify_email), { path: '/', maxAge: 60 * 60 * 24 * 365 }));
        headers.push(serializeCookieHeader('notify_browser', String(notify_browser), { path: '/', maxAge: 60 * 60 * 24 * 365 }));
        
        res.setHeader('Set-Cookie', headers);
        return res.status(200).json({ success: true });
    }
});
