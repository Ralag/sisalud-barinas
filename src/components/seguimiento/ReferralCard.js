import React from 'react';

function calculateAge(birthDate) {
    if (!birthDate) return 0;
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
        age--;
    }
    return age;
}

const ReferralCard = ({ referral, isSent, onUpdateStatus }) => {
    const { 
        patient, 
        from_center, 
        to_center, 
        referring_doctor, 
        reason, 
        specialty_requested, 
        urgency, 
        status, 
        created_at 
    } = referral;

    const getUrgencyColor = (u) => {
        switch (u) {
            case 'emergencia': return 'bg-red-100 text-red-800 border-red-200';
            case 'prioritaria': return 'bg-orange-100 text-orange-800 border-orange-200';
            default: return 'bg-blue-100 text-blue-800 border-blue-200';
        }
    };

    const getStatusColor = (s) => {
        switch (s) {
            case 'completada': return 'bg-green-100 text-green-800';
            case 'aceptada': return 'bg-teal-100 text-teal-800';
            case 'rechazada': return 'bg-gray-100 text-gray-800 line-through';
            case 'cancelada': return 'bg-red-50 text-red-600';
            default: return 'bg-yellow-100 text-yellow-800'; // pendiente
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('es-VE', { 
            year: 'numeric', month: 'short', day: 'numeric',
            hour: '2-digit', minute: '2-digit'
        });
    };

    return (
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden">
            {/* Left border for urgency indicator */}
            <div className={`absolute left-0 top-0 bottom-0 w-1 ${urgency === 'emergencia' ? 'bg-red-500' : urgency === 'prioritaria' ? 'bg-orange-500' : 'bg-blue-500'}`}></div>
            
            <div className="flex justify-between items-start mb-3">
                <div>
                    <h3 className="font-bold text-gray-900 text-lg">
                        {patient.first_name} {patient.last_name}
                    </h3>
                    <p className="text-sm text-gray-500 flex items-center gap-2">
                        <span>C.I: {patient.cedula}</span>
                        <span>•</span>
                        <span>{calculateAge(patient.birth_date)} años</span>
                        <span>•</span>
                        <span>{patient.gender === 'M' ? 'Masc' : 'Fem'}</span>
                    </p>
                </div>
                <div className="flex flex-col items-end gap-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${getUrgencyColor(urgency)} uppercase tracking-wider`}>
                        {urgency}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(status)} uppercase tracking-wider`}>
                        {status}
                    </span>
                </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-3 mb-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                        <p className="text-gray-500 text-xs uppercase font-bold tracking-wider mb-1">Motivo</p>
                        <p className="text-gray-800">{reason}</p>
                    </div>
                    <div>
                        <p className="text-gray-500 text-xs uppercase font-bold tracking-wider mb-1">Especialidad</p>
                        <p className="text-gray-800">{specialty_requested || 'No especificada'}</p>
                    </div>
                </div>
            </div>

            <div className="flex justify-between items-end">
                <div className="text-xs text-gray-500 space-y-1">
                    <p>
                        <span className="font-semibold text-gray-700">De:</span> {from_center?.name} 
                        <span className="italic text-gray-400 ml-1">(Dr. {referring_doctor?.full_name})</span>
                    </p>
                    <p>
                        <span className="font-semibold text-gray-700">Hacia:</span> {to_center?.name}
                    </p>
                    <p className="text-gray-400 mt-1">{formatDate(created_at)}</p>
                </div>
                
                {/* Actions (Only show for received referrals that are still pending) */}
                {!isSent && status === 'pendiente' && (
                    <div className="flex gap-2">
                        <button 
                            onClick={() => onUpdateStatus(referral.id, 'rechazada')}
                            className="px-3 py-1.5 text-xs font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                        >
                            Rechazar
                        </button>
                        <button 
                            onClick={() => onUpdateStatus(referral.id, 'aceptada')}
                            className="px-3 py-1.5 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                        >
                            Aceptar
                        </button>
                    </div>
                )}
                
                {/* Actions (Only show for received referrals that are accepted) */}
                {!isSent && status === 'aceptada' && (
                    <div className="flex gap-2">
                        <button 
                            onClick={() => onUpdateStatus(referral.id, 'completada')}
                            className="px-3 py-1.5 text-xs font-medium text-white bg-green-600 hover:bg-green-700 rounded-lg transition-colors"
                        >
                            Marcar Completada
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ReferralCard;
