/**
 * Utilidades compartidas para todo el proyecto SISALUD.
 * Centraliza funciones duplicadas y constantes reutilizables.
 */

/**
 * Calcula la edad a partir de una fecha de nacimiento.
 * @param {string|Date} birthDate - Fecha de nacimiento (ISO string o Date)
 * @returns {number|null} Edad en años, o null si no se puede calcular
 */
export function calculateAge(birthDate) {
    if (!birthDate) return null;
    const birth = new Date(birthDate);
    if (isNaN(birth.getTime())) return null;
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        age--;
    }
    return age;
}

/**
 * Formatea una fecha ISO a formato localizado venezolano.
 * @param {string|Date} dateStr - Fecha en formato ISO o Date object
 * @param {object} options - Opciones de Intl.DateTimeFormat
 * @returns {string} Fecha formateada
 */
export function formatDate(dateStr, options = {}) {
    if (!dateStr) return '—';
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return '—';
    const defaultOptions = {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        ...options
    };
    return date.toLocaleDateString('es-VE', defaultOptions);
}

/**
 * Formatea una fecha ISO incluyendo hora.
 * @param {string|Date} dateStr - Fecha en formato ISO o Date object
 * @returns {string} Fecha y hora formateada
 */
export function formatDateTime(dateStr) {
    return formatDate(dateStr, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

/**
 * Clases CSS reutilizables para inputs de formulario premium.
 * Evita la duplicación de estas cadenas en MedicalRecordForm, ProgressReportForm, registrar.js, editar.js.
 */
export const inputClass = "w-full bg-white border border-gray-200 text-gray-800 text-sm rounded-xl focus:ring-4 focus:ring-primary/20 focus:border-primary block p-3.5 transition-all duration-300 outline-none hover:border-gray-300 shadow-sm";

export const labelClass = "block mb-2 text-xs font-bold text-gray-500 uppercase tracking-wider";

/**
 * Trunca un texto a una longitud máxima, añadiendo "..." si se excede.
 * @param {string} text - Texto a truncar
 * @param {number} maxLength - Longitud máxima (default 100)
 * @returns {string} Texto truncado
 */
export function truncateText(text, maxLength = 100) {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength).trimEnd() + '…';
}
