import { useState } from 'react';
import { useRouter } from 'next/router';
import ICD10SearchInput from './ICD10SearchInput';

export default function ProgressReportForm({ patient, profile }) {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState(null);
    const preferredIcdVersion = profile?.preferred_icd_version || '10';
    
    const [formData, setFormData] = useState({
        // Vitals
        blood_pressure_sys: '',
        blood_pressure_dia: '',
        heart_rate: '',
        temperature: '',
        weight: '',
        
        // Progress Note (SOAP format simplified)
        reason: '', // Motivo de avance / Novedades
        current_illness: '', // Evolución clínica (crisis, viajes, etc)
        physical_exam: '',
        treatment: '', // Ajustes de medicación
        observations: '',
    });

    const [diagnoses, setDiagnoses] = useState([]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (diagnoses.length === 0) {
            setSubmitError(`Debe seleccionar al menos un diagnóstico CIE-${preferredIcdVersion} para el control.`);
            return;
        }
        
        setIsSubmitting(true);
        setSubmitError(null);
        
        try {
            const principalDiagnosis = diagnoses.find(d => d.diagnosis_role === 'principal') || diagnoses[0];
            const secondaryDiagnoses = diagnoses.filter(d => d !== principalDiagnosis);

            const payload = {
                patient_id: patient.id,
                health_center_id: profile.health_center_id,
                attending_user_id: profile.id,
                record_type: 'control',
                
                // Vitals
                blood_pressure_sys: formData.blood_pressure_sys ? parseInt(formData.blood_pressure_sys) : null,
                blood_pressure_dia: formData.blood_pressure_dia ? parseInt(formData.blood_pressure_dia) : null,
                heart_rate: formData.heart_rate ? parseInt(formData.heart_rate) : null,
                temperature: formData.temperature ? parseFloat(formData.temperature) : null,
                weight: formData.weight ? parseFloat(formData.weight) : null,
                
                reason: formData.reason,
                current_illness: formData.current_illness,
                physical_exam: formData.physical_exam,
                treatment: formData.treatment,
                observations: formData.observations,
                
                diagnosis: principalDiagnosis.description,
                diagnosis_code: principalDiagnosis.icd10_code,
                
                diagnoses: diagnoses.map(d => ({
                    icd10_code: d.icd10_code,
                    description: d.description,
                    diagnosis_role: d.diagnosis_role,
                    diagnosis_type: d.diagnosis_type,
                    is_chronic: d.is_chronic
                }))
            };

            const res = await fetch('/api/consultas', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!res.ok) {
                const error = await res.json();
                throw new Error(error.error || 'Error al guardar el reporte');
            }

            router.push(`/pacientes/${patient.cedula}`);
            
        } catch (error) {
            setSubmitError(`Error: ${error.message}`);
            setIsSubmitting(false);
        }
    };

    const inputClass = "w-full p-4 bg-gray-50/50 border-2 border-gray-100 rounded-2xl text-gray-800 font-medium focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-300";
    const labelClass = "block text-xs font-extrabold text-gray-500 mb-2 uppercase tracking-widest";

    return (
        <form onSubmit={handleSubmit} className="space-y-8 pb-20">
            {submitError && (
                <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-5 flex items-start gap-3 animate-pulse">
                    <span className="text-2xl">⚠️</span>
                    <div>
                        <h4 className="font-extrabold text-red-800">Error al guardar</h4>
                        <p className="text-sm text-red-700">{submitError}</p>
                    </div>
                </div>
            )}
            
            {/* Header info */}
            <div className="relative rounded-3xl overflow-hidden shadow-xl mb-8 border border-white/40">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-indigo-800 z-0"></div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20 z-0"></div>
                
                <div className="relative z-10 p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                        <h2 className="text-3xl font-black text-white tracking-tight mb-2 drop-shadow-md flex items-center gap-3">
                            <span className="text-4xl">📈</span> Avance Clínico
                        </h2>
                        <p className="text-blue-100 font-medium">
                            Paciente: {patient.first_name} {patient.last_name} ({patient.cedula})
                        </p>
                    </div>
                    <div className="bg-white/20 p-4 rounded-2xl border border-white/30 backdrop-blur-md text-center">
                        <p className="text-[10px] text-blue-100 font-extrabold uppercase tracking-widest mb-1">Tipo de Registro</p>
                        <p className="font-black text-white text-lg">Control / Seguimiento</p>
                    </div>
                </div>
            </div>

            {/* Vitals */}
            <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-full blur-3xl -mr-10 -mt-10"></div>
                <div className="flex items-center gap-4 mb-8 relative z-10">
                    <span className="w-12 h-12 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center text-2xl shadow-sm transform -rotate-6">❤️</span>
                    <div>
                        <h3 className="text-2xl font-black text-gray-800">Signos Vitales</h3>
                        <p className="text-sm text-gray-500 font-medium">Parámetros actuales del paciente</p>
                    </div>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-5 gap-6 relative z-10">
                    <div>
                        <label className={labelClass}>Sistólica</label>
                        <div className="relative">
                            <input type="number" name="blood_pressure_sys" value={formData.blood_pressure_sys} onChange={handleChange} className={inputClass} placeholder="120" />
                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-bold">mmHg</span>
                        </div>
                    </div>
                    <div>
                        <label className={labelClass}>Diastólica</label>
                        <div className="relative">
                            <input type="number" name="blood_pressure_dia" value={formData.blood_pressure_dia} onChange={handleChange} className={inputClass} placeholder="80" />
                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-bold">mmHg</span>
                        </div>
                    </div>
                    <div>
                        <label className={labelClass}>Frec. Cardíaca</label>
                        <div className="relative">
                            <input type="number" name="heart_rate" value={formData.heart_rate} onChange={handleChange} className={inputClass} placeholder="75" />
                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-bold">lpm</span>
                        </div>
                    </div>
                    <div>
                        <label className={labelClass}>Peso</label>
                        <div className="relative">
                            <input type="number" step="0.1" name="weight" value={formData.weight} onChange={handleChange} className={inputClass} placeholder="70.5" />
                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-bold">kg</span>
                        </div>
                    </div>
                    <div>
                        <label className={labelClass}>Temperatura</label>
                        <div className="relative">
                            <input type="number" step="0.1" name="temperature" value={formData.temperature} onChange={handleChange} className={inputClass} placeholder="37.0" />
                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-bold">°C</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Diagnosis CIE */}
            <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 p-8">
                <div className="flex items-center gap-4 mb-8">
                    <span className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center text-2xl shadow-sm transform -rotate-6">📘</span>
                    <div>
                        <h3 className="text-2xl font-black text-gray-800">Condiciones a Controlar</h3>
                        <p className="text-sm text-gray-500 font-medium">Patologías en seguimiento (CIE-{preferredIcdVersion})</p>
                    </div>
                </div>
                
                <ICD10SearchInput 
                    diagnoses={diagnoses} 
                    onChange={setDiagnoses} 
                    version={preferredIcdVersion} 
                />
            </div>

            {/* Clinical Evolution */}
            <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-50 rounded-full blur-3xl -mr-10 -mt-10"></div>
                <div className="flex items-center gap-4 mb-8 relative z-10">
                    <span className="w-12 h-12 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center text-2xl shadow-sm transform rotate-6">🩺</span>
                    <div>
                        <h3 className="text-2xl font-black text-gray-800">Evolución y Novedades</h3>
                        <p className="text-sm text-gray-500 font-medium">Control detallado del progreso del paciente</p>
                    </div>
                </div>
                
                <div className="space-y-6 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className={labelClass}>Motivo del Control / Novedades *</label>
                            <textarea name="reason" value={formData.reason} onChange={handleChange} required className={inputClass} rows="4" placeholder="Ej: Control mensual. Refiere haber viajado recientemente..."></textarea>
                        </div>
                        <div>
                            <label className={labelClass}>Evolución Clínica (Crisis, Síntomas) *</label>
                            <textarea name="current_illness" value={formData.current_illness} onChange={handleChange} required className={inputClass} rows="4" placeholder="Ej: Refiere episodios de dolor precordial leve durante esfuerzo físico..."></textarea>
                        </div>
                    </div>
                    
                    <div>
                        <label className={labelClass}>Ajustes de Medicación / Tratamiento *</label>
                        <div className="relative">
                            <textarea name="treatment" value={formData.treatment} onChange={handleChange} required className={`${inputClass} pl-12`} rows="3" placeholder="Ej: Se aumenta dosis de Losartán a 100mg OD. Se mantiene Atorvastatina."></textarea>
                            <span className="absolute left-4 top-4 text-gray-400 text-xl">💊</span>
                        </div>
                    </div>
                    
                    <div>
                        <label className={labelClass}>Examen Físico Relevante</label>
                        <textarea name="physical_exam" value={formData.physical_exam} onChange={handleChange} className={inputClass} rows="2" placeholder="Solo hallazgos anormales o de interés para el control..."></textarea>
                    </div>
                    
                    <div>
                        <label className={labelClass}>Observaciones Adicionales / Plan</label>
                        <textarea name="observations" value={formData.observations} onChange={handleChange} className={inputClass} rows="2" placeholder="Indicaciones, reposo, próximas citas, laboratorios sugeridos..."></textarea>
                    </div>
                </div>
            </div>

            {/* Actions */}
            <div className="flex justify-between items-center bg-white/80 backdrop-blur-xl rounded-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.05)] border border-gray-100 p-6 sticky bottom-4 z-50">
                <button type="button" onClick={() => router.back()} className="px-6 py-3 font-extrabold text-gray-500 hover:text-gray-800 hover:bg-gray-100 rounded-2xl transition-all">
                    Cancelar
                </button>
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-primary hover:bg-primary-light text-white font-black px-8 py-4 rounded-2xl shadow-[0_8px_20px_rgba(26,82,118,0.3)] hover:shadow-[0_12px_25px_rgba(26,82,118,0.4)] transition-all transform hover:-translate-y-1 disabled:opacity-50 flex items-center gap-3"
                >
                    {isSubmitting ? 'Guardando Registro...' : '✅ Registrar Avance Clínico'}
                </button>
            </div>
        </form>
    );
}
