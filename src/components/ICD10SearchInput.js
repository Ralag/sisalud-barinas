import { useState, useRef, useEffect, useCallback } from 'react';
import ICDSearch from './ICDSearch';

// Role colors and labels
const ROLE_CONFIG = {
    principal:    { label: 'Principal',    bg: 'bg-blue-600',   text: 'text-white' },
    secundario:   { label: 'Secundario',   bg: 'bg-indigo-500', text: 'text-white' },
    complicacion: { label: 'Complicación', bg: 'bg-orange-500', text: 'text-white' },
    comorbilidad: { label: 'Comorbilidad', bg: 'bg-purple-500', text: 'text-white' },
};

const TYPE_CONFIG = {
    confirmado:  { label: 'Confirmado',  bg: 'bg-emerald-100', text: 'text-emerald-800', border: 'border-emerald-300' },
    presuntivo:  { label: 'Presuntivo',  bg: 'bg-amber-100',   text: 'text-amber-800',   border: 'border-amber-300' },
    diferencial: { label: 'Diferencial', bg: 'bg-sky-100',     text: 'text-sky-800',     border: 'border-sky-300' },
};

export default function ICD10SearchInput({ diagnoses = [], onChange, version = '10' }) {
    const [addingRole, setAddingRole] = useState('principal');

    // Determine next default role
    useEffect(() => {
        const hasPrincipal = diagnoses.some(d => d.diagnosis_role === 'principal');
        if (hasPrincipal) {
            setAddingRole('secundario');
        } else {
            setAddingRole('principal');
        }
    }, [diagnoses]);

    const handleSelect = useCallback((item) => {
        // Check if already added (this is mostly handled by disabledCodes now, but good as fallback)
        if (diagnoses.some(d => d.icd10_code === item.code)) {
            return;
        }

        const newDiagnosis = {
            icd10_code: item.code,
            description: item.description_es,
            chapter_title: item.chapter_title,
            block_title: item.block_title,
            diagnosis_role: addingRole,
            diagnosis_type: 'confirmado',
            is_chronic: false,
            notes: ''
        };

        onChange([...diagnoses, newDiagnosis]);
    }, [diagnoses, addingRole, onChange]);

    const handleRemove = useCallback((index) => {
        const newDx = [...diagnoses];
        newDx.splice(index, 1);
        onChange(newDx);
    }, [diagnoses, onChange]);

    const handleUpdateDiagnosis = useCallback((index, field, value) => {
        const newDx = [...diagnoses];
        newDx[index] = { ...newDx[index], [field]: value };
        onChange(newDx);
    }, [diagnoses, onChange]);

    return (
        <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 border-2 border-gray-100 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-extrabold text-gray-800 text-lg flex items-center gap-2">
                        Diagnósticos CIE-{version}
                        <span className="text-xs font-bold text-gray-400 bg-gray-100 px-2 py-0.5 rounded-md">{diagnoses.length} agregados</span>
                    </h3>
                </div>

                {/* Role Selector Tabs */}
                <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider mr-2">AGREGAR COMO:</span>
                    {Object.entries(ROLE_CONFIG).map(([k, v]) => (
                        <button
                            key={k}
                            type="button"
                            onClick={() => setAddingRole(k)}
                            className={`px-4 py-1.5 rounded-full text-xs font-extrabold transition-all duration-300 ${
                                addingRole === k
                                    ? `${v.bg} text-white shadow-md transform scale-105`
                                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                            }`}
                        >
                            {v.label}
                        </button>
                    ))}
                </div>

                <ICDSearch 
                    version={version}
                    onSelect={handleSelect}
                    disabledCodes={diagnoses.map(d => d.icd10_code)}
                />
            </div>

            {/* Selected Diagnoses List */}
            {diagnoses.length > 0 && (
                <div className="space-y-3">
                    {diagnoses.map((dx, index) => {
                        const roleConfig = ROLE_CONFIG[dx.diagnosis_role] || ROLE_CONFIG.secundario;
                        const typeConfig = TYPE_CONFIG[dx.diagnosis_type] || TYPE_CONFIG.confirmado;

                        return (
                            <div
                                key={`${dx.icd10_code}-${index}`}
                                className={`relative bg-white rounded-2xl border-2 p-5 transition-all duration-300 hover:shadow-md ${
                                    dx.diagnosis_role === 'principal' ? 'border-blue-200 shadow-sm' : 'border-gray-100'
                                }`}
                            >
                                {/* Remove Button */}
                                <button
                                    type="button"
                                    onClick={() => handleRemove(index)}
                                    className="absolute top-3 right-3 w-7 h-7 rounded-full bg-gray-100 hover:bg-red-100 text-gray-400 hover:text-red-500 flex items-center justify-center transition-colors text-sm font-bold"
                                    title="Eliminar diagnóstico"
                                >
                                    ×
                                </button>

                                <div className="flex items-start gap-4 pr-8">
                                    {/* Code Badge */}
                                    <div className="flex flex-col items-center gap-1">
                                        <span className="inline-flex items-center justify-center px-3 py-1.5 bg-primary text-white text-sm font-mono font-extrabold rounded-xl shadow-sm">
                                            {dx.icd10_code}
                                        </span>
                                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${roleConfig.bg} ${roleConfig.text}`}>
                                            {roleConfig.label}
                                        </span>
                                    </div>

                                    {/* Description & Controls */}
                                    <div className="flex-1 min-w-0">
                                        <p className="font-bold text-gray-800 text-base leading-snug mb-3">{dx.description}</p>
                                        
                                        <div className="flex flex-wrap items-center gap-3">
                                            {/* Role Selector */}
                                            <select
                                                value={dx.diagnosis_role}
                                                onChange={(e) => handleUpdateDiagnosis(index, 'diagnosis_role', e.target.value)}
                                                className="text-xs font-bold bg-gray-50 border border-gray-200 rounded-lg px-2 py-1.5 focus:ring-2 focus:ring-primary/20 outline-none"
                                            >
                                                {Object.entries(ROLE_CONFIG).map(([k, v]) => (
                                                    <option key={k} value={k}>{v.label}</option>
                                                ))}
                                            </select>

                                            {/* Type Selector */}
                                            <select
                                                value={dx.diagnosis_type}
                                                onChange={(e) => handleUpdateDiagnosis(index, 'diagnosis_type', e.target.value)}
                                                className={`text-xs font-bold border rounded-lg px-2 py-1.5 focus:ring-2 focus:ring-primary/20 outline-none ${typeConfig.bg} ${typeConfig.text} ${typeConfig.border}`}
                                            >
                                                {Object.entries(TYPE_CONFIG).map(([k, v]) => (
                                                    <option key={k} value={k}>{v.label}</option>
                                                ))}
                                            </select>

                                            {/* Chronic Toggle */}
                                            <label className="flex items-center gap-1.5 cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={dx.is_chronic}
                                                    onChange={(e) => handleUpdateDiagnosis(index, 'is_chronic', e.target.checked)}
                                                    className="w-4 h-4 text-orange-500 rounded"
                                                />
                                                <span className="text-xs font-bold text-gray-500">Crónico</span>
                                            </label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Empty State */}
            {diagnoses.length === 0 && (
                <div className="text-center py-8 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                    <span className="text-3xl block mb-2">🔍</span>
                    <p className="text-gray-500 font-bold text-sm">Busque y seleccione al menos un diagnóstico CIE-{version}</p>
                    <p className="text-gray-400 text-xs mt-1">Escriba un código o una descripción médica para comenzar</p>
                </div>
            )}
        </div>
    );
}
