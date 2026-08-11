import { useState, useEffect } from 'react';
import { createBrowserSupabaseClient } from '@/lib/supabase/client';
import { logger } from '@/lib/utils/logger';

export default function UserManagement({ profile }) {
    const [users, setUsers] = useState([]);
    const [centers, setCenters] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // Modal state
    const [showModal, setShowModal] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formError, setFormError] = useState('');
    const [formData, setFormData] = useState({
        email: '',
        first_name: '',
        last_name: '',
        cedula: '',
        role: 'medico_tratante',
        health_center_id: ''
    });

    const supabase = createBrowserSupabaseClient();

    useEffect(() => {
        fetchUsers();
        fetchCenters();
    }, []);

    const fetchCenters = async () => {
        try {
            const { data, error } = await supabase
                .from('health_centers')
                .select('id, name')
                .eq('is_active', true)
                .order('name');
            
            if (error) throw error;
            setCenters(data || []);
        } catch (error) {
            logger.error('Error cargando centros:', error);
        }
    };

    const fetchUsers = async () => {
        try {
            const { data, error } = await supabase
                .from('user_profiles')
                .select('*, health_centers(name)')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setUsers(data || []);
        } catch (error) {
            logger.error('Error cargando usuarios:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormError('');
        setIsSubmitting(true);

        try {
            const payload = {
                ...formData,
                health_center_id: formData.health_center_id || null
            };

            const response = await fetch('/api/user/invite', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || 'Error al crear el usuario.');
            }

            setShowModal(false);
            setFormData({
                email: '',
                first_name: '',
                last_name: '',
                cedula: '',
                role: 'medico_tratante',
                health_center_id: ''
            });
            fetchUsers(); // Refresh list
        } catch (error) {
            setFormError(error.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="card">
            <div className="card-header flex justify-between items-center">
                <h2>Personal Médico y Administrativo</h2>
                <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                    + Nuevo Usuario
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
                                    <th>Cédula</th>
                                    <th>Nombre</th>
                                    <th>Usuario</th>
                                    <th>Rol</th>
                                    <th>Centro Asignado</th>
                                    <th>Estado</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map(u => (
                                    <tr key={u.id}>
                                        <td>{u.cedula}</td>
                                        <td>{u.full_name}</td>
                                        <td>{u.username}</td>
                                        <td><span className="badge badge-primary">{u.role}</span></td>
                                        <td>{u.health_centers?.name || 'N/A'}</td>
                                        <td>
                                            <span className={`badge ${u.is_active ? 'badge-success' : 'badge-danger'}`}>
                                                {u.is_active ? 'Activo' : 'Inactivo'}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                                {users.length === 0 && (
                                    <tr>
                                        <td colSpan="6" className="text-center text-secondary py-4">No hay usuarios registrados.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Modal para Nuevo Usuario */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
                    <div className="bg-white rounded-lg shadow-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
                        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center shrink-0">
                            <h3 className="text-lg font-semibold text-gray-800">Nuevo Usuario</h3>
                            <button 
                                onClick={() => setShowModal(false)}
                                className="text-gray-400 hover:text-gray-600 focus:outline-none"
                            >
                                ✕
                            </button>
                        </div>
                        
                        <div className="p-6 overflow-y-auto">
                            <form id="newUserForm" onSubmit={handleSubmit} className="space-y-4">
                                {formError && (
                                    <div className="p-3 bg-red-100 text-red-700 rounded-md text-sm">
                                        {formError}
                                    </div>
                                )}

                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                        Correo Electrónico *
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                        placeholder="correo@ejemplo.com"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="first_name" className="block text-sm font-medium text-gray-700 mb-1">
                                            Nombres *
                                        </label>
                                        <input
                                            type="text"
                                            id="first_name"
                                            name="first_name"
                                            required
                                            value={formData.first_name}
                                            onChange={handleInputChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="last_name" className="block text-sm font-medium text-gray-700 mb-1">
                                            Apellidos *
                                        </label>
                                        <input
                                            type="text"
                                            id="last_name"
                                            name="last_name"
                                            required
                                            value={formData.last_name}
                                            onChange={handleInputChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="cedula" className="block text-sm font-medium text-gray-700 mb-1">
                                        Cédula *
                                    </label>
                                    <input
                                        type="text"
                                        id="cedula"
                                        name="cedula"
                                        required
                                        value={formData.cedula}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                        placeholder="V-12345678"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">
                                        Rol del Usuario *
                                    </label>
                                    <select
                                        id="role"
                                        name="role"
                                        required
                                        value={formData.role}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                    >
                                        <option value="admin">Administrador</option>
                                        <option value="medico_tratante">Médico Tratante</option>
                                        <option value="enfermero">Enfermero</option>
                                        <option value="recepcion">Recepción / Administrativo</option>
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="health_center_id" className="block text-sm font-medium text-gray-700 mb-1">
                                        Centro de Salud Asignado
                                    </label>
                                    <select
                                        id="health_center_id"
                                        name="health_center_id"
                                        value={formData.health_center_id}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                    >
                                        <option value="">Ninguno / Por defecto</option>
                                        {centers.map(center => (
                                            <option key={center.id} value={center.id}>
                                                {center.name}
                                            </option>
                                        ))}
                                    </select>
                                    <p className="text-xs text-gray-500 mt-1">
                                        Opcional para administradores, requerido para personal médico.
                                    </p>
                                </div>
                            </form>
                        </div>
                        
                        <div className="px-6 py-4 border-t border-gray-200 shrink-0 flex justify-end space-x-3 bg-gray-50">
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
                                form="newUserForm"
                                disabled={isSubmitting}
                                className="btn btn-primary"
                            >
                                {isSubmitting ? 'Creando...' : 'Crear Usuario'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
