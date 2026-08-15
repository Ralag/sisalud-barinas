import { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '@/components/Layout';
import PatientProfile from '@/components/PatientProfile';
import AlertMessage from '@/components/AlertMessage';
import { withAuth } from '@/lib/utils/withAuth';
import * as patientService from '@/lib/services/patientService';
import * as medicalRecordService from '@/lib/services/medicalRecordService';
import { ROLES } from '@/lib/utils/constants';
import { logger } from '@/lib/utils/logger';

export default function VerPaciente({ user, profile, patient, records, error }) {
    const router = useRouter();
    const [showMigrateModal, setShowMigrateModal] = useState(false);
    const [newCedula, setNewCedula] = useState('');
    const [isMigrating, setIsMigrating] = useState(false);
    const [migrateError, setMigrateError] = useState('');

    const handleMigrate = async () => {
        if (!newCedula) return;
        setIsMigrating(true);
        setMigrateError('');
        try {
            const res = await fetch('/api/pacientes/migrar-id', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ currentCedula: patient.cedula, newCedula })
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message || 'Error al migrar cédula');
            router.push(`/pacientes/${newCedula}`);
        } catch (err) {
            setMigrateError(err.message);
            setIsMigrating(false);
        }
    };
    if (error) {
        return (
            <Layout user={user} profile={profile} title="Error - SISALUD">
                <AlertMessage type="error" message={error} />
            </Layout>
        );
    }

    if (!patient) {
        return (
            <Layout user={user} profile={profile} title="No Encontrado - SISALUD">
                <AlertMessage type="warning" message="Paciente no encontrado." />
            </Layout>
        );
    }

    return (
        <Layout user={user} profile={profile} title={`Perfil de ${patient.first_name} - SISALUD`}>
            <div className="mb-4 flex gap-2">
                {profile.role === ROLES.MEDICO && (
                    <Link href={`/consultas/nueva?cedula=${patient.cedula}`} className="btn btn-primary">
                        Nueva Consulta
                    </Link>
                )}
                <Link href={`/pacientes/${patient.cedula}/editar`} className="btn btn-secondary">
                    Editar Datos
                </Link>
                {patient.is_minor && (profile.role === ROLES.ADMIN || profile.role === ROLES.MEDICO) && (
                    <button className="btn btn-warning" onClick={() => setShowMigrateModal(true)}>
                        Migrar Cédula
                    </button>
                )}
            </div>

            {showMigrateModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-md">
                        <h3 className="text-xl font-bold mb-4">Migrar Cédula del Paciente</h3>
                        <p className="text-sm text-gray-600 mb-4">Ingrese la nueva cédula para el paciente {patient.first_name} {patient.last_name}. Esta acción actualizará todos sus registros médicos.</p>
                        {migrateError && <div className="mb-4 text-red-600 text-sm font-bold">{migrateError}</div>}
                        <input
                            type="text"
                            className="input-field mb-4 w-full"
                            placeholder="Nueva Cédula (Ej: V-12345678)"
                            value={newCedula}
                            onChange={(e) => setNewCedula(e.target.value)}
                        />
                        <div className="flex justify-end gap-2">
                            <button className="btn bg-gray-200 text-gray-800" onClick={() => setShowMigrateModal(false)} disabled={isMigrating}>Cancelar</button>
                            <button className="btn btn-primary" onClick={handleMigrate} disabled={isMigrating || !newCedula}>
                                {isMigrating ? 'Migrando...' : 'Confirmar'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <PatientProfile patient={patient} records={records} profile={profile} />
        </Layout>
    );
}

export const getServerSideProps = withAuth(async (context, supabase, user, profile) => {
    const { cedula } = context.params;

    try {
        const patient = await patientService.searchByCedula(supabase, cedula);
        
        if (!patient) {
            return { props: { user, profile, patient: null, records: [] } };
        }

        const records = await medicalRecordService.getByPatient(supabase, patient.id);

        // --- TRAZABILIDAD Y AUDITORÍA FORENSE ---
        // Registrar el acceso en la bitácora inmutable
        try {
            await supabase.from('auditoria_accesos_medicos').insert([{
                doctor_id: user.id,
                cues_id: profile.active_cues || 'DESCONOCIDO',
                patient_id: patient.id,
                ip_address: context.req.headers['x-forwarded-for'] || context.req.connection.remoteAddress || 'unknown',
                action: 'VIEW_PROFILE',
                confidentiality_level_accessed: 'N', // Por defecto asume normal a menos que ejecute break-glass
                reason: 'Consulta rutinaria de historia clínica'
            }]);
        } catch (auditErr) {
            logger.error("Error crítico de auditoría:", auditErr);
            // El sistema debe continuar incluso si falla el log temporalmente, o 
            // dependiendo de reglas estrictas, podría bloquear el acceso. Asumimos continuar por resiliencia.
        }

        return {
            props: {
                user,
                profile,
                patient,
                records
            }
        };
    } catch (err) {
        return {
            props: {
                user,
                profile,
                patient: null,
                records: [],
                error: err.message
            }
        };
    }
});
