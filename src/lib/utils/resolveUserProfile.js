/**
 * Resolución de perfil de usuario con roles multi-centro.
 * Lógica compartida entre withAuth.js (SSR) y apiHandler.js (API routes).
 */

/**
 * Resuelve el perfil completo del usuario incluyendo su rol activo
 * y centro de salud, basándose en la cookie active_cues.
 *
 * @param {object} supabase - Cliente Supabase autenticado
 * @param {object} user - Objeto user de Supabase Auth
 * @param {string|undefined} activeCuesCookie - Valor de la cookie 'active_cues'
 * @param {object} cookies - Objeto de cookies para fallbacks (key-value)
 * @returns {Promise<{profile: object|null, error: string|null}>}
 */
export async function resolveUserProfile(supabase, user, activeCuesCookie, cookies = {}) {
    const { data: profile, error: profileError } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', user.id)
        .single();

    if (profileError || !profile || !profile.is_active) {
        return { profile: null, error: 'Usuario inactivo o no encontrado' };
    }

    const { data: practitionerRoles } = await supabase
        .from('practitioner_roles')
        .select('*, health_centers(*)')
        .eq('user_id', user.id)
        .eq('is_active', true);

    let activeRole = null;

    if (practitionerRoles && practitionerRoles.length > 0) {
        activeRole = activeCuesCookie
            ? practitionerRoles.find(r => r.health_center_id === activeCuesCookie)
            : null;
        if (!activeRole) activeRole = practitionerRoles[0];
    }

    if (activeRole) {
        profile.role = activeRole.role;
        profile.health_centers = activeRole.health_centers;
        profile.active_cues = activeRole.health_center_id;
        profile.health_center_id = activeRole.health_center_id;
        profile.practitioner_roles = practitionerRoles;
    } else if (profile.health_center_id) {
        const { data: hc } = await supabase
            .from('health_centers')
            .select('*')
            .eq('id', profile.health_center_id)
            .single();
        profile.health_centers = hc;
        profile.active_cues = profile.health_center_id;
        profile.practitioner_roles = [];
    }

    // Fallbacks desde cookies si las columnas no existen en BD
    if (profile.preferred_icd_version === undefined && cookies['preferred_icd_version']) {
        profile.preferred_icd_version = cookies['preferred_icd_version'];
    }
    if (profile.theme === undefined && cookies['theme']) {
        profile.theme = cookies['theme'];
    }
    if (profile.notify_email === undefined && cookies['notify_email']) {
        profile.notify_email = cookies['notify_email'] === 'true';
    }
    if (profile.notify_browser === undefined && cookies['notify_browser']) {
        profile.notify_browser = cookies['notify_browser'] === 'true';
    }

    return { profile, error: null };
}
