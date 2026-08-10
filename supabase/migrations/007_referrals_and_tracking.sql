-- ==============================================================================
-- Sistema Informático de Salud (SISALUD) - Venezuela
-- Archivo: 007_referrals_and_tracking.sql
-- Fecha: 2026-08-10
-- Descripción: Creación de la tabla de referencias y políticas RLS para control y seguimiento
-- ==============================================================================

CREATE TABLE referrals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    patient_id UUID NOT NULL REFERENCES patients(id),
    from_center_id TEXT NOT NULL REFERENCES health_centers(id),
    to_center_id TEXT NOT NULL REFERENCES health_centers(id),
    referring_user_id UUID NOT NULL REFERENCES user_profiles(id),
    receiving_user_id UUID REFERENCES user_profiles(id),
    medical_record_id BIGINT REFERENCES medical_records(id),
    reason TEXT NOT NULL,
    specialty_requested TEXT,
    urgency TEXT NOT NULL DEFAULT 'rutina' CHECK (urgency IN ('rutina', 'prioritaria', 'emergencia')),
    status TEXT NOT NULL DEFAULT 'pendiente' CHECK (status IN ('pendiente', 'aceptada', 'rechazada', 'completada', 'cancelada')),
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Índice para optimizar búsquedas en el dashboard de seguimiento
CREATE INDEX idx_referrals_from_center ON referrals(from_center_id);
CREATE INDEX idx_referrals_to_center ON referrals(to_center_id);
CREATE INDEX idx_referrals_status ON referrals(status);

-- Trigger para updated_at en referrals
CREATE TRIGGER trigger_update_referrals_updated_at
BEFORE UPDATE ON referrals
FOR EACH ROW
EXECUTE FUNCTION update_updated_at();

-- RLS (Row-Level Security)
ALTER TABLE referrals ENABLE ROW LEVEL SECURITY;

-- Política de RLS: 
-- 1. Un centro puede VER y ACTUALIZAR referencias si fue el emisor (from_center_id) o el receptor (to_center_id).
-- 2. El usuario debe estar autenticado y su perfil debe coincidir.
CREATE POLICY "Access referrals based on health center" ON referrals
    FOR ALL
    USING (
        auth.role() = 'authenticated' AND
        (
            from_center_id = (SELECT health_center_id FROM user_profiles WHERE id = auth.uid()) OR
            to_center_id = (SELECT health_center_id FROM user_profiles WHERE id = auth.uid())
        )
    );
