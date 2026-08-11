require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Error: Faltan variables de entorno NEXT_PUBLIC_SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Subconjunto demostrativo del CIE-11
const icd11_demo_data = [
    {
        code: 'BA00',
        description_es: 'Hipertensión esencial',
        chapter: '11',
        chapter_title: 'Enfermedades del sistema circulatorio',
        block: 'Enfermedades hipertensivas',
        block_title: 'Enfermedades hipertensivas'
    },
    {
        code: 'BA00.Y',
        description_es: 'Otra hipertensión esencial especificada',
        chapter: '11',
        chapter_title: 'Enfermedades del sistema circulatorio',
        block: 'Enfermedades hipertensivas',
        block_title: 'Enfermedades hipertensivas'
    },
    {
        code: 'BA00.Z',
        description_es: 'Hipertensión esencial, sin especificación',
        chapter: '11',
        chapter_title: 'Enfermedades del sistema circulatorio',
        block: 'Enfermedades hipertensivas',
        block_title: 'Enfermedades hipertensivas'
    },
    {
        code: 'BA04',
        description_es: 'Hipertensión secundaria',
        chapter: '11',
        chapter_title: 'Enfermedades del sistema circulatorio',
        block: 'Enfermedades hipertensivas',
        block_title: 'Enfermedades hipertensivas'
    },
    {
        code: 'CA23',
        description_es: 'Asma',
        chapter: '12',
        chapter_title: 'Enfermedades del sistema respiratorio',
        block: 'Enfermedades crónicas de las vías respiratorias inferiores',
        block_title: 'Enfermedades crónicas de las vías respiratorias inferiores'
    },
    {
        code: 'CA23.0',
        description_es: 'Asma predominantemente alérgica',
        chapter: '12',
        chapter_title: 'Enfermedades del sistema respiratorio',
        block: 'Enfermedades crónicas de las vías respiratorias inferiores',
        block_title: 'Enfermedades crónicas de las vías respiratorias inferiores'
    },
    {
        code: '5A10',
        description_es: 'Diabetes mellitus tipo 1',
        chapter: '05',
        chapter_title: 'Enfermedades endocrinas, nutricionales o metabólicas',
        block: 'Diabetes mellitus',
        block_title: 'Diabetes mellitus'
    },
    {
        code: '5A11',
        description_es: 'Diabetes mellitus tipo 2',
        chapter: '05',
        chapter_title: 'Enfermedades endocrinas, nutricionales o metabólicas',
        block: 'Diabetes mellitus',
        block_title: 'Diabetes mellitus'
    },
    {
        code: '5A14',
        description_es: 'Diabetes mellitus, tipo no especificado',
        chapter: '05',
        chapter_title: 'Enfermedades endocrinas, nutricionales o metabólicas',
        block: 'Diabetes mellitus',
        block_title: 'Diabetes mellitus'
    }
];

async function seedICD11() {
    console.log('Iniciando carga de datos CIE-11 (Demo)...');
    
    // Check if table exists by doing a simple select
    const { error: checkError } = await supabase.from('icd11_codes').select('code').limit(1);
    
    if (checkError) {
        console.error('Error: La tabla icd11_codes no existe o no se puede acceder.', checkError.message);
        console.error('Asegúrese de ejecutar la migración 008_cie11_support.sql primero.');
        process.exit(1);
    }
    
    const { error } = await supabase
        .from('icd11_codes')
        .upsert(icd11_demo_data, { onConflict: 'code' });
        
    if (error) {
        console.error('Error insertando datos CIE-11:', error);
    } else {
        console.log(`¡Carga completada! Se insertaron/actualizaron ${icd11_demo_data.length} códigos CIE-11 de prueba.`);
    }
}

seedICD11();
