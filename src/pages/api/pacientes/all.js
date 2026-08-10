import { apiHandler } from '@/lib/utils/apiHandler';
import { ROLES } from '@/lib/utils/constants';

export default apiHandler({
    GET: async (req, res, supabase, user, profile) => {
        if (profile.role !== ROLES.ADMIN) {
            return res.status(403).json({ error: 'Acceso denegado' });
        }

        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;
        const q = req.query.q || '';
        
        const offset = (page - 1) * limit;

        let query = supabase
            .from('patients')
            .select('*', { count: 'exact' });

        if (q.trim()) {
            query = query.or(`first_name.ilike.%${q}%,last_name.ilike.%${q}%,cedula.ilike.%${q}%`);
        }

        query = query
            .order('created_at', { ascending: false })
            .range(offset, offset + limit - 1);

        const { data: patients, count, error } = await query;

        if (error) {
            throw error;
        }

        res.status(200).json({
            patients,
            total: count,
            page,
            totalPages: Math.ceil(count / limit)
        });
    }
});
