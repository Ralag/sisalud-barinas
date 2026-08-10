import Link from 'next/link';
import Layout from '@/components/Layout';
import MedicalRecordView from '@/components/MedicalRecordView';
import AlertMessage from '@/components/AlertMessage';
import { withAuth } from '@/lib/utils/withAuth';
import * as medicalRecordService from '@/lib/services/medicalRecordService';

export default function VerConsulta({ user, profile, record, error }) {
    if (error) {
        return (
            <Layout user={user} profile={profile} title="Error - SISALUD">
                <AlertMessage type="error" message={error} />
            </Layout>
        );
    }

    if (!record) {
        return (
            <Layout user={user} profile={profile} title="No Encontrado - SISALUD">
                <AlertMessage type="warning" message="Consulta no encontrada." />
            </Layout>
        );
    }

    return (
        <Layout user={user} profile={profile} title={`Consulta de ${record.patients?.first_name} - SISALUD`}>
            <div className="max-w-5xl mx-auto mb-16">
                <div className="mb-6">
                    <Link href={`/pacientes/${record.patients?.cedula}`} className="btn btn-secondary inline-flex items-center gap-2">
                        ← Volver al Perfil del Paciente
                    </Link>
                </div>

                <MedicalRecordView record={record} />
            </div>
        </Layout>
    );
}

export const getServerSideProps = withAuth(async (context, supabase, user, profile) => {
    const { id } = context.params;

    try {
        const { data: record, error } = await supabase
            .from('medical_records')
            .select(`
                *,
                patients (*),
                user_profiles (id, full_name, first_name, last_name),
                health_centers (id, name)
            `)
            .eq('id', id)
            .single();

        if (error) throw error;
        
        return {
            props: {
                user,
                profile,
                record
            }
        };
    } catch (err) {
        return {
            props: {
                user,
                profile,
                record: null,
                error: err.message || 'Consulta no encontrada'
            }
        };
    }
});
