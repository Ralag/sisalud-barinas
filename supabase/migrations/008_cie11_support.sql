-- ==============================================================================
-- Sistema Informático de Salud (SISALUD) - Venezuela
-- Archivo: 008_cie11_support.sql
-- Fecha: 2026-08-10
-- Descripción: Soporte para CIE-11 y configuración de usuario para versión de CIE preferida
-- ==============================================================================

-- 1. Añadir preferencia de versión CIE al perfil de usuario (CIE-10 o CIE-11)
ALTER TABLE user_profiles
ADD COLUMN preferred_icd_version TEXT NOT NULL DEFAULT '10' CHECK (preferred_icd_version IN ('10', '11'));

-- 2. Crear tabla de códigos CIE-11
CREATE TABLE icd11_codes (
    code TEXT PRIMARY KEY,
    description_es TEXT NOT NULL,
    chapter TEXT NOT NULL,
    chapter_title TEXT NOT NULL,
    block TEXT NOT NULL,
    block_title TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Índices para búsquedas rápidas
CREATE INDEX idx_icd11_description_es ON icd11_codes USING gin (to_tsvector('spanish', description_es));
CREATE INDEX idx_icd11_code ON icd11_codes (code);

-- 3. Función RPC unificada (o específica para CIE-11) para búsqueda Full Text Search
CREATE OR REPLACE FUNCTION search_icd11(search_query text, result_limit integer)
RETURNS SETOF icd11_codes AS $$
BEGIN
  RETURN QUERY
  SELECT *
  FROM icd11_codes
  WHERE to_tsvector('spanish', description_es) @@ to_tsquery('spanish', search_query)
  ORDER BY ts_rank(to_tsvector('spanish', description_es), to_tsquery('spanish', search_query)) DESC
  LIMIT result_limit;
END;
$$ LANGUAGE plpgsql;
