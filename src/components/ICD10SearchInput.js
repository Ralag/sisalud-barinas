import { useState, useRef, useEffect, useCallback } from 'react';

// Debounce hook
function useDebounce(value, delay) {
    const [debouncedValue, setDebouncedValue] = useState(value);
    useEffect(() => {
        const handler = setTimeout(() => setDebouncedValue(value), delay);
        return () => clearTimeout(handler);
    }, [value, delay]);
    return debouncedValue;
}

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

export default function ICD10SearchInput({ diagnoses = [], onChange }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [results, setResults] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [highlightedIndex, setHighlightedIndex] = useState(-1);
    const [addingRole, setAddingRole] = useState('principal');

    const inputRef = useRef(null);
    const dropdownRef = useRef(null);
    const debouncedQuery = useDebounce(searchQuery, 300);

    // Determine next default role
    useEffect(() => {
        const hasPrincipal = diagnoses.some(d => d.diagnosis_role === 'principal');
        if (hasPrincipal) {
            setAddingRole('secundario');
        } else {
            setAddingRole('principal');
        }
    }, [diagnoses]);

    // Fetch results on debounced query change
    useEffect(() => {
        if (debouncedQuery.length < 2) {
            setResults([]);
            setIsDropdownOpen(false);
            return;
        }

        const fetchResults = async () => {
            setIsLoading(true);
            try {
                const res = await fetch(`/api/icd10/search?q=${encodeURIComponent(debouncedQuery)}&limit=12`);
                if (res.ok) {
                    const data = await res.json();
                    setResults(data);
                    setIsDropdownOpen(data.length > 0);
                    setHighlightedIndex(-1);
                }
            } catch (err) {
                console.error('ICD-10 search error:', err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchResults();
    }, [debouncedQuery]);

    // Close dropdown on outside click
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target) &&
                inputRef.current && !inputRef.current.contains(e.target)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelect = useCallback((item) => {
        // Check if already added
        if (diagnoses.some(d => d.icd10_code === item.code)) {
            setSearchQuery('');
            setIsDropdownOpen(false);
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
        setSearchQuery('');
        setResults([]);
        setIsDropdownOpen(false);
        inputRef.current?.focus();
    }, [diagnoses, addingRole, onChange]);

    const handleRemove = useCallback((index) => {
        const updated = diagnoses.filter((_, i) => i !== index);
        onChange(updated);
    }, [diagnoses, onChange]);

    const handleUpdateDiagnosis = useCallback((index, field, value) => {
        const updated = [...diagnoses];
        updated[index] = { ...updated[index], [field]: value };
        onChange(updated);
    }, [diagnoses, onChange]);

    const handleKeyDown = (e) => {
        if (!isDropdownOpen || results.length === 0) return;

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setHighlightedIndex(prev => Math.min(prev + 1, results.length - 1));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setHighlightedIndex(prev => Math.max(prev - 1, 0));
        } else if (e.key === 'Enter' && highlightedIndex >= 0) {
            e.preventDefault();
            handleSelect(results[highlightedIndex]);
        } else if (e.key === 'Escape') {
            setIsDropdownOpen(false);
        }
    };

    return (
        <div className="space-y-6">
            {/* Search Input */}
            <div className="relative">
                <div className="flex items-center gap-3 mb-3">
                    <h4 className="font-extrabold text-gray-800 text-lg">Diagnósticos CIE-10</h4>
                    <span className="text-xs font-bold text-gray-400 bg-gray-100 px-2 py-1 rounded-full">
                        {diagnoses.length} agregado{diagnoses.length !== 1 ? 's' : ''}
                    </span>
                </div>

                {/* Role selector for next addition */}
                <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Agregar como:</span>
                    {Object.entries(ROLE_CONFIG).map(([key, config]) => (
                        <button
                            key={key}
                            type="button"
                            onClick={() => setAddingRole(key)}
                            className={`px-3 py-1 rounded-full text-xs font-bold transition-all duration-200 border-2 ${
                                addingRole === key 
                                    ? `${config.bg} ${config.text} border-transparent shadow-md scale-105` 
                                    : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'
                            }`}
                        >
                            {config.label}
                        </button>
                    ))}
                </div>

                <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                        {isLoading ? (
                            <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                            </svg>
                        ) : (
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                        )}
                    </div>
                    <input
                        ref={inputRef}
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={handleKeyDown}
                        onFocus={() => results.length > 0 && setIsDropdownOpen(true)}
                        placeholder='Escriba código (ej: "E11") o texto (ej: "diabetes tipo 2")...'
                        className="w-full pl-12 pr-4 py-4 bg-white border-2 border-gray-200 rounded-2xl text-gray-800 text-base font-medium focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-300 shadow-sm hover:border-gray-300"
                        autoComplete="off"
                    />
                </div>

                {/* Dropdown Results */}
                {isDropdownOpen && results.length > 0 && (
                    <div
                        ref={dropdownRef}
                        className="absolute z-50 w-full mt-2 bg-white rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.15)] border border-gray-100 max-h-[400px] overflow-y-auto"
                        style={{ scrollbarWidth: 'thin' }}
                    >
                        {results.map((item, index) => {
                            const isAlreadyAdded = diagnoses.some(d => d.icd10_code === item.code);
                            return (
                                <button
                                    key={item.code}
                                    type="button"
                                    onClick={() => !isAlreadyAdded && handleSelect(item)}
                                    className={`w-full text-left px-5 py-3.5 border-b border-gray-50 last:border-0 transition-all duration-150 flex items-start gap-4 ${
                                        isAlreadyAdded 
                                            ? 'opacity-40 cursor-not-allowed bg-gray-50' 
                                            : highlightedIndex === index 
                                                ? 'bg-primary/5 border-l-4 border-l-primary' 
                                                : 'hover:bg-gray-50 cursor-pointer'
                                    }`}
                                >
                                    <span className="inline-flex items-center justify-center min-w-[70px] px-2 py-1 bg-primary text-white text-xs font-mono font-extrabold rounded-lg shadow-sm">
                                        {item.code}
                                    </span>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-semibold text-gray-800 leading-snug">{item.description_es}</p>
                                        <p className="text-[11px] text-gray-400 mt-0.5 truncate">
                                            {item.chapter_title} → {item.block_title}
                                        </p>
                                    </div>
                                    {isAlreadyAdded && (
                                        <span className="text-xs font-bold text-gray-400 bg-gray-200 px-2 py-0.5 rounded-full whitespace-nowrap">Ya agregado</span>
                                    )}
                                </button>
                            );
                        })}
                    </div>
                )}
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
                    <p className="text-gray-500 font-bold text-sm">Busque y seleccione al menos un diagnóstico CIE-10</p>
                    <p className="text-gray-400 text-xs mt-1">Escriba un código o una descripción médica para comenzar</p>
                </div>
            )}
        </div>
    );
}
