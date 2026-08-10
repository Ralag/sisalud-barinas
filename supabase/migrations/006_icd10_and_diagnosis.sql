-- ==============================================================================
-- SISALUD — Migración 006: CIE-10 + Sistema de Diagnóstico Avanzado
-- Fecha: 2026-08-10
-- ==============================================================================

-- ═══════════════════════════════════════════════════════
-- 1. TABLA MAESTRA CIE-10 (Clasificación Internacional de Enfermedades)
-- ═══════════════════════════════════════════════════════

CREATE TABLE IF NOT EXISTS icd10_codes (
    code TEXT PRIMARY KEY,
    description_es TEXT NOT NULL,
    chapter TEXT NOT NULL,
    chapter_title TEXT NOT NULL,
    block TEXT,
    block_title TEXT,
    is_category BOOLEAN DEFAULT false
);

-- Índice de búsqueda de texto completo en español
CREATE INDEX IF NOT EXISTS idx_icd10_description_fts 
    ON icd10_codes USING gin(to_tsvector('spanish', description_es));

-- Índice para búsqueda por patrón de código (LIKE 'J06%')
CREATE INDEX IF NOT EXISTS idx_icd10_code_pattern 
    ON icd10_codes (code text_pattern_ops);

-- ═══════════════════════════════════════════════════════
-- 2. EXPANDIR medical_records CON CAMPOS DE DIAGNÓSTICO AVANZADO
-- ═══════════════════════════════════════════════════════

ALTER TABLE medical_records
    ADD COLUMN IF NOT EXISTS diagnosis_type TEXT DEFAULT 'confirmado'
        CHECK (diagnosis_type IN ('confirmado', 'presuntivo', 'diferencial', 'sindromico')),
    ADD COLUMN IF NOT EXISTS diagnosis_severity TEXT DEFAULT 'leve'
        CHECK (diagnosis_severity IN ('leve', 'moderado', 'severo', 'critico')),
    ADD COLUMN IF NOT EXISTS referral_required BOOLEAN DEFAULT false,
    ADD COLUMN IF NOT EXISTS referral_specialty TEXT,
    ADD COLUMN IF NOT EXISTS referral_urgency TEXT 
        CHECK (referral_urgency IN ('electiva', 'prioritaria', 'urgente'));

-- ═══════════════════════════════════════════════════════
-- 3. TABLA DE DIAGNÓSTICOS MÚLTIPLES POR CONSULTA
-- ═══════════════════════════════════════════════════════

CREATE TABLE IF NOT EXISTS consultation_diagnoses (
    id BIGSERIAL PRIMARY KEY,
    medical_record_id BIGINT NOT NULL REFERENCES medical_records(id) ON DELETE CASCADE,
    icd10_code TEXT NOT NULL,
    description TEXT NOT NULL,
    diagnosis_role TEXT NOT NULL DEFAULT 'principal'
        CHECK (diagnosis_role IN ('principal', 'secundario', 'complicacion', 'comorbilidad')),
    diagnosis_type TEXT NOT NULL DEFAULT 'confirmado'
        CHECK (diagnosis_type IN ('confirmado', 'presuntivo', 'diferencial')),
    is_chronic BOOLEAN DEFAULT false,
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_consultation_dx_record 
    ON consultation_diagnoses(medical_record_id);
CREATE INDEX IF NOT EXISTS idx_consultation_dx_icd10 
    ON consultation_diagnoses(icd10_code);
CREATE INDEX IF NOT EXISTS idx_consultation_dx_role 
    ON consultation_diagnoses(diagnosis_role);

-- ═══════════════════════════════════════════════════════
-- 4. ÍNDICE DE BÚSQUEDA FULL-TEXT EN PACIENTES
-- ═══════════════════════════════════════════════════════

CREATE INDEX IF NOT EXISTS idx_patients_name_fts
    ON patients USING gin(
        to_tsvector('spanish', coalesce(first_name, '') || ' ' || coalesce(last_name, ''))
    );

-- Índice para búsqueda ILIKE por nombre
CREATE INDEX IF NOT EXISTS idx_patients_first_name_pattern
    ON patients (first_name text_pattern_ops);
CREATE INDEX IF NOT EXISTS idx_patients_last_name_pattern
    ON patients (last_name text_pattern_ops);

-- Ampliar entity_type de audit_log para incluir icd10
ALTER TABLE audit_log DROP CONSTRAINT IF EXISTS audit_log_entity_type_check;
ALTER TABLE audit_log ADD CONSTRAINT audit_log_entity_type_check
    CHECK (entity_type IN (
        'patient', 'medical_record', 'user', 'prescription', 'vaccination',
        'lab_result', 'imaging', 'hospitalization', 'emergency', 'surgery',
        'mental_health', 'consent', 'directive', 'icd10', 'consultation_diagnosis'
    ));

-- ═══════════════════════════════════════════════════════
-- 5. FUNCIÓN RPC PARA BÚSQUEDA CIE-10 CON FULL-TEXT SEARCH
-- ═══════════════════════════════════════════════════════

CREATE OR REPLACE FUNCTION search_icd10(search_query TEXT, result_limit INT DEFAULT 15)
RETURNS TABLE (
    code TEXT,
    description_es TEXT,
    chapter TEXT,
    chapter_title TEXT,
    block TEXT,
    block_title TEXT
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        ic.code,
        ic.description_es,
        ic.chapter,
        ic.chapter_title,
        ic.block,
        ic.block_title
    FROM icd10_codes ic
    WHERE to_tsvector('spanish', ic.description_es) @@ to_tsquery('spanish', search_query)
    ORDER BY 
        ts_rank(to_tsvector('spanish', ic.description_es), to_tsquery('spanish', search_query)) DESC,
        ic.code ASC
    LIMIT result_limit;
END;
$$ LANGUAGE plpgsql STABLE;
