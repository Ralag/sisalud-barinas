import { useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import ICD10SearchInput from './ICD10SearchInput';

const SEVERITY_CONFIG = {
    leve:     { label: 'Leve',     color: 'bg-emerald-100 text-emerald-800 border-emerald-300', icon: '🟢' },
    moderado: { label: 'Moderado', color: 'bg-amber-100 text-amber-800 border-amber-300',     icon: '🟡' },
    severo:   { label: 'Severo',   color: 'bg-orange-100 text-orange-800 border-orange-300',   icon: '🟠' },
    critico:  { label: 'Crítico',  color: 'bg-red-100 text-red-800 border-red-300',           icon: '🔴' },
};

const inputClass = "w-full bg-white border border-gray-200 text-gray-800 text-sm rounded-xl focus:ring-4 focus:ring-primary/20 focus:border-primary block p-3.5 transition-all duration-300 outline-none hover:border-gray-300 shadow-sm";
const labelClass = "block mb-2 text-xs font-bold text-gray-500 uppercase tracking-wider";

export default function MedicalRecordForm({ patient, profile, centers = [] }) {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState(null);

    const [formData, setFormData] = useState({
        record_type: 'consulta',
        // Vitals
        blood_pressure_sys: '',
        blood_pressure_dia: '',
        heart_rate: '',
        temperature: '',
        respiratory_rate: '',
        weight: '',
        height: '',
        oxygen_sat: '',
        // Clinical
        reason: '',
        current_illness: '',
        physical_exam: '',
        // Legacy diagnosis field (auto-filled from primary ICD10 selection)
        diagnosis: '',
        diagnosis_code: '',
        // Advanced diagnosis
        diagnosis_severity: 'leve',
        diagnosis_type: 'confirmado',
        // Referral
        referral_required: false,
        to_center_id: '',
        referral_specialty: '',
        referral_urgency: 'rutina',
        // Treatment
        treatment: '',
        observations: '',
    });

    const [diagnoses, setDiagnoses] = useState([]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleDiagnosesChange = (newDiagnoses) => {
        setDiagnoses(newDiagnoses);
        // Auto-fill legacy diagnosis field with primary diagnosis
        const primary = newDiagnoses.find(d => d.diagnosis_role === 'principal');
        if (primary) {
            setFormData(prev => ({
                ...prev,
                diagnosis: primary.description,
                diagnosis_code: primary.icd10_code,
            }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!formData.reason.trim()) {
            setSubmitError('El motivo de consulta es obligatorio.');
            return;
        }
        if (diagnoses.length === 0) {
            setSubmitError('Debe agregar al menos un diagnóstico CIE-10.');
            return;
        }

        setIsSubmitting(true);
        setSubmitError(null);

        const payload = {
            patient_id: patient.id,
            health_center_id: profile.health_center_id,
            attending_user_id: profile.id,
            record_type: formData.record_type,
            // Vitals (parse numbers)
            blood_pressure_sys: parseInt(formData.blood_pressure_sys) || null,
            blood_pressure_dia: parseInt(formData.blood_pressure_dia) || null,
            heart_rate: parseInt(formData.heart_rate) || null,
            temperature: parseFloat(formData.temperature) || null,
            respiratory_rate: parseInt(formData.respiratory_rate) || null,
            weight: parseFloat(formData.weight) || null,
            height: parseFloat(formData.height) || null,
            oxygen_sat: parseInt(formData.oxygen_sat) || null,
            // Clinical
            reason: formData.reason,
            current_illness: formData.current_illness || null,
            physical_exam: formData.physical_exam || null,
            // Legacy diagnosis (auto-filled)
            diagnosis: formData.diagnosis,
            diagnosis_code: formData.diagnosis_code || null,
            // Advanced
            diagnosis_type: formData.diagnosis_type,
            diagnosis_severity: formData.diagnosis_severity,
            referral_required: formData.referral_required,
            to_center_id: formData.referral_required ? formData.to_center_id : null,
            referral_specialty: formData.referral_required ? formData.referral_specialty : null,
            referral_urgency: formData.referral_required ? formData.referral_urgency : null,
            // Treatment
            treatment: formData.treatment || null,
            observations: formData.observations || null,
            // Multi-diagnosis array
            diagnoses: diagnoses,
        };

        try {
            const res = await fetch('/api/consultas', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error || 'Error al guardar la consulta');
            }

            const result = await res.json();
            router.push(`/consultas/${result.id}`);
        } catch (err) {
            setSubmitError(err.message);
            setIsSubmitting(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    // BMI calculation
    const bmi = (formData.weight && formData.height) 
        ? (parseFloat(formData.weight) / Math.pow(parseFloat(formData.height) / 100, 2)).toFixed(1)
        : null;

    return (
        <form onSubmit={handleSubmit} className="space-y-8">

            {submitError && (
                <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-5 flex items-start gap-3 animate-pulse">
                    <span className="text-2xl">⚠️</span>
                    <div>
                        <h4 className="font-extrabold text-red-800">Error al guardar</h4>
                        <p className="text-sm text-red-700">{submitError}</p>
                    </div>
                </div>
            )}

            {/* === SECCIÓN 1: TIPO DE ATENCIÓN === */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8">
                <div className="flex items-center gap-3 mb-6">
                    <span className="w-10 h-10 bg-blue-50 text-primary rounded-xl flex items-center justify-center text-xl">📋</span>
                    <h3 className="text-xl font-extrabold text-gray-800">Tipo de Atención</h3>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                        { value: 'consulta',   label: 'Consulta General', icon: '🩺' },
                        { value: 'emergencia', label: 'Emergencia',       icon: '🚑' },
                        { value: 'control',    label: 'Control',          icon: '📊' },
                        { value: 'referencia', label: 'Referencia',       icon: '📤' },
                    ].map(type => (
                        <button
                            key={type.value}
                            type="button"
                            onClick={() => setFormData(prev => ({ ...prev, record_type: type.value }))}
                            className={`p-4 rounded-2xl border-2 text-center transition-all duration-300 ${
                                formData.record_type === type.value
                                    ? 'border-primary bg-blue-50/70 shadow-md scale-[1.02]'
                                    : 'border-gray-200 bg-white hover:border-gray-300'
                            }`}
                        >
                            <span className="text-2xl block mb-1">{type.icon}</span>
                            <span className={`text-sm font-bold ${formData.record_type === type.value ? 'text-primary' : 'text-gray-600'}`}>
                                {type.label}
                            </span>
                        </button>
                    ))}
                </div>
            </div>

            {/* === SECCIÓN 2: SIGNOS VITALES === */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <span className="w-10 h-10 bg-red-50 text-red-500 rounded-xl flex items-center justify-center text-xl">❤️</span>
                        <h3 className="text-xl font-extrabold text-gray-800">Signos Vitales</h3>
                    </div>
                    {bmi && (
                        <div className="bg-gray-50 px-4 py-2 rounded-xl border border-gray-200">
                            <span className="text-xs font-bold text-gray-400 uppercase">IMC</span>
                            <span className={`ml-2 text-lg font-extrabold ${
                                bmi < 18.5 ? 'text-blue-600' : bmi < 25 ? 'text-emerald-600' : bmi < 30 ? 'text-amber-600' : 'text-red-600'
                            }`}>{bmi}</span>
                        </div>
                    )}
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                        { name: 'blood_pressure_sys', label: 'PA Sistólica',  unit: 'mmHg', min: 0, max: 300, step: 1 },
                        { name: 'blood_pressure_dia', label: 'PA Diastólica', unit: 'mmHg', min: 0, max: 200, step: 1 },
                        { name: 'heart_rate',         label: 'Frec. Cardíaca', unit: 'lpm',  min: 0, max: 300, step: 1 },
                        { name: 'respiratory_rate',   label: 'Frec. Resp.',    unit: 'rpm',  min: 0, max: 60,  step: 1 },
                        { name: 'temperature',        label: 'Temperatura',    unit: '°C',   min: 30, max: 45, step: 0.1 },
                        { name: 'oxygen_sat',         label: 'Sat. O₂',        unit: '%',    min: 0, max: 100, step: 1 },
                        { name: 'weight',             label: 'Peso',           unit: 'kg',   min: 0, max: 500, step: 0.1 },
                        { name: 'height',             label: 'Talla',          unit: 'cm',   min: 0, max: 300, step: 1 },
                    ].map(v => (
                        <div key={v.name}>
                            <label className={labelClass}>{v.label}</label>
                            <div className="relative">
                                <input
                                    type="number"
                                    name={v.name}
                                    value={formData[v.name]}
                                    onChange={handleChange}
                                    min={v.min}
                                    max={v.max}
                                    step={v.step}
                                    className={`${inputClass} pr-14`}
                                    placeholder="--"
                                />
                                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400 bg-gray-50 px-2 py-0.5 rounded-md">
                                    {v.unit}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* === SECCIÓN 3: EVALUACIÓN CLÍNICA === */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8">
                <div className="flex items-center gap-3 mb-6">
                    <span className="w-10 h-10 bg-indigo-50 text-indigo-500 rounded-xl flex items-center justify-center text-xl">📝</span>
                    <h3 className="text-xl font-extrabold text-gray-800">Evaluación Clínica</h3>
                </div>
                <div className="space-y-6">
                    <div>
                        <label className={labelClass}>Motivo de Consulta <span className="text-red-500">*</span></label>
                        <textarea name="reason" value={formData.reason} onChange={handleChange} className={inputClass} rows="3" required placeholder="¿Por qué acude el paciente?"></textarea>
                    </div>
                    <div>
                        <label className={labelClass}>Enfermedad Actual</label>
                        <textarea name="current_illness" value={formData.current_illness} onChange={handleChange} className={inputClass} rows="4" placeholder="Cronología, evolución, síntomas asociados..."></textarea>
                    </div>
                    <div>
                        <label className={labelClass}>Examen Físico</label>
                        <textarea name="physical_exam" value={formData.physical_exam} onChange={handleChange} className={inputClass} rows="4" placeholder="Hallazgos del examen por aparatos y sistemas..."></textarea>
                    </div>
                </div>
            </div>

            {/* === SECCIÓN 4: DIAGNÓSTICO CIE-10 === */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8">
                <div className="flex items-center gap-3 mb-6">
                    <span className="w-10 h-10 bg-emerald-50 text-emerald-500 rounded-xl flex items-center justify-center text-xl">🧬</span>
                    <h3 className="text-xl font-extrabold text-gray-800">Diagnóstico Codificado (CIE-10)</h3>
                </div>

                <ICD10SearchInput
                    diagnoses={diagnoses}
                    onChange={handleDiagnosesChange}
                />

                {/* Severity & Type */}
                {diagnoses.length > 0 && (
                    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-50 p-6 rounded-2xl border border-gray-100">
                        <div>
                            <label className={labelClass}>Severidad General del Cuadro</label>
                            <div className="grid grid-cols-4 gap-2">
                                {Object.entries(SEVERITY_CONFIG).map(([key, config]) => (
                                    <button
                                        key={key}
                                        type="button"
                                        onClick={() => setFormData(prev => ({ ...prev, diagnosis_severity: key }))}
                                        className={`p-3 rounded-xl border-2 text-center transition-all text-sm font-bold ${
                                            formData.diagnosis_severity === key 
                                                ? `${config.color} border-current shadow-md scale-105`
                                                : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'
                                        }`}
                                    >
                                        <span className="block text-lg mb-0.5">{config.icon}</span>
                                        {config.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className={labelClass}>Tipo de Diagnóstico General</label>
                            <select name="diagnosis_type" value={formData.diagnosis_type} onChange={handleChange} className={inputClass}>
                                <option value="confirmado">✅ Confirmado</option>
                                <option value="presuntivo">⚠️ Presuntivo</option>
                                <option value="diferencial">🔄 Diferencial</option>
                                <option value="sindromico">🔬 Sindrómico</option>
                            </select>
                        </div>
                    </div>
                )}
            </div>

            {/* === SECCIÓN 5: REFERENCIA === */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <span className="w-10 h-10 bg-orange-50 text-orange-500 rounded-xl flex items-center justify-center text-xl">📤</span>
                        <h3 className="text-xl font-extrabold text-gray-800">Referencia Médica</h3>
                    </div>
                    <label className="flex items-center gap-3 cursor-pointer bg-gray-50 px-4 py-2 rounded-xl border border-gray-200">
                        <input type="checkbox" name="referral_required" checked={formData.referral_required} onChange={handleChange} className="w-5 h-5 text-orange-500 rounded" />
                        <span className="font-bold text-sm">Requiere Referencia</span>
                    </label>
                </div>

                {formData.referral_required && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-orange-50/50 p-6 rounded-2xl border border-orange-100 animate-fade-in mt-6">
                        <div className="md:col-span-2">
                            <label className={labelClass}>Centro de Salud Destino *</label>
                            <select name="to_center_id" value={formData.to_center_id} onChange={handleChange} className={inputClass} required={formData.referral_required}>
                                <option value="">Seleccione un centro...</option>
                                {centers.map(c => (
                                    <option key={c.id} value={c.id}>{c.name} ({c.center_type} - {c.municipality})</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className={labelClass}>Especialidad de Destino *</label>
                            <input type="text" name="referral_specialty" value={formData.referral_specialty} onChange={handleChange} className={inputClass} placeholder="Ej: Cardiología, Endocrinología..." required={formData.referral_required} />
                        </div>
                        <div>
                            <label className={labelClass}>Urgencia de la Referencia</label>
                            <select name="referral_urgency" value={formData.referral_urgency} onChange={handleChange} className={inputClass}>
                                <option value="rutina">🟢 Rutina (Programable)</option>
                                <option value="prioritaria">🟡 Prioritaria (Dentro de 72h)</option>
                                <option value="emergencia">🔴 Emergencia (Inmediata)</option>
                            </select>
                        </div>
                    </div>
                )}
            </div>

            {/* === SECCIÓN 6: TRATAMIENTO === */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8">
                <div className="flex items-center gap-3 mb-6">
                    <span className="w-10 h-10 bg-teal-50 text-teal-500 rounded-xl flex items-center justify-center text-xl">💊</span>
                    <h3 className="text-xl font-extrabold text-gray-800">Plan Terapéutico</h3>
                </div>
                <div className="space-y-6">
                    <div>
                        <label className={labelClass}>Tratamiento Indicado</label>
                        <textarea name="treatment" value={formData.treatment} onChange={handleChange} className={inputClass} rows="4" placeholder="Medicamentos, dosis, frecuencia, duración..."></textarea>
                    </div>
                    <div>
                        <label className={labelClass}>Observaciones y Recomendaciones</label>
                        <textarea name="observations" value={formData.observations} onChange={handleChange} className={inputClass} rows="3" placeholder="Indicaciones adicionales, citas de seguimiento..."></textarea>
                    </div>
                </div>
            </div>

            {/* === ADVERTENCIA DE INMUTABILIDAD === */}
            <div className="bg-amber-50 border-l-4 border-amber-500 p-5 rounded-r-2xl flex items-start gap-3">
                <span className="text-2xl">🔒</span>
                <div>
                    <h4 className="font-extrabold text-amber-800">Registro Inmutable</h4>
                    <p className="text-sm text-amber-700">Una vez guardada, esta consulta <strong>NO podrá ser modificada ni eliminada</strong>. Verifique todos los datos antes de confirmar.</p>
                </div>
            </div>

            {/* === BOTONES DE ACCIÓN === */}
            <div className="flex justify-between items-center bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
                <Link href={`/pacientes/${patient.cedula}`} className="btn btn-secondary flex items-center gap-2">
                    ← Cancelar
                </Link>
                <button
                    type="submit"
                    disabled={isSubmitting || diagnoses.length === 0}
                    className="btn btn-success btn-lg shadow-[0_4px_20px_rgba(39,174,96,0.3)] flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isSubmitting ? (
                        <>Guardando... <span className="animate-spin text-xl">⏳</span></>
                    ) : (
                        <>Firmar y Guardar Consulta <span className="text-xl">✅</span></>
                    )}
                </button>
            </div>
        </form>
    );
}
