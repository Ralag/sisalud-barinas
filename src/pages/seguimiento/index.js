import { useState, useEffect } from 'react';
import Head from 'next/head';
import Header from '@/components/Header';
import { withAuth } from '@/lib/utils/withAuth';
import ReferralCard from '@/components/seguimiento/ReferralCard';
import { calculateAge } from '@/lib/utils/helpers';



export default function SeguimientoDashboard({ user, profile }) {
    const [activeTab, setActiveTab] = useState('received'); // received, sent, chronics
    const [referrals, setReferrals] = useState([]);
    const [chronics, setChronics] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [actionError, setActionError] = useState(null);

    useEffect(() => {
        if (profile) {
            fetchData();
        }
    }, [profile, activeTab]);

    const fetchData = async () => {
        setLoading(true);
        setError(null);
        try {
            if (activeTab === 'received' || activeTab === 'sent') {
                const res = await fetch(`/api/seguimiento/referencias?type=${activeTab}`);
                if (!res.ok) throw new Error('Error al cargar referencias');
                const data = await res.json();
                setReferrals(data);
            } else if (activeTab === 'chronics') {
                const res = await fetch('/api/seguimiento/cronicos');
                if (!res.ok) throw new Error('Error al cargar crónicos');
                const data = await res.json();
                setChronics(data);
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateStatus = async (id, newStatus) => {
        try {
            const res = await fetch(`/api/seguimiento/referencias/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus })
            });
            if (!res.ok) throw new Error('Error al actualizar estado');
            
            // Refresh list
            fetchData();
            setActionError(null);
        } catch (err) {
            setActionError(err.message);
        }
    };

    if (!user || !profile) return null;

    return (
        <div className="min-h-screen bg-gray-50">
            <Head>
                <title>Control y Seguimiento | SISALUD</title>
            </Head>

            <Header user={user} profile={profile} />

            <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Control y Seguimiento</h1>
                    <p className="mt-2 text-sm text-gray-500">
                        Gestiona las referencias enviadas y recibidas, y monitorea a los pacientes crónicos del centro {profile.health_centers?.name}.
                    </p>
                </div>

                {actionError && (
                    <div className="mb-6 bg-red-50 border-2 border-red-200 rounded-2xl p-5 flex items-start gap-3 animate-pulse">
                        <span className="text-2xl">⚠️</span>
                        <div>
                            <h4 className="font-extrabold text-red-800">Error en la acción</h4>
                            <p className="text-sm text-red-700">{actionError}</p>
                        </div>
                    </div>
                )}

                {/* Tabs */}
                <div className="border-b border-gray-200 mb-6">
                    <nav className="-mb-px flex space-x-8">
                        <button
                            onClick={() => setActiveTab('received')}
                            className={`${
                                activeTab === 'received'
                                    ? 'border-blue-500 text-blue-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                            } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
                        >
                            Bandeja de Entrada (Recibidas)
                        </button>
                        <button
                            onClick={() => setActiveTab('sent')}
                            className={`${
                                activeTab === 'sent'
                                    ? 'border-blue-500 text-blue-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                            } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
                        >
                            Referencias Enviadas
                        </button>
                        <button
                            onClick={() => setActiveTab('chronics')}
                            className={`${
                                activeTab === 'chronics'
                                    ? 'border-blue-500 text-blue-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                            } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
                        >
                            Pacientes Crónicos
                        </button>
                    </nav>
                </div>

                {/* Content */}
                {loading ? (
                    <div className="flex justify-center items-center py-20">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    </div>
                ) : error ? (
                    <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-lg">
                        {error}
                    </div>
                ) : (
                    <div>
                        {(activeTab === 'received' || activeTab === 'sent') && (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {referrals.length === 0 ? (
                                    <div className="col-span-full py-12 text-center text-gray-500 bg-white rounded-xl border border-dashed border-gray-300">
                                        No hay referencias {activeTab === 'received' ? 'recibidas' : 'enviadas'} en este momento.
                                    </div>
                                ) : (
                                    referrals.map(ref => (
                                        <ReferralCard 
                                            key={ref.id} 
                                            referral={ref} 
                                            isSent={activeTab === 'sent'} 
                                            onUpdateStatus={handleUpdateStatus} 
                                        />
                                    ))
                                )}
                            </div>
                        )}

                        {activeTab === 'chronics' && (
                            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Paciente</th>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cédula</th>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Edad</th>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Condiciones</th>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Último Control</th>
                                            <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {chronics.length === 0 ? (
                                            <tr>
                                                <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                                                    No se encontraron pacientes crónicos asociados a este centro.
                                                </td>
                                            </tr>
                                        ) : (
                                            chronics.map(patient => (
                                                <tr key={patient.id} className="hover:bg-gray-50">
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <div className="font-medium text-gray-900">{patient.first_name} {patient.last_name}</div>
                                                        <div className="text-gray-500 text-sm">{patient.phone || 'Sin teléfono'}</div>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                        {patient.cedula}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                        {calculateAge(patient.birth_date)} años
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="flex flex-wrap gap-1">
                                                            {patient.chronic_conditions?.map((cond, idx) => (
                                                                <span key={idx} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">
                                                                    {cond}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                        <div className="flex flex-col gap-1">
                                                            {patient.last_visit_date ? (
                                                                <>
                                                                    <span>Hace {patient.days_since_last_visit} días</span>
                                                                    {patient.days_since_last_visit > 90 && (
                                                                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">
                                                                            ⚠️ Cita Vencida
                                                                        </span>
                                                                    )}
                                                                </>
                                                            ) : (
                                                                <span className="text-gray-400">Sin visitas previas</span>
                                                            )}
                                                            {patient.is_assigned_here && (
                                                                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800 mt-1">
                                                                    🏥 Centro Regular
                                                                </span>
                                                            )}
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                        <a href={`/pacientes/${patient.cedula}`} className="text-blue-600 hover:text-blue-900">
                                                            Ver Historia
                                                        </a>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                )}
            </main>
        </div>
    );
}

export const getServerSideProps = withAuth(async (context, supabase, user, profile) => {
    return {
        props: { user, profile }
    };
});
