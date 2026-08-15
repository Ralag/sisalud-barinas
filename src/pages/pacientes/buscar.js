import Head from 'next/head';
import Link from 'next/link';
import Layout from '@/components/Layout';
import SearchBar from '@/components/SearchBar';
import PatientCard from '@/components/PatientCard';
import { withAuth } from '@/lib/utils/withAuth';
import * as cedulaService from '@/lib/services/cedulaService';
import * as patientService from '@/lib/services/patientService';

export default function BuscarPaciente({ user, profile, query, results, error }) {
    return (
        <Layout user={user} profile={profile} title="Buscar Paciente - SISALUD">
            <div className="max-w-4xl mx-auto py-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-extrabold text-gray-900 mb-6 text-center">Búsqueda de Pacientes</h1>
                    <SearchBar 
                        initialValue={query}
                        action="/pacientes/buscar" 
                        placeholder="Buscar por nombre, apellido o cédula..." 
                    />
                </div>

                {error && (
                    <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-xl shadow-sm mb-6">
                        <div className="flex">
                            <div className="flex-shrink-0">
                                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <div className="ml-3">
                                <p className="text-sm text-red-700">{error}</p>
                            </div>
                        </div>
                    </div>
                )}

                {query && results && results.length === 0 && !error && (
                    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-12 text-center transform transition-all hover:scale-[1.01] duration-300">
                        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                            <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">No se encontraron pacientes</h3>
                        <p className="text-gray-500 mb-8 max-w-md mx-auto">No hay registros que coincidan con "<span className="font-semibold text-gray-700">{query}</span>". Verifica la información o registra un nuevo paciente.</p>
                        <Link href={`/pacientes/registrar?cedula=${/^[VE0-9]+$/i.test(query) ? query.replace(/[^0-9VE]/ig, '') : ''}`} 
                            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-xl shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors">
                            Registrar Nuevo Paciente
                        </Link>
                    </div>
                )}

                {results && results.length > 0 && (
                    <div className="space-y-4">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-gray-800">
                                Resultados de Búsqueda
                            </h2>
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                                {results.length} encontrado{results.length !== 1 ? 's' : ''}
                            </span>
                        </div>
                        <div className="grid gap-4">
                            {results.map(patient => (
                                <PatientCard key={patient.id} patient={patient} />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
}

export const getServerSideProps = withAuth(async (context, supabase, user, profile) => {
    const { q, cedula, cedula_prefix, cedula_number } = context.query;
    
    // Support legacy form inputs as well as the new single query parameter
    let query = q;
    if (!query && (cedula || (cedula_prefix && cedula_number))) {
        query = cedula || `${cedula_prefix}${cedula_number}`;
    }
    
    if (!query || !query.trim()) {
        return { props: { user, profile, query: '', results: null } };
    }

    try {
        const cleanQuery = query.trim();
        const isCedulaFormat = /^[VE]?-?\d+$/i.test(cleanQuery);
        let results = [];
        
        if (isCedulaFormat) {
            let sanitizedCedula = cedulaService.sanitize(cleanQuery);
            if (!sanitizedCedula && /^\d+$/.test(cleanQuery)) {
                sanitizedCedula = cedulaService.sanitize('V' + cleanQuery);
            }
            if (sanitizedCedula) {
                try {
                    const exactMatch = await patientService.searchByCedula(supabase, sanitizedCedula);
                    if (exactMatch) {
                        return {
                            redirect: {
                                destination: `/pacientes/${exactMatch.cedula}`,
                                permanent: false,
                            }
                        };
                    }
                } catch (e) {
                    console.warn('[buscar] Error en búsqueda exacta por cédula:', e.message);
                }
            }
        }
        
        // Fallback to name search if it wasn't a cedula or if exact match failed
        const nameResults = await patientService.searchByName(supabase, cleanQuery);
        if (nameResults && nameResults.length > 0) {
            results = nameResults;
        }

        return {
            props: {
                user,
                profile,
                query: cleanQuery,
                results
            }
        };
    } catch (err) {
        return {
            props: {
                user,
                profile,
                query: query,
                results: null,
                error: err.message
            }
        };
    }
});
