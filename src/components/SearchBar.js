import { useState } from 'react';
import { useRouter } from 'next/router';

export default function SearchBar({ initialValue = '', action = '/pacientes/buscar', placeholder = 'Buscar por nombre, apellido o cédula...' }) {
    const [value, setValue] = useState(initialValue);
    const router = useRouter();
    
    const handleSubmit = (e) => {
        e.preventDefault();
        if (value.trim()) {
            router.push(`${action}?q=${encodeURIComponent(value.trim())}`);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="relative flex items-center w-full max-w-2xl mx-auto">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
            </div>
            <input
                type="text"
                name="q"
                className="w-full pl-11 pr-32 py-3.5 bg-white border border-gray-200 rounded-2xl shadow-sm focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 text-gray-700 text-base"
                placeholder={placeholder}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                autoComplete="off"
                aria-label="Buscar pacientes"
            />
            <button 
                type="submit" 
                className="absolute right-2 top-2 bottom-2 px-6 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium rounded-xl shadow-md transition-all duration-300 transform hover:scale-105 active:scale-95"
            >
                Buscar
            </button>
        </form>
    );
}
