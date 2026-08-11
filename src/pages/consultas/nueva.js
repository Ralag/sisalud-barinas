import Layout from '@/components/Layout';
import MedicalRecordForm from '@/components/MedicalRecordForm';
import AlertMessage from '@/components/AlertMessage';
import { withAuth } from '@/lib/utils/withAuth';
import * as patientService from '@/lib/services/patientService';
import { ROLES } from '@/lib/utils/constants';

export default function NuevaConsulta({ user, profile, patient, centers, error }) {
    if (error) {
        return (
            <Layout user={user} profile={profile} title="Error - SISALUD">
                <AlertMessage type="error" message={error} />
            </Layout>
        );
    }

    if (!patient) {
        return (
            <Layout user={user} profile={profile} title="Paciente no encontrado - SISALUD">
                <AlertMessage type="warning" message="Debe especificar un paciente válido." />
            </Layout>
        );
    }

    return (
        <Layout user={user} profile={profile} title="Nueva Consulta - SISALUD">
            <div className="max-w-5xl mx-auto mb-16">
                {/* Cabecera del Paciente */}
                <div className="bg-gradient-to-r from-primary to-primary-light rounded-3xl p-6 mb-8 text-white shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-2xl bg-white/90 flex items-center justify-center text-2xl font-extrabold text-primary">
                                {patient.first_name.charAt(0)}{patient.last_name.charAt(0)}
                            </div>
                            <div>
                                <h1 className="text-2xl font-extrabold tracking-tight">Nueva Consulta Médica</h1>
                                <p className="text-blue-100 font-medium">{patient.first_name} {patient.last_name} — {patient.cedula}</p>
                            </div>
                        </div>
                        {patient.allergies && patient.allergies.length > 0 && (
                            <div className="bg-red-500/90 backdrop-blur-md border border-red-400/50 rounded-2xl px-4 py-3 flex items-center gap-2 shadow-lg">
                                <span className="text-xl">⚠️</span>
                                <div>
                                    <p className="text-[10px] uppercase font-extrabold tracking-wider text-red-100">Alergias</p>
                                    <p className="font-bold text-sm">{patient.allergies.join(', ')}</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <MedicalRecordForm patient={patient} profile={profile} centers={centers} />
            </div>
        </Layout>
    );
}

export const getServerSideProps = withAuth(async (context, supabase, user, profile) => {
    if (profile.role !== ROLES.MEDICO) {
        return {
            redirect: {
                destination: '/',
                permanent: false
            }
        };
    }

    const { cedula } = context.query;

    if (!cedula) {
        return { props: { user, profile, patient: null, error: 'Cédula no proporcionada.' } };
    }

    try {
        const patient = await patientService.searchByCedula(supabase, cedula);
        
        const { data: centers } = await supabase
            .from('health_centers')
            .select('id, name, center_type, municipality')
            .eq('is_active', true)
            .order('name');

        return {
            props: {
                user,
                profile,
                patient,
                centers: centers || []
            }
        };
    } catch (err) {
        return {
            props: {
                user,
                profile,
                patient: null,
                centers: [],
                error: err.message
            }
        };
    }
});
