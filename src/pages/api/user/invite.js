import { createServerClient } from '@supabase/ssr';
import { apiHandler } from '@/lib/utils/apiHandler';
import { logger } from '@/lib/utils/logger';

async function handler(req, res, supabase, user, profile) {
    if (profile.role !== 'admin') {
        return res.status(403).json({ message: 'Forbidden: Requires admin role' });
    }

    const { email, first_name, last_name, cedula, role, health_center_id } = req.body;

    if (!email || !first_name || !last_name || !cedula || !role) {
        return res.status(400).json({ message: 'Faltan campos obligatorios' });
    }

    // Initialize Supabase admin client
    const supabaseAdmin = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.SUPABASE_SERVICE_ROLE_KEY,
        {
            cookies: {
                get(name) {
                    return req.cookies[name];
                },
                set(name, value, options) {
                    res.setHeader('Set-Cookie', `${name}=${value}; Path=/; HttpOnly; SameSite=Lax`);
                },
                remove(name, options) {
                    res.setHeader('Set-Cookie', `${name}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`);
                }
            }
        }
    );

    // Generate random password
    const password = crypto.randomUUID();

    try {
        // 1. Create user in auth.users
        const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
            email,
            password,
            email_confirm: true,
            user_metadata: {
                first_name,
                last_name,
                cedula,
                role
            }
        });

        if (authError) throw authError;

        const newUserId = authData.user.id;

        // 2. Insert into user_profiles
        // First check if profile already exists (trigger might have created it)
        const { data: existingProfile } = await supabaseAdmin
            .from('user_profiles')
            .select('*')
            .eq('id', newUserId)
            .single();

        let profileError;
        let profileData;

        if (existingProfile) {
             const { data, error } = await supabaseAdmin
                 .from('user_profiles')
                 .update({
                     full_name: `${first_name} ${last_name}`,
                     username: `${first_name.toLowerCase()}.${last_name.toLowerCase()}`,
                     cedula,
                     role,
                     health_center_id: health_center_id || null,
                     is_active: true
                 })
                 .eq('id', newUserId)
                 .select()
                 .single();
             profileError = error;
             profileData = data;
        } else {
             const { data, error } = await supabaseAdmin
                 .from('user_profiles')
                 .insert([{
                     id: newUserId,
                     full_name: `${first_name} ${last_name}`,
                     username: `${first_name.toLowerCase()}.${last_name.toLowerCase()}`,
                     cedula,
                     role,
                     health_center_id: health_center_id || null,
                     is_active: true
                 }])
                 .select()
                 .single();
             profileError = error;
             profileData = data;
        }

        if (profileError) {
            // If profile insertion fails, we might want to delete the auth user, or at least log it.
            logger.error('Error creating user profile:', profileError);
            throw new Error(`Usuario creado en auth pero falló el perfil: ${profileError.message}`);
        }

        // Insert into practitioner_roles
        const { error: prError } = await supabaseAdmin
            .from('practitioner_roles')
            .insert([{
                user_id: newUserId,
                role: role,
                health_center_id: health_center_id || null,
                is_active: true
            }]);
            
        if (prError) {
             logger.error('Error creating practitioner role:', prError);
        }

        return res.status(200).json(profileData);
    } catch (error) {
        logger.error('API Error inviting user:', error);
        return res.status(500).json({ message: error.message || 'Error interno del servidor' });
    }
}

export default apiHandler({ POST: handler });
