import { apiHandler } from '@/lib/utils/apiHandler';
import * as medicalRecordService from '@/lib/services/medicalRecordService';
import { ROLES } from '@/lib/utils/constants';
import { logger } from '@/lib/utils/logger';

export const config = {
    api: { bodyParser: true }
};

export default apiHandler({
    POST: async (req, res, supabase, user, profile) => {
        const allowedRoles = ['medico_tratante', 'especialista', 'medico_jefe', 'admin'];
        if (!allowedRoles.includes(profile.role)) {
            return res.status(403).json({ error: 'Solo los médicos pueden crear consultas' });
        }

        const body = req.body;

        // Extract the diagnoses array before inserting the medical record
        const diagnoses = body.diagnoses || [];
        delete body.diagnoses;

        // Map form field names to DB column names (handle legacy mismatch)
        if (body.reason_for_visit && !body.reason) {
            body.reason = body.reason_for_visit;
            delete body.reason_for_visit;
        }
        if (body.icd10_code && !body.diagnosis_code) {
            body.diagnosis_code = body.icd10_code;
            delete body.icd10_code;
        }

        // Build the medical_record payload (only columns that exist in the table)
        const recordData = {
            patient_id: body.patient_id,
            health_center_id: body.health_center_id || profile.health_center_id,
            attending_user_id: body.attending_user_id || profile.id,
            record_type: body.record_type || 'consulta',
            // Vitals
            blood_pressure_sys: body.blood_pressure_sys || null,
            blood_pressure_dia: body.blood_pressure_dia || null,
            heart_rate: body.heart_rate || null,
            temperature: body.temperature || null,
            respiratory_rate: body.respiratory_rate || null,
            weight: body.weight || null,
            height: body.height || null,
            oxygen_sat: body.oxygen_sat || null,
            // Clinical
            reason: body.reason,
            current_illness: body.current_illness || null,
            physical_exam: body.physical_exam || null,
            // Diagnosis
            diagnosis: body.diagnosis,
            diagnosis_code: body.diagnosis_code || null,
            diagnosis_type: body.diagnosis_type || 'confirmado',
            diagnosis_severity: body.diagnosis_severity || 'leve',
            // Referral
            referral_required: body.referral_required || false,
            referral_specialty: body.referral_specialty || null,
            referral_urgency: body.referral_urgency || null,
            // Treatment
            treatment: body.treatment || null,
            observations: body.observations || null,
        };

        // Validate required fields
        if (!recordData.patient_id) {
            return res.status(400).json({ error: 'patient_id es obligatorio' });
        }
        if (!recordData.reason) {
            return res.status(400).json({ error: 'El motivo de consulta es obligatorio' });
        }
        if (!recordData.diagnosis) {
            return res.status(400).json({ error: 'El diagnóstico es obligatorio' });
        }

        // Step 1: Insert the medical record
        const { data: newRecord, error: recordError } = await supabase
            .from('medical_records')
            .insert([recordData])
            .select()
            .single();

        if (recordError) {
            logger.error('Error creating medical record:', recordError);
            throw new Error(recordError.message || 'Error al crear el registro médico');
        }

        // Step 2: Insert consultation_diagnoses if any
        if (diagnoses.length > 0) {
            const diagnosisRows = diagnoses.map(dx => ({
                medical_record_id: newRecord.id,
                icd10_code: dx.icd10_code,
                description: dx.description,
                diagnosis_role: dx.diagnosis_role || 'principal',
                diagnosis_type: dx.diagnosis_type || 'confirmado',
                is_chronic: dx.is_chronic || false,
                notes: dx.notes || null,
            }));

            const { error: dxError } = await supabase
                .from('consultation_diagnoses')
                .insert(diagnosisRows);

            if (dxError) {
                logger.error('Error inserting consultation diagnoses:', dxError);
                // Don't fail the whole request — the record was already created
                // Just log the error
            }
        }

        // Step 3: Insert Referral if requested
        if (recordData.referral_required && body.to_center_id) {
            if (!recordData.referral_specialty) {
                return res.status(400).json({ error: 'La especialidad de destino es obligatoria al referir' });
            }
            
            const referralData = {
                patient_id: recordData.patient_id,
                from_center_id: profile.health_center_id,
                to_center_id: body.to_center_id,
                referring_user_id: user.id,
                medical_record_id: newRecord.id,
                reason: recordData.reason,
                specialty_requested: recordData.referral_specialty,
                urgency: recordData.referral_urgency || 'rutina',
                status: 'pendiente',
                notes: 'Referencia generada automáticamente desde consulta médica.'
            };

            const { error: refError } = await supabase
                .from('referrals')
                .insert([referralData]);

            if (refError) {
                logger.error('Error inserting referral:', refError);
            }
        }

        // Content-Type based response
        const isForm = req.headers['content-type']?.includes('application/x-www-form-urlencoded');
        if (isForm) {
            return res.redirect(303, `/consultas/${newRecord.id}`);
        }

        return res.status(201).json(newRecord);
    }
});
