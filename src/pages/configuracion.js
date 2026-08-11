import { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { withAuth } from '@/lib/utils/withAuth';
import Header from '@/components/Header';
import { useTheme } from '@/lib/contexts/ThemeContext';
import { logger } from '@/lib/utils/logger';

function Configuracion({ user, profile }) {
    const router = useRouter();
    const { theme: currentTheme, setTheme: setContextTheme } = useTheme();
    
    // Estados reales
    const [icdVersion, setIcdVersion] = useState(profile?.preferred_icd_version || '10');
    const [theme, setTheme] = useState(profile?.theme || 'light');
    const [notifications, setNotifications] = useState({
        email: profile?.notify_email ?? true,
        browser: profile?.notify_browser ?? false
    });
    
    const [isSaving, setIsSaving] = useState(false);
    const [message, setMessage] = useState('');

    const handleSave = async () => {
        setIsSaving(true);
        setMessage('');
        
        try {
            const res = await fetch('/api/user/settings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    preferred_icd_version: icdVersion,
                    theme,
                    notify_email: notifications.email,
                    notify_browser: notifications.browser
                })
            });
            
            if (res.ok) {
                setContextTheme(theme);
                setMessage('Configuración guardada exitosamente.');
                router.replace(router.asPath);
            } else {
                setMessage('Error al guardar la configuración.');
            }
        } catch (error) {
            logger.error(error);
            setMessage('Error de conexión.');
        } finally {
            setIsSaving(false);
            setTimeout(() => setMessage(''), 3000);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Head>
                <title>Configuración | SISALUD</title>
            </Head>

            <Header user={user} profile={profile} />

            <main className="flex-1 max-w-5xl w-full mx-auto p-4 sm:p-6 lg:p-8">
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-3">
                            <span className="text-4xl">⚙️</span>
                            Configuración del Sistema
                        </h1>
                        <p className="mt-2 text-sm text-gray-500 font-medium">Ajuste sus preferencias médicas y parámetros de uso de SISALUD.</p>
                    </div>
                    
                    <button
                        onClick={handleSave}
                        disabled={isSaving}
                        className="hidden md:flex px-6 py-3 bg-primary text-white font-bold rounded-xl shadow-md hover:bg-primary/90 focus:ring-4 focus:ring-primary/20 transition-all duration-200 disabled:opacity-50 items-center gap-2"
                    >
                        {isSaving ? 'Guardando...' : 'Guardar Cambios'}
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    
                    {/* Barra Lateral de Secciones */}
                    <div className="lg:col-span-1 space-y-2 hidden lg:block">
                        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 dark:bg-gray-800 dark:border-gray-700">
                            <button className="w-full text-left px-4 py-3 bg-primary/10 text-primary font-bold rounded-xl mb-1">
                                🏥 Configuración General
                            </button>
                        </div>
                    </div>

                    {/* Contenido Principal */}
                    <div className="lg:col-span-3 space-y-8">
                        
                        {/* SECCIÓN 1: PREFERENCIAS CLÍNICAS (ACTIVA) */}
                        <section className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="p-6 sm:p-8">
                                <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2 border-b pb-4">
                                    🏥 Preferencias Clínicas
                                </h2>
                                
                                <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100 mb-6">
                                    <label className="block text-sm font-bold text-gray-700 mb-4">
                                        Estándar de Clasificación Internacional de Enfermedades (CIE)
                                    </label>
                                    <p className="text-sm text-gray-500 mb-6">
                                        Seleccione qué versión de la clasificación de la OMS prefiere utilizar al buscar diagnósticos en sus consultas e historias clínicas.
                                    </p>
                                    
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <label className={`
                                            relative flex flex-col p-5 cursor-pointer rounded-xl border-2 transition-all duration-200
                                            ${icdVersion === '10' ? 'bg-white border-primary shadow-sm' : 'bg-white border-gray-200 hover:border-gray-300'}
                                        `}>
                                            <input 
                                                type="radio" 
                                                name="icd_version" 
                                                value="10" 
                                                checked={icdVersion === '10'} 
                                                onChange={(e) => setIcdVersion(e.target.value)}
                                                className="sr-only"
                                            />
                                            <div className="flex items-center justify-between mb-2">
                                                <span className={`font-extrabold text-lg ${icdVersion === '10' ? 'text-primary' : 'text-gray-700'}`}>CIE-10</span>
                                                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${icdVersion === '10' ? 'border-primary' : 'border-gray-300'}`}>
                                                    {icdVersion === '10' && <div className="w-2.5 h-2.5 bg-primary rounded-full"></div>}
                                                </div>
                                            </div>
                                            <p className="text-xs text-gray-500 font-medium">Estándar clásico con códigos como "I10". Recomendado por familiaridad.</p>
                                        </label>

                                        <label className={`
                                            relative flex flex-col p-5 cursor-pointer rounded-xl border-2 transition-all duration-200
                                            ${icdVersion === '11' ? 'bg-white border-primary shadow-sm' : 'bg-white border-gray-200 hover:border-gray-300'}
                                        `}>
                                            <input 
                                                type="radio" 
                                                name="icd_version" 
                                                value="11" 
                                                checked={icdVersion === '11'} 
                                                onChange={(e) => setIcdVersion(e.target.value)}
                                                className="sr-only"
                                            />
                                            <div className="flex items-center justify-between mb-2">
                                                <div className="flex items-center gap-2">
                                                    <span className={`font-extrabold text-lg ${icdVersion === '11' ? 'text-primary' : 'text-gray-700'}`}>CIE-11</span>
                                                    <span className="bg-emerald-100 text-emerald-800 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">Recomendado</span>
                                                </div>
                                                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${icdVersion === '11' ? 'border-primary' : 'border-gray-300'}`}>
                                                    {icdVersion === '11' && <div className="w-2.5 h-2.5 bg-primary rounded-full"></div>}
                                                </div>
                                            </div>
                                            <p className="text-xs text-gray-500 font-medium">Estándar actual (2022) jerárquico con códigos modernos como "BA00".</p>
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* SECCIÓN 2: APARIENCIA (Real) */}
                        <section className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="p-6 sm:p-8">
                                <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2 border-b pb-4">
                                    🎨 Apariencia y Tema
                                </h2>
                                <div className="grid grid-cols-3 gap-4">
                                    <button onClick={() => setTheme('light')} className={`p-4 rounded-xl border-2 font-bold text-sm transition-colors ${theme === 'light' ? 'border-primary bg-primary/5 text-primary' : 'border-gray-200 text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800'}`}>
                                        ☀️ Claro
                                    </button>
                                    <button onClick={() => setTheme('dark')} className={`p-4 rounded-xl border-2 font-bold text-sm transition-colors ${theme === 'dark' ? 'border-primary bg-primary/5 text-primary' : 'border-gray-200 text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800'}`}>
                                        🌙 Oscuro
                                    </button>
                                    <button onClick={() => setTheme('auto')} className={`p-4 rounded-xl border-2 font-bold text-sm transition-colors ${theme === 'auto' ? 'border-primary bg-primary/5 text-primary' : 'border-gray-200 text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800'}`}>
                                        💻 Sistema
                                    </button>
                                </div>
                            </div>
                        </section>

                        {/* SECCIÓN 3: NOTIFICACIONES (Real) */}
                        <section className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="p-6 sm:p-8">
                                <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2 border-b pb-4">
                                    🔔 Notificaciones
                                </h2>
                                <div className="space-y-4">
                                    <label className="flex items-center justify-between p-4 rounded-xl bg-gray-50 border border-gray-100 cursor-pointer dark:bg-gray-800/50 dark:border-gray-700">
                                        <div>
                                            <p className="font-bold text-gray-800 dark:text-gray-200">Alertas por Correo Electrónico</p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">Recibir resúmenes de pacientes referidos.</p>
                                        </div>
                                        <div className={`w-11 h-6 rounded-full transition-colors relative ${notifications.email ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-600'}`}>
                                            <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${notifications.email ? 'translate-x-6' : 'translate-x-1'}`}>
                                                <input type="checkbox" className="sr-only" checked={notifications.email} onChange={(e) => setNotifications({...notifications, email: e.target.checked})} />
                                            </div>
                                        </div>
                                    </label>
                                    
                                    <label className="flex items-center justify-between p-4 rounded-xl bg-gray-50 border border-gray-100 cursor-pointer dark:bg-gray-800/50 dark:border-gray-700">
                                        <div>
                                            <p className="font-bold text-gray-800 dark:text-gray-200">Notificaciones en Navegador</p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">Alertas push de nuevas citas.</p>
                                        </div>
                                        <div className={`w-11 h-6 rounded-full transition-colors relative ${notifications.browser ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-600'}`}>
                                            <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${notifications.browser ? 'translate-x-6' : 'translate-x-1'}`}>
                                                <input type="checkbox" className="sr-only" checked={notifications.browser} onChange={(e) => setNotifications({...notifications, browser: e.target.checked})} />
                                            </div>
                                        </div>
                                    </label>
                                </div>
                            </div>
                        </section>

                        {/* ACCIONES MÓVIL */}
                        {message && (
                            <div className={`p-4 rounded-xl text-sm font-bold text-center ${message.includes('Error') ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-700'}`}>
                                {message}
                            </div>
                        )}

                        <button
                            onClick={handleSave}
                            disabled={isSaving}
                            className="w-full md:hidden px-6 py-4 bg-primary text-white font-bold rounded-2xl shadow-lg hover:bg-primary/90 focus:ring-4 focus:ring-primary/20 transition-all duration-200"
                        >
                            {isSaving ? 'Guardando Cambios...' : 'Guardar Toda la Configuración'}
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
}

export const getServerSideProps = withAuth(async (ctx, { user, profile }) => {
    return {
        props: {
            user: user || null,
            profile: profile || null
        }
    };
});

export default Configuracion;
