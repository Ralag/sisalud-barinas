import { apiHandler } from '@/lib/utils/apiHandler';
import { logger } from '@/lib/utils/logger';

export default apiHandler({
    GET: async (req, res, supabase) => {
        const { q, limit = 15 } = req.query;

        if (!q || q.length < 2) {
            return res.status(200).json([]);
        }

        const searchLimit = Math.min(parseInt(limit) || 15, 50);
        const query = q.trim();

        // Detect if query looks like a code (starts with letter + digit)
        const isCodeSearch = /^[A-Z]\d/i.test(query);

        let data, error;

        if (isCodeSearch) {
            // Search by code prefix (e.g., "E11", "J06")
            ({ data, error } = await supabase
                .from('icd10_codes')
                .select('code, description_es, chapter, chapter_title, block, block_title')
                .ilike('code', `${query.toUpperCase()}%`)
                .order('code')
                .limit(searchLimit));
        } else {
            // Full-text search on Spanish description
            // First try: plainto_tsquery for simple terms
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
                .rpc('search_icd10', { search_query: searchTerms, result_limit: searchLimit }));

            // Fallback to ILIKE if RPC doesn't exist or fails
            if (error) {
                const ilikePattern = `%${query}%`;
                ({ data, error } = await supabase
                    .from('icd10_codes')
                    .select('code, description_es, chapter, chapter_title, block, block_title')
                    .ilike('description_es', ilikePattern)
                    .order('code')
                    .limit(searchLimit));
            }
        }

        if (error) {
            logger.error('ICD-10 search error:', error);
            return res.status(500).json({ error: 'Error en búsqueda CIE-10' });
        }

        return res.status(200).json(data || []);
    }
});
