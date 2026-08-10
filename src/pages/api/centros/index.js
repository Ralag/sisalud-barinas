import { apiHandler } from '@/lib/utils/apiHandler';

export default apiHandler({
    GET: async (req, res, supabase) => {
        const { data, error } = await supabase
            .from('health_centers')
            .select('id, name, center_type, municipality')
            .eq('is_active', true)
            .order('name', { ascending: true });
            
        if (error) throw error;
        
        return res.status(200).json(data);
    }
});
