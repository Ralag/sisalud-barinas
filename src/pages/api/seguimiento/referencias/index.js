import { apiHandler } from '@/lib/utils/apiHandler';

export default apiHandler({
    GET: async (req, res, supabase, user, profile) => {
        const { type } = req.query; // 'sent' (enviadas) or 'received' (recibidas)
        
        const healthCenterId = profile.health_center_id;
        
        let query = supabase
            .from('referrals')
            .select(`
                *,
                patient:patients ( id, cedula, first_name, last_name, birth_date, phone, gender ),
                from_center:health_centers!from_center_id ( id, name ),
                to_center:health_centers!to_center_id ( id, name ),
                referring_doctor:user_profiles!referring_user_id ( id, full_name, role )
            `)
            .order('created_at', { ascending: false });
            
        if (type === 'sent') {
            query = query.eq('from_center_id', healthCenterId);
        } else if (type === 'received') {
            query = query.eq('to_center_id', healthCenterId);
        } else {
            query = query.or(`from_center_id.eq.${healthCenterId},to_center_id.eq.${healthCenterId}`);
        }
        
        const { data, error } = await query;
        if (error) throw error;
        
        return res.status(200).json(data);
    },
    
    POST: async (req, res, supabase, user, profile) => {
        const { patient_id, to_center_id, reason, specialty_requested, urgency, notes, medical_record_id } = req.body;
        
        if (!patient_id || !to_center_id || !reason) {
            return res.status(400).json({ error: 'Faltan campos obligatorios para la referencia' });
        }
        
        const referral = {
            patient_id,
            from_center_id: profile.health_center_id,
            to_center_id,
            referring_user_id: user.id,
            medical_record_id: medical_record_id || null,
            reason,
            specialty_requested,
            urgency: urgency || 'rutina',
            status: 'pendiente',
            notes
        };
        
        const { data, error } = await supabase
            .from('referrals')
            .insert([referral])
            .select()
            .single();
            
        if (error) throw error;
        
        return res.status(201).json(data);
    }
});
