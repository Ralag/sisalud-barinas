import { apiHandler } from '@/lib/utils/apiHandler';

export default apiHandler({
    GET: async (req, res, supabase, user, profile) => {
        const healthCenterId = profile.health_center_id;
        
        // Para simplificar, buscamos los pacientes que tengan condiciones crónicas registradas
        // (chronic_conditions no está vacío) y que hayan sido atendidos al menos una vez en este centro.
        
        // Primero, obtenemos todos los pacientes que han sido atendidos en este centro
        const { data: records, error: recordsError } = await supabase
            .from('medical_records')
            .select('patient_id')
            .eq('health_center_id', healthCenterId);
            
        if (recordsError) throw recordsError;
        
        if (!records || records.length === 0) {
            return res.status(200).json([]);
        }
        
        // Ahora también podemos traer a los pacientes que tienen a este centro como su "centro regular"
        const { data: assignedPatients, error: assignedError } = await supabase
            .from('patients')
            .select('id')
            .eq('assigned_center_id', healthCenterId);
            
        let assignedIds = [];
        if (!assignedError && assignedPatients) {
            assignedIds = assignedPatients.map(p => p.id);
        }

        // Extraer patient_ids únicos
        const uniquePatientIds = [...new Set([...records.map(r => r.patient_id), ...assignedIds])];
        
        // Luego, buscamos la información de esos pacientes que tengan condiciones crónicas
        const { data: patients, error: patientsError } = await supabase
            .from('patients')
            .select(`
                id, 
                cedula, 
                first_name, 
                last_name, 
                phone, 
                chronic_conditions, 
                birth_date, 
                gender,
                assigned_center_id,
                medical_records(created_at)
            `)
            .in('id', uniquePatientIds);
            
        if (patientsError) throw patientsError;
        
        // Filtrar pacientes que tengan condiciones crónicas (array con al menos 1 elemento)
        const chronicPatients = patients
            .filter(p => p.chronic_conditions && p.chronic_conditions.length > 0)
            .map(p => {
                // Find the latest medical record
                const latestRecord = p.medical_records && p.medical_records.length > 0 
                    ? p.medical_records.reduce((latest, current) => {
                        return new Date(current.created_at) > new Date(latest.created_at) ? current : latest;
                    })
                    : null;
                
                // Calculate days since last visit
                let daysSinceLastVisit = null;
                if (latestRecord) {
                    const diffTime = Math.abs(new Date() - new Date(latestRecord.created_at));
                    daysSinceLastVisit = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
                }

                return {
                    id: p.id,
                    cedula: p.cedula,
                    first_name: p.first_name,
                    last_name: p.last_name,
                    phone: p.phone,
                    birth_date: p.birth_date,
                    gender: p.gender,
                    chronic_conditions: p.chronic_conditions,
                    is_assigned_here: p.assigned_center_id === healthCenterId,
                    last_visit_date: latestRecord ? latestRecord.created_at : null,
                    days_since_last_visit: daysSinceLastVisit
                };
            });
            
        // Sort by days since last visit descending (most overdue first)
        chronicPatients.sort((a, b) => {
            if (a.days_since_last_visit === null) return -1;
            if (b.days_since_last_visit === null) return 1;
            return b.days_since_last_visit - a.days_since_last_visit;
        });

        return res.status(200).json(chronicPatients);
    }
});
