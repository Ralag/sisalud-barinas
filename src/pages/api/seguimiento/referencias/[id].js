import { apiHandler } from '@/lib/utils/apiHandler';

export default apiHandler({
    PUT: async (req, res, supabase, user, profile) => {
        const { id } = req.query;
        const { status, notes } = req.body;
        
        if (!status) {
            return res.status(400).json({ error: 'Estado es requerido' });
        }
        
        const updateData = { status };
        
        // Si el estado implica que alguien lo está procesando (aceptada, completada)
        if (status === 'aceptada' || status === 'completada' || status === 'rechazada') {
            updateData.receiving_user_id = user.id;
        }
        
        if (notes !== undefined) {
            updateData.notes = notes;
        }
        
        const { data, error } = await supabase
            .from('referrals')
            .update(updateData)
            .eq('id', id)
            .select()
            .single();
            
        if (error) throw error;
        
        return res.status(200).json(data);
    }
});
