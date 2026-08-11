import { apiHandler } from '@/lib/utils/apiHandler';
import { logger } from '@/lib/utils/logger';

export default apiHandler({
    GET: async (req, res, supabase) => {
        const { q, limit = 15, v = '10' } = req.query;

        if (!q || q.length < 2) {
            return res.status(200).json([]);
        }

        const searchLimit = Math.min(parseInt(limit) || 15, 50);
        const query = q.trim();

        const isCodeSearch = /^[A-Z]\d/i.test(query) || (v === '11' && /^[A-Z0-9]{4}/i.test(query));
        const tableName = v === '11' ? 'icd11_codes' : 'icd10_codes';
        const rpcName = v === '11' ? 'search_icd11' : 'search_icd10';

        let data, error;

        if (isCodeSearch) {
            ({ data, error } = await supabase
                .from(tableName)
                .select('code, description_es, chapter, chapter_title, block, block_title')
                .ilike('code', `${query.toUpperCase()}%`)
                .order('code')
                .limit(searchLimit));
        } else {
            const searchTerms = query
                .toLowerCase()
                .replace(/[^\w\sáéíóúñü]/g, '')
                .split(/\s+/)
                .filter(t => t.length > 1)
                .map(t => `${t}:*`)
                .join(' & ');

            if (!searchTerms) {
                return res.status(200).json([]);
            }

            ({ data, error } = await supabase
                .rpc(rpcName, { search_query: searchTerms, result_limit: searchLimit }));

            // Fallback to ILIKE if RPC doesn't exist
            if (error) {
                const ilikePattern = `%${query}%`;
                ({ data, error } = await supabase
                    .from(tableName)
                    .select('code, description_es, chapter, chapter_title, block, block_title')
                    .or(`description_es.ilike.${ilikePattern},code.ilike.${ilikePattern}`)
                    .order('code')
                    .limit(searchLimit));
            }
        }

        if (error) {
            logger.error(`ICD-${v} search error:`, error);
            // Si la tabla no existe aún (error 42P01)
            if (error.code === '42P01') {
                return res.status(200).json([{
                    code: 'DB_ERROR',
                    description_es: 'Base de datos CIE pendiente de migración. Ejecuta los scripts SQL en tu Supabase.',
                    chapter: 'SISTEMA',
                    isError: true
                }]);
            }
            return res.status(500).json({ error: `Error en búsqueda CIE-${v}` });
        }

        return res.status(200).json(data || []);
    }
});
