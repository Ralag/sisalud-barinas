import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { logger } from '@/lib/utils/logger';

// Debounce hook
function useDebounce(value, delay) {
    const [debouncedValue, setDebouncedValue] = useState(value);
    useEffect(() => {
        const handler = setTimeout(() => setDebouncedValue(value), delay);
        return () => clearTimeout(handler);
    }, [value, delay]);
    return debouncedValue;
}

export default function ICDSearch({ onSelect, disabledCodes = [], placeholder, className, version = '10' }) {
    const defaultPlaceholder = placeholder || `Escriba código (ej: "${version === '11' ? 'BA00' : 'E11'}") o texto...`;

    const [searchQuery, setSearchQuery] = useState('');
    const [results, setResults] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [highlightedIndex, setHighlightedIndex] = useState(-1);

    const inputRef = useRef(null);
    const dropdownRef = useRef(null);
    const debouncedQuery = useDebounce(searchQuery, 300);

    // Fetch results on debounced query change
    useEffect(() => {
        if (debouncedQuery.length < 2) {
            setResults([]);
            setIsDropdownOpen(false);
            return;
        }

        const abortController = new AbortController();

        const fetchResults = async () => {
            setIsLoading(true);
            try {
                const res = await fetch(`/api/icd/search?q=${encodeURIComponent(debouncedQuery)}&limit=30&v=${version}`, {
                    signal: abortController.signal
                });
                if (res.ok) {
                    const data = await res.json();
                    setResults(data);
                    setIsDropdownOpen(true);
                    setHighlightedIndex(-1);
                }
            } catch (err) {
                if (err.name !== 'AbortError') {
                    logger.error(`ICD-${version} search error:`, err);
                }
            } finally {
                // Solo quitar loading si la petición no fue abortada
                if (!abortController.signal.aborted) {
                    setIsLoading(false);
                }
            }
        };

        fetchResults();

        return () => {
            abortController.abort();
        };
    }, [debouncedQuery, version]);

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
        if (disabledCodes.includes(item.code)) {
            setSearchQuery('');
            setIsDropdownOpen(false);
            return;
        }
        onSelect(item);
        setSearchQuery('');
        setResults([]);
        setIsDropdownOpen(false);
        inputRef.current?.focus();
    }, [disabledCodes, onSelect]);

    // Format results hierarchically
    const groupedResults = useMemo(() => {
        return results.reduce((acc, curr) => {
            const chapter = curr.chapter_title || 'Sin Capítulo Específico';
            const block = curr.block_title || 'Sin Bloque Específico';
            
            if (!acc[chapter]) acc[chapter] = {};
            if (!acc[chapter][block]) acc[chapter][block] = [];
            
            acc[chapter][block].push(curr);
            return acc;
        }, {});
    }, [results]);

    // Flat list for keyboard navigation
    const flatNavList = useMemo(() => {
        const list = [];
        Object.entries(groupedResults).forEach(([chapter, blocks]) => {
            Object.entries(blocks).forEach(([block, items]) => {
                items.forEach(item => list.push(item));
            });
        });
        return list;
    }, [groupedResults]);

    const handleKeyDown = (e) => {
        if (!isDropdownOpen || flatNavList.length === 0) return;

        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault();
                setHighlightedIndex(prev => (prev < flatNavList.length - 1 ? prev + 1 : 0));
                break;
            case 'ArrowUp':
                e.preventDefault();
                setHighlightedIndex(prev => (prev > 0 ? prev - 1 : flatNavList.length - 1));
                break;
            case 'Enter':
                e.preventDefault();
                if (highlightedIndex >= 0 && highlightedIndex < flatNavList.length) {
                    const item = flatNavList[highlightedIndex];
                    if (!disabledCodes.includes(item.code)) {
                        handleSelect(item);
                    }
                }
                break;
            case 'Escape':
                setIsDropdownOpen(false);
                break;
        }
    };


    return (
        <div className="relative w-full">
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
                    placeholder={defaultPlaceholder}
                    className={className || "w-full pl-12 pr-4 py-4 bg-white border-2 border-gray-200 rounded-2xl text-gray-800 text-base font-medium focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-300 shadow-sm hover:border-gray-300"}
                    autoComplete="off"
                    role="combobox"
                    aria-expanded={isDropdownOpen}
                    aria-autocomplete="list"
                    aria-controls="icd-search-listbox"
                    aria-activedescendant={highlightedIndex >= 0 ? `icd-option-${highlightedIndex}` : undefined}
                />
            </div>

            {/* Hierarchical Dropdown Results (CIE-11 Style) */}
            {isDropdownOpen && (
                <div
                    ref={dropdownRef}
                    className="absolute z-50 w-full mt-2 bg-white rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.15)] border border-gray-100 max-h-[500px] overflow-y-auto"
                    style={{ scrollbarWidth: 'thin' }}
                    role="listbox"
                    id="icd-search-listbox"
                    aria-label="Resultados de búsqueda CIE"
                >
                    {Object.keys(groupedResults).length === 0 ? (
                        <div className="p-4 text-center text-gray-500">No se encontraron resultados</div>
                    ) : (
                        <div className="py-2">
                            {Object.entries(groupedResults).map(([chapter, blocks]) => (
                                <div key={chapter} className="mb-2 last:mb-0">
                                    <div className="px-4 py-2 bg-gray-50/80 border-y border-gray-100">
                                        <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wide">{chapter}</h4>
                                    </div>
                                    
                                    {Object.entries(blocks).map(([block, items]) => (
                                        <div key={block}>
                                            <div className="px-6 py-2 bg-white">
                                                <h5 className="text-sm font-semibold text-gray-600">{block}</h5>
                                            </div>
                                            
                                            <div className="pl-8 pr-2 pb-2">
                                                {items.map((item) => {
                                                    const currentIndex = flatNavList.indexOf(item);
                                                    const isDisabled = disabledCodes.includes(item.code);
                                                    
                                                    return (
                                                        <button
                                                            key={item.code}
                                                            type="button"
                                                            onClick={() => !isDisabled && !item.isError && handleSelect(item)}
                                                            role="option"
                                                            id={`icd-option-${currentIndex}`}
                                                            aria-selected={highlightedIndex === currentIndex}
                                                            className={`w-full text-left px-4 py-2.5 rounded-xl transition-all duration-150 flex items-start gap-4 mb-1 last:mb-0 ${
                                                                isDisabled 
                                                                    ? 'opacity-40 cursor-not-allowed bg-gray-50' 
                                                                    : item.isError
                                                                        ? 'bg-red-50 hover:bg-red-100 border border-red-200 cursor-default'
                                                                        : highlightedIndex === currentIndex 
                                                                        ? 'bg-primary/10 border border-primary/20' 
                                                                        : 'hover:bg-gray-50 cursor-pointer border border-transparent hover:border-gray-100'
                                                            }`}
                                                        >
                                                            <span className={`inline-flex items-center justify-center min-w-[50px] mt-0.5 px-2 py-0.5 text-xs font-mono font-bold rounded shadow-sm ${item.isError ? 'bg-red-200 text-red-800' : 'bg-gray-100 text-gray-700'}`}>
                                                                {item.code}
                                                            </span>
                                                            <div className="flex-1 min-w-0">
                                                                <p className={`text-sm font-medium leading-snug ${item.isError ? 'text-red-700 font-bold' : 'text-gray-800'}`}>
                                                                    {item.description_es}
                                                                </p>
                                                            </div>
                                                            {isDisabled && (
                                                                <span className="text-[10px] font-bold text-gray-400 bg-gray-200 px-2 py-0.5 rounded-full whitespace-nowrap mt-0.5">Ya agregado</span>
                                                            )}
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
