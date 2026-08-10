const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');
const https = require('https');
require('dotenv').config({ path: path.resolve(__dirname, '../.env.local') });

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!SUPABASE_URL || !SUPABASE_KEY) {
    console.error("❌ Faltan las variables de entorno de Supabase.");
    process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const JSON_URL = 'https://raw.githubusercontent.com/cheycron/cie10/master/dist/js/database.json';

function downloadJSON(url) {
    return new Promise((resolve, reject) => {
        https.get(url, (res) => {
            let data = '';
            res.on('data', (chunk) => { data += chunk; });
            res.on('end', () => {
                try {
                    resolve(JSON.parse(data));
                } catch (e) {
                    reject(e);
                }
            });
        }).on('error', reject);
    });
}

function cleanText(id, text) {
    // Remove the "A00-A09. " or "A00X. " prefix from the text
    const prefix1 = id + '. ';
    const prefix2 = id + ' ';
    if (text.startsWith(prefix1)) return text.substring(prefix1.length).trim();
    if (text.startsWith(prefix2)) return text.substring(prefix2.length).trim();
    return text.trim();
}

function normalizeCode(id) {
    // Some JSON sources use 'X' to pad 3-char codes (e.g., A00X -> A00)
    if (id.length === 4 && id.endsWith('X')) {
        return id.substring(0, 3);
    }
    // Convert A001 to A00.1 for standard ICD-10 format
    if (id.length > 3 && !id.includes('-')) {
        return id.substring(0, 3) + '.' + id.substring(3);
    }
    return id;
}

async function seed() {
    console.log("📥 Descargando catálogo completo CIE-10 (~14,000+ códigos)...");
    
    let rawData;
    try {
        rawData = await downloadJSON(JSON_URL);
    } catch (err) {
        console.error("❌ Error descargando JSON:", err);
        return;
    }

    const flatCodes = [];
    
    // Parse the nested structure
    // Chapters
    for (const chapter of rawData) {
        const chapterCode = chapter.id;
        const chapterTitle = cleanText(chapterCode, chapter.text);
        
        if (!chapter.nodes) continue;
        
        // Blocks
        for (const block of chapter.nodes) {
            const blockCode = block.id;
            const blockTitle = cleanText(blockCode, block.text);
            
            if (!block.nodes) continue;
            
            // Categories
            for (const category of block.nodes) {
                const categoryCode = normalizeCode(category.id);
                const categoryTitle = cleanText(category.id, category.text);
                
                flatCodes.push({
                    code: categoryCode,
                    description_es: categoryTitle,
                    chapter: chapterCode,
                    chapter_title: chapterTitle,
                    block: blockCode,
                    block_title: blockTitle,
                    is_category: true
                });
                
                if (!category.nodes) continue;
                
                // Subcategories (4+ characters)
                for (const sub of category.nodes) {
                    const subCode = normalizeCode(sub.id);
                    const subTitle = cleanText(sub.id, sub.text);
                    
                    flatCodes.push({
                        code: subCode,
                        description_es: subTitle,
                        chapter: chapterCode,
                        chapter_title: chapterTitle,
                        block: blockCode,
                        block_title: blockTitle,
                        is_category: false
                    });
                }
            }
        }
    }

    console.log(`✅ Procesados ${flatCodes.length} códigos CIE-10.`);
    
    // Insert into Supabase in batches
    console.log("📤 Subiendo a Supabase en lotes de 500...");
    const BATCH_SIZE = 500;
    
    for (let i = 0; i < flatCodes.length; i += BATCH_SIZE) {
        const batch = flatCodes.slice(i, i + BATCH_SIZE);
        const { error } = await supabase
            .from('icd10_codes')
            .upsert(batch, { onConflict: 'code', ignoreDuplicates: true });
            
        if (error) {
            console.error(`❌ Error en el lote ${i} - ${i + batch.length}:`, error.message);
        } else {
            console.log(`✅ Lote subido: ${i} a ${i + batch.length}`);
        }
    }
    
    console.log(`🎉 ¡Proceso completado! Se cargaron ~${flatCodes.length} códigos en tu base de datos.`);
}

seed();
