import { useState, useEffect } from 'react';
import { createBrowserSupabaseClient } from '@/lib/supabase/client';
import { logger } from '@/lib/utils/logger';

export default function CenterManagement() {
    const [centers, setCenters] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // Modal state
    const [showModal, setShowModal] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formError, setFormError] = useState('');
    const [formData, setFormData] = useState({
        name: '',
        center_type: 'ambulatorio',
        municipality: '',
        state: 'Barinas',
        is_active: true
    });

    const supabase = createBrowserSupabaseClient();

    useEffect(() => {
        fetchCenters();
    }, []);

    const fetchCenters = async () => {
        try {
            const { data, error } = await supabase
                .from('health_centers')
                .select('*')
                .order('name');

            if (error) throw error;
            setCenters(data || []);
        } catch (error) {
            logger.error('Error cargando centros:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormError('');
        setIsSubmitting(true);

        try {
            const { data, error } = await supabase
                .from('health_centers')
                .insert([formData])
                .select()
                .single();

            if (error) throw error;

            setCenters(prev => [...prev, data].sort((a, b) => a.name.localeCompare(b.name)));
            setShowModal(false);
            setFormData({
                name: '',
                center_type: 'ambulatorio',
                municipality: '',
                state: 'Barinas',
                is_active: true
            });
        } catch (error) {
            setFormError(error.message || 'Error al guardar el centro de salud.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="card">
            <div className="card-header flex justify-between items-center">
                <h2>Centros de Salud</h2>
                <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                    + Nuevo Centro
                </button>
            </div>
            <div className="card-body">
                {loading ? (
                    <div className="text-center p-8"><div className="loading"></div></div>
                ) : (
                    <div className="table-responsive">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>Código ID</th>
                                    <th>Nombre</th>
                                    <th>Tipo</th>
                                    <th>Municipio</th>
                                    <th>Estado (Ubicación)</th>
                                    <th>Operatividad</th>
                                </tr>
                            </thead>
                            <tbody>
                                {centers.map(c => (
                                    <tr key={c.id}>
                                        <td><span className="badge badge-secondary">{c.id}</span></td>
                                        <td className="font-bold">{c.name}</td>
                                        <td className="capitalize">{c.center_type}</td>
                                        <td>{c.municipality}</td>
                                        <td>{c.state}</td>
                                        <td>
                                            <span className={`badge ${c.is_active ? 'badge-success' : 'badge-danger'}`}>
                                                {c.is_active ? 'Activo' : 'Inactivo'}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                                {centers.length === 0 && (
                                    <tr>
                                        <td colSpan="6" className="text-center text-secondary py-4">No hay centros registrados.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Modal para Nuevo Centro */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
                    <div className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden">
                        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                            <h3 className="text-lg font-semibold text-gray-800">Nuevo Centro de Salud</h3>
                            <button 
                                onClick={() => setShowModal(false)}
                                className="text-gray-400 hover:text-gray-600 focus:outline-none"
                            >
                                ✕
                            </button>
                        </div>
                        
                        <form onSubmit={handleSubmit} className="p-6">
                            {formError && (
                                <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md text-sm">
                                    {formError}
                                </div>
                            )}

                            <div className="space-y-4">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                                        Nombre del Centro *
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        required
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                        placeholder="Ej. Hospital Dr. Luis Razetti"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="center_type" className="block text-sm font-medium text-gray-700 mb-1">
                                        Tipo de Centro *
                                    </label>
                                    <select
                                        id="center_type"
                                        name="center_type"
                                        required
                                        value={formData.center_type}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                    >
                                        <option value="ambulatorio">Ambulatorio</option>
                                        <option value="hospital">Hospital</option>
                                        <option value="CDI">Centro de Diagnóstico Integral (CDI)</option>
                                        <option value="SRI">Sala de Rehabilitación Integral (SRI)</option>
                                        <option value="clinica_popular">Clínica Popular</option>
                                    </select>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="municipality" className="block text-sm font-medium text-gray-700 mb-1">
                                            Municipio *
                                        </label>
                                        <input
                                            type="text"
                                            id="municipality"
                                            name="municipality"
                                            required
                                            value={formData.municipality}
                                            onChange={handleInputChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                            placeholder="Ej. Barinas"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-1">
                                            Estado *
                                        </label>
                                        <input
                                            type="text"
                                            id="state"
                                            name="state"
                                            required
                                            value={formData.state}
                                            onChange={handleInputChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                        />
                                    </div>
                                </div>

                                <div className="flex items-center mt-4">
                                    <input
                                        type="checkbox"
                                        id="is_active"
                                        name="is_active"
                                        checked={formData.is_active}
                                        onChange={handleInputChange}
                                        className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                                    />
                                    <label htmlFor="is_active" className="ml-2 block text-sm text-gray-700">
                                        Centro Operativo (Activo)
                                    </label>
                                </div>
                            </div>

                            <div className="mt-6 flex justify-end space-x-3">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    disabled={isSubmitting}
                                    className="btn btn-secondary"
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="btn btn-primary"
                                >
                                    {isSubmitting ? 'Guardando...' : 'Guardar Centro'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
