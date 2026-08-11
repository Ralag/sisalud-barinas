import { useState, useEffect } from 'react';
import Link from 'next/link';
import { createBrowserSupabaseClient } from '@/lib/supabase/client';

const supabase = createBrowserSupabaseClient();

function formatDate(dateString) {
    const d = new Date(dateString);
    return d.toLocaleString('es-VE', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

const TYPE_LABELS = {
    'consulta': 'Consulta General',
    'emergencia': 'Emergencia',
    'control': 'Control',
    'referencia': 'Referencia'
};

const TYPE_ICONS = {
    'consulta': '🩺',
    'emergencia': '🚑',
    'control': '📊',
    'referencia': '📤'
};

const SEVERITY_BADGES = {
    leve:     { label: 'Leve',     classes: 'bg-emerald-100 text-emerald-800 border border-emerald-200', icon: '🟢' },
    moderado: { label: 'Moderado', classes: 'bg-amber-100 text-amber-800 border border-amber-200',     icon: '🟡' },
    severo:   { label: 'Severo',   classes: 'bg-orange-100 text-orange-800 border border-orange-200',   icon: '🟠' },
    critico:  { label: 'Crítico',  classes: 'bg-red-100 text-red-800 border border-red-200',           icon: '🔴' },
};

const DX_ROLE_BADGES = {
    principal:    { label: 'Principal',    classes: 'bg-blue-600 text-white' },
    secundario:   { label: 'Secundario',   classes: 'bg-indigo-500 text-white' },
    complicacion: { label: 'Complicación', classes: 'bg-orange-500 text-white' },
    comorbilidad: { label: 'Comorbilidad', classes: 'bg-purple-500 text-white' },
};

const DX_TYPE_BADGES = {
    confirmado:  { label: 'Confirmado',  classes: 'bg-emerald-100 text-emerald-800' },
    presuntivo:  { label: 'Presuntivo',  classes: 'bg-amber-100 text-amber-800' },
    diferencial: { label: 'Diferencial', classes: 'bg-sky-100 text-sky-800' },
};

// Vitals display with color coding
function VitalBadge({ label, value, unit, ranges }) {
    if (!value && value !== 0) return null;
    
    let colorClass = 'bg-gray-50 text-gray-800 border-gray-200';
    if (ranges) {
        const v = parseFloat(value);
        if (ranges.critical && v >= ranges.critical[0] && v <= ranges.critical[1]) {
            colorClass = 'bg-red-50 text-red-800 border-red-200';
        } else if (ranges.warning && v >= ranges.warning[0] && v <= ranges.warning[1]) {
            colorClass = 'bg-amber-50 text-amber-800 border-amber-200';
        } else if (ranges.normal && v >= ranges.normal[0] && v <= ranges.normal[1]) {
            colorClass = 'bg-emerald-50 text-emerald-800 border-emerald-200';
        }
    }

    return (
        <div className={`p-4 rounded-2xl border ${colorClass}`}>
            <p className="text-[10px] font-extrabold uppercase tracking-widest opacity-70 mb-1">{label}</p>
            <p className="text-2xl font-extrabold">{value} <span className="text-sm font-medium opacity-60">{unit}</span></p>
        </div>
    );
}

export default function MedicalRecordView({ record }) {
    const [codedDiagnoses, setCodedDiagnoses] = useState([]);

    useEffect(() => {
        if (!record?.id) return;
        
        const fetchDiagnoses = async () => {
            try {
                const { data, error } = await supabase
                    .from('consultation_diagnoses')
                    .select('*')
                    .eq('medical_record_id', record.id)
                    .order('diagnosis_role', { ascending: true });
                
                if (!error && data) {
                    setCodedDiagnoses(data);
                }
            } catch (e) {
                // Table might not exist yet — graceful fallback
                console.warn('[MedicalRecordView] Diagnósticos codificados no disponibles:', e.message);
            }
        };

        fetchDiagnoses();
    }, [record?.id]);

    if (!record) return null;

    const severity = SEVERITY_BADGES[record.diagnosis_severity] || SEVERITY_BADGES.leve;
    const patientCedula = record.patients?.cedula;

    return (
        <div className="max-w-5xl mx-auto space-y-6">
            {/* Header */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="flex items-center gap-4">
                    <span className="w-14 h-14 bg-blue-50 text-primary rounded-2xl flex items-center justify-center text-3xl">
                        {TYPE_ICONS[record.record_type] || '🩺'}
                    </span>
                    <div>
                        <h2 className="text-2xl font-extrabold text-gray-800">{TYPE_LABELS[record.record_type] || 'Consulta'}</h2>
                        <p className="text-gray-500 font-medium text-sm">{formatDate(record.created_at)}</p>
                    </div>
                </div>
                <div className="flex items-center gap-3 flex-wrap">
                    <span className={`px-4 py-2 rounded-xl text-sm font-extrabold ${severity.classes}`}>
                        {severity.icon} {severity.label}
                    </span>
                    <span className="px-4 py-2 bg-amber-100 text-amber-800 rounded-xl text-sm font-extrabold border border-amber-200">
                        🔒 Inmutable
                    </span>
                </div>
            </div>

            {/* Vitals */}
            {(record.blood_pressure_sys || record.heart_rate || record.temperature) && (
                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8">
                    <h3 className="text-lg font-extrabold text-gray-800 mb-4 flex items-center gap-2">
                        <span className="text-xl">❤️</span> Signos Vitales
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        <VitalBadge label="PA Sistólica" value={record.blood_pressure_sys} unit="mmHg" ranges={{normal:[90,120],warning:[121,140],critical:[141,300]}} />
                        <VitalBadge label="PA Diastólica" value={record.blood_pressure_dia} unit="mmHg" ranges={{normal:[60,80],warning:[81,90],critical:[91,200]}} />
                        <VitalBadge label="Frec. Cardíaca" value={record.heart_rate} unit="lpm" ranges={{normal:[60,100],warning:[101,120],critical:[121,300]}} />
                        <VitalBadge label="Frec. Resp." value={record.respiratory_rate} unit="rpm" ranges={{normal:[12,20],warning:[21,30],critical:[31,60]}} />
                        <VitalBadge label="Temperatura" value={record.temperature} unit="°C" ranges={{normal:[36.5,37.5],warning:[37.6,38.5],critical:[38.6,45]}} />
                        <VitalBadge label="Sat. O₂" value={record.oxygen_sat} unit="%" ranges={{normal:[95,100],warning:[90,94],critical:[0,89]}} />
                        <VitalBadge label="Peso" value={record.weight} unit="kg" />
                        <VitalBadge label="Talla" value={record.height} unit="cm" />
                    </div>
                </div>
            )}

            {/* Clinical Assessment */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8 space-y-6">
                <h3 className="text-lg font-extrabold text-gray-800 flex items-center gap-2">
                    <span className="text-xl">📝</span> Evaluación Clínica
                </h3>
                
                <div>
                    <p className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest mb-2">Motivo de Consulta</p>
                    <p className="text-gray-800 font-medium bg-gray-50 p-4 rounded-xl border border-gray-100">{record.reason}</p>
                </div>

                {record.current_illness && (
                    <div>
                        <p className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest mb-2">Enfermedad Actual</p>
                        <p className="text-gray-800 font-medium bg-gray-50 p-4 rounded-xl border border-gray-100 whitespace-pre-wrap">{record.current_illness}</p>
                    </div>
                )}

                {record.physical_exam && (
                    <div>
                        <p className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest mb-2">Examen Físico</p>
                        <p className="text-gray-800 font-medium bg-gray-50 p-4 rounded-xl border border-gray-100 whitespace-pre-wrap">{record.physical_exam}</p>
                    </div>
                )}
            </div>

            {/* Diagnoses CIE-10 */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8">
                <h3 className="text-lg font-extrabold text-gray-800 mb-6 flex items-center gap-2">
                    <span className="text-xl">🧬</span> Diagnósticos Codificados (CIE-10)
                </h3>

                {codedDiagnoses.length > 0 ? (
                    <div className="space-y-3">
                        {codedDiagnoses.map((dx, i) => {
                            const roleConfig = DX_ROLE_BADGES[dx.diagnosis_role] || DX_ROLE_BADGES.secundario;
                            const typeConfig = DX_TYPE_BADGES[dx.diagnosis_type] || DX_TYPE_BADGES.confirmado;
                            
                            return (
                                <div key={dx.id || i} className={`flex items-start gap-4 p-5 rounded-2xl border-2 transition-all ${
                                    dx.diagnosis_role === 'principal' ? 'border-blue-200 bg-blue-50/30' : 'border-gray-100 bg-white'
                                }`}>
                                    <div className="flex flex-col items-center gap-1.5 min-w-[80px]">
                                        <span className="inline-flex items-center justify-center px-3 py-1.5 bg-primary text-white text-sm font-mono font-extrabold rounded-xl shadow-sm">
                                            {dx.icd10_code}
                                        </span>
                                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${roleConfig.classes}`}>
                                            {roleConfig.label}
                                        </span>
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-bold text-gray-800 text-base">{dx.description}</p>
                                        <div className="flex items-center gap-2 mt-2 flex-wrap">
                                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${typeConfig.classes}`}>
                                                {typeConfig.label}
                                            </span>
                                            {dx.is_chronic && (
                                                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-orange-100 text-orange-800">
                                                    Crónico
                                                </span>
                                            )}
                                        </div>
                                        {dx.notes && <p className="text-xs text-gray-500 mt-2 italic">{dx.notes}</p>}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    /* Legacy fallback: show the old diagnosis/diagnosis_code fields */
                    <div className="p-5 rounded-2xl border-2 border-blue-200 bg-blue-50/30">
                        <div className="flex items-start gap-4">
                            {record.diagnosis_code && (
                                <span className="inline-flex items-center justify-center px-3 py-1.5 bg-primary text-white text-sm font-mono font-extrabold rounded-xl shadow-sm min-w-[80px]">
                                    {record.diagnosis_code}
                                </span>
                            )}
                            <div className="flex-1">
                                <p className="font-bold text-gray-800 text-base">{record.diagnosis}</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Referral */}
            {record.referral_required && (
                <div className="bg-orange-50 rounded-3xl shadow-sm border border-orange-200 p-6 md:p-8">
                    <h3 className="text-lg font-extrabold text-orange-800 mb-4 flex items-center gap-2">
                        <span className="text-xl">📤</span> Referencia Médica Indicada
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-white p-4 rounded-xl border border-orange-100">
                            <p className="text-[10px] font-extrabold text-orange-400 uppercase tracking-widest mb-1">Especialidad</p>
                            <p className="font-bold text-gray-800 text-lg">{record.referral_specialty || 'No especificada'}</p>
                        </div>
                        <div className="bg-white p-4 rounded-xl border border-orange-100">
                            <p className="text-[10px] font-extrabold text-orange-400 uppercase tracking-widest mb-1">Urgencia</p>
                            <p className="font-bold text-gray-800 text-lg capitalize">{record.referral_urgency || 'Electiva'}</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Treatment */}
            {(record.treatment || record.observations) && (
                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8 space-y-6">
                    <h3 className="text-lg font-extrabold text-gray-800 flex items-center gap-2">
                        <span className="text-xl">💊</span> Plan Terapéutico
                    </h3>
                    {record.treatment && (
                        <div>
                            <p className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest mb-2">Tratamiento Indicado</p>
                            <p className="text-gray-800 font-medium bg-gray-50 p-4 rounded-xl border border-gray-100 whitespace-pre-wrap">{record.treatment}</p>
                        </div>
                    )}
                    {record.observations && (
                        <div>
                            <p className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest mb-2">Observaciones</p>
                            <p className="text-gray-800 font-medium bg-gray-50 p-4 rounded-xl border border-gray-100 whitespace-pre-wrap">{record.observations}</p>
                        </div>
                    )}
                </div>
            )}

            {/* Meta & Back Button */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex flex-wrap gap-6 text-sm text-gray-500">
                    <div>
                        <span className="font-extrabold text-gray-800">Atendido por: </span>
                        {record.user_profiles?.full_name || record.user_profiles?.first_name}
                    </div>
                    <div>
                        <span className="font-extrabold text-gray-800">Centro: </span>
                        {record.health_centers?.name || 'N/A'}
                    </div>
                </div>
                {patientCedula && (
                    <Link href={`/pacientes/${patientCedula}`} className="btn btn-secondary flex items-center gap-2">
                        ← Volver al Paciente
                    </Link>
                )}
            </div>
        </div>
    );
}
