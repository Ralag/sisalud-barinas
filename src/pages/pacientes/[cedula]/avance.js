import Head from 'next/head';
import { useRouter } from 'next/router';
import { withAuth } from '@/lib/utils/withAuth';
import Layout from '@/components/Layout';
import ProgressReportForm from '@/components/ProgressReportForm';

export default function NuevoAvance({ user, profile, patient }) {
    const router = useRouter();

    if (router.isFallback) {
        return <div>Cargando...</div>;
    }

    if (!patient) {
        return (
            <Layout user={user} profile={profile} title="Paciente no encontrado - SISALUD">
                <div className="main-content">
                    <h1>Paciente no encontrado</h1>
                </div>
            </Layout>
        );
    }

    return (
        <Layout user={user} profile={profile} title={`Reporte de Avance - ${patient.first_name} ${patient.last_name}`}>
            <div className="max-w-5xl mx-auto px-4 py-8">
                <ProgressReportForm patient={patient} profile={profile} />
            </div>
        </Layout>
    );
}

export const getServerSideProps = withAuth(async (context, supabase, user, profile) => {
    const { cedula } = context.params;

    const { data: patient, error } = await supabase
        .from('patients')
        .select('*')
        .eq('cedula', cedula)
        .single();

    if (error || !patient) {
        return {
            notFound: true
        };
    }

    return {
        props: {
            user,
            profile,
            patient
        }
    };
});
