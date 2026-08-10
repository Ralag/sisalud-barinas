import { useState } from 'react';
import { useRouter } from 'next/router';
import ICD10SearchInput from './ICD10SearchInput';

export default function ProgressReportForm({ patient, profile }) {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    const [formData, setFormData] = useState({
        // Vitals
        blood_pressure_sys: '',
        blood_pressure_dia: '',
        heart_rate: '',
        
        // Progress Note
        reason: '',
        treatment: '',
        observations: '',
        
        // ICD-10
        diagnosis_type: 'sucesivo'
    });

    const [diagnosis, setDiagnosis] = useState(null);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSelectICD10 = (code) => {
        setDiagnosis(code);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!diagnosis) {
            alert('Debe seleccionar un diagnóstico CIE-10 para el control.');
            return;
        }
        
        setIsSubmitting(true);
        
        try {
            // Adapt the payload to match what /api/consultas expects
            const payload = {
                patient_id: patient.id,
                health_center_id: profile.health_center_id,
                attending_user_id: profile.id,
                record_type: 'control', // This is key! It's a progress report.
                
                // Vitals
                blood_pressure_sys: formData.blood_pressure_sys || null,
                blood_pressure_dia: formData.blood_pressure_dia || null,
                heart_rate: formData.heart_rate || null,
                
                reason: formData.reason,
                treatment: formData.treatment,
                observations: formData.observations,
                
                // The API expects an array of diagnoses
                diagnoses: [
                    {
                        icd10_code: diagnosis.code,
                        description: diagnosis.description,
                        diagnosis_role: 'principal',
                        diagnosis_type: formData.diagnosis_type,
                        is_chronic: true // Usually progress reports are for chronic tracking
                    }
                ],
                // We send a generic string for the old `diagnosis` column just to bypass validation if needed
                diagnosis: `Control por ${diagnosis.description}`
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

            // Success, go back to patient profile
            router.push(`/pacientes/${patient.cedula}`);
            
        } catch (error) {
            alert(`Error: ${error.message}`);
            setIsSubmitting(false);
        }
    };

    const inputClass = "w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all";
    const labelClass = "block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider";

    return (
        <form onSubmit={handleSubmit} className="space-y-8 animate-fade-in pb-20">
            {/* Header info */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl p-6 text-white shadow-lg flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-extrabold flex items-center gap-3">
                        <span className="text-3xl">📝</span> Reporte de Avance
                    </h2>
                    <p className="opacity-90 mt-1">
                        Paciente: {patient.first_name} {patient.last_name} ({patient.cedula})
                    </p>
                </div>
                <div className="bg-white/20 p-3 rounded-xl border border-white/30 backdrop-blur-sm">
                    <p className="text-sm font-bold opacity-90 uppercase tracking-widest text-center">Tipo</p>
                    <p className="font-extrabold text-lg">Control Sucesivo</p>
                </div>
            </div>

            {/* Vitals */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8">
                <div className="flex items-center gap-3 mb-6">
                    <span className="w-10 h-10 bg-red-50 text-red-500 rounded-xl flex items-center justify-center text-xl">❤️</span>
                    <h3 className="text-xl font-extrabold text-gray-800">Signos Vitales Rápidos</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                        <label className={labelClass}>Tensión Sistólica</label>
                        <input type="number" name="blood_pressure_sys" value={formData.blood_pressure_sys} onChange={handleChange} className={inputClass} placeholder="Ej: 120" />
                    </div>
                    <div>
                        <label className={labelClass}>Tensión Diastólica</label>
                        <input type="number" name="blood_pressure_dia" value={formData.blood_pressure_dia} onChange={handleChange} className={inputClass} placeholder="Ej: 80" />
                    </div>
                    <div>
                        <label className={labelClass}>Frec. Cardíaca</label>
                        <input type="number" name="heart_rate" value={formData.heart_rate} onChange={handleChange} className={inputClass} placeholder="Ej: 75 lpm" />
                    </div>
                </div>
            </div>

            {/* Diagnosis CIE-10 */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8">
                <div className="flex items-center gap-3 mb-6">
                    <span className="w-10 h-10 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center text-xl">📘</span>
                    <h3 className="text-xl font-extrabold text-gray-800">Condición a Controlar (CIE-10)</h3>
                </div>
                
                <div className="mb-6">
                    <ICD10SearchInput onSelect={handleSelectICD10} />
                </div>
                
                {diagnosis && (
                    <div className="bg-green-50 border border-green-200 p-4 rounded-xl flex items-start gap-4">
                        <div className="bg-white border border-green-200 text-green-700 font-mono font-bold text-lg p-2 rounded-lg shadow-sm">
                            {diagnosis.code}
                        </div>
                        <div>
                            <h4 className="font-bold text-green-900">{diagnosis.description}</h4>
                            <p className="text-sm text-green-700">{diagnosis.category_desc}</p>
                        </div>
                    </div>
                )}
            </div>

            {/* Clinical Evolution */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8">
                <div className="flex items-center gap-3 mb-6">
                    <span className="w-10 h-10 bg-purple-50 text-purple-500 rounded-xl flex items-center justify-center text-xl">🩺</span>
                    <h3 className="text-xl font-extrabold text-gray-800">Evolución y Tratamiento</h3>
                </div>
                <div className="space-y-6">
                    <div>
                        <label className={labelClass}>Evolución Clínica (Avance) *</label>
                        <textarea name="reason" value={formData.reason} onChange={handleChange} required className={inputClass} rows="4" placeholder="Ej: Paciente acude por crisis hipertensiva posterior a viaje..."></textarea>
                    </div>
                    <div>
                        <label className={labelClass}>Medicamentos / Tratamiento Utilizado *</label>
                        <textarea name="treatment" value={formData.treatment} onChange={handleChange} required className={inputClass} rows="3" placeholder="Ej: Captopril 25mg VO stat, Losartán 50mg OD..."></textarea>
                    </div>
                    <div>
                        <label className={labelClass}>Observaciones Adicionales</label>
                        <textarea name="observations" value={formData.observations} onChange={handleChange} className={inputClass} rows="2" placeholder="Indicaciones, reposo, dietas..."></textarea>
                    </div>
                </div>
            </div>

            {/* Actions */}
            <div className="flex justify-between items-center bg-white rounded-3xl shadow-sm border border-gray-100 p-6 sticky bottom-4 z-10">
                <button type="button" onClick={() => router.back()} className="px-6 py-3 font-bold text-gray-600 hover:bg-gray-100 rounded-xl transition-colors">
                    ← Cancelar
                </button>
                <button
                    type="submit"
                    disabled={isSubmitting || !diagnosis}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold px-8 py-3 rounded-xl shadow-lg transition-all disabled:opacity-50 flex items-center gap-2"
                >
                    {isSubmitting ? 'Guardando...' : 'Guardar Reporte de Avance'}
                </button>
            </div>
        </form>
    );
}
