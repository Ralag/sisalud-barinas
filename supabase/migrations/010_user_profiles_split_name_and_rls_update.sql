-- ==============================================================================
-- Sistema Informático de Salud (SISALUD) - Venezuela
-- Archivo: 010_user_profiles_split_name_and_rls_update.sql
-- Fecha: 2026-08-15
-- Descripción: 
--   1. Agregar columnas first_name y last_name a user_profiles
--   2. Migrar datos existentes de full_name a los nuevos campos
--   3. Actualizar TODAS las políticas RLS para usar practitioner_roles (FHIR)
--      en lugar del campo legacy user_profiles.role
-- ==============================================================================

-- ╔══════════════════════════════════════════════════════════════════════════════╗
-- ║  1. MIGRACIÓN DE NOMBRES: full_name → first_name + last_name               ║
-- ╚══════════════════════════════════════════════════════════════════════════════╝

-- Agregar las nuevas columnas
ALTER TABLE user_profiles 
    ADD COLUMN IF NOT EXISTS first_name TEXT,
    ADD COLUMN IF NOT EXISTS last_name TEXT;

-- Migrar datos existentes: split full_name en first_name / last_name
-- Toma la primera palabra como first_name, el resto como last_name
UPDATE user_profiles
SET 
    first_name = CASE 
        WHEN full_name IS NOT NULL AND full_name != '' 
        THEN split_part(full_name, ' ', 1)
        ELSE 'Sin nombre'
    END,
    last_name = CASE 
        WHEN full_name IS NOT NULL AND full_name != '' AND position(' ' IN full_name) > 0
        THEN substring(full_name FROM position(' ' IN full_name) + 1)
        ELSE 'Sin apellido'
    END
WHERE first_name IS NULL;

-- Mantener full_name como columna generada o sincronizada via trigger
-- NO eliminamos full_name para compatibilidad con código que aún lo use
CREATE OR REPLACE FUNCTION sync_full_name()
RETURNS TRIGGER AS $$
BEGIN
    -- Si se actualizan first_name o last_name, sincronizar full_name
    IF NEW.first_name IS NOT NULL AND NEW.last_name IS NOT NULL THEN
        NEW.full_name = NEW.first_name || ' ' || NEW.last_name;
    END IF;
    -- Si se actualiza full_name directamente, sincronizar first_name y last_name
    IF TG_OP = 'UPDATE' AND OLD.full_name IS DISTINCT FROM NEW.full_name 
       AND OLD.first_name IS NOT DISTINCT FROM NEW.first_name 
       AND OLD.last_name IS NOT DISTINCT FROM NEW.last_name THEN
        NEW.first_name = split_part(NEW.full_name, ' ', 1);
        NEW.last_name = CASE 
            WHEN position(' ' IN NEW.full_name) > 0 
            THEN substring(NEW.full_name FROM position(' ' IN NEW.full_name) + 1)
            ELSE ''
        END;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_sync_full_name
BEFORE INSERT OR UPDATE ON user_profiles
FOR EACH ROW
EXECUTE FUNCTION sync_full_name();


-- ╔══════════════════════════════════════════════════════════════════════════════╗
-- ║  2. FUNCIÓN HELPER: Verificar rol activo vía PractitionerRole               ║
-- ╚══════════════════════════════════════════════════════════════════════════════╝

-- Función reutilizable que verifica si un usuario tiene un rol específico 
-- en CUALQUIERA de sus centros asignados activos (via practitioner_roles)
-- O en su campo legacy user_profiles.role (compatibilidad hacia atrás)
CREATE OR REPLACE FUNCTION user_has_any_role(user_uuid UUID, allowed_roles TEXT[])
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        -- Verificar en el modelo nuevo (practitioner_roles)
        SELECT 1 FROM practitioner_roles
        WHERE user_id = user_uuid
        AND role = ANY(allowed_roles)
        AND is_active = true
    ) OR EXISTS (
        -- Fallback al modelo legacy (user_profiles.role)
        SELECT 1 FROM user_profiles
        WHERE id = user_uuid
        AND role = ANY(allowed_roles)
        AND is_active = true
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE;


-- ╔══════════════════════════════════════════════════════════════════════════════╗
-- ║  3. ACTUALIZAR POLÍTICAS RLS PARA USAR practitioner_roles                   ║
-- ╚══════════════════════════════════════════════════════════════════════════════╝

-- ─── 3a. Políticas de PATIENTS ───

-- DROP las políticas existentes que usan el campo legacy
DROP POLICY IF EXISTS "Pacientes insertables por personal autorizado" ON patients;
DROP POLICY IF EXISTS "Pacientes actualizables por personal médico/admin" ON patients;

-- Recrear con verificación contra practitioner_roles
CREATE POLICY "Pacientes insertables por personal autorizado" 
ON patients FOR INSERT 
TO authenticated 
WITH CHECK (
    user_has_any_role(auth.uid(), ARRAY['admin', 'medico_tratante', 'especialista', 'director', 'enfermero', 'recepcion', 'triaje'])
);

CREATE POLICY "Pacientes actualizables por personal médico/admin" 
ON patients FOR UPDATE 
TO authenticated 
USING (
    user_has_any_role(auth.uid(), ARRAY['admin', 'medico_tratante', 'especialista', 'director', 'enfermero', 'recepcion'])
);


-- ─── 3b. Políticas de MEDICAL_RECORDS ───

DROP POLICY IF EXISTS "Registros médicos insertables solo por médicos" ON medical_records;

CREATE POLICY "Registros médicos insertables por personal clínico" 
ON medical_records FOR INSERT 
TO authenticated 
WITH CHECK (
    user_has_any_role(auth.uid(), ARRAY['admin', 'medico_tratante', 'especialista', 'director'])
);


-- ─── 3c. Políticas de AUDIT_LOG ───

DROP POLICY IF EXISTS "Log de auditoría visible solo para admin" ON audit_log;

CREATE POLICY "Log de auditoría visible para administradores" 
ON audit_log FOR SELECT 
TO authenticated 
USING (
    user_has_any_role(auth.uid(), ARRAY['admin', 'director'])
);


-- ─── 3d. Políticas de ID_MIGRATION_LOG ───

DROP POLICY IF EXISTS "Registro de migración de ID insertable por admin/médico" ON id_migration_log;
DROP POLICY IF EXISTS "Registro de migración de ID visible solo para admin" ON id_migration_log;

CREATE POLICY "Registro de migración insertable por admin/médico" 
ON id_migration_log FOR INSERT 
TO authenticated 
WITH CHECK (
    user_has_any_role(auth.uid(), ARRAY['admin', 'medico_tratante', 'especialista', 'director'])
);

CREATE POLICY "Registro de migración visible para admin" 
ON id_migration_log FOR SELECT 
TO authenticated 
USING (
    user_has_any_role(auth.uid(), ARRAY['admin', 'director'])
);


-- ─── 3e. Políticas para tablas EHR (003_ehr_full.sql) ───
-- Estas tablas no tenían políticas RLS explícitas, las creamos ahora

-- Prescripciones
ALTER TABLE prescriptions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Prescripciones visibles para autenticados" 
ON prescriptions FOR SELECT TO authenticated USING (true);

CREATE POLICY "Prescripciones insertables por personal clínico" 
ON prescriptions FOR INSERT TO authenticated 
WITH CHECK (
    user_has_any_role(auth.uid(), ARRAY['admin', 'medico_tratante', 'especialista', 'director'])
);

-- Dispensación
ALTER TABLE dispensation_history ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Dispensación visible para autenticados" 
ON dispensation_history FOR SELECT TO authenticated USING (true);

CREATE POLICY "Dispensación insertable por personal autorizado" 
ON dispensation_history FOR INSERT TO authenticated 
WITH CHECK (
    user_has_any_role(auth.uid(), ARRAY['admin', 'medico_tratante', 'especialista', 'enfermero'])
);

-- Vacunaciones
ALTER TABLE vaccinations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Vacunaciones visibles para autenticados" 
ON vaccinations FOR SELECT TO authenticated USING (true);

CREATE POLICY "Vacunaciones insertables por personal clínico" 
ON vaccinations FOR INSERT TO authenticated 
WITH CHECK (
    user_has_any_role(auth.uid(), ARRAY['admin', 'medico_tratante', 'especialista', 'enfermero'])
);

-- Resultados de laboratorio
ALTER TABLE lab_results ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Lab visibles para autenticados" 
ON lab_results FOR SELECT TO authenticated USING (true);

CREATE POLICY "Lab insertables por personal clínico" 
ON lab_results FOR INSERT TO authenticated 
WITH CHECK (
    user_has_any_role(auth.uid(), ARRAY['admin', 'medico_tratante', 'especialista', 'enfermero'])
);

-- Imagenología
ALTER TABLE imaging_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Imagenología visible para autenticados" 
ON imaging_reports FOR SELECT TO authenticated USING (true);

CREATE POLICY "Imagenología insertable por personal clínico" 
ON imaging_reports FOR INSERT TO authenticated 
WITH CHECK (
    user_has_any_role(auth.uid(), ARRAY['admin', 'medico_tratante', 'especialista'])
);

-- Hospitalizaciones
ALTER TABLE hospitalizations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Hospitalizaciones visibles para autenticados" 
ON hospitalizations FOR SELECT TO authenticated USING (true);

CREATE POLICY "Hospitalizaciones insertables por personal clínico" 
ON hospitalizations FOR INSERT TO authenticated 
WITH CHECK (
    user_has_any_role(auth.uid(), ARRAY['admin', 'medico_tratante', 'especialista', 'director', 'enfermero'])
);

-- Registros de emergencia
ALTER TABLE emergency_records ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Emergencias visibles para autenticados" 
ON emergency_records FOR SELECT TO authenticated USING (true);

CREATE POLICY "Emergencias insertables por personal clínico" 
ON emergency_records FOR INSERT TO authenticated 
WITH CHECK (
    user_has_any_role(auth.uid(), ARRAY['admin', 'medico_tratante', 'especialista', 'director', 'enfermero', 'triaje'])
);

-- Protocolos quirúrgicos
ALTER TABLE surgical_protocols ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Quirúrgicos visibles para autenticados" 
ON surgical_protocols FOR SELECT TO authenticated USING (true);

CREATE POLICY "Quirúrgicos insertables por personal clínico" 
ON surgical_protocols FOR INSERT TO authenticated 
WITH CHECK (
    user_has_any_role(auth.uid(), ARRAY['admin', 'medico_tratante', 'especialista', 'director'])
);

-- Notas de evolución
ALTER TABLE evolution_notes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Evolución visible para autenticados" 
ON evolution_notes FOR SELECT TO authenticated USING (true);

CREATE POLICY "Evolución insertable por personal clínico" 
ON evolution_notes FOR INSERT TO authenticated 
WITH CHECK (
    user_has_any_role(auth.uid(), ARRAY['admin', 'medico_tratante', 'especialista', 'director', 'enfermero'])
);

-- Salud mental (restringido)
ALTER TABLE mental_health_records ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Salud mental visible para autenticados" 
ON mental_health_records FOR SELECT TO authenticated USING (true);

CREATE POLICY "Salud mental insertable por especialistas" 
ON mental_health_records FOR INSERT TO authenticated 
WITH CHECK (
    user_has_any_role(auth.uid(), ARRAY['admin', 'medico_tratante', 'especialista'])
);

-- Voluntades anticipadas
ALTER TABLE advance_directives ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Voluntades visibles para autenticados" 
ON advance_directives FOR SELECT TO authenticated USING (true);

CREATE POLICY "Voluntades insertables por personal clínico" 
ON advance_directives FOR INSERT TO authenticated 
WITH CHECK (
    user_has_any_role(auth.uid(), ARRAY['admin', 'medico_tratante', 'especialista', 'director'])
);

-- Diagnósticos de consulta
ALTER TABLE consultation_diagnoses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Diagnósticos visibles para autenticados" 
ON consultation_diagnoses FOR SELECT TO authenticated USING (true);

CREATE POLICY "Diagnósticos insertables por personal clínico" 
ON consultation_diagnoses FOR INSERT TO authenticated 
WITH CHECK (
    user_has_any_role(auth.uid(), ARRAY['admin', 'medico_tratante', 'especialista', 'director'])
);

-- Referencias médicas (ya tiene RLS de migración 007, actualizamos)
DROP POLICY IF EXISTS "Referencias visibles para centros involucrados" ON referrals;
DROP POLICY IF EXISTS "Referencias creables por médicos del centro" ON referrals;

CREATE POLICY "Referencias visibles para centros involucrados" 
ON referrals FOR SELECT TO authenticated 
USING (
    EXISTS (
        SELECT 1 FROM practitioner_roles
        WHERE user_id = auth.uid()
        AND health_center_id IN (referrals.from_center_id, referrals.to_center_id)
        AND is_active = true
    )
    OR user_has_any_role(auth.uid(), ARRAY['admin', 'director'])
);

CREATE POLICY "Referencias creables por personal clínico" 
ON referrals FOR INSERT TO authenticated 
WITH CHECK (
    user_has_any_role(auth.uid(), ARRAY['admin', 'medico_tratante', 'especialista', 'director'])
);

CREATE POLICY "Referencias actualizables por centros involucrados" 
ON referrals FOR UPDATE TO authenticated 
USING (
    EXISTS (
        SELECT 1 FROM practitioner_roles
        WHERE user_id = auth.uid()
        AND health_center_id IN (referrals.from_center_id, referrals.to_center_id)
        AND is_active = true
    )
    OR user_has_any_role(auth.uid(), ARRAY['admin', 'director'])
);

-- PractitionerRoles (gestión de asignaciones)
ALTER TABLE practitioner_roles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Roles visibles para autenticados" 
ON practitioner_roles FOR SELECT TO authenticated USING (true);

CREATE POLICY "Roles gestionables por admin" 
ON practitioner_roles FOR INSERT TO authenticated 
WITH CHECK (
    user_has_any_role(auth.uid(), ARRAY['admin', 'director'])
);

CREATE POLICY "Roles actualizables por admin" 
ON practitioner_roles FOR UPDATE TO authenticated 
USING (
    user_has_any_role(auth.uid(), ARRAY['admin', 'director'])
);
