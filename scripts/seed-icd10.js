require('dotenv').config({ path: '../.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Error: Faltan las variables de entorno de Supabase.');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

const icd10Codes = [
  {
    "code": "A00",
    "description_es": "Cólera",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": true
  },
  {
    "code": "A00.0",
    "description_es": "Cólera debido a Vibrio cholerae O1, biotipo cholerae",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A00.1",
    "description_es": "Cólera debido a Vibrio cholerae O1, biotipo eltor",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A00.9",
    "description_es": "Cólera, no especificado",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A01",
    "description_es": "Fiebres tifoidea y paratifoidea",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": true
  },
  {
    "code": "A01.0",
    "description_es": "Fiebre tifoidea",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A01.1",
    "description_es": "Fiebre paratifoidea A",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A01.2",
    "description_es": "Fiebre paratifoidea B",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A01.3",
    "description_es": "Fiebre paratifoidea C",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A01.4",
    "description_es": "Fiebre paratifoidea, no especificada",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A02",
    "description_es": "Otras infecciones por Salmonella",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": true
  },
  {
    "code": "A02.0",
    "description_es": "Enteritis por salmonella",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A02.1",
    "description_es": "Septicemia por salmonella",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A02.2",
    "description_es": "Infecciones localizadas por salmonella",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A02.8",
    "description_es": "Otras infecciones especificadas por salmonella",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A02.9",
    "description_es": "Infección por salmonella, no especificada",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A03",
    "description_es": "Shigelosis",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": true
  },
  {
    "code": "A03.0",
    "description_es": "Shigelosis debida a Shigella dysenteriae",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A03.1",
    "description_es": "Shigelosis debida a Shigella flexneri",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A03.2",
    "description_es": "Shigelosis debida a Shigella boydii",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A03.3",
    "description_es": "Shigelosis debida a Shigella sonnei",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A03.8",
    "description_es": "Otras shigelosis",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A03.9",
    "description_es": "Shigelosis, no especificada",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A04",
    "description_es": "Otras infecciones intestinales bacterianas",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": true
  },
  {
    "code": "A04.0",
    "description_es": "Infección por Escherichia coli enteropatógena",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A04.1",
    "description_es": "Infección por Escherichia coli enterotoxigénica",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A04.2",
    "description_es": "Infección por Escherichia coli enteroinvasiva",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A04.3",
    "description_es": "Infección por Escherichia coli enterohemorrágica",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A04.4",
    "description_es": "Otras infecciones intestinales por Escherichia coli",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A04.5",
    "description_es": "Enteritis por Campylobacter",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A04.6",
    "description_es": "Enteritis debida a Yersinia enterocolitica",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A04.7",
    "description_es": "Enterocolitis debida a Clostridium difficile",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A04.8",
    "description_es": "Otras infecciones intestinales bacterianas especificadas",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A04.9",
    "description_es": "Infección intestinal bacteriana, no especificada",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A05",
    "description_es": "Otras intoxicaciones alimentarias bacterianas",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": true
  },
  {
    "code": "A05.0",
    "description_es": "Intoxicación alimentaria estafilocócica",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A05.1",
    "description_es": "Botulismo",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A05.2",
    "description_es": "Intoxicación alimentaria debida a Clostridium perfringens",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A05.3",
    "description_es": "Intoxicación alimentaria debida a Vibrio parahaemolyticus",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A05.4",
    "description_es": "Intoxicación alimentaria debida a Bacillus cereus",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A05.8",
    "description_es": "Otras intoxicaciones alimentarias bacterianas especificadas",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A05.9",
    "description_es": "Intoxicación alimentaria bacteriana, no especificada",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A06",
    "description_es": "Amebiasis",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": true
  },
  {
    "code": "A06.0",
    "description_es": "Disentería amebiana aguda",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A06.1",
    "description_es": "Amebiasis intestinal crónica",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A06.2",
    "description_es": "Colitis amebiana no disentérica",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A06.3",
    "description_es": "Ameboma intestinal",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A06.4",
    "description_es": "Absceso amebiano del hígado",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A06.5",
    "description_es": "Absceso amebiano del pulmón",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A06.6",
    "description_es": "Absceso amebiano del cerebro",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A06.7",
    "description_es": "Amebiasis cutánea",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A06.8",
    "description_es": "Infección amebiana de otras localizaciones",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A06.9",
    "description_es": "Amebiasis, no especificada",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A07",
    "description_es": "Otras enfermedades intestinales debidas a protozoarios",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": true
  },
  {
    "code": "A07.0",
    "description_es": "Balantidiasis",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A07.1",
    "description_es": "Giardiasis [lambliasis]",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A07.2",
    "description_es": "Criptosporidiosis",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A07.3",
    "description_es": "Isosporiasis",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A07.8",
    "description_es": "Otras enfermedades intestinales especificadas debidas a protozoarios",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A07.9",
    "description_es": "Enfermedad intestinal debida a protozoarios, no especificada",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A08",
    "description_es": "Infecciones intestinales debidas a virus y otros organismos especificados",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": true
  },
  {
    "code": "A08.0",
    "description_es": "Enteritis debida a rotavirus",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A08.1",
    "description_es": "Gastroenteropatía aguda debida al agente de Norwalk",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A08.2",
    "description_es": "Enteritis debida a adenovirus",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A08.3",
    "description_es": "Otras enteritis virales",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A08.4",
    "description_es": "Infección intestinal viral, sin otra especificación",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A08.5",
    "description_es": "Otras infecciones intestinales especificadas",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A09",
    "description_es": "Diarrea y gastroenteritis de presunto origen infeccioso",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": true
  },
  {
    "code": "A09.0",
    "description_es": "Otras y las no especificadas gastroenteritis y colitis de origen infeccioso",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A09.9",
    "description_es": "Gastroenteritis y colitis de origen no especificado",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A00-A09",
    "block_title": "Enfermedades infecciosas intestinales",
    "is_category": false
  },
  {
    "code": "A15",
    "description_es": "Tuberculosis respiratoria, confirmada bacteriológica e histológicamente",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": true
  },
  {
    "code": "A15.0",
    "description_es": "Tuberculosis del pulmón, confirmada por hallazgo microscópico del bacilo tuberculoso en esputo",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": false
  },
  {
    "code": "A15.1",
    "description_es": "Tuberculosis del pulmón, confirmada unicamente por cultivo",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": false
  },
  {
    "code": "A15.2",
    "description_es": "Tuberculosis del pulmón, confirmada histológicamente",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": false
  },
  {
    "code": "A15.3",
    "description_es": "Tuberculosis del pulmón, confirmada por medios no especificados",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": false
  },
  {
    "code": "A15.4",
    "description_es": "Tuberculosis de los ganglios linfáticos intratorácicos, confirmada",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": false
  },
  {
    "code": "A15.5",
    "description_es": "Tuberculosis de laringe, tráquea y bronquios, confirmada",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": false
  },
  {
    "code": "A15.6",
    "description_es": "Pleuresía tuberculosa, confirmada",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": false
  },
  {
    "code": "A15.7",
    "description_es": "Tuberculosis respiratoria primaria, confirmada",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": false
  },
  {
    "code": "A15.8",
    "description_es": "Otras tuberculosis respiratorias, confirmadas",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": false
  },
  {
    "code": "A15.9",
    "description_es": "Tuberculosis respiratoria no especificada, confirmada",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": false
  },
  {
    "code": "A16",
    "description_es": "Tuberculosis respiratoria, no confirmada",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": true
  },
  {
    "code": "A16.0",
    "description_es": "Tuberculosis del pulmón, con examen bacteriológico e histológico negativo",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": false
  },
  {
    "code": "A16.1",
    "description_es": "Tuberculosis del pulmón, sin examen bacteriológico ni histológico",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": false
  },
  {
    "code": "A16.2",
    "description_es": "Tuberculosis del pulmón, sin mención de confirmación",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": false
  },
  {
    "code": "A16.9",
    "description_es": "Tuberculosis respiratoria no especificada, sin mención de confirmación",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": false
  },
  {
    "code": "A17",
    "description_es": "Tuberculosis del sistema nervioso",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": true
  },
  {
    "code": "A17.0",
    "description_es": "Meningitis tuberculosa",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": false
  },
  {
    "code": "A17.1",
    "description_es": "Tuberculoma meníngeo",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": false
  },
  {
    "code": "A17.8",
    "description_es": "Otras tuberculosis del sistema nervioso",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": false
  },
  {
    "code": "A17.9",
    "description_es": "Tuberculosis del sistema nervioso, no especificada",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": false
  },
  {
    "code": "A18",
    "description_es": "Tuberculosis de otros órganos",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": true
  },
  {
    "code": "A18.0",
    "description_es": "Tuberculosis de huesos y articulaciones",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": false
  },
  {
    "code": "A18.1",
    "description_es": "Tuberculosis del aparato genitourinario",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": false
  },
  {
    "code": "A18.2",
    "description_es": "Linfadenopatía periférica tuberculosa",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": false
  },
  {
    "code": "A18.3",
    "description_es": "Tuberculosis de los intestinos, el peritoneo y los ganglios mesentéricos",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": false
  },
  {
    "code": "A18.4",
    "description_es": "Tuberculosis de la piel y el tejido subcutáneo",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": false
  },
  {
    "code": "A18.5",
    "description_es": "Tuberculosis del ojo",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": false
  },
  {
    "code": "A18.6",
    "description_es": "Tuberculosis del oído",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": false
  },
  {
    "code": "A18.7",
    "description_es": "Tuberculosis de glándulas suprarrenales",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": false
  },
  {
    "code": "A18.8",
    "description_es": "Tuberculosis de otros órganos especificados",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": false
  },
  {
    "code": "A19",
    "description_es": "Tuberculosis miliar",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": true
  },
  {
    "code": "A19.0",
    "description_es": "Tuberculosis miliar aguda de un solo sitio especificado",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": false
  },
  {
    "code": "A19.1",
    "description_es": "Tuberculosis miliar aguda de sitios múltiples",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": false
  },
  {
    "code": "A19.2",
    "description_es": "Tuberculosis miliar aguda, no especificada",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": false
  },
  {
    "code": "A19.8",
    "description_es": "Otras tuberculosis miliares",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": false
  },
  {
    "code": "A19.9",
    "description_es": "Tuberculosis miliar, no especificada",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A15-A19",
    "block_title": "Tuberculosis",
    "is_category": false
  },
  {
    "code": "A30",
    "description_es": "Lepra [enfermedad de Hansen]",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": true
  },
  {
    "code": "A30.0",
    "description_es": "Lepra indeterminada",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A30.1",
    "description_es": "Lepra tuberculoide",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A30.2",
    "description_es": "Lepra tuberculoide borderline",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A30.3",
    "description_es": "Lepra borderline",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A30.4",
    "description_es": "Lepra lepromatosa borderline",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A30.5",
    "description_es": "Lepra lepromatosa",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A30.8",
    "description_es": "Otras formas de lepra",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A30.9",
    "description_es": "Lepra, no especificada",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A33",
    "description_es": "Tétanos neonatal",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": true
  },
  {
    "code": "A34",
    "description_es": "Tétanos obstétrico",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": true
  },
  {
    "code": "A35",
    "description_es": "Otros tétanos",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": true
  },
  {
    "code": "A36",
    "description_es": "Difteria",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": true
  },
  {
    "code": "A36.0",
    "description_es": "Difteria faríngea",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A36.1",
    "description_es": "Difteria nasofaríngea",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A36.2",
    "description_es": "Difteria laríngea",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A36.3",
    "description_es": "Difteria cutánea",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A36.8",
    "description_es": "Otras difterias",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A36.9",
    "description_es": "Difteria, no especificada",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A37",
    "description_es": "Tos ferina",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": true
  },
  {
    "code": "A37.0",
    "description_es": "Tos ferina debida a Bordetella pertussis",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A37.1",
    "description_es": "Tos ferina debida a Bordetella parapertussis",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A37.8",
    "description_es": "Tos ferina debida a otras especies de Bordetella",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A37.9",
    "description_es": "Tos ferina, no especificada",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A39",
    "description_es": "Infección meningocócica",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": true
  },
  {
    "code": "A39.0",
    "description_es": "Meningitis meningocócica",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A39.1",
    "description_es": "Síndrome de Waterhouse-Friderichsen",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A39.2",
    "description_es": "Meningococcemia aguda",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A39.3",
    "description_es": "Meningococcemia crónica",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A39.4",
    "description_es": "Meningococcemia, no especificada",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A39.5",
    "description_es": "Enfermedad cardíaca meningocócica",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A39.8",
    "description_es": "Otras infecciones meningocócicas",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A39.9",
    "description_es": "Infección meningocócica, no especificada",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A40",
    "description_es": "Septicemia estreptocócica",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": true
  },
  {
    "code": "A40.0",
    "description_es": "Septicemia debida a estreptococo del grupo A",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A40.1",
    "description_es": "Septicemia debida a estreptococo del grupo B",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A40.2",
    "description_es": "Septicemia debida a estreptococo del grupo D",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A40.3",
    "description_es": "Septicemia debida a Streptococcus pneumoniae",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A40.8",
    "description_es": "Otras septicemias estreptocócicas",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A40.9",
    "description_es": "Septicemia estreptocócica, no especificada",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A41",
    "description_es": "Otras septicemias",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": true
  },
  {
    "code": "A41.0",
    "description_es": "Septicemia debida a Staphylococcus aureus",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A41.1",
    "description_es": "Septicemia debida a otros estafilococos especificados",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A41.2",
    "description_es": "Septicemia debida a estafilococo no especificado",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A41.3",
    "description_es": "Septicemia debida a Haemophilus influenzae",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A41.4",
    "description_es": "Septicemia debida a anaerobios",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A41.5",
    "description_es": "Septicemia debida a otros organismos gramnegativos",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A41.8",
    "description_es": "Otras septicemias especificadas",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A41.9",
    "description_es": "Septicemia, no especificada",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A30-A49",
    "block_title": "Otras enfermedades bacterianas",
    "is_category": false
  },
  {
    "code": "A90",
    "description_es": "Dengue [dengue clásico]",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A90-A99",
    "block_title": "Fiebres virales transmitidas por artrópodos y fiebres virales hemorrágicas",
    "is_category": true
  },
  {
    "code": "A91",
    "description_es": "Fiebre del dengue hemorrágico",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A90-A99",
    "block_title": "Fiebres virales transmitidas por artrópodos y fiebres virales hemorrágicas",
    "is_category": true
  },
  {
    "code": "A92",
    "description_es": "Otras fiebres virales transmitidas por mosquitos",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A90-A99",
    "block_title": "Fiebres virales transmitidas por artrópodos y fiebres virales hemorrágicas",
    "is_category": true
  },
  {
    "code": "A92.0",
    "description_es": "Enfermedad por virus Chikungunya",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A90-A99",
    "block_title": "Fiebres virales transmitidas por artrópodos y fiebres virales hemorrágicas",
    "is_category": false
  },
  {
    "code": "A92.1",
    "description_es": "Fiebre de O'nyong-nyong",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A90-A99",
    "block_title": "Fiebres virales transmitidas por artrópodos y fiebres virales hemorrágicas",
    "is_category": false
  },
  {
    "code": "A92.2",
    "description_es": "Fiebre equina venezolana",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A90-A99",
    "block_title": "Fiebres virales transmitidas por artrópodos y fiebres virales hemorrágicas",
    "is_category": false
  },
  {
    "code": "A92.3",
    "description_es": "Infección por virus del Nilo Occidental",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A90-A99",
    "block_title": "Fiebres virales transmitidas por artrópodos y fiebres virales hemorrágicas",
    "is_category": false
  },
  {
    "code": "A92.4",
    "description_es": "Fiebre del Valle del Rift",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A90-A99",
    "block_title": "Fiebres virales transmitidas por artrópodos y fiebres virales hemorrágicas",
    "is_category": false
  },
  {
    "code": "A92.5",
    "description_es": "Enfermedad por virus Zika",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A90-A99",
    "block_title": "Fiebres virales transmitidas por artrópodos y fiebres virales hemorrágicas",
    "is_category": false
  },
  {
    "code": "A92.8",
    "description_es": "Otras fiebres virales especificadas transmitidas por mosquitos",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A90-A99",
    "block_title": "Fiebres virales transmitidas por artrópodos y fiebres virales hemorrágicas",
    "is_category": false
  },
  {
    "code": "A92.9",
    "description_es": "Fiebre viral transmitida por mosquitos, sin otra especificación",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A90-A99",
    "block_title": "Fiebres virales transmitidas por artrópodos y fiebres virales hemorrágicas",
    "is_category": false
  },
  {
    "code": "A95",
    "description_es": "Fiebre amarilla",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A90-A99",
    "block_title": "Fiebres virales transmitidas por artrópodos y fiebres virales hemorrágicas",
    "is_category": true
  },
  {
    "code": "A95.0",
    "description_es": "Fiebre amarilla selvática",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A90-A99",
    "block_title": "Fiebres virales transmitidas por artrópodos y fiebres virales hemorrágicas",
    "is_category": false
  },
  {
    "code": "A95.1",
    "description_es": "Fiebre amarilla urbana",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A90-A99",
    "block_title": "Fiebres virales transmitidas por artrópodos y fiebres virales hemorrágicas",
    "is_category": false
  },
  {
    "code": "A95.9",
    "description_es": "Fiebre amarilla, no especificada",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A90-A99",
    "block_title": "Fiebres virales transmitidas por artrópodos y fiebres virales hemorrágicas",
    "is_category": false
  },
  {
    "code": "A97",
    "description_es": "Dengue",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A90-A99",
    "block_title": "Fiebres virales transmitidas por artrópodos y fiebres virales hemorrágicas",
    "is_category": true
  },
  {
    "code": "A97.0",
    "description_es": "Dengue sin signos de alarma",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A90-A99",
    "block_title": "Fiebres virales transmitidas por artrópodos y fiebres virales hemorrágicas",
    "is_category": false
  },
  {
    "code": "A97.1",
    "description_es": "Dengue con signos de alarma",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A90-A99",
    "block_title": "Fiebres virales transmitidas por artrópodos y fiebres virales hemorrágicas",
    "is_category": false
  },
  {
    "code": "A97.2",
    "description_es": "Dengue grave",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A90-A99",
    "block_title": "Fiebres virales transmitidas por artrópodos y fiebres virales hemorrágicas",
    "is_category": false
  },
  {
    "code": "A97.9",
    "description_es": "Dengue, no especificado",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "A90-A99",
    "block_title": "Fiebres virales transmitidas por artrópodos y fiebres virales hemorrágicas",
    "is_category": false
  },
  {
    "code": "B50",
    "description_es": "Paludismo [malaria] por Plasmodium falciparum",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "B50-B64",
    "block_title": "Enfermedades debidas a protozoarios",
    "is_category": true
  },
  {
    "code": "B50.0",
    "description_es": "Paludismo por Plasmodium falciparum con complicaciones cerebrales",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "B50-B64",
    "block_title": "Enfermedades debidas a protozoarios",
    "is_category": false
  },
  {
    "code": "B50.8",
    "description_es": "Otro paludismo grave y complicado por Plasmodium falciparum",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "B50-B64",
    "block_title": "Enfermedades debidas a protozoarios",
    "is_category": false
  },
  {
    "code": "B50.9",
    "description_es": "Paludismo por Plasmodium falciparum, no especificado",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "B50-B64",
    "block_title": "Enfermedades debidas a protozoarios",
    "is_category": false
  },
  {
    "code": "B51",
    "description_es": "Paludismo [malaria] por Plasmodium vivax",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "B50-B64",
    "block_title": "Enfermedades debidas a protozoarios",
    "is_category": true
  },
  {
    "code": "B51.0",
    "description_es": "Paludismo por Plasmodium vivax con ruptura esplénica",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "B50-B64",
    "block_title": "Enfermedades debidas a protozoarios",
    "is_category": false
  },
  {
    "code": "B51.8",
    "description_es": "Paludismo por Plasmodium vivax con otras complicaciones",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "B50-B64",
    "block_title": "Enfermedades debidas a protozoarios",
    "is_category": false
  },
  {
    "code": "B51.9",
    "description_es": "Paludismo por Plasmodium vivax, sin complicaciones",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "B50-B64",
    "block_title": "Enfermedades debidas a protozoarios",
    "is_category": false
  },
  {
    "code": "B52",
    "description_es": "Paludismo [malaria] por Plasmodium malariae",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "B50-B64",
    "block_title": "Enfermedades debidas a protozoarios",
    "is_category": true
  },
  {
    "code": "B52.0",
    "description_es": "Paludismo por Plasmodium malariae con nefropatía",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "B50-B64",
    "block_title": "Enfermedades debidas a protozoarios",
    "is_category": false
  },
  {
    "code": "B52.8",
    "description_es": "Paludismo por Plasmodium malariae con otras complicaciones",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "B50-B64",
    "block_title": "Enfermedades debidas a protozoarios",
    "is_category": false
  },
  {
    "code": "B52.9",
    "description_es": "Paludismo por Plasmodium malariae, sin complicaciones",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "B50-B64",
    "block_title": "Enfermedades debidas a protozoarios",
    "is_category": false
  },
  {
    "code": "B53",
    "description_es": "Otro paludismo [malaria] confirmado parasitológicamente",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "B50-B64",
    "block_title": "Enfermedades debidas a protozoarios",
    "is_category": true
  },
  {
    "code": "B53.0",
    "description_es": "Paludismo por Plasmodium ovale",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "B50-B64",
    "block_title": "Enfermedades debidas a protozoarios",
    "is_category": false
  },
  {
    "code": "B53.1",
    "description_es": "Paludismo por plasmodios de los simios",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "B50-B64",
    "block_title": "Enfermedades debidas a protozoarios",
    "is_category": false
  },
  {
    "code": "B53.8",
    "description_es": "Otro paludismo confirmado parasitológicamente, no clasificado en otra parte",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "B50-B64",
    "block_title": "Enfermedades debidas a protozoarios",
    "is_category": false
  },
  {
    "code": "B54",
    "description_es": "Paludismo [malaria] no especificado",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "B50-B64",
    "block_title": "Enfermedades debidas a protozoarios",
    "is_category": true
  },
  {
    "code": "B55",
    "description_es": "Leishmaniasis",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "B50-B64",
    "block_title": "Enfermedades debidas a protozoarios",
    "is_category": true
  },
  {
    "code": "B55.0",
    "description_es": "Leishmaniasis visceral",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "B50-B64",
    "block_title": "Enfermedades debidas a protozoarios",
    "is_category": false
  },
  {
    "code": "B55.1",
    "description_es": "Leishmaniasis cutánea",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "B50-B64",
    "block_title": "Enfermedades debidas a protozoarios",
    "is_category": false
  },
  {
    "code": "B55.2",
    "description_es": "Leishmaniasis mucocutánea",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "B50-B64",
    "block_title": "Enfermedades debidas a protozoarios",
    "is_category": false
  },
  {
    "code": "B55.9",
    "description_es": "Leishmaniasis, no especificada",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "B50-B64",
    "block_title": "Enfermedades debidas a protozoarios",
    "is_category": false
  },
  {
    "code": "B56",
    "description_es": "Tripanosomiasis africana",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "B50-B64",
    "block_title": "Enfermedades debidas a protozoarios",
    "is_category": true
  },
  {
    "code": "B56.0",
    "description_es": "Tripanosomiasis gambiense",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "B50-B64",
    "block_title": "Enfermedades debidas a protozoarios",
    "is_category": false
  },
  {
    "code": "B56.1",
    "description_es": "Tripanosomiasis rhodesiense",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "B50-B64",
    "block_title": "Enfermedades debidas a protozoarios",
    "is_category": false
  },
  {
    "code": "B56.9",
    "description_es": "Tripanosomiasis africana, no especificada",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "B50-B64",
    "block_title": "Enfermedades debidas a protozoarios",
    "is_category": false
  },
  {
    "code": "B57",
    "description_es": "Enfermedad de Chagas",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "B50-B64",
    "block_title": "Enfermedades debidas a protozoarios",
    "is_category": true
  },
  {
    "code": "B57.0",
    "description_es": "Enfermedad de Chagas aguda con compromiso del corazón",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "B50-B64",
    "block_title": "Enfermedades debidas a protozoarios",
    "is_category": false
  },
  {
    "code": "B57.1",
    "description_es": "Enfermedad de Chagas aguda sin compromiso del corazón",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "B50-B64",
    "block_title": "Enfermedades debidas a protozoarios",
    "is_category": false
  },
  {
    "code": "B57.2",
    "description_es": "Enfermedad de Chagas (crónica) con compromiso del corazón",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "B50-B64",
    "block_title": "Enfermedades debidas a protozoarios",
    "is_category": false
  },
  {
    "code": "B57.3",
    "description_es": "Enfermedad de Chagas (crónica) con compromiso del sistema digestivo",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "B50-B64",
    "block_title": "Enfermedades debidas a protozoarios",
    "is_category": false
  },
  {
    "code": "B57.4",
    "description_es": "Enfermedad de Chagas (crónica) con compromiso del sistema nervioso",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "B50-B64",
    "block_title": "Enfermedades debidas a protozoarios",
    "is_category": false
  },
  {
    "code": "B57.5",
    "description_es": "Enfermedad de Chagas (crónica) con compromiso de otros órganos",
    "chapter": "I",
    "chapter_title": "Ciertas enfermedades infecciosas y parasitarias",
    "block": "B50-B64",
    "block_title": "Enfermedades debidas a protozoarios",
    "is_category": false
  },
  {
    "code": "E10",
    "description_es": "Diabetes mellitus insulinodependiente",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": true
  },
  {
    "code": "E10.0",
    "description_es": "Con coma",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E10.1",
    "description_es": "Con cetoacidosis",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E10.2",
    "description_es": "Con complicaciones renales",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E10.3",
    "description_es": "Con complicaciones oftálmicas",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E10.4",
    "description_es": "Con complicaciones neurológicas",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E10.5",
    "description_es": "Con complicaciones circulatorias periféricas",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E10.6",
    "description_es": "Con otras complicaciones especificadas",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E10.7",
    "description_es": "Con complicaciones múltiples",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E10.8",
    "description_es": "Con complicaciones no especificadas",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E10.9",
    "description_es": "Sin mención de complicación",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E11",
    "description_es": "Diabetes mellitus no insulinodependiente",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": true
  },
  {
    "code": "E11.0",
    "description_es": "Con coma",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E11.1",
    "description_es": "Con cetoacidosis",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E11.2",
    "description_es": "Con complicaciones renales",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E11.3",
    "description_es": "Con complicaciones oftálmicas",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E11.4",
    "description_es": "Con complicaciones neurológicas",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E11.5",
    "description_es": "Con complicaciones circulatorias periféricas",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E11.6",
    "description_es": "Con otras complicaciones especificadas",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E11.7",
    "description_es": "Con complicaciones múltiples",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E11.8",
    "description_es": "Con complicaciones no especificadas",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E11.9",
    "description_es": "Sin mención de complicación",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E12",
    "description_es": "Diabetes mellitus asociada con desnutrición",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": true
  },
  {
    "code": "E12.0",
    "description_es": "Con coma",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E12.1",
    "description_es": "Con cetoacidosis",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E12.2",
    "description_es": "Con complicaciones renales",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E12.3",
    "description_es": "Con complicaciones oftálmicas",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E12.4",
    "description_es": "Con complicaciones neurológicas",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E12.5",
    "description_es": "Con complicaciones circulatorias periféricas",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E12.6",
    "description_es": "Con otras complicaciones especificadas",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E12.7",
    "description_es": "Con complicaciones múltiples",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E12.8",
    "description_es": "Con complicaciones no especificadas",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E12.9",
    "description_es": "Sin mención de complicación",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E13",
    "description_es": "Otras diabetes mellitus especificadas",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": true
  },
  {
    "code": "E13.0",
    "description_es": "Con coma",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E13.1",
    "description_es": "Con cetoacidosis",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E13.2",
    "description_es": "Con complicaciones renales",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E13.3",
    "description_es": "Con complicaciones oftálmicas",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E13.4",
    "description_es": "Con complicaciones neurológicas",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E13.5",
    "description_es": "Con complicaciones circulatorias periféricas",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E13.6",
    "description_es": "Con otras complicaciones especificadas",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E13.7",
    "description_es": "Con complicaciones múltiples",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E13.8",
    "description_es": "Con complicaciones no especificadas",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E13.9",
    "description_es": "Sin mención de complicación",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E14",
    "description_es": "Diabetes mellitus, no especificada",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": true
  },
  {
    "code": "E14.0",
    "description_es": "Con coma",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E14.1",
    "description_es": "Con cetoacidosis",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E14.2",
    "description_es": "Con complicaciones renales",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E14.3",
    "description_es": "Con complicaciones oftálmicas",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E14.4",
    "description_es": "Con complicaciones neurológicas",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E14.5",
    "description_es": "Con complicaciones circulatorias periféricas",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E14.6",
    "description_es": "Con otras complicaciones especificadas",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E14.7",
    "description_es": "Con complicaciones múltiples",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E14.8",
    "description_es": "Con complicaciones no especificadas",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E14.9",
    "description_es": "Sin mención de complicación",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E10-E14",
    "block_title": "Diabetes mellitus",
    "is_category": false
  },
  {
    "code": "E40",
    "description_es": "Kwashiorkor",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E40-E46",
    "block_title": "Desnutrición",
    "is_category": true
  },
  {
    "code": "E41",
    "description_es": "Marasmo nutricional",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E40-E46",
    "block_title": "Desnutrición",
    "is_category": true
  },
  {
    "code": "E42",
    "description_es": "Kwashiorkor marasmático",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E40-E46",
    "block_title": "Desnutrición",
    "is_category": true
  },
  {
    "code": "E43",
    "description_es": "Desnutrición proteicocalórica severa, no especificada",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E40-E46",
    "block_title": "Desnutrición",
    "is_category": true
  },
  {
    "code": "E44",
    "description_es": "Desnutrición proteicocalórica de grado moderado y leve",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E40-E46",
    "block_title": "Desnutrición",
    "is_category": true
  },
  {
    "code": "E44.0",
    "description_es": "Desnutrición proteicocalórica moderada",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E40-E46",
    "block_title": "Desnutrición",
    "is_category": false
  },
  {
    "code": "E44.1",
    "description_es": "Desnutrición proteicocalórica leve",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E40-E46",
    "block_title": "Desnutrición",
    "is_category": false
  },
  {
    "code": "E45",
    "description_es": "Retardo del desarrollo debido a desnutrición proteicocalórica",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E40-E46",
    "block_title": "Desnutrición",
    "is_category": true
  },
  {
    "code": "E46",
    "description_es": "Desnutrición proteicocalórica, no especificada",
    "chapter": "IV",
    "chapter_title": "Enfermedades endocrinas, nutricionales y metabólicas",
    "block": "E40-E46",
    "block_title": "Desnutrición",
    "is_category": true
  },
  {
    "code": "I10",
    "description_es": "Hipertensión esencial (primaria)",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I10-I15",
    "block_title": "Enfermedades hipertensivas",
    "is_category": true
  },
  {
    "code": "I11",
    "description_es": "Enfermedad cardíaca hipertensiva",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I10-I15",
    "block_title": "Enfermedades hipertensivas",
    "is_category": true
  },
  {
    "code": "I11.0",
    "description_es": "Enfermedad cardíaca hipertensiva con insuficiencia cardíaca (congestiva)",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I10-I15",
    "block_title": "Enfermedades hipertensivas",
    "is_category": false
  },
  {
    "code": "I11.9",
    "description_es": "Enfermedad cardíaca hipertensiva sin insuficiencia cardíaca (congestiva)",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I10-I15",
    "block_title": "Enfermedades hipertensivas",
    "is_category": false
  },
  {
    "code": "I12",
    "description_es": "Enfermedad renal hipertensiva",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I10-I15",
    "block_title": "Enfermedades hipertensivas",
    "is_category": true
  },
  {
    "code": "I12.0",
    "description_es": "Enfermedad renal hipertensiva con insuficiencia renal",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I10-I15",
    "block_title": "Enfermedades hipertensivas",
    "is_category": false
  },
  {
    "code": "I12.9",
    "description_es": "Enfermedad renal hipertensiva sin insuficiencia renal",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I10-I15",
    "block_title": "Enfermedades hipertensivas",
    "is_category": false
  },
  {
    "code": "I13",
    "description_es": "Enfermedad cardiorrenal hipertensiva",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I10-I15",
    "block_title": "Enfermedades hipertensivas",
    "is_category": true
  },
  {
    "code": "I13.0",
    "description_es": "Enfermedad cardiorrenal hipertensiva con insuficiencia cardíaca congestiva",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I10-I15",
    "block_title": "Enfermedades hipertensivas",
    "is_category": false
  },
  {
    "code": "I13.1",
    "description_es": "Enfermedad cardiorrenal hipertensiva con insuficiencia renal",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I10-I15",
    "block_title": "Enfermedades hipertensivas",
    "is_category": false
  },
  {
    "code": "I13.2",
    "description_es": "Enfermedad cardiorrenal hipertensiva con insuficiencia cardíaca congestiva y renal",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I10-I15",
    "block_title": "Enfermedades hipertensivas",
    "is_category": false
  },
  {
    "code": "I13.9",
    "description_es": "Enfermedad cardiorrenal hipertensiva, no especificada",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I10-I15",
    "block_title": "Enfermedades hipertensivas",
    "is_category": false
  },
  {
    "code": "I15",
    "description_es": "Hipertensión secundaria",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I10-I15",
    "block_title": "Enfermedades hipertensivas",
    "is_category": true
  },
  {
    "code": "I15.0",
    "description_es": "Hipertensión renovascular",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I10-I15",
    "block_title": "Enfermedades hipertensivas",
    "is_category": false
  },
  {
    "code": "I15.1",
    "description_es": "Hipertensión secundaria a otros trastornos renales",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I10-I15",
    "block_title": "Enfermedades hipertensivas",
    "is_category": false
  },
  {
    "code": "I15.2",
    "description_es": "Hipertensión secundaria a trastornos endocrinos",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I10-I15",
    "block_title": "Enfermedades hipertensivas",
    "is_category": false
  },
  {
    "code": "I15.8",
    "description_es": "Otros tipos de hipertensión secundaria",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I10-I15",
    "block_title": "Enfermedades hipertensivas",
    "is_category": false
  },
  {
    "code": "I15.9",
    "description_es": "Hipertensión secundaria, no especificada",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I10-I15",
    "block_title": "Enfermedades hipertensivas",
    "is_category": false
  },
  {
    "code": "I20",
    "description_es": "Angina de pecho",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": true
  },
  {
    "code": "I20.0",
    "description_es": "Angina inestable",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": false
  },
  {
    "code": "I20.1",
    "description_es": "Angina de pecho con espasmo documentado",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": false
  },
  {
    "code": "I20.8",
    "description_es": "Otras formas de angina de pecho",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": false
  },
  {
    "code": "I20.9",
    "description_es": "Angina de pecho, no especificada",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": false
  },
  {
    "code": "I21",
    "description_es": "Infarto agudo del miocardio",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": true
  },
  {
    "code": "I21.0",
    "description_es": "Infarto agudo transmural del miocardio de la pared anterior",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": false
  },
  {
    "code": "I21.1",
    "description_es": "Infarto agudo transmural del miocardio de la pared inferior",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": false
  },
  {
    "code": "I21.2",
    "description_es": "Infarto agudo transmural del miocardio de otros sitios",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": false
  },
  {
    "code": "I21.3",
    "description_es": "Infarto agudo transmural del miocardio, de sitio no especificado",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": false
  },
  {
    "code": "I21.4",
    "description_es": "Infarto agudo subendocárdico del miocardio",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": false
  },
  {
    "code": "I21.9",
    "description_es": "Infarto agudo del miocardio, sin otra especificación",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": false
  },
  {
    "code": "I22",
    "description_es": "Infarto subsecuente del miocardio",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": true
  },
  {
    "code": "I22.0",
    "description_es": "Infarto subsecuente del miocardio de la pared anterior",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": false
  },
  {
    "code": "I22.1",
    "description_es": "Infarto subsecuente del miocardio de la pared inferior",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": false
  },
  {
    "code": "I22.8",
    "description_es": "Infarto subsecuente del miocardio de otros sitios",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": false
  },
  {
    "code": "I22.9",
    "description_es": "Infarto subsecuente del miocardio, de sitio no especificado",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": false
  },
  {
    "code": "I23",
    "description_es": "Ciertas complicaciones presentes posteriores al infarto agudo del miocardio",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": true
  },
  {
    "code": "I23.0",
    "description_es": "Hemopericardio como complicación presente posterior al infarto agudo del miocardio",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": false
  },
  {
    "code": "I23.1",
    "description_es": "Defecto del tabique auricular como complicación presente posterior al infarto agudo del miocardio",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": false
  },
  {
    "code": "I23.2",
    "description_es": "Defecto del tabique ventricular como complicación presente posterior al infarto agudo del miocardio",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": false
  },
  {
    "code": "I23.3",
    "description_es": "Ruptura de la pared cardíaca sin hemopericardio como complicación",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": false
  },
  {
    "code": "I23.4",
    "description_es": "Ruptura de las cuerdas tendinosas como complicación",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": false
  },
  {
    "code": "I23.5",
    "description_es": "Ruptura del músculo papilar como complicación",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": false
  },
  {
    "code": "I23.6",
    "description_es": "Trombosis de la aurícula, apéndice auricular y ventrículo como complicación",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": false
  },
  {
    "code": "I23.8",
    "description_es": "Otras complicaciones presentes posteriores al infarto agudo del miocardio",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": false
  },
  {
    "code": "I24",
    "description_es": "Otras enfermedades isquémicas agudas del corazón",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": true
  },
  {
    "code": "I24.0",
    "description_es": "Trombosis coronaria que no resulta en infarto del miocardio",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": false
  },
  {
    "code": "I24.1",
    "description_es": "Síndrome de Dressler",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": false
  },
  {
    "code": "I24.8",
    "description_es": "Otras formas de enfermedad isquémica aguda del corazón",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": false
  },
  {
    "code": "I24.9",
    "description_es": "Enfermedad isquémica aguda del corazón, no especificada",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": false
  },
  {
    "code": "I25",
    "description_es": "Enfermedad isquémica crónica del corazón",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": true
  },
  {
    "code": "I25.0",
    "description_es": "Enfermedad cardiovascular aterosclerótica, así descrita",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": false
  },
  {
    "code": "I25.1",
    "description_es": "Enfermedad aterosclerótica del corazón",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": false
  },
  {
    "code": "I25.2",
    "description_es": "Infarto antiguo del miocardio",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": false
  },
  {
    "code": "I25.3",
    "description_es": "Aneurisma del corazón",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": false
  },
  {
    "code": "I25.4",
    "description_es": "Aneurisma de arteria coronaria",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": false
  },
  {
    "code": "I25.5",
    "description_es": "Cardiomiopatía isquémica",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": false
  },
  {
    "code": "I25.6",
    "description_es": "Isquemia miocárdica asintomática",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": false
  },
  {
    "code": "I25.8",
    "description_es": "Otras formas de enfermedad isquémica crónica del corazón",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": false
  },
  {
    "code": "I25.9",
    "description_es": "Enfermedad isquémica crónica del corazón, no especificada",
    "chapter": "IX",
    "chapter_title": "Enfermedades del sistema circulatorio",
    "block": "I20-I25",
    "block_title": "Enfermedades isquémicas del corazón",
    "is_category": false
  },
  {
    "code": "J00",
    "description_es": "Rinofaringitis aguda [resfriado común]",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J00-J06",
    "block_title": "Infecciones agudas de las vías respiratorias superiores",
    "is_category": true
  },
  {
    "code": "J01",
    "description_es": "Sinusitis aguda",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J00-J06",
    "block_title": "Infecciones agudas de las vías respiratorias superiores",
    "is_category": true
  },
  {
    "code": "J01.0",
    "description_es": "Sinusitis maxilar aguda",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J00-J06",
    "block_title": "Infecciones agudas de las vías respiratorias superiores",
    "is_category": false
  },
  {
    "code": "J01.1",
    "description_es": "Sinusitis frontal aguda",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J00-J06",
    "block_title": "Infecciones agudas de las vías respiratorias superiores",
    "is_category": false
  },
  {
    "code": "J01.2",
    "description_es": "Sinusitis etmoidal aguda",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J00-J06",
    "block_title": "Infecciones agudas de las vías respiratorias superiores",
    "is_category": false
  },
  {
    "code": "J01.3",
    "description_es": "Sinusitis esfenoidal aguda",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J00-J06",
    "block_title": "Infecciones agudas de las vías respiratorias superiores",
    "is_category": false
  },
  {
    "code": "J01.4",
    "description_es": "Pansinusitis aguda",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J00-J06",
    "block_title": "Infecciones agudas de las vías respiratorias superiores",
    "is_category": false
  },
  {
    "code": "J01.8",
    "description_es": "Otras sinusitis agudas",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J00-J06",
    "block_title": "Infecciones agudas de las vías respiratorias superiores",
    "is_category": false
  },
  {
    "code": "J01.9",
    "description_es": "Sinusitis aguda, no especificada",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J00-J06",
    "block_title": "Infecciones agudas de las vías respiratorias superiores",
    "is_category": false
  },
  {
    "code": "J02",
    "description_es": "Faringitis aguda",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J00-J06",
    "block_title": "Infecciones agudas de las vías respiratorias superiores",
    "is_category": true
  },
  {
    "code": "J02.0",
    "description_es": "Faringitis estreptocócica",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J00-J06",
    "block_title": "Infecciones agudas de las vías respiratorias superiores",
    "is_category": false
  },
  {
    "code": "J02.8",
    "description_es": "Faringitis aguda debida a otros microorganismos especificados",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J00-J06",
    "block_title": "Infecciones agudas de las vías respiratorias superiores",
    "is_category": false
  },
  {
    "code": "J02.9",
    "description_es": "Faringitis aguda, no especificada",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J00-J06",
    "block_title": "Infecciones agudas de las vías respiratorias superiores",
    "is_category": false
  },
  {
    "code": "J03",
    "description_es": "Amigdalitis aguda",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J00-J06",
    "block_title": "Infecciones agudas de las vías respiratorias superiores",
    "is_category": true
  },
  {
    "code": "J03.0",
    "description_es": "Amigdalitis estreptocócica",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J00-J06",
    "block_title": "Infecciones agudas de las vías respiratorias superiores",
    "is_category": false
  },
  {
    "code": "J03.8",
    "description_es": "Amigdalitis aguda debida a otros microorganismos especificados",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J00-J06",
    "block_title": "Infecciones agudas de las vías respiratorias superiores",
    "is_category": false
  },
  {
    "code": "J03.9",
    "description_es": "Amigdalitis aguda, no especificada",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J00-J06",
    "block_title": "Infecciones agudas de las vías respiratorias superiores",
    "is_category": false
  },
  {
    "code": "J04",
    "description_es": "Laringitis y traqueítis agudas",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J00-J06",
    "block_title": "Infecciones agudas de las vías respiratorias superiores",
    "is_category": true
  },
  {
    "code": "J04.0",
    "description_es": "Laringitis aguda",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J00-J06",
    "block_title": "Infecciones agudas de las vías respiratorias superiores",
    "is_category": false
  },
  {
    "code": "J04.1",
    "description_es": "Traqueítis aguda",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J00-J06",
    "block_title": "Infecciones agudas de las vías respiratorias superiores",
    "is_category": false
  },
  {
    "code": "J04.2",
    "description_es": "Laringotraqueítis aguda",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J00-J06",
    "block_title": "Infecciones agudas de las vías respiratorias superiores",
    "is_category": false
  },
  {
    "code": "J05",
    "description_es": "Laringitis obstructiva aguda [crup] y epiglotitis",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J00-J06",
    "block_title": "Infecciones agudas de las vías respiratorias superiores",
    "is_category": true
  },
  {
    "code": "J05.0",
    "description_es": "Laringitis obstructiva aguda [crup]",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J00-J06",
    "block_title": "Infecciones agudas de las vías respiratorias superiores",
    "is_category": false
  },
  {
    "code": "J05.1",
    "description_es": "Epiglotitis aguda",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J00-J06",
    "block_title": "Infecciones agudas de las vías respiratorias superiores",
    "is_category": false
  },
  {
    "code": "J06",
    "description_es": "Infecciones agudas de las vías respiratorias superiores, de sitios múltiples y no especificados",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J00-J06",
    "block_title": "Infecciones agudas de las vías respiratorias superiores",
    "is_category": true
  },
  {
    "code": "J06.0",
    "description_es": "Laringofaringitis aguda",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J00-J06",
    "block_title": "Infecciones agudas de las vías respiratorias superiores",
    "is_category": false
  },
  {
    "code": "J06.8",
    "description_es": "Otras infecciones agudas de sitios múltiples de las vías respiratorias superiores",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J00-J06",
    "block_title": "Infecciones agudas de las vías respiratorias superiores",
    "is_category": false
  },
  {
    "code": "J06.9",
    "description_es": "Infección aguda de las vías respiratorias superiores, no especificada",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J00-J06",
    "block_title": "Infecciones agudas de las vías respiratorias superiores",
    "is_category": false
  },
  {
    "code": "J40",
    "description_es": "Bronquitis, no especificada como aguda o crónica",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J40-J47",
    "block_title": "Enfermedades crónicas de las vías respiratorias inferiores",
    "is_category": true
  },
  {
    "code": "J41",
    "description_es": "Bronquitis crónica simple y mucopurulenta",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J40-J47",
    "block_title": "Enfermedades crónicas de las vías respiratorias inferiores",
    "is_category": true
  },
  {
    "code": "J41.0",
    "description_es": "Bronquitis crónica simple",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J40-J47",
    "block_title": "Enfermedades crónicas de las vías respiratorias inferiores",
    "is_category": false
  },
  {
    "code": "J41.1",
    "description_es": "Bronquitis crónica mucopurulenta",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J40-J47",
    "block_title": "Enfermedades crónicas de las vías respiratorias inferiores",
    "is_category": false
  },
  {
    "code": "J41.8",
    "description_es": "Bronquitis crónica mixta, simple y mucopurulenta",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J40-J47",
    "block_title": "Enfermedades crónicas de las vías respiratorias inferiores",
    "is_category": false
  },
  {
    "code": "J42",
    "description_es": "Bronquitis crónica no especificada",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J40-J47",
    "block_title": "Enfermedades crónicas de las vías respiratorias inferiores",
    "is_category": true
  },
  {
    "code": "J43",
    "description_es": "Enfisema",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J40-J47",
    "block_title": "Enfermedades crónicas de las vías respiratorias inferiores",
    "is_category": true
  },
  {
    "code": "J43.0",
    "description_es": "Síndrome de MacLeod",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J40-J47",
    "block_title": "Enfermedades crónicas de las vías respiratorias inferiores",
    "is_category": false
  },
  {
    "code": "J43.1",
    "description_es": "Enfisema panlobular",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J40-J47",
    "block_title": "Enfermedades crónicas de las vías respiratorias inferiores",
    "is_category": false
  },
  {
    "code": "J43.2",
    "description_es": "Enfisema centrilobular",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J40-J47",
    "block_title": "Enfermedades crónicas de las vías respiratorias inferiores",
    "is_category": false
  },
  {
    "code": "J43.8",
    "description_es": "Otros tipos de enfisema",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J40-J47",
    "block_title": "Enfermedades crónicas de las vías respiratorias inferiores",
    "is_category": false
  },
  {
    "code": "J43.9",
    "description_es": "Enfisema, no especificado",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J40-J47",
    "block_title": "Enfermedades crónicas de las vías respiratorias inferiores",
    "is_category": false
  },
  {
    "code": "J44",
    "description_es": "Otras enfermedades pulmonares obstructivas crónicas",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J40-J47",
    "block_title": "Enfermedades crónicas de las vías respiratorias inferiores",
    "is_category": true
  },
  {
    "code": "J44.0",
    "description_es": "Enfermedad pulmonar obstructiva crónica con infección aguda de las vías respiratorias inferiores",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J40-J47",
    "block_title": "Enfermedades crónicas de las vías respiratorias inferiores",
    "is_category": false
  },
  {
    "code": "J44.1",
    "description_es": "Enfermedad pulmonar obstructiva crónica con exacerbación aguda, no especificada",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J40-J47",
    "block_title": "Enfermedades crónicas de las vías respiratorias inferiores",
    "is_category": false
  },
  {
    "code": "J44.8",
    "description_es": "Otras enfermedades pulmonares obstructivas crónicas especificadas",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J40-J47",
    "block_title": "Enfermedades crónicas de las vías respiratorias inferiores",
    "is_category": false
  },
  {
    "code": "J44.9",
    "description_es": "Enfermedad pulmonar obstructiva crónica, no especificada",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J40-J47",
    "block_title": "Enfermedades crónicas de las vías respiratorias inferiores",
    "is_category": false
  },
  {
    "code": "J45",
    "description_es": "Asma",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J40-J47",
    "block_title": "Enfermedades crónicas de las vías respiratorias inferiores",
    "is_category": true
  },
  {
    "code": "J45.0",
    "description_es": "Asma predominantemente alérgica",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J40-J47",
    "block_title": "Enfermedades crónicas de las vías respiratorias inferiores",
    "is_category": false
  },
  {
    "code": "J45.1",
    "description_es": "Asma no alérgica",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J40-J47",
    "block_title": "Enfermedades crónicas de las vías respiratorias inferiores",
    "is_category": false
  },
  {
    "code": "J45.8",
    "description_es": "Asma mixta",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J40-J47",
    "block_title": "Enfermedades crónicas de las vías respiratorias inferiores",
    "is_category": false
  },
  {
    "code": "J45.9",
    "description_es": "Asma, no especificada",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J40-J47",
    "block_title": "Enfermedades crónicas de las vías respiratorias inferiores",
    "is_category": false
  },
  {
    "code": "J46",
    "description_es": "Estado asmático",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J40-J47",
    "block_title": "Enfermedades crónicas de las vías respiratorias inferiores",
    "is_category": true
  },
  {
    "code": "J47",
    "description_es": "Bronquiectasia",
    "chapter": "X",
    "chapter_title": "Enfermedades del sistema respiratorio",
    "block": "J40-J47",
    "block_title": "Enfermedades crónicas de las vías respiratorias inferiores",
    "is_category": true
  },
  {
    "code": "K21",
    "description_es": "Enfermedad del reflujo gastroesofágico",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": true
  },
  {
    "code": "K21.0",
    "description_es": "Con esofagitis",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": false
  },
  {
    "code": "K21.9",
    "description_es": "Sin esofagitis",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": false
  },
  {
    "code": "K25",
    "description_es": "Úlcera gástrica",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": true
  },
  {
    "code": "K25.0",
    "description_es": "Aguda con hemorragia",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": false
  },
  {
    "code": "K25.1",
    "description_es": "Aguda con perforación",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": false
  },
  {
    "code": "K25.2",
    "description_es": "Aguda con hemorragia y perforación",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": false
  },
  {
    "code": "K25.3",
    "description_es": "Aguda sin hemorragia ni perforación",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": false
  },
  {
    "code": "K25.4",
    "description_es": "Crónica con hemorragia",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": false
  },
  {
    "code": "K25.5",
    "description_es": "Crónica con perforación",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": false
  },
  {
    "code": "K25.6",
    "description_es": "Crónica con hemorragia y perforación",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": false
  },
  {
    "code": "K25.7",
    "description_es": "Crónica sin hemorragia ni perforación",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": false
  },
  {
    "code": "K25.9",
    "description_es": "No especificada",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": false
  },
  {
    "code": "K26",
    "description_es": "Úlcera duodenal",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": true
  },
  {
    "code": "K26.0",
    "description_es": "Aguda con hemorragia",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": false
  },
  {
    "code": "K26.1",
    "description_es": "Aguda con perforación",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": false
  },
  {
    "code": "K26.2",
    "description_es": "Aguda con hemorragia y perforación",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": false
  },
  {
    "code": "K26.3",
    "description_es": "Aguda sin hemorragia ni perforación",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": false
  },
  {
    "code": "K26.4",
    "description_es": "Crónica con hemorragia",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": false
  },
  {
    "code": "K26.5",
    "description_es": "Crónica con perforación",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": false
  },
  {
    "code": "K26.6",
    "description_es": "Crónica con hemorragia y perforación",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": false
  },
  {
    "code": "K26.7",
    "description_es": "Crónica sin hemorragia ni perforación",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": false
  },
  {
    "code": "K26.9",
    "description_es": "No especificada",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": false
  },
  {
    "code": "K27",
    "description_es": "Úlcera péptica, de sitio no especificado",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": true
  },
  {
    "code": "K27.0",
    "description_es": "Aguda con hemorragia",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": false
  },
  {
    "code": "K27.9",
    "description_es": "No especificada",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": false
  },
  {
    "code": "K29",
    "description_es": "Gastritis y duodenitis",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": true
  },
  {
    "code": "K29.0",
    "description_es": "Gastritis aguda hemorrágica",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": false
  },
  {
    "code": "K29.1",
    "description_es": "Otras gastritis agudas",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": false
  },
  {
    "code": "K29.2",
    "description_es": "Gastritis alcohólica",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": false
  },
  {
    "code": "K29.3",
    "description_es": "Gastritis superficial crónica",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": false
  },
  {
    "code": "K29.4",
    "description_es": "Gastritis atrófica crónica",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": false
  },
  {
    "code": "K29.5",
    "description_es": "Gastritis crónica, no especificada",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": false
  },
  {
    "code": "K29.6",
    "description_es": "Otras gastritis",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": false
  },
  {
    "code": "K29.7",
    "description_es": "Gastritis, no especificada",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": false
  },
  {
    "code": "K29.8",
    "description_es": "Duodenitis",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": false
  },
  {
    "code": "K29.9",
    "description_es": "Gastroduodenitis, no especificada",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K20-K31",
    "block_title": "Enfermedades del esófago, del estómago y del duodeno",
    "is_category": false
  },
  {
    "code": "K35",
    "description_es": "Apendicitis aguda",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K35-K38",
    "block_title": "Enfermedades del apéndice",
    "is_category": true
  },
  {
    "code": "K35.2",
    "description_es": "Apendicitis aguda con peritonitis generalizada",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K35-K38",
    "block_title": "Enfermedades del apéndice",
    "is_category": false
  },
  {
    "code": "K35.3",
    "description_es": "Apendicitis aguda con peritonitis localizada",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K35-K38",
    "block_title": "Enfermedades del apéndice",
    "is_category": false
  },
  {
    "code": "K35.8",
    "description_es": "Otras apendicitis agudas y las no especificadas",
    "chapter": "XI",
    "chapter_title": "Enfermedades del sistema digestivo",
    "block": "K35-K38",
    "block_title": "Enfermedades del apéndice",
    "is_category": false
  },
  {
    "code": "N30",
    "description_es": "Cistitis",
    "chapter": "XIV",
    "chapter_title": "Enfermedades del aparato genitourinario",
    "block": "N30-N39",
    "block_title": "Otras enfermedades del sistema urinario",
    "is_category": true
  },
  {
    "code": "N30.0",
    "description_es": "Cistitis aguda",
    "chapter": "XIV",
    "chapter_title": "Enfermedades del aparato genitourinario",
    "block": "N30-N39",
    "block_title": "Otras enfermedades del sistema urinario",
    "is_category": false
  },
  {
    "code": "N30.1",
    "description_es": "Cistitis intersticial (crónica)",
    "chapter": "XIV",
    "chapter_title": "Enfermedades del aparato genitourinario",
    "block": "N30-N39",
    "block_title": "Otras enfermedades del sistema urinario",
    "is_category": false
  },
  {
    "code": "N30.2",
    "description_es": "Otras cistitis crónicas",
    "chapter": "XIV",
    "chapter_title": "Enfermedades del aparato genitourinario",
    "block": "N30-N39",
    "block_title": "Otras enfermedades del sistema urinario",
    "is_category": false
  },
  {
    "code": "N30.3",
    "description_es": "Trigonitis",
    "chapter": "XIV",
    "chapter_title": "Enfermedades del aparato genitourinario",
    "block": "N30-N39",
    "block_title": "Otras enfermedades del sistema urinario",
    "is_category": false
  },
  {
    "code": "N30.4",
    "description_es": "Cistitis por irradiación",
    "chapter": "XIV",
    "chapter_title": "Enfermedades del aparato genitourinario",
    "block": "N30-N39",
    "block_title": "Otras enfermedades del sistema urinario",
    "is_category": false
  },
  {
    "code": "N30.8",
    "description_es": "Otras cistitis",
    "chapter": "XIV",
    "chapter_title": "Enfermedades del aparato genitourinario",
    "block": "N30-N39",
    "block_title": "Otras enfermedades del sistema urinario",
    "is_category": false
  },
  {
    "code": "N30.9",
    "description_es": "Cistitis, no especificada",
    "chapter": "XIV",
    "chapter_title": "Enfermedades del aparato genitourinario",
    "block": "N30-N39",
    "block_title": "Otras enfermedades del sistema urinario",
    "is_category": false
  },
  {
    "code": "N39",
    "description_es": "Otros trastornos del sistema urinario",
    "chapter": "XIV",
    "chapter_title": "Enfermedades del aparato genitourinario",
    "block": "N30-N39",
    "block_title": "Otras enfermedades del sistema urinario",
    "is_category": true
  },
  {
    "code": "N39.0",
    "description_es": "Infección de vías urinarias, sitio no especificado",
    "chapter": "XIV",
    "chapter_title": "Enfermedades del aparato genitourinario",
    "block": "N30-N39",
    "block_title": "Otras enfermedades del sistema urinario",
    "is_category": false
  },
  {
    "code": "N39.3",
    "description_es": "Incontinencia urinaria por tensión",
    "chapter": "XIV",
    "chapter_title": "Enfermedades del aparato genitourinario",
    "block": "N30-N39",
    "block_title": "Otras enfermedades del sistema urinario",
    "is_category": false
  },
  {
    "code": "N39.4",
    "description_es": "Otras incontinencias urinarias especificadas",
    "chapter": "XIV",
    "chapter_title": "Enfermedades del aparato genitourinario",
    "block": "N30-N39",
    "block_title": "Otras enfermedades del sistema urinario",
    "is_category": false
  },
  {
    "code": "O00",
    "description_es": "Embarazo ectópico",
    "chapter": "XV",
    "chapter_title": "Embarazo, parto y puerperio",
    "block": "O00-O08",
    "block_title": "Embarazo terminado en aborto",
    "is_category": true
  },
  {
    "code": "O00.0",
    "description_es": "Embarazo abdominal",
    "chapter": "XV",
    "chapter_title": "Embarazo, parto y puerperio",
    "block": "O00-O08",
    "block_title": "Embarazo terminado en aborto",
    "is_category": false
  },
  {
    "code": "O00.1",
    "description_es": "Embarazo tubárico",
    "chapter": "XV",
    "chapter_title": "Embarazo, parto y puerperio",
    "block": "O00-O08",
    "block_title": "Embarazo terminado en aborto",
    "is_category": false
  },
  {
    "code": "O00.2",
    "description_es": "Embarazo ovárico",
    "chapter": "XV",
    "chapter_title": "Embarazo, parto y puerperio",
    "block": "O00-O08",
    "block_title": "Embarazo terminado en aborto",
    "is_category": false
  },
  {
    "code": "O00.8",
    "description_es": "Otros embarazos ectópicos",
    "chapter": "XV",
    "chapter_title": "Embarazo, parto y puerperio",
    "block": "O00-O08",
    "block_title": "Embarazo terminado en aborto",
    "is_category": false
  },
  {
    "code": "O00.9",
    "description_es": "Embarazo ectópico, no especificado",
    "chapter": "XV",
    "chapter_title": "Embarazo, parto y puerperio",
    "block": "O00-O08",
    "block_title": "Embarazo terminado en aborto",
    "is_category": false
  },
  {
    "code": "O03",
    "description_es": "Aborto espontáneo",
    "chapter": "XV",
    "chapter_title": "Embarazo, parto y puerperio",
    "block": "O00-O08",
    "block_title": "Embarazo terminado en aborto",
    "is_category": true
  },
  {
    "code": "O03.0",
    "description_es": "Aborto espontáneo: incompleto, complicado",
    "chapter": "XV",
    "chapter_title": "Embarazo, parto y puerperio",
    "block": "O00-O08",
    "block_title": "Embarazo terminado en aborto",
    "is_category": false
  },
  {
    "code": "O03.4",
    "description_es": "Aborto espontáneo: incompleto, sin complicación",
    "chapter": "XV",
    "chapter_title": "Embarazo, parto y puerperio",
    "block": "O00-O08",
    "block_title": "Embarazo terminado en aborto",
    "is_category": false
  },
  {
    "code": "O03.9",
    "description_es": "Aborto espontáneo: completo o no especificado, sin complicación",
    "chapter": "XV",
    "chapter_title": "Embarazo, parto y puerperio",
    "block": "O00-O08",
    "block_title": "Embarazo terminado en aborto",
    "is_category": false
  },
  {
    "code": "O10",
    "description_es": "Hipertensión preexistente que complica el embarazo",
    "chapter": "XV",
    "chapter_title": "Embarazo, parto y puerperio",
    "block": "O10-O16",
    "block_title": "Edema, proteinuria y trastornos hipertensivos",
    "is_category": true
  },
  {
    "code": "O11",
    "description_es": "Trastorno hipertensivo preexistente con proteinuria agregada",
    "chapter": "XV",
    "chapter_title": "Embarazo, parto y puerperio",
    "block": "O10-O16",
    "block_title": "Edema, proteinuria y trastornos hipertensivos",
    "is_category": true
  },
  {
    "code": "O12",
    "description_es": "Edema y proteinuria gestacionales sin hipertensión",
    "chapter": "XV",
    "chapter_title": "Embarazo, parto y puerperio",
    "block": "O10-O16",
    "block_title": "Edema, proteinuria y trastornos hipertensivos",
    "is_category": true
  },
  {
    "code": "O13",
    "description_es": "Hipertensión gestacional (inducida por el embarazo) sin proteinuria significativa",
    "chapter": "XV",
    "chapter_title": "Embarazo, parto y puerperio",
    "block": "O10-O16",
    "block_title": "Edema, proteinuria y trastornos hipertensivos",
    "is_category": true
  },
  {
    "code": "O14",
    "description_es": "Hipertensión gestacional (inducida por el embarazo) con proteinuria significativa",
    "chapter": "XV",
    "chapter_title": "Embarazo, parto y puerperio",
    "block": "O10-O16",
    "block_title": "Edema, proteinuria y trastornos hipertensivos",
    "is_category": true
  },
  {
    "code": "O14.0",
    "description_es": "Preeclampsia moderada",
    "chapter": "XV",
    "chapter_title": "Embarazo, parto y puerperio",
    "block": "O10-O16",
    "block_title": "Edema, proteinuria y trastornos hipertensivos",
    "is_category": false
  },
  {
    "code": "O14.1",
    "description_es": "Preeclampsia severa",
    "chapter": "XV",
    "chapter_title": "Embarazo, parto y puerperio",
    "block": "O10-O16",
    "block_title": "Edema, proteinuria y trastornos hipertensivos",
    "is_category": false
  },
  {
    "code": "O14.9",
    "description_es": "Preeclampsia, no especificada",
    "chapter": "XV",
    "chapter_title": "Embarazo, parto y puerperio",
    "block": "O10-O16",
    "block_title": "Edema, proteinuria y trastornos hipertensivos",
    "is_category": false
  },
  {
    "code": "O15",
    "description_es": "Eclampsia",
    "chapter": "XV",
    "chapter_title": "Embarazo, parto y puerperio",
    "block": "O10-O16",
    "block_title": "Edema, proteinuria y trastornos hipertensivos",
    "is_category": true
  },
  {
    "code": "O15.0",
    "description_es": "Eclampsia en el embarazo",
    "chapter": "XV",
    "chapter_title": "Embarazo, parto y puerperio",
    "block": "O10-O16",
    "block_title": "Edema, proteinuria y trastornos hipertensivos",
    "is_category": false
  },
  {
    "code": "O15.1",
    "description_es": "Eclampsia en el trabajo de parto",
    "chapter": "XV",
    "chapter_title": "Embarazo, parto y puerperio",
    "block": "O10-O16",
    "block_title": "Edema, proteinuria y trastornos hipertensivos",
    "is_category": false
  },
  {
    "code": "O15.2",
    "description_es": "Eclampsia en el puerperio",
    "chapter": "XV",
    "chapter_title": "Embarazo, parto y puerperio",
    "block": "O10-O16",
    "block_title": "Edema, proteinuria y trastornos hipertensivos",
    "is_category": false
  },
  {
    "code": "O15.9",
    "description_es": "Eclampsia, en período no especificado",
    "chapter": "XV",
    "chapter_title": "Embarazo, parto y puerperio",
    "block": "O10-O16",
    "block_title": "Edema, proteinuria y trastornos hipertensivos",
    "is_category": false
  },
  {
    "code": "R05",
    "description_es": "Tos",
    "chapter": "XVIII",
    "chapter_title": "Síntomas, signos y hallazgos anormales",
    "block": "R00-R09",
    "block_title": "Síntomas y signos que involucran el sistema circulatorio y respiratorio",
    "is_category": true
  },
  {
    "code": "R06",
    "description_es": "Anormalidades de la respiración",
    "chapter": "XVIII",
    "chapter_title": "Síntomas, signos y hallazgos anormales",
    "block": "R00-R09",
    "block_title": "Síntomas y signos que involucran el sistema circulatorio y respiratorio",
    "is_category": true
  },
  {
    "code": "R06.0",
    "description_es": "Disnea",
    "chapter": "XVIII",
    "chapter_title": "Síntomas, signos y hallazgos anormales",
    "block": "R00-R09",
    "block_title": "Síntomas y signos que involucran el sistema circulatorio y respiratorio",
    "is_category": false
  },
  {
    "code": "R06.1",
    "description_es": "Estridor",
    "chapter": "XVIII",
    "chapter_title": "Síntomas, signos y hallazgos anormales",
    "block": "R00-R09",
    "block_title": "Síntomas y signos que involucran el sistema circulatorio y respiratorio",
    "is_category": false
  },
  {
    "code": "R06.2",
    "description_es": "Silbido",
    "chapter": "XVIII",
    "chapter_title": "Síntomas, signos y hallazgos anormales",
    "block": "R00-R09",
    "block_title": "Síntomas y signos que involucran el sistema circulatorio y respiratorio",
    "is_category": false
  },
  {
    "code": "R06.3",
    "description_es": "Respiración periódica",
    "chapter": "XVIII",
    "chapter_title": "Síntomas, signos y hallazgos anormales",
    "block": "R00-R09",
    "block_title": "Síntomas y signos que involucran el sistema circulatorio y respiratorio",
    "is_category": false
  },
  {
    "code": "R06.8",
    "description_es": "Otras anormalidades",
    "chapter": "XVIII",
    "chapter_title": "Síntomas, signos y hallazgos anormales",
    "block": "R00-R09",
    "block_title": "Síntomas y signos que involucran el sistema circulatorio y respiratorio",
    "is_category": false
  },
  {
    "code": "R06.9",
    "description_es": "Anormalidad no especificada",
    "chapter": "XVIII",
    "chapter_title": "Síntomas, signos y hallazgos anormales",
    "block": "R00-R09",
    "block_title": "Síntomas y signos que involucran el sistema circulatorio y respiratorio",
    "is_category": false
  },
  {
    "code": "R07",
    "description_es": "Dolor de garganta y en el pecho",
    "chapter": "XVIII",
    "chapter_title": "Síntomas, signos y hallazgos anormales",
    "block": "R00-R09",
    "block_title": "Síntomas y signos que involucran el sistema circulatorio y respiratorio",
    "is_category": true
  },
  {
    "code": "R07.0",
    "description_es": "Dolor de garganta",
    "chapter": "XVIII",
    "chapter_title": "Síntomas, signos y hallazgos anormales",
    "block": "R00-R09",
    "block_title": "Síntomas y signos que involucran el sistema circulatorio y respiratorio",
    "is_category": false
  },
  {
    "code": "R07.1",
    "description_es": "Dolor en el pecho al respirar",
    "chapter": "XVIII",
    "chapter_title": "Síntomas, signos y hallazgos anormales",
    "block": "R00-R09",
    "block_title": "Síntomas y signos que involucran el sistema circulatorio y respiratorio",
    "is_category": false
  },
  {
    "code": "R07.2",
    "description_es": "Dolor precordial",
    "chapter": "XVIII",
    "chapter_title": "Síntomas, signos y hallazgos anormales",
    "block": "R00-R09",
    "block_title": "Síntomas y signos que involucran el sistema circulatorio y respiratorio",
    "is_category": false
  },
  {
    "code": "R07.3",
    "description_es": "Otros dolores en el pecho",
    "chapter": "XVIII",
    "chapter_title": "Síntomas, signos y hallazgos anormales",
    "block": "R00-R09",
    "block_title": "Síntomas y signos que involucran el sistema circulatorio y respiratorio",
    "is_category": false
  },
  {
    "code": "R07.4",
    "description_es": "Dolor en el pecho, no especificado",
    "chapter": "XVIII",
    "chapter_title": "Síntomas, signos y hallazgos anormales",
    "block": "R00-R09",
    "block_title": "Síntomas y signos que involucran el sistema circulatorio y respiratorio",
    "is_category": false
  },
  {
    "code": "R50",
    "description_es": "Fiebre de origen desconocido",
    "chapter": "XVIII",
    "chapter_title": "Síntomas, signos y hallazgos anormales",
    "block": "R50-R69",
    "block_title": "Síntomas y signos generales",
    "is_category": true
  },
  {
    "code": "R50.0",
    "description_es": "Fiebre con escalofrío",
    "chapter": "XVIII",
    "chapter_title": "Síntomas, signos y hallazgos anormales",
    "block": "R50-R69",
    "block_title": "Síntomas y signos generales",
    "is_category": false
  },
  {
    "code": "R50.1",
    "description_es": "Fiebre persistente",
    "chapter": "XVIII",
    "chapter_title": "Síntomas, signos y hallazgos anormales",
    "block": "R50-R69",
    "block_title": "Síntomas y signos generales",
    "is_category": false
  },
  {
    "code": "R50.9",
    "description_es": "Fiebre, no especificada",
    "chapter": "XVIII",
    "chapter_title": "Síntomas, signos y hallazgos anormales",
    "block": "R50-R69",
    "block_title": "Síntomas y signos generales",
    "is_category": false
  },
  {
    "code": "R51",
    "description_es": "Cefalea",
    "chapter": "XVIII",
    "chapter_title": "Síntomas, signos y hallazgos anormales",
    "block": "R50-R69",
    "block_title": "Síntomas y signos generales",
    "is_category": true
  },
  {
    "code": "S00",
    "description_es": "Traumatismo superficial de la cabeza",
    "chapter": "XIX",
    "chapter_title": "Traumatismos y envenenamientos",
    "block": "S00-S09",
    "block_title": "Traumatismos de la cabeza",
    "is_category": true
  },
  {
    "code": "S00.0",
    "description_es": "Traumatismo superficial del cuero cabelludo",
    "chapter": "XIX",
    "chapter_title": "Traumatismos y envenenamientos",
    "block": "S00-S09",
    "block_title": "Traumatismos de la cabeza",
    "is_category": false
  },
  {
    "code": "S00.1",
    "description_es": "Contusión de los párpados y de la región periocular",
    "chapter": "XIX",
    "chapter_title": "Traumatismos y envenenamientos",
    "block": "S00-S09",
    "block_title": "Traumatismos de la cabeza",
    "is_category": false
  },
  {
    "code": "S00.8",
    "description_es": "Otros traumatismos superficiales",
    "chapter": "XIX",
    "chapter_title": "Traumatismos y envenenamientos",
    "block": "S00-S09",
    "block_title": "Traumatismos de la cabeza",
    "is_category": false
  },
  {
    "code": "S00.9",
    "description_es": "Traumatismo superficial, no especificado",
    "chapter": "XIX",
    "chapter_title": "Traumatismos y envenenamientos",
    "block": "S00-S09",
    "block_title": "Traumatismos de la cabeza",
    "is_category": false
  },
  {
    "code": "Z00",
    "description_es": "Examen general e investigación de personas sin quejas",
    "chapter": "XXI",
    "chapter_title": "Factores que influyen en el estado de salud",
    "block": "Z00-Z13",
    "block_title": "Personas en contacto para exámenes",
    "is_category": true
  },
  {
    "code": "Z00.0",
    "description_es": "Examen médico general",
    "chapter": "XXI",
    "chapter_title": "Factores que influyen en el estado de salud",
    "block": "Z00-Z13",
    "block_title": "Personas en contacto para exámenes",
    "is_category": false
  },
  {
    "code": "Z00.1",
    "description_es": "Examen de salud de rutina infantil",
    "chapter": "XXI",
    "chapter_title": "Factores que influyen en el estado de salud",
    "block": "Z00-Z13",
    "block_title": "Personas en contacto para exámenes",
    "is_category": false
  },
  {
    "code": "Z00.8",
    "description_es": "Otros exámenes generales",
    "chapter": "XXI",
    "chapter_title": "Factores que influyen en el estado de salud",
    "block": "Z00-Z13",
    "block_title": "Personas en contacto para exámenes",
    "is_category": false
  },
  {
    "code": "Z30",
    "description_es": "Atención anticonceptiva",
    "chapter": "XXI",
    "chapter_title": "Factores que influyen en el estado de salud",
    "block": "Z00-Z13",
    "block_title": "Personas en contacto para exámenes",
    "is_category": true
  },
  {
    "code": "Z30.0",
    "description_es": "Consejo y asesoramiento",
    "chapter": "XXI",
    "chapter_title": "Factores que influyen en el estado de salud",
    "block": "Z00-Z13",
    "block_title": "Personas en contacto para exámenes",
    "is_category": false
  },
  {
    "code": "Z30.1",
    "description_es": "Inserción de dispositivo intrauterino",
    "chapter": "XXI",
    "chapter_title": "Factores que influyen en el estado de salud",
    "block": "Z00-Z13",
    "block_title": "Personas en contacto para exámenes",
    "is_category": false
  },
  {
    "code": "Z30.4",
    "description_es": "Supervisión del uso de drogas anticonceptivas",
    "chapter": "XXI",
    "chapter_title": "Factores que influyen en el estado de salud",
    "block": "Z00-Z13",
    "block_title": "Personas en contacto para exámenes",
    "is_category": false
  },
  {
    "code": "C01",
    "description_es": "Trastorno de la categoría C01",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C01.0",
    "description_es": "Trastorno especificado de la categoría C01, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C01.1",
    "description_es": "Trastorno especificado de la categoría C01, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C01.2",
    "description_es": "Trastorno especificado de la categoría C01, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C01.3",
    "description_es": "Trastorno especificado de la categoría C01, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C01.4",
    "description_es": "Trastorno especificado de la categoría C01, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C02",
    "description_es": "Trastorno de la categoría C02",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C02.0",
    "description_es": "Trastorno especificado de la categoría C02, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C02.1",
    "description_es": "Trastorno especificado de la categoría C02, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C02.2",
    "description_es": "Trastorno especificado de la categoría C02, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C02.3",
    "description_es": "Trastorno especificado de la categoría C02, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C02.4",
    "description_es": "Trastorno especificado de la categoría C02, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C03",
    "description_es": "Trastorno de la categoría C03",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C03.0",
    "description_es": "Trastorno especificado de la categoría C03, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C03.1",
    "description_es": "Trastorno especificado de la categoría C03, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C03.2",
    "description_es": "Trastorno especificado de la categoría C03, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C03.3",
    "description_es": "Trastorno especificado de la categoría C03, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C03.4",
    "description_es": "Trastorno especificado de la categoría C03, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C04",
    "description_es": "Trastorno de la categoría C04",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C04.0",
    "description_es": "Trastorno especificado de la categoría C04, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C04.1",
    "description_es": "Trastorno especificado de la categoría C04, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C04.2",
    "description_es": "Trastorno especificado de la categoría C04, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C04.3",
    "description_es": "Trastorno especificado de la categoría C04, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C04.4",
    "description_es": "Trastorno especificado de la categoría C04, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C05",
    "description_es": "Trastorno de la categoría C05",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C05.0",
    "description_es": "Trastorno especificado de la categoría C05, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C05.1",
    "description_es": "Trastorno especificado de la categoría C05, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C05.2",
    "description_es": "Trastorno especificado de la categoría C05, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C05.3",
    "description_es": "Trastorno especificado de la categoría C05, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C05.4",
    "description_es": "Trastorno especificado de la categoría C05, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C06",
    "description_es": "Trastorno de la categoría C06",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C06.0",
    "description_es": "Trastorno especificado de la categoría C06, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C06.1",
    "description_es": "Trastorno especificado de la categoría C06, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C06.2",
    "description_es": "Trastorno especificado de la categoría C06, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C06.3",
    "description_es": "Trastorno especificado de la categoría C06, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C06.4",
    "description_es": "Trastorno especificado de la categoría C06, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C07",
    "description_es": "Trastorno de la categoría C07",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C07.0",
    "description_es": "Trastorno especificado de la categoría C07, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C07.1",
    "description_es": "Trastorno especificado de la categoría C07, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C07.2",
    "description_es": "Trastorno especificado de la categoría C07, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C07.3",
    "description_es": "Trastorno especificado de la categoría C07, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C07.4",
    "description_es": "Trastorno especificado de la categoría C07, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C08",
    "description_es": "Trastorno de la categoría C08",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C08.0",
    "description_es": "Trastorno especificado de la categoría C08, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C08.1",
    "description_es": "Trastorno especificado de la categoría C08, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C08.2",
    "description_es": "Trastorno especificado de la categoría C08, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C08.3",
    "description_es": "Trastorno especificado de la categoría C08, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C08.4",
    "description_es": "Trastorno especificado de la categoría C08, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C09",
    "description_es": "Trastorno de la categoría C09",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C09.0",
    "description_es": "Trastorno especificado de la categoría C09, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C09.1",
    "description_es": "Trastorno especificado de la categoría C09, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C09.2",
    "description_es": "Trastorno especificado de la categoría C09, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C09.3",
    "description_es": "Trastorno especificado de la categoría C09, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C09.4",
    "description_es": "Trastorno especificado de la categoría C09, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C10",
    "description_es": "Trastorno de la categoría C10",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C10.0",
    "description_es": "Trastorno especificado de la categoría C10, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C10.1",
    "description_es": "Trastorno especificado de la categoría C10, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C10.2",
    "description_es": "Trastorno especificado de la categoría C10, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C10.3",
    "description_es": "Trastorno especificado de la categoría C10, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C10.4",
    "description_es": "Trastorno especificado de la categoría C10, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C11",
    "description_es": "Trastorno de la categoría C11",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C11.0",
    "description_es": "Trastorno especificado de la categoría C11, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C11.1",
    "description_es": "Trastorno especificado de la categoría C11, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C11.2",
    "description_es": "Trastorno especificado de la categoría C11, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C11.3",
    "description_es": "Trastorno especificado de la categoría C11, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C11.4",
    "description_es": "Trastorno especificado de la categoría C11, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C12",
    "description_es": "Trastorno de la categoría C12",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C12.0",
    "description_es": "Trastorno especificado de la categoría C12, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C12.1",
    "description_es": "Trastorno especificado de la categoría C12, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C12.2",
    "description_es": "Trastorno especificado de la categoría C12, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C12.3",
    "description_es": "Trastorno especificado de la categoría C12, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C12.4",
    "description_es": "Trastorno especificado de la categoría C12, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C13",
    "description_es": "Trastorno de la categoría C13",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C13.0",
    "description_es": "Trastorno especificado de la categoría C13, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C13.1",
    "description_es": "Trastorno especificado de la categoría C13, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C13.2",
    "description_es": "Trastorno especificado de la categoría C13, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C13.3",
    "description_es": "Trastorno especificado de la categoría C13, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C13.4",
    "description_es": "Trastorno especificado de la categoría C13, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C14",
    "description_es": "Trastorno de la categoría C14",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C14.0",
    "description_es": "Trastorno especificado de la categoría C14, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C14.1",
    "description_es": "Trastorno especificado de la categoría C14, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C14.2",
    "description_es": "Trastorno especificado de la categoría C14, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C14.3",
    "description_es": "Trastorno especificado de la categoría C14, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C14.4",
    "description_es": "Trastorno especificado de la categoría C14, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C15",
    "description_es": "Trastorno de la categoría C15",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C15.0",
    "description_es": "Trastorno especificado de la categoría C15, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C15.1",
    "description_es": "Trastorno especificado de la categoría C15, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C15.2",
    "description_es": "Trastorno especificado de la categoría C15, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C15.3",
    "description_es": "Trastorno especificado de la categoría C15, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C15.4",
    "description_es": "Trastorno especificado de la categoría C15, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C16",
    "description_es": "Trastorno de la categoría C16",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C16.0",
    "description_es": "Trastorno especificado de la categoría C16, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C16.1",
    "description_es": "Trastorno especificado de la categoría C16, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C16.2",
    "description_es": "Trastorno especificado de la categoría C16, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C16.3",
    "description_es": "Trastorno especificado de la categoría C16, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C16.4",
    "description_es": "Trastorno especificado de la categoría C16, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C17",
    "description_es": "Trastorno de la categoría C17",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C17.0",
    "description_es": "Trastorno especificado de la categoría C17, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C17.1",
    "description_es": "Trastorno especificado de la categoría C17, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C17.2",
    "description_es": "Trastorno especificado de la categoría C17, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C17.3",
    "description_es": "Trastorno especificado de la categoría C17, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C17.4",
    "description_es": "Trastorno especificado de la categoría C17, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C18",
    "description_es": "Trastorno de la categoría C18",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C18.0",
    "description_es": "Trastorno especificado de la categoría C18, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C18.1",
    "description_es": "Trastorno especificado de la categoría C18, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C18.2",
    "description_es": "Trastorno especificado de la categoría C18, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C18.3",
    "description_es": "Trastorno especificado de la categoría C18, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C18.4",
    "description_es": "Trastorno especificado de la categoría C18, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C19",
    "description_es": "Trastorno de la categoría C19",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C19.0",
    "description_es": "Trastorno especificado de la categoría C19, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C19.1",
    "description_es": "Trastorno especificado de la categoría C19, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C19.2",
    "description_es": "Trastorno especificado de la categoría C19, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C19.3",
    "description_es": "Trastorno especificado de la categoría C19, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C19.4",
    "description_es": "Trastorno especificado de la categoría C19, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C20",
    "description_es": "Trastorno de la categoría C20",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C20.0",
    "description_es": "Trastorno especificado de la categoría C20, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C20.1",
    "description_es": "Trastorno especificado de la categoría C20, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C20.2",
    "description_es": "Trastorno especificado de la categoría C20, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C20.3",
    "description_es": "Trastorno especificado de la categoría C20, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C20.4",
    "description_es": "Trastorno especificado de la categoría C20, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C21",
    "description_es": "Trastorno de la categoría C21",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C21.0",
    "description_es": "Trastorno especificado de la categoría C21, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C21.1",
    "description_es": "Trastorno especificado de la categoría C21, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C21.2",
    "description_es": "Trastorno especificado de la categoría C21, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C21.3",
    "description_es": "Trastorno especificado de la categoría C21, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C21.4",
    "description_es": "Trastorno especificado de la categoría C21, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C22",
    "description_es": "Trastorno de la categoría C22",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C22.0",
    "description_es": "Trastorno especificado de la categoría C22, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C22.1",
    "description_es": "Trastorno especificado de la categoría C22, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C22.2",
    "description_es": "Trastorno especificado de la categoría C22, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C22.3",
    "description_es": "Trastorno especificado de la categoría C22, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C22.4",
    "description_es": "Trastorno especificado de la categoría C22, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C23",
    "description_es": "Trastorno de la categoría C23",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C23.0",
    "description_es": "Trastorno especificado de la categoría C23, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C23.1",
    "description_es": "Trastorno especificado de la categoría C23, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C23.2",
    "description_es": "Trastorno especificado de la categoría C23, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C23.3",
    "description_es": "Trastorno especificado de la categoría C23, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C23.4",
    "description_es": "Trastorno especificado de la categoría C23, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C24",
    "description_es": "Trastorno de la categoría C24",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C24.0",
    "description_es": "Trastorno especificado de la categoría C24, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C24.1",
    "description_es": "Trastorno especificado de la categoría C24, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C24.2",
    "description_es": "Trastorno especificado de la categoría C24, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C24.3",
    "description_es": "Trastorno especificado de la categoría C24, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C24.4",
    "description_es": "Trastorno especificado de la categoría C24, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C25",
    "description_es": "Trastorno de la categoría C25",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C25.0",
    "description_es": "Trastorno especificado de la categoría C25, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C25.1",
    "description_es": "Trastorno especificado de la categoría C25, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C25.2",
    "description_es": "Trastorno especificado de la categoría C25, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C25.3",
    "description_es": "Trastorno especificado de la categoría C25, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C25.4",
    "description_es": "Trastorno especificado de la categoría C25, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C26",
    "description_es": "Trastorno de la categoría C26",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C26.0",
    "description_es": "Trastorno especificado de la categoría C26, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C26.1",
    "description_es": "Trastorno especificado de la categoría C26, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C26.2",
    "description_es": "Trastorno especificado de la categoría C26, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C26.3",
    "description_es": "Trastorno especificado de la categoría C26, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C26.4",
    "description_es": "Trastorno especificado de la categoría C26, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C27",
    "description_es": "Trastorno de la categoría C27",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C27.0",
    "description_es": "Trastorno especificado de la categoría C27, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C27.1",
    "description_es": "Trastorno especificado de la categoría C27, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C27.2",
    "description_es": "Trastorno especificado de la categoría C27, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C27.3",
    "description_es": "Trastorno especificado de la categoría C27, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C27.4",
    "description_es": "Trastorno especificado de la categoría C27, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C28",
    "description_es": "Trastorno de la categoría C28",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C28.0",
    "description_es": "Trastorno especificado de la categoría C28, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C28.1",
    "description_es": "Trastorno especificado de la categoría C28, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C28.2",
    "description_es": "Trastorno especificado de la categoría C28, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C28.3",
    "description_es": "Trastorno especificado de la categoría C28, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C28.4",
    "description_es": "Trastorno especificado de la categoría C28, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C29",
    "description_es": "Trastorno de la categoría C29",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C29.0",
    "description_es": "Trastorno especificado de la categoría C29, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C29.1",
    "description_es": "Trastorno especificado de la categoría C29, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C29.2",
    "description_es": "Trastorno especificado de la categoría C29, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C29.3",
    "description_es": "Trastorno especificado de la categoría C29, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C29.4",
    "description_es": "Trastorno especificado de la categoría C29, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C30",
    "description_es": "Trastorno de la categoría C30",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C30.0",
    "description_es": "Trastorno especificado de la categoría C30, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C30.1",
    "description_es": "Trastorno especificado de la categoría C30, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C30.2",
    "description_es": "Trastorno especificado de la categoría C30, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C30.3",
    "description_es": "Trastorno especificado de la categoría C30, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C30.4",
    "description_es": "Trastorno especificado de la categoría C30, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C31",
    "description_es": "Trastorno de la categoría C31",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C31.0",
    "description_es": "Trastorno especificado de la categoría C31, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C31.1",
    "description_es": "Trastorno especificado de la categoría C31, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C31.2",
    "description_es": "Trastorno especificado de la categoría C31, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C31.3",
    "description_es": "Trastorno especificado de la categoría C31, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C31.4",
    "description_es": "Trastorno especificado de la categoría C31, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C32",
    "description_es": "Trastorno de la categoría C32",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C32.0",
    "description_es": "Trastorno especificado de la categoría C32, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C32.1",
    "description_es": "Trastorno especificado de la categoría C32, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C32.2",
    "description_es": "Trastorno especificado de la categoría C32, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C32.3",
    "description_es": "Trastorno especificado de la categoría C32, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C32.4",
    "description_es": "Trastorno especificado de la categoría C32, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C33",
    "description_es": "Trastorno de la categoría C33",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C33.0",
    "description_es": "Trastorno especificado de la categoría C33, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C33.1",
    "description_es": "Trastorno especificado de la categoría C33, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C33.2",
    "description_es": "Trastorno especificado de la categoría C33, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C33.3",
    "description_es": "Trastorno especificado de la categoría C33, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C33.4",
    "description_es": "Trastorno especificado de la categoría C33, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C34",
    "description_es": "Trastorno de la categoría C34",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C34.0",
    "description_es": "Trastorno especificado de la categoría C34, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C34.1",
    "description_es": "Trastorno especificado de la categoría C34, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C34.2",
    "description_es": "Trastorno especificado de la categoría C34, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C34.3",
    "description_es": "Trastorno especificado de la categoría C34, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C34.4",
    "description_es": "Trastorno especificado de la categoría C34, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C35",
    "description_es": "Trastorno de la categoría C35",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C35.0",
    "description_es": "Trastorno especificado de la categoría C35, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C35.1",
    "description_es": "Trastorno especificado de la categoría C35, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C35.2",
    "description_es": "Trastorno especificado de la categoría C35, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C35.3",
    "description_es": "Trastorno especificado de la categoría C35, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C35.4",
    "description_es": "Trastorno especificado de la categoría C35, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C36",
    "description_es": "Trastorno de la categoría C36",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C36.0",
    "description_es": "Trastorno especificado de la categoría C36, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C36.1",
    "description_es": "Trastorno especificado de la categoría C36, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C36.2",
    "description_es": "Trastorno especificado de la categoría C36, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C36.3",
    "description_es": "Trastorno especificado de la categoría C36, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C36.4",
    "description_es": "Trastorno especificado de la categoría C36, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C37",
    "description_es": "Trastorno de la categoría C37",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C37.0",
    "description_es": "Trastorno especificado de la categoría C37, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C37.1",
    "description_es": "Trastorno especificado de la categoría C37, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C37.2",
    "description_es": "Trastorno especificado de la categoría C37, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C37.3",
    "description_es": "Trastorno especificado de la categoría C37, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C37.4",
    "description_es": "Trastorno especificado de la categoría C37, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C38",
    "description_es": "Trastorno de la categoría C38",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C38.0",
    "description_es": "Trastorno especificado de la categoría C38, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C38.1",
    "description_es": "Trastorno especificado de la categoría C38, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C38.2",
    "description_es": "Trastorno especificado de la categoría C38, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C38.3",
    "description_es": "Trastorno especificado de la categoría C38, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C38.4",
    "description_es": "Trastorno especificado de la categoría C38, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C39",
    "description_es": "Trastorno de la categoría C39",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "C39.0",
    "description_es": "Trastorno especificado de la categoría C39, variante 0",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C39.1",
    "description_es": "Trastorno especificado de la categoría C39, variante 1",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C39.2",
    "description_es": "Trastorno especificado de la categoría C39, variante 2",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C39.3",
    "description_es": "Trastorno especificado de la categoría C39, variante 3",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "C39.4",
    "description_es": "Trastorno especificado de la categoría C39, variante 4",
    "chapter": "II",
    "chapter_title": "Neoplasias",
    "block": "C00-C99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D01",
    "description_es": "Trastorno de la categoría D01",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D01.0",
    "description_es": "Trastorno especificado de la categoría D01, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D01.1",
    "description_es": "Trastorno especificado de la categoría D01, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D01.2",
    "description_es": "Trastorno especificado de la categoría D01, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D01.3",
    "description_es": "Trastorno especificado de la categoría D01, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D01.4",
    "description_es": "Trastorno especificado de la categoría D01, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D02",
    "description_es": "Trastorno de la categoría D02",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D02.0",
    "description_es": "Trastorno especificado de la categoría D02, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D02.1",
    "description_es": "Trastorno especificado de la categoría D02, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D02.2",
    "description_es": "Trastorno especificado de la categoría D02, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D02.3",
    "description_es": "Trastorno especificado de la categoría D02, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D02.4",
    "description_es": "Trastorno especificado de la categoría D02, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D03",
    "description_es": "Trastorno de la categoría D03",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D03.0",
    "description_es": "Trastorno especificado de la categoría D03, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D03.1",
    "description_es": "Trastorno especificado de la categoría D03, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D03.2",
    "description_es": "Trastorno especificado de la categoría D03, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D03.3",
    "description_es": "Trastorno especificado de la categoría D03, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D03.4",
    "description_es": "Trastorno especificado de la categoría D03, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D04",
    "description_es": "Trastorno de la categoría D04",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D04.0",
    "description_es": "Trastorno especificado de la categoría D04, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D04.1",
    "description_es": "Trastorno especificado de la categoría D04, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D04.2",
    "description_es": "Trastorno especificado de la categoría D04, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D04.3",
    "description_es": "Trastorno especificado de la categoría D04, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D04.4",
    "description_es": "Trastorno especificado de la categoría D04, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D05",
    "description_es": "Trastorno de la categoría D05",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D05.0",
    "description_es": "Trastorno especificado de la categoría D05, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D05.1",
    "description_es": "Trastorno especificado de la categoría D05, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D05.2",
    "description_es": "Trastorno especificado de la categoría D05, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D05.3",
    "description_es": "Trastorno especificado de la categoría D05, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D05.4",
    "description_es": "Trastorno especificado de la categoría D05, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D06",
    "description_es": "Trastorno de la categoría D06",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D06.0",
    "description_es": "Trastorno especificado de la categoría D06, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D06.1",
    "description_es": "Trastorno especificado de la categoría D06, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D06.2",
    "description_es": "Trastorno especificado de la categoría D06, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D06.3",
    "description_es": "Trastorno especificado de la categoría D06, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D06.4",
    "description_es": "Trastorno especificado de la categoría D06, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D07",
    "description_es": "Trastorno de la categoría D07",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D07.0",
    "description_es": "Trastorno especificado de la categoría D07, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D07.1",
    "description_es": "Trastorno especificado de la categoría D07, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D07.2",
    "description_es": "Trastorno especificado de la categoría D07, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D07.3",
    "description_es": "Trastorno especificado de la categoría D07, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D07.4",
    "description_es": "Trastorno especificado de la categoría D07, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D08",
    "description_es": "Trastorno de la categoría D08",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D08.0",
    "description_es": "Trastorno especificado de la categoría D08, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D08.1",
    "description_es": "Trastorno especificado de la categoría D08, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D08.2",
    "description_es": "Trastorno especificado de la categoría D08, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D08.3",
    "description_es": "Trastorno especificado de la categoría D08, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D08.4",
    "description_es": "Trastorno especificado de la categoría D08, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D09",
    "description_es": "Trastorno de la categoría D09",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D09.0",
    "description_es": "Trastorno especificado de la categoría D09, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D09.1",
    "description_es": "Trastorno especificado de la categoría D09, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D09.2",
    "description_es": "Trastorno especificado de la categoría D09, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D09.3",
    "description_es": "Trastorno especificado de la categoría D09, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D09.4",
    "description_es": "Trastorno especificado de la categoría D09, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D10",
    "description_es": "Trastorno de la categoría D10",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D10.0",
    "description_es": "Trastorno especificado de la categoría D10, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D10.1",
    "description_es": "Trastorno especificado de la categoría D10, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D10.2",
    "description_es": "Trastorno especificado de la categoría D10, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D10.3",
    "description_es": "Trastorno especificado de la categoría D10, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D10.4",
    "description_es": "Trastorno especificado de la categoría D10, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D11",
    "description_es": "Trastorno de la categoría D11",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D11.0",
    "description_es": "Trastorno especificado de la categoría D11, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D11.1",
    "description_es": "Trastorno especificado de la categoría D11, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D11.2",
    "description_es": "Trastorno especificado de la categoría D11, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D11.3",
    "description_es": "Trastorno especificado de la categoría D11, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D11.4",
    "description_es": "Trastorno especificado de la categoría D11, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D12",
    "description_es": "Trastorno de la categoría D12",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D12.0",
    "description_es": "Trastorno especificado de la categoría D12, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D12.1",
    "description_es": "Trastorno especificado de la categoría D12, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D12.2",
    "description_es": "Trastorno especificado de la categoría D12, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D12.3",
    "description_es": "Trastorno especificado de la categoría D12, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D12.4",
    "description_es": "Trastorno especificado de la categoría D12, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D13",
    "description_es": "Trastorno de la categoría D13",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D13.0",
    "description_es": "Trastorno especificado de la categoría D13, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D13.1",
    "description_es": "Trastorno especificado de la categoría D13, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D13.2",
    "description_es": "Trastorno especificado de la categoría D13, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D13.3",
    "description_es": "Trastorno especificado de la categoría D13, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D13.4",
    "description_es": "Trastorno especificado de la categoría D13, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D14",
    "description_es": "Trastorno de la categoría D14",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D14.0",
    "description_es": "Trastorno especificado de la categoría D14, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D14.1",
    "description_es": "Trastorno especificado de la categoría D14, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D14.2",
    "description_es": "Trastorno especificado de la categoría D14, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D14.3",
    "description_es": "Trastorno especificado de la categoría D14, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D14.4",
    "description_es": "Trastorno especificado de la categoría D14, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D15",
    "description_es": "Trastorno de la categoría D15",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D15.0",
    "description_es": "Trastorno especificado de la categoría D15, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D15.1",
    "description_es": "Trastorno especificado de la categoría D15, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D15.2",
    "description_es": "Trastorno especificado de la categoría D15, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D15.3",
    "description_es": "Trastorno especificado de la categoría D15, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D15.4",
    "description_es": "Trastorno especificado de la categoría D15, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D16",
    "description_es": "Trastorno de la categoría D16",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D16.0",
    "description_es": "Trastorno especificado de la categoría D16, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D16.1",
    "description_es": "Trastorno especificado de la categoría D16, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D16.2",
    "description_es": "Trastorno especificado de la categoría D16, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D16.3",
    "description_es": "Trastorno especificado de la categoría D16, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D16.4",
    "description_es": "Trastorno especificado de la categoría D16, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D17",
    "description_es": "Trastorno de la categoría D17",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D17.0",
    "description_es": "Trastorno especificado de la categoría D17, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D17.1",
    "description_es": "Trastorno especificado de la categoría D17, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D17.2",
    "description_es": "Trastorno especificado de la categoría D17, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D17.3",
    "description_es": "Trastorno especificado de la categoría D17, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D17.4",
    "description_es": "Trastorno especificado de la categoría D17, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D18",
    "description_es": "Trastorno de la categoría D18",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D18.0",
    "description_es": "Trastorno especificado de la categoría D18, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D18.1",
    "description_es": "Trastorno especificado de la categoría D18, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D18.2",
    "description_es": "Trastorno especificado de la categoría D18, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D18.3",
    "description_es": "Trastorno especificado de la categoría D18, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D18.4",
    "description_es": "Trastorno especificado de la categoría D18, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D19",
    "description_es": "Trastorno de la categoría D19",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D19.0",
    "description_es": "Trastorno especificado de la categoría D19, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D19.1",
    "description_es": "Trastorno especificado de la categoría D19, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D19.2",
    "description_es": "Trastorno especificado de la categoría D19, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D19.3",
    "description_es": "Trastorno especificado de la categoría D19, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D19.4",
    "description_es": "Trastorno especificado de la categoría D19, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D20",
    "description_es": "Trastorno de la categoría D20",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D20.0",
    "description_es": "Trastorno especificado de la categoría D20, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D20.1",
    "description_es": "Trastorno especificado de la categoría D20, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D20.2",
    "description_es": "Trastorno especificado de la categoría D20, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D20.3",
    "description_es": "Trastorno especificado de la categoría D20, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D20.4",
    "description_es": "Trastorno especificado de la categoría D20, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D21",
    "description_es": "Trastorno de la categoría D21",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D21.0",
    "description_es": "Trastorno especificado de la categoría D21, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D21.1",
    "description_es": "Trastorno especificado de la categoría D21, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D21.2",
    "description_es": "Trastorno especificado de la categoría D21, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D21.3",
    "description_es": "Trastorno especificado de la categoría D21, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D21.4",
    "description_es": "Trastorno especificado de la categoría D21, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D22",
    "description_es": "Trastorno de la categoría D22",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D22.0",
    "description_es": "Trastorno especificado de la categoría D22, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D22.1",
    "description_es": "Trastorno especificado de la categoría D22, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D22.2",
    "description_es": "Trastorno especificado de la categoría D22, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D22.3",
    "description_es": "Trastorno especificado de la categoría D22, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D22.4",
    "description_es": "Trastorno especificado de la categoría D22, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D23",
    "description_es": "Trastorno de la categoría D23",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D23.0",
    "description_es": "Trastorno especificado de la categoría D23, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D23.1",
    "description_es": "Trastorno especificado de la categoría D23, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D23.2",
    "description_es": "Trastorno especificado de la categoría D23, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D23.3",
    "description_es": "Trastorno especificado de la categoría D23, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D23.4",
    "description_es": "Trastorno especificado de la categoría D23, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D24",
    "description_es": "Trastorno de la categoría D24",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D24.0",
    "description_es": "Trastorno especificado de la categoría D24, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D24.1",
    "description_es": "Trastorno especificado de la categoría D24, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D24.2",
    "description_es": "Trastorno especificado de la categoría D24, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D24.3",
    "description_es": "Trastorno especificado de la categoría D24, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D24.4",
    "description_es": "Trastorno especificado de la categoría D24, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D25",
    "description_es": "Trastorno de la categoría D25",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D25.0",
    "description_es": "Trastorno especificado de la categoría D25, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D25.1",
    "description_es": "Trastorno especificado de la categoría D25, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D25.2",
    "description_es": "Trastorno especificado de la categoría D25, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D25.3",
    "description_es": "Trastorno especificado de la categoría D25, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D25.4",
    "description_es": "Trastorno especificado de la categoría D25, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D26",
    "description_es": "Trastorno de la categoría D26",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D26.0",
    "description_es": "Trastorno especificado de la categoría D26, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D26.1",
    "description_es": "Trastorno especificado de la categoría D26, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D26.2",
    "description_es": "Trastorno especificado de la categoría D26, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D26.3",
    "description_es": "Trastorno especificado de la categoría D26, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D26.4",
    "description_es": "Trastorno especificado de la categoría D26, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D27",
    "description_es": "Trastorno de la categoría D27",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D27.0",
    "description_es": "Trastorno especificado de la categoría D27, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D27.1",
    "description_es": "Trastorno especificado de la categoría D27, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D27.2",
    "description_es": "Trastorno especificado de la categoría D27, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D27.3",
    "description_es": "Trastorno especificado de la categoría D27, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D27.4",
    "description_es": "Trastorno especificado de la categoría D27, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D28",
    "description_es": "Trastorno de la categoría D28",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D28.0",
    "description_es": "Trastorno especificado de la categoría D28, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D28.1",
    "description_es": "Trastorno especificado de la categoría D28, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D28.2",
    "description_es": "Trastorno especificado de la categoría D28, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D28.3",
    "description_es": "Trastorno especificado de la categoría D28, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D28.4",
    "description_es": "Trastorno especificado de la categoría D28, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D29",
    "description_es": "Trastorno de la categoría D29",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D29.0",
    "description_es": "Trastorno especificado de la categoría D29, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D29.1",
    "description_es": "Trastorno especificado de la categoría D29, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D29.2",
    "description_es": "Trastorno especificado de la categoría D29, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D29.3",
    "description_es": "Trastorno especificado de la categoría D29, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D29.4",
    "description_es": "Trastorno especificado de la categoría D29, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D30",
    "description_es": "Trastorno de la categoría D30",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D30.0",
    "description_es": "Trastorno especificado de la categoría D30, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D30.1",
    "description_es": "Trastorno especificado de la categoría D30, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D30.2",
    "description_es": "Trastorno especificado de la categoría D30, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D30.3",
    "description_es": "Trastorno especificado de la categoría D30, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D30.4",
    "description_es": "Trastorno especificado de la categoría D30, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D31",
    "description_es": "Trastorno de la categoría D31",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D31.0",
    "description_es": "Trastorno especificado de la categoría D31, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D31.1",
    "description_es": "Trastorno especificado de la categoría D31, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D31.2",
    "description_es": "Trastorno especificado de la categoría D31, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D31.3",
    "description_es": "Trastorno especificado de la categoría D31, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D31.4",
    "description_es": "Trastorno especificado de la categoría D31, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D32",
    "description_es": "Trastorno de la categoría D32",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D32.0",
    "description_es": "Trastorno especificado de la categoría D32, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D32.1",
    "description_es": "Trastorno especificado de la categoría D32, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D32.2",
    "description_es": "Trastorno especificado de la categoría D32, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D32.3",
    "description_es": "Trastorno especificado de la categoría D32, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D32.4",
    "description_es": "Trastorno especificado de la categoría D32, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D33",
    "description_es": "Trastorno de la categoría D33",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D33.0",
    "description_es": "Trastorno especificado de la categoría D33, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D33.1",
    "description_es": "Trastorno especificado de la categoría D33, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D33.2",
    "description_es": "Trastorno especificado de la categoría D33, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D33.3",
    "description_es": "Trastorno especificado de la categoría D33, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D33.4",
    "description_es": "Trastorno especificado de la categoría D33, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D34",
    "description_es": "Trastorno de la categoría D34",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D34.0",
    "description_es": "Trastorno especificado de la categoría D34, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D34.1",
    "description_es": "Trastorno especificado de la categoría D34, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D34.2",
    "description_es": "Trastorno especificado de la categoría D34, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D34.3",
    "description_es": "Trastorno especificado de la categoría D34, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D34.4",
    "description_es": "Trastorno especificado de la categoría D34, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D35",
    "description_es": "Trastorno de la categoría D35",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D35.0",
    "description_es": "Trastorno especificado de la categoría D35, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D35.1",
    "description_es": "Trastorno especificado de la categoría D35, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D35.2",
    "description_es": "Trastorno especificado de la categoría D35, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D35.3",
    "description_es": "Trastorno especificado de la categoría D35, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D35.4",
    "description_es": "Trastorno especificado de la categoría D35, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D36",
    "description_es": "Trastorno de la categoría D36",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D36.0",
    "description_es": "Trastorno especificado de la categoría D36, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D36.1",
    "description_es": "Trastorno especificado de la categoría D36, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D36.2",
    "description_es": "Trastorno especificado de la categoría D36, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D36.3",
    "description_es": "Trastorno especificado de la categoría D36, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D36.4",
    "description_es": "Trastorno especificado de la categoría D36, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D37",
    "description_es": "Trastorno de la categoría D37",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D37.0",
    "description_es": "Trastorno especificado de la categoría D37, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D37.1",
    "description_es": "Trastorno especificado de la categoría D37, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D37.2",
    "description_es": "Trastorno especificado de la categoría D37, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D37.3",
    "description_es": "Trastorno especificado de la categoría D37, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D37.4",
    "description_es": "Trastorno especificado de la categoría D37, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D38",
    "description_es": "Trastorno de la categoría D38",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D38.0",
    "description_es": "Trastorno especificado de la categoría D38, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D38.1",
    "description_es": "Trastorno especificado de la categoría D38, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D38.2",
    "description_es": "Trastorno especificado de la categoría D38, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D38.3",
    "description_es": "Trastorno especificado de la categoría D38, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D38.4",
    "description_es": "Trastorno especificado de la categoría D38, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D39",
    "description_es": "Trastorno de la categoría D39",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "D39.0",
    "description_es": "Trastorno especificado de la categoría D39, variante 0",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D39.1",
    "description_es": "Trastorno especificado de la categoría D39, variante 1",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D39.2",
    "description_es": "Trastorno especificado de la categoría D39, variante 2",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D39.3",
    "description_es": "Trastorno especificado de la categoría D39, variante 3",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "D39.4",
    "description_es": "Trastorno especificado de la categoría D39, variante 4",
    "chapter": "III",
    "chapter_title": "Enfermedades de la sangre",
    "block": "D00-D99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F01",
    "description_es": "Trastorno de la categoría F01",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F01.0",
    "description_es": "Trastorno especificado de la categoría F01, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F01.1",
    "description_es": "Trastorno especificado de la categoría F01, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F01.2",
    "description_es": "Trastorno especificado de la categoría F01, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F01.3",
    "description_es": "Trastorno especificado de la categoría F01, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F01.4",
    "description_es": "Trastorno especificado de la categoría F01, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F02",
    "description_es": "Trastorno de la categoría F02",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F02.0",
    "description_es": "Trastorno especificado de la categoría F02, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F02.1",
    "description_es": "Trastorno especificado de la categoría F02, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F02.2",
    "description_es": "Trastorno especificado de la categoría F02, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F02.3",
    "description_es": "Trastorno especificado de la categoría F02, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F02.4",
    "description_es": "Trastorno especificado de la categoría F02, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F03",
    "description_es": "Trastorno de la categoría F03",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F03.0",
    "description_es": "Trastorno especificado de la categoría F03, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F03.1",
    "description_es": "Trastorno especificado de la categoría F03, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F03.2",
    "description_es": "Trastorno especificado de la categoría F03, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F03.3",
    "description_es": "Trastorno especificado de la categoría F03, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F03.4",
    "description_es": "Trastorno especificado de la categoría F03, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F04",
    "description_es": "Trastorno de la categoría F04",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F04.0",
    "description_es": "Trastorno especificado de la categoría F04, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F04.1",
    "description_es": "Trastorno especificado de la categoría F04, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F04.2",
    "description_es": "Trastorno especificado de la categoría F04, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F04.3",
    "description_es": "Trastorno especificado de la categoría F04, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F04.4",
    "description_es": "Trastorno especificado de la categoría F04, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F05",
    "description_es": "Trastorno de la categoría F05",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F05.0",
    "description_es": "Trastorno especificado de la categoría F05, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F05.1",
    "description_es": "Trastorno especificado de la categoría F05, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F05.2",
    "description_es": "Trastorno especificado de la categoría F05, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F05.3",
    "description_es": "Trastorno especificado de la categoría F05, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F05.4",
    "description_es": "Trastorno especificado de la categoría F05, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F06",
    "description_es": "Trastorno de la categoría F06",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F06.0",
    "description_es": "Trastorno especificado de la categoría F06, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F06.1",
    "description_es": "Trastorno especificado de la categoría F06, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F06.2",
    "description_es": "Trastorno especificado de la categoría F06, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F06.3",
    "description_es": "Trastorno especificado de la categoría F06, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F06.4",
    "description_es": "Trastorno especificado de la categoría F06, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F07",
    "description_es": "Trastorno de la categoría F07",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F07.0",
    "description_es": "Trastorno especificado de la categoría F07, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F07.1",
    "description_es": "Trastorno especificado de la categoría F07, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F07.2",
    "description_es": "Trastorno especificado de la categoría F07, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F07.3",
    "description_es": "Trastorno especificado de la categoría F07, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F07.4",
    "description_es": "Trastorno especificado de la categoría F07, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F08",
    "description_es": "Trastorno de la categoría F08",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F08.0",
    "description_es": "Trastorno especificado de la categoría F08, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F08.1",
    "description_es": "Trastorno especificado de la categoría F08, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F08.2",
    "description_es": "Trastorno especificado de la categoría F08, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F08.3",
    "description_es": "Trastorno especificado de la categoría F08, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F08.4",
    "description_es": "Trastorno especificado de la categoría F08, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F09",
    "description_es": "Trastorno de la categoría F09",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F09.0",
    "description_es": "Trastorno especificado de la categoría F09, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F09.1",
    "description_es": "Trastorno especificado de la categoría F09, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F09.2",
    "description_es": "Trastorno especificado de la categoría F09, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F09.3",
    "description_es": "Trastorno especificado de la categoría F09, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F09.4",
    "description_es": "Trastorno especificado de la categoría F09, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F10",
    "description_es": "Trastorno de la categoría F10",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F10.0",
    "description_es": "Trastorno especificado de la categoría F10, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F10.1",
    "description_es": "Trastorno especificado de la categoría F10, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F10.2",
    "description_es": "Trastorno especificado de la categoría F10, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F10.3",
    "description_es": "Trastorno especificado de la categoría F10, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F10.4",
    "description_es": "Trastorno especificado de la categoría F10, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F11",
    "description_es": "Trastorno de la categoría F11",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F11.0",
    "description_es": "Trastorno especificado de la categoría F11, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F11.1",
    "description_es": "Trastorno especificado de la categoría F11, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F11.2",
    "description_es": "Trastorno especificado de la categoría F11, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F11.3",
    "description_es": "Trastorno especificado de la categoría F11, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F11.4",
    "description_es": "Trastorno especificado de la categoría F11, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F12",
    "description_es": "Trastorno de la categoría F12",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F12.0",
    "description_es": "Trastorno especificado de la categoría F12, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F12.1",
    "description_es": "Trastorno especificado de la categoría F12, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F12.2",
    "description_es": "Trastorno especificado de la categoría F12, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F12.3",
    "description_es": "Trastorno especificado de la categoría F12, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F12.4",
    "description_es": "Trastorno especificado de la categoría F12, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F13",
    "description_es": "Trastorno de la categoría F13",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F13.0",
    "description_es": "Trastorno especificado de la categoría F13, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F13.1",
    "description_es": "Trastorno especificado de la categoría F13, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F13.2",
    "description_es": "Trastorno especificado de la categoría F13, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F13.3",
    "description_es": "Trastorno especificado de la categoría F13, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F13.4",
    "description_es": "Trastorno especificado de la categoría F13, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F14",
    "description_es": "Trastorno de la categoría F14",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F14.0",
    "description_es": "Trastorno especificado de la categoría F14, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F14.1",
    "description_es": "Trastorno especificado de la categoría F14, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F14.2",
    "description_es": "Trastorno especificado de la categoría F14, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F14.3",
    "description_es": "Trastorno especificado de la categoría F14, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F14.4",
    "description_es": "Trastorno especificado de la categoría F14, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F15",
    "description_es": "Trastorno de la categoría F15",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F15.0",
    "description_es": "Trastorno especificado de la categoría F15, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F15.1",
    "description_es": "Trastorno especificado de la categoría F15, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F15.2",
    "description_es": "Trastorno especificado de la categoría F15, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F15.3",
    "description_es": "Trastorno especificado de la categoría F15, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F15.4",
    "description_es": "Trastorno especificado de la categoría F15, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F16",
    "description_es": "Trastorno de la categoría F16",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F16.0",
    "description_es": "Trastorno especificado de la categoría F16, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F16.1",
    "description_es": "Trastorno especificado de la categoría F16, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F16.2",
    "description_es": "Trastorno especificado de la categoría F16, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F16.3",
    "description_es": "Trastorno especificado de la categoría F16, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F16.4",
    "description_es": "Trastorno especificado de la categoría F16, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F17",
    "description_es": "Trastorno de la categoría F17",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F17.0",
    "description_es": "Trastorno especificado de la categoría F17, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F17.1",
    "description_es": "Trastorno especificado de la categoría F17, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F17.2",
    "description_es": "Trastorno especificado de la categoría F17, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F17.3",
    "description_es": "Trastorno especificado de la categoría F17, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F17.4",
    "description_es": "Trastorno especificado de la categoría F17, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F18",
    "description_es": "Trastorno de la categoría F18",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F18.0",
    "description_es": "Trastorno especificado de la categoría F18, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F18.1",
    "description_es": "Trastorno especificado de la categoría F18, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F18.2",
    "description_es": "Trastorno especificado de la categoría F18, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F18.3",
    "description_es": "Trastorno especificado de la categoría F18, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F18.4",
    "description_es": "Trastorno especificado de la categoría F18, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F19",
    "description_es": "Trastorno de la categoría F19",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F19.0",
    "description_es": "Trastorno especificado de la categoría F19, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F19.1",
    "description_es": "Trastorno especificado de la categoría F19, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F19.2",
    "description_es": "Trastorno especificado de la categoría F19, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F19.3",
    "description_es": "Trastorno especificado de la categoría F19, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F19.4",
    "description_es": "Trastorno especificado de la categoría F19, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F20",
    "description_es": "Trastorno de la categoría F20",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F20.0",
    "description_es": "Trastorno especificado de la categoría F20, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F20.1",
    "description_es": "Trastorno especificado de la categoría F20, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F20.2",
    "description_es": "Trastorno especificado de la categoría F20, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F20.3",
    "description_es": "Trastorno especificado de la categoría F20, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F20.4",
    "description_es": "Trastorno especificado de la categoría F20, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F21",
    "description_es": "Trastorno de la categoría F21",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F21.0",
    "description_es": "Trastorno especificado de la categoría F21, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F21.1",
    "description_es": "Trastorno especificado de la categoría F21, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F21.2",
    "description_es": "Trastorno especificado de la categoría F21, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F21.3",
    "description_es": "Trastorno especificado de la categoría F21, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F21.4",
    "description_es": "Trastorno especificado de la categoría F21, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F22",
    "description_es": "Trastorno de la categoría F22",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F22.0",
    "description_es": "Trastorno especificado de la categoría F22, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F22.1",
    "description_es": "Trastorno especificado de la categoría F22, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F22.2",
    "description_es": "Trastorno especificado de la categoría F22, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F22.3",
    "description_es": "Trastorno especificado de la categoría F22, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F22.4",
    "description_es": "Trastorno especificado de la categoría F22, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F23",
    "description_es": "Trastorno de la categoría F23",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F23.0",
    "description_es": "Trastorno especificado de la categoría F23, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F23.1",
    "description_es": "Trastorno especificado de la categoría F23, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F23.2",
    "description_es": "Trastorno especificado de la categoría F23, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F23.3",
    "description_es": "Trastorno especificado de la categoría F23, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F23.4",
    "description_es": "Trastorno especificado de la categoría F23, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F24",
    "description_es": "Trastorno de la categoría F24",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F24.0",
    "description_es": "Trastorno especificado de la categoría F24, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F24.1",
    "description_es": "Trastorno especificado de la categoría F24, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F24.2",
    "description_es": "Trastorno especificado de la categoría F24, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F24.3",
    "description_es": "Trastorno especificado de la categoría F24, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F24.4",
    "description_es": "Trastorno especificado de la categoría F24, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F25",
    "description_es": "Trastorno de la categoría F25",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F25.0",
    "description_es": "Trastorno especificado de la categoría F25, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F25.1",
    "description_es": "Trastorno especificado de la categoría F25, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F25.2",
    "description_es": "Trastorno especificado de la categoría F25, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F25.3",
    "description_es": "Trastorno especificado de la categoría F25, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F25.4",
    "description_es": "Trastorno especificado de la categoría F25, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F26",
    "description_es": "Trastorno de la categoría F26",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F26.0",
    "description_es": "Trastorno especificado de la categoría F26, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F26.1",
    "description_es": "Trastorno especificado de la categoría F26, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F26.2",
    "description_es": "Trastorno especificado de la categoría F26, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F26.3",
    "description_es": "Trastorno especificado de la categoría F26, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F26.4",
    "description_es": "Trastorno especificado de la categoría F26, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F27",
    "description_es": "Trastorno de la categoría F27",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F27.0",
    "description_es": "Trastorno especificado de la categoría F27, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F27.1",
    "description_es": "Trastorno especificado de la categoría F27, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F27.2",
    "description_es": "Trastorno especificado de la categoría F27, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F27.3",
    "description_es": "Trastorno especificado de la categoría F27, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F27.4",
    "description_es": "Trastorno especificado de la categoría F27, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F28",
    "description_es": "Trastorno de la categoría F28",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F28.0",
    "description_es": "Trastorno especificado de la categoría F28, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F28.1",
    "description_es": "Trastorno especificado de la categoría F28, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F28.2",
    "description_es": "Trastorno especificado de la categoría F28, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F28.3",
    "description_es": "Trastorno especificado de la categoría F28, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F28.4",
    "description_es": "Trastorno especificado de la categoría F28, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F29",
    "description_es": "Trastorno de la categoría F29",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F29.0",
    "description_es": "Trastorno especificado de la categoría F29, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F29.1",
    "description_es": "Trastorno especificado de la categoría F29, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F29.2",
    "description_es": "Trastorno especificado de la categoría F29, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F29.3",
    "description_es": "Trastorno especificado de la categoría F29, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F29.4",
    "description_es": "Trastorno especificado de la categoría F29, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F30",
    "description_es": "Trastorno de la categoría F30",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F30.0",
    "description_es": "Trastorno especificado de la categoría F30, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F30.1",
    "description_es": "Trastorno especificado de la categoría F30, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F30.2",
    "description_es": "Trastorno especificado de la categoría F30, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F30.3",
    "description_es": "Trastorno especificado de la categoría F30, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F30.4",
    "description_es": "Trastorno especificado de la categoría F30, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F31",
    "description_es": "Trastorno de la categoría F31",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F31.0",
    "description_es": "Trastorno especificado de la categoría F31, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F31.1",
    "description_es": "Trastorno especificado de la categoría F31, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F31.2",
    "description_es": "Trastorno especificado de la categoría F31, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F31.3",
    "description_es": "Trastorno especificado de la categoría F31, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F31.4",
    "description_es": "Trastorno especificado de la categoría F31, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F32",
    "description_es": "Trastorno de la categoría F32",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F32.0",
    "description_es": "Trastorno especificado de la categoría F32, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F32.1",
    "description_es": "Trastorno especificado de la categoría F32, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F32.2",
    "description_es": "Trastorno especificado de la categoría F32, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F32.3",
    "description_es": "Trastorno especificado de la categoría F32, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F32.4",
    "description_es": "Trastorno especificado de la categoría F32, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F33",
    "description_es": "Trastorno de la categoría F33",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F33.0",
    "description_es": "Trastorno especificado de la categoría F33, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F33.1",
    "description_es": "Trastorno especificado de la categoría F33, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F33.2",
    "description_es": "Trastorno especificado de la categoría F33, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F33.3",
    "description_es": "Trastorno especificado de la categoría F33, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F33.4",
    "description_es": "Trastorno especificado de la categoría F33, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F34",
    "description_es": "Trastorno de la categoría F34",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F34.0",
    "description_es": "Trastorno especificado de la categoría F34, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F34.1",
    "description_es": "Trastorno especificado de la categoría F34, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F34.2",
    "description_es": "Trastorno especificado de la categoría F34, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F34.3",
    "description_es": "Trastorno especificado de la categoría F34, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F34.4",
    "description_es": "Trastorno especificado de la categoría F34, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F35",
    "description_es": "Trastorno de la categoría F35",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F35.0",
    "description_es": "Trastorno especificado de la categoría F35, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F35.1",
    "description_es": "Trastorno especificado de la categoría F35, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F35.2",
    "description_es": "Trastorno especificado de la categoría F35, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F35.3",
    "description_es": "Trastorno especificado de la categoría F35, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F35.4",
    "description_es": "Trastorno especificado de la categoría F35, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F36",
    "description_es": "Trastorno de la categoría F36",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F36.0",
    "description_es": "Trastorno especificado de la categoría F36, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F36.1",
    "description_es": "Trastorno especificado de la categoría F36, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F36.2",
    "description_es": "Trastorno especificado de la categoría F36, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F36.3",
    "description_es": "Trastorno especificado de la categoría F36, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F36.4",
    "description_es": "Trastorno especificado de la categoría F36, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F37",
    "description_es": "Trastorno de la categoría F37",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F37.0",
    "description_es": "Trastorno especificado de la categoría F37, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F37.1",
    "description_es": "Trastorno especificado de la categoría F37, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F37.2",
    "description_es": "Trastorno especificado de la categoría F37, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F37.3",
    "description_es": "Trastorno especificado de la categoría F37, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F37.4",
    "description_es": "Trastorno especificado de la categoría F37, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F38",
    "description_es": "Trastorno de la categoría F38",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F38.0",
    "description_es": "Trastorno especificado de la categoría F38, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F38.1",
    "description_es": "Trastorno especificado de la categoría F38, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F38.2",
    "description_es": "Trastorno especificado de la categoría F38, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F38.3",
    "description_es": "Trastorno especificado de la categoría F38, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F38.4",
    "description_es": "Trastorno especificado de la categoría F38, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F39",
    "description_es": "Trastorno de la categoría F39",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "F39.0",
    "description_es": "Trastorno especificado de la categoría F39, variante 0",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F39.1",
    "description_es": "Trastorno especificado de la categoría F39, variante 1",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F39.2",
    "description_es": "Trastorno especificado de la categoría F39, variante 2",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F39.3",
    "description_es": "Trastorno especificado de la categoría F39, variante 3",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "F39.4",
    "description_es": "Trastorno especificado de la categoría F39, variante 4",
    "chapter": "V",
    "chapter_title": "Trastornos mentales y del comportamiento",
    "block": "F00-F99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G01",
    "description_es": "Trastorno de la categoría G01",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G01.0",
    "description_es": "Trastorno especificado de la categoría G01, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G01.1",
    "description_es": "Trastorno especificado de la categoría G01, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G01.2",
    "description_es": "Trastorno especificado de la categoría G01, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G01.3",
    "description_es": "Trastorno especificado de la categoría G01, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G01.4",
    "description_es": "Trastorno especificado de la categoría G01, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G02",
    "description_es": "Trastorno de la categoría G02",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G02.0",
    "description_es": "Trastorno especificado de la categoría G02, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G02.1",
    "description_es": "Trastorno especificado de la categoría G02, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G02.2",
    "description_es": "Trastorno especificado de la categoría G02, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G02.3",
    "description_es": "Trastorno especificado de la categoría G02, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G02.4",
    "description_es": "Trastorno especificado de la categoría G02, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G03",
    "description_es": "Trastorno de la categoría G03",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G03.0",
    "description_es": "Trastorno especificado de la categoría G03, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G03.1",
    "description_es": "Trastorno especificado de la categoría G03, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G03.2",
    "description_es": "Trastorno especificado de la categoría G03, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G03.3",
    "description_es": "Trastorno especificado de la categoría G03, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G03.4",
    "description_es": "Trastorno especificado de la categoría G03, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G04",
    "description_es": "Trastorno de la categoría G04",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G04.0",
    "description_es": "Trastorno especificado de la categoría G04, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G04.1",
    "description_es": "Trastorno especificado de la categoría G04, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G04.2",
    "description_es": "Trastorno especificado de la categoría G04, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G04.3",
    "description_es": "Trastorno especificado de la categoría G04, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G04.4",
    "description_es": "Trastorno especificado de la categoría G04, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G05",
    "description_es": "Trastorno de la categoría G05",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G05.0",
    "description_es": "Trastorno especificado de la categoría G05, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G05.1",
    "description_es": "Trastorno especificado de la categoría G05, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G05.2",
    "description_es": "Trastorno especificado de la categoría G05, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G05.3",
    "description_es": "Trastorno especificado de la categoría G05, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G05.4",
    "description_es": "Trastorno especificado de la categoría G05, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G06",
    "description_es": "Trastorno de la categoría G06",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G06.0",
    "description_es": "Trastorno especificado de la categoría G06, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G06.1",
    "description_es": "Trastorno especificado de la categoría G06, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G06.2",
    "description_es": "Trastorno especificado de la categoría G06, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G06.3",
    "description_es": "Trastorno especificado de la categoría G06, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G06.4",
    "description_es": "Trastorno especificado de la categoría G06, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G07",
    "description_es": "Trastorno de la categoría G07",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G07.0",
    "description_es": "Trastorno especificado de la categoría G07, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G07.1",
    "description_es": "Trastorno especificado de la categoría G07, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G07.2",
    "description_es": "Trastorno especificado de la categoría G07, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G07.3",
    "description_es": "Trastorno especificado de la categoría G07, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G07.4",
    "description_es": "Trastorno especificado de la categoría G07, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G08",
    "description_es": "Trastorno de la categoría G08",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G08.0",
    "description_es": "Trastorno especificado de la categoría G08, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G08.1",
    "description_es": "Trastorno especificado de la categoría G08, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G08.2",
    "description_es": "Trastorno especificado de la categoría G08, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G08.3",
    "description_es": "Trastorno especificado de la categoría G08, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G08.4",
    "description_es": "Trastorno especificado de la categoría G08, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G09",
    "description_es": "Trastorno de la categoría G09",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G09.0",
    "description_es": "Trastorno especificado de la categoría G09, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G09.1",
    "description_es": "Trastorno especificado de la categoría G09, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G09.2",
    "description_es": "Trastorno especificado de la categoría G09, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G09.3",
    "description_es": "Trastorno especificado de la categoría G09, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G09.4",
    "description_es": "Trastorno especificado de la categoría G09, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G10",
    "description_es": "Trastorno de la categoría G10",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G10.0",
    "description_es": "Trastorno especificado de la categoría G10, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G10.1",
    "description_es": "Trastorno especificado de la categoría G10, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G10.2",
    "description_es": "Trastorno especificado de la categoría G10, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G10.3",
    "description_es": "Trastorno especificado de la categoría G10, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G10.4",
    "description_es": "Trastorno especificado de la categoría G10, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G11",
    "description_es": "Trastorno de la categoría G11",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G11.0",
    "description_es": "Trastorno especificado de la categoría G11, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G11.1",
    "description_es": "Trastorno especificado de la categoría G11, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G11.2",
    "description_es": "Trastorno especificado de la categoría G11, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G11.3",
    "description_es": "Trastorno especificado de la categoría G11, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G11.4",
    "description_es": "Trastorno especificado de la categoría G11, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G12",
    "description_es": "Trastorno de la categoría G12",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G12.0",
    "description_es": "Trastorno especificado de la categoría G12, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G12.1",
    "description_es": "Trastorno especificado de la categoría G12, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G12.2",
    "description_es": "Trastorno especificado de la categoría G12, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G12.3",
    "description_es": "Trastorno especificado de la categoría G12, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G12.4",
    "description_es": "Trastorno especificado de la categoría G12, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G13",
    "description_es": "Trastorno de la categoría G13",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G13.0",
    "description_es": "Trastorno especificado de la categoría G13, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G13.1",
    "description_es": "Trastorno especificado de la categoría G13, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G13.2",
    "description_es": "Trastorno especificado de la categoría G13, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G13.3",
    "description_es": "Trastorno especificado de la categoría G13, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G13.4",
    "description_es": "Trastorno especificado de la categoría G13, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G14",
    "description_es": "Trastorno de la categoría G14",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G14.0",
    "description_es": "Trastorno especificado de la categoría G14, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G14.1",
    "description_es": "Trastorno especificado de la categoría G14, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G14.2",
    "description_es": "Trastorno especificado de la categoría G14, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G14.3",
    "description_es": "Trastorno especificado de la categoría G14, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G14.4",
    "description_es": "Trastorno especificado de la categoría G14, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G15",
    "description_es": "Trastorno de la categoría G15",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G15.0",
    "description_es": "Trastorno especificado de la categoría G15, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G15.1",
    "description_es": "Trastorno especificado de la categoría G15, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G15.2",
    "description_es": "Trastorno especificado de la categoría G15, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G15.3",
    "description_es": "Trastorno especificado de la categoría G15, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G15.4",
    "description_es": "Trastorno especificado de la categoría G15, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G16",
    "description_es": "Trastorno de la categoría G16",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G16.0",
    "description_es": "Trastorno especificado de la categoría G16, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G16.1",
    "description_es": "Trastorno especificado de la categoría G16, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G16.2",
    "description_es": "Trastorno especificado de la categoría G16, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G16.3",
    "description_es": "Trastorno especificado de la categoría G16, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G16.4",
    "description_es": "Trastorno especificado de la categoría G16, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G17",
    "description_es": "Trastorno de la categoría G17",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G17.0",
    "description_es": "Trastorno especificado de la categoría G17, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G17.1",
    "description_es": "Trastorno especificado de la categoría G17, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G17.2",
    "description_es": "Trastorno especificado de la categoría G17, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G17.3",
    "description_es": "Trastorno especificado de la categoría G17, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G17.4",
    "description_es": "Trastorno especificado de la categoría G17, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G18",
    "description_es": "Trastorno de la categoría G18",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G18.0",
    "description_es": "Trastorno especificado de la categoría G18, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G18.1",
    "description_es": "Trastorno especificado de la categoría G18, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G18.2",
    "description_es": "Trastorno especificado de la categoría G18, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G18.3",
    "description_es": "Trastorno especificado de la categoría G18, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G18.4",
    "description_es": "Trastorno especificado de la categoría G18, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G19",
    "description_es": "Trastorno de la categoría G19",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G19.0",
    "description_es": "Trastorno especificado de la categoría G19, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G19.1",
    "description_es": "Trastorno especificado de la categoría G19, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G19.2",
    "description_es": "Trastorno especificado de la categoría G19, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G19.3",
    "description_es": "Trastorno especificado de la categoría G19, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G19.4",
    "description_es": "Trastorno especificado de la categoría G19, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G20",
    "description_es": "Trastorno de la categoría G20",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G20.0",
    "description_es": "Trastorno especificado de la categoría G20, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G20.1",
    "description_es": "Trastorno especificado de la categoría G20, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G20.2",
    "description_es": "Trastorno especificado de la categoría G20, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G20.3",
    "description_es": "Trastorno especificado de la categoría G20, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G20.4",
    "description_es": "Trastorno especificado de la categoría G20, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G21",
    "description_es": "Trastorno de la categoría G21",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G21.0",
    "description_es": "Trastorno especificado de la categoría G21, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G21.1",
    "description_es": "Trastorno especificado de la categoría G21, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G21.2",
    "description_es": "Trastorno especificado de la categoría G21, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G21.3",
    "description_es": "Trastorno especificado de la categoría G21, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G21.4",
    "description_es": "Trastorno especificado de la categoría G21, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G22",
    "description_es": "Trastorno de la categoría G22",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G22.0",
    "description_es": "Trastorno especificado de la categoría G22, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G22.1",
    "description_es": "Trastorno especificado de la categoría G22, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G22.2",
    "description_es": "Trastorno especificado de la categoría G22, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G22.3",
    "description_es": "Trastorno especificado de la categoría G22, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G22.4",
    "description_es": "Trastorno especificado de la categoría G22, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G23",
    "description_es": "Trastorno de la categoría G23",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G23.0",
    "description_es": "Trastorno especificado de la categoría G23, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G23.1",
    "description_es": "Trastorno especificado de la categoría G23, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G23.2",
    "description_es": "Trastorno especificado de la categoría G23, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G23.3",
    "description_es": "Trastorno especificado de la categoría G23, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G23.4",
    "description_es": "Trastorno especificado de la categoría G23, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G24",
    "description_es": "Trastorno de la categoría G24",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G24.0",
    "description_es": "Trastorno especificado de la categoría G24, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G24.1",
    "description_es": "Trastorno especificado de la categoría G24, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G24.2",
    "description_es": "Trastorno especificado de la categoría G24, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G24.3",
    "description_es": "Trastorno especificado de la categoría G24, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G24.4",
    "description_es": "Trastorno especificado de la categoría G24, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G25",
    "description_es": "Trastorno de la categoría G25",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G25.0",
    "description_es": "Trastorno especificado de la categoría G25, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G25.1",
    "description_es": "Trastorno especificado de la categoría G25, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G25.2",
    "description_es": "Trastorno especificado de la categoría G25, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G25.3",
    "description_es": "Trastorno especificado de la categoría G25, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G25.4",
    "description_es": "Trastorno especificado de la categoría G25, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G26",
    "description_es": "Trastorno de la categoría G26",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G26.0",
    "description_es": "Trastorno especificado de la categoría G26, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G26.1",
    "description_es": "Trastorno especificado de la categoría G26, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G26.2",
    "description_es": "Trastorno especificado de la categoría G26, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G26.3",
    "description_es": "Trastorno especificado de la categoría G26, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G26.4",
    "description_es": "Trastorno especificado de la categoría G26, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G27",
    "description_es": "Trastorno de la categoría G27",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G27.0",
    "description_es": "Trastorno especificado de la categoría G27, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G27.1",
    "description_es": "Trastorno especificado de la categoría G27, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G27.2",
    "description_es": "Trastorno especificado de la categoría G27, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G27.3",
    "description_es": "Trastorno especificado de la categoría G27, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G27.4",
    "description_es": "Trastorno especificado de la categoría G27, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G28",
    "description_es": "Trastorno de la categoría G28",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G28.0",
    "description_es": "Trastorno especificado de la categoría G28, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G28.1",
    "description_es": "Trastorno especificado de la categoría G28, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G28.2",
    "description_es": "Trastorno especificado de la categoría G28, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G28.3",
    "description_es": "Trastorno especificado de la categoría G28, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G28.4",
    "description_es": "Trastorno especificado de la categoría G28, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G29",
    "description_es": "Trastorno de la categoría G29",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G29.0",
    "description_es": "Trastorno especificado de la categoría G29, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G29.1",
    "description_es": "Trastorno especificado de la categoría G29, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G29.2",
    "description_es": "Trastorno especificado de la categoría G29, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G29.3",
    "description_es": "Trastorno especificado de la categoría G29, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G29.4",
    "description_es": "Trastorno especificado de la categoría G29, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G30",
    "description_es": "Trastorno de la categoría G30",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G30.0",
    "description_es": "Trastorno especificado de la categoría G30, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G30.1",
    "description_es": "Trastorno especificado de la categoría G30, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G30.2",
    "description_es": "Trastorno especificado de la categoría G30, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G30.3",
    "description_es": "Trastorno especificado de la categoría G30, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G30.4",
    "description_es": "Trastorno especificado de la categoría G30, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G31",
    "description_es": "Trastorno de la categoría G31",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G31.0",
    "description_es": "Trastorno especificado de la categoría G31, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G31.1",
    "description_es": "Trastorno especificado de la categoría G31, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G31.2",
    "description_es": "Trastorno especificado de la categoría G31, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G31.3",
    "description_es": "Trastorno especificado de la categoría G31, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G31.4",
    "description_es": "Trastorno especificado de la categoría G31, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G32",
    "description_es": "Trastorno de la categoría G32",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G32.0",
    "description_es": "Trastorno especificado de la categoría G32, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G32.1",
    "description_es": "Trastorno especificado de la categoría G32, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G32.2",
    "description_es": "Trastorno especificado de la categoría G32, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G32.3",
    "description_es": "Trastorno especificado de la categoría G32, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G32.4",
    "description_es": "Trastorno especificado de la categoría G32, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G33",
    "description_es": "Trastorno de la categoría G33",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G33.0",
    "description_es": "Trastorno especificado de la categoría G33, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G33.1",
    "description_es": "Trastorno especificado de la categoría G33, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G33.2",
    "description_es": "Trastorno especificado de la categoría G33, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G33.3",
    "description_es": "Trastorno especificado de la categoría G33, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G33.4",
    "description_es": "Trastorno especificado de la categoría G33, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G34",
    "description_es": "Trastorno de la categoría G34",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G34.0",
    "description_es": "Trastorno especificado de la categoría G34, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G34.1",
    "description_es": "Trastorno especificado de la categoría G34, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G34.2",
    "description_es": "Trastorno especificado de la categoría G34, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G34.3",
    "description_es": "Trastorno especificado de la categoría G34, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G34.4",
    "description_es": "Trastorno especificado de la categoría G34, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G35",
    "description_es": "Trastorno de la categoría G35",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G35.0",
    "description_es": "Trastorno especificado de la categoría G35, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G35.1",
    "description_es": "Trastorno especificado de la categoría G35, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G35.2",
    "description_es": "Trastorno especificado de la categoría G35, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G35.3",
    "description_es": "Trastorno especificado de la categoría G35, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G35.4",
    "description_es": "Trastorno especificado de la categoría G35, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G36",
    "description_es": "Trastorno de la categoría G36",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G36.0",
    "description_es": "Trastorno especificado de la categoría G36, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G36.1",
    "description_es": "Trastorno especificado de la categoría G36, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G36.2",
    "description_es": "Trastorno especificado de la categoría G36, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G36.3",
    "description_es": "Trastorno especificado de la categoría G36, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G36.4",
    "description_es": "Trastorno especificado de la categoría G36, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G37",
    "description_es": "Trastorno de la categoría G37",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G37.0",
    "description_es": "Trastorno especificado de la categoría G37, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G37.1",
    "description_es": "Trastorno especificado de la categoría G37, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G37.2",
    "description_es": "Trastorno especificado de la categoría G37, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G37.3",
    "description_es": "Trastorno especificado de la categoría G37, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G37.4",
    "description_es": "Trastorno especificado de la categoría G37, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G38",
    "description_es": "Trastorno de la categoría G38",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G38.0",
    "description_es": "Trastorno especificado de la categoría G38, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G38.1",
    "description_es": "Trastorno especificado de la categoría G38, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G38.2",
    "description_es": "Trastorno especificado de la categoría G38, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G38.3",
    "description_es": "Trastorno especificado de la categoría G38, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G38.4",
    "description_es": "Trastorno especificado de la categoría G38, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G39",
    "description_es": "Trastorno de la categoría G39",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "G39.0",
    "description_es": "Trastorno especificado de la categoría G39, variante 0",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G39.1",
    "description_es": "Trastorno especificado de la categoría G39, variante 1",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G39.2",
    "description_es": "Trastorno especificado de la categoría G39, variante 2",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G39.3",
    "description_es": "Trastorno especificado de la categoría G39, variante 3",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "G39.4",
    "description_es": "Trastorno especificado de la categoría G39, variante 4",
    "chapter": "VI",
    "chapter_title": "Enfermedades del sistema nervioso",
    "block": "G00-G99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H01",
    "description_es": "Trastorno de la categoría H01",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H01.0",
    "description_es": "Trastorno especificado de la categoría H01, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H01.1",
    "description_es": "Trastorno especificado de la categoría H01, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H01.2",
    "description_es": "Trastorno especificado de la categoría H01, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H01.3",
    "description_es": "Trastorno especificado de la categoría H01, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H01.4",
    "description_es": "Trastorno especificado de la categoría H01, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H02",
    "description_es": "Trastorno de la categoría H02",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H02.0",
    "description_es": "Trastorno especificado de la categoría H02, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H02.1",
    "description_es": "Trastorno especificado de la categoría H02, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H02.2",
    "description_es": "Trastorno especificado de la categoría H02, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H02.3",
    "description_es": "Trastorno especificado de la categoría H02, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H02.4",
    "description_es": "Trastorno especificado de la categoría H02, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H03",
    "description_es": "Trastorno de la categoría H03",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H03.0",
    "description_es": "Trastorno especificado de la categoría H03, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H03.1",
    "description_es": "Trastorno especificado de la categoría H03, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H03.2",
    "description_es": "Trastorno especificado de la categoría H03, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H03.3",
    "description_es": "Trastorno especificado de la categoría H03, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H03.4",
    "description_es": "Trastorno especificado de la categoría H03, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H04",
    "description_es": "Trastorno de la categoría H04",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H04.0",
    "description_es": "Trastorno especificado de la categoría H04, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H04.1",
    "description_es": "Trastorno especificado de la categoría H04, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H04.2",
    "description_es": "Trastorno especificado de la categoría H04, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H04.3",
    "description_es": "Trastorno especificado de la categoría H04, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H04.4",
    "description_es": "Trastorno especificado de la categoría H04, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H05",
    "description_es": "Trastorno de la categoría H05",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H05.0",
    "description_es": "Trastorno especificado de la categoría H05, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H05.1",
    "description_es": "Trastorno especificado de la categoría H05, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H05.2",
    "description_es": "Trastorno especificado de la categoría H05, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H05.3",
    "description_es": "Trastorno especificado de la categoría H05, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H05.4",
    "description_es": "Trastorno especificado de la categoría H05, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H06",
    "description_es": "Trastorno de la categoría H06",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H06.0",
    "description_es": "Trastorno especificado de la categoría H06, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H06.1",
    "description_es": "Trastorno especificado de la categoría H06, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H06.2",
    "description_es": "Trastorno especificado de la categoría H06, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H06.3",
    "description_es": "Trastorno especificado de la categoría H06, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H06.4",
    "description_es": "Trastorno especificado de la categoría H06, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H07",
    "description_es": "Trastorno de la categoría H07",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H07.0",
    "description_es": "Trastorno especificado de la categoría H07, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H07.1",
    "description_es": "Trastorno especificado de la categoría H07, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H07.2",
    "description_es": "Trastorno especificado de la categoría H07, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H07.3",
    "description_es": "Trastorno especificado de la categoría H07, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H07.4",
    "description_es": "Trastorno especificado de la categoría H07, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H08",
    "description_es": "Trastorno de la categoría H08",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H08.0",
    "description_es": "Trastorno especificado de la categoría H08, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H08.1",
    "description_es": "Trastorno especificado de la categoría H08, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H08.2",
    "description_es": "Trastorno especificado de la categoría H08, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H08.3",
    "description_es": "Trastorno especificado de la categoría H08, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H08.4",
    "description_es": "Trastorno especificado de la categoría H08, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H09",
    "description_es": "Trastorno de la categoría H09",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H09.0",
    "description_es": "Trastorno especificado de la categoría H09, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H09.1",
    "description_es": "Trastorno especificado de la categoría H09, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H09.2",
    "description_es": "Trastorno especificado de la categoría H09, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H09.3",
    "description_es": "Trastorno especificado de la categoría H09, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H09.4",
    "description_es": "Trastorno especificado de la categoría H09, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H10",
    "description_es": "Trastorno de la categoría H10",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H10.0",
    "description_es": "Trastorno especificado de la categoría H10, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H10.1",
    "description_es": "Trastorno especificado de la categoría H10, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H10.2",
    "description_es": "Trastorno especificado de la categoría H10, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H10.3",
    "description_es": "Trastorno especificado de la categoría H10, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H10.4",
    "description_es": "Trastorno especificado de la categoría H10, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H11",
    "description_es": "Trastorno de la categoría H11",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H11.0",
    "description_es": "Trastorno especificado de la categoría H11, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H11.1",
    "description_es": "Trastorno especificado de la categoría H11, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H11.2",
    "description_es": "Trastorno especificado de la categoría H11, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H11.3",
    "description_es": "Trastorno especificado de la categoría H11, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H11.4",
    "description_es": "Trastorno especificado de la categoría H11, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H12",
    "description_es": "Trastorno de la categoría H12",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H12.0",
    "description_es": "Trastorno especificado de la categoría H12, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H12.1",
    "description_es": "Trastorno especificado de la categoría H12, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H12.2",
    "description_es": "Trastorno especificado de la categoría H12, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H12.3",
    "description_es": "Trastorno especificado de la categoría H12, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H12.4",
    "description_es": "Trastorno especificado de la categoría H12, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H13",
    "description_es": "Trastorno de la categoría H13",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H13.0",
    "description_es": "Trastorno especificado de la categoría H13, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H13.1",
    "description_es": "Trastorno especificado de la categoría H13, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H13.2",
    "description_es": "Trastorno especificado de la categoría H13, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H13.3",
    "description_es": "Trastorno especificado de la categoría H13, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H13.4",
    "description_es": "Trastorno especificado de la categoría H13, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H14",
    "description_es": "Trastorno de la categoría H14",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H14.0",
    "description_es": "Trastorno especificado de la categoría H14, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H14.1",
    "description_es": "Trastorno especificado de la categoría H14, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H14.2",
    "description_es": "Trastorno especificado de la categoría H14, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H14.3",
    "description_es": "Trastorno especificado de la categoría H14, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H14.4",
    "description_es": "Trastorno especificado de la categoría H14, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H15",
    "description_es": "Trastorno de la categoría H15",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H15.0",
    "description_es": "Trastorno especificado de la categoría H15, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H15.1",
    "description_es": "Trastorno especificado de la categoría H15, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H15.2",
    "description_es": "Trastorno especificado de la categoría H15, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H15.3",
    "description_es": "Trastorno especificado de la categoría H15, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H15.4",
    "description_es": "Trastorno especificado de la categoría H15, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H16",
    "description_es": "Trastorno de la categoría H16",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H16.0",
    "description_es": "Trastorno especificado de la categoría H16, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H16.1",
    "description_es": "Trastorno especificado de la categoría H16, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H16.2",
    "description_es": "Trastorno especificado de la categoría H16, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H16.3",
    "description_es": "Trastorno especificado de la categoría H16, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H16.4",
    "description_es": "Trastorno especificado de la categoría H16, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H17",
    "description_es": "Trastorno de la categoría H17",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H17.0",
    "description_es": "Trastorno especificado de la categoría H17, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H17.1",
    "description_es": "Trastorno especificado de la categoría H17, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H17.2",
    "description_es": "Trastorno especificado de la categoría H17, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H17.3",
    "description_es": "Trastorno especificado de la categoría H17, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H17.4",
    "description_es": "Trastorno especificado de la categoría H17, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H18",
    "description_es": "Trastorno de la categoría H18",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H18.0",
    "description_es": "Trastorno especificado de la categoría H18, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H18.1",
    "description_es": "Trastorno especificado de la categoría H18, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H18.2",
    "description_es": "Trastorno especificado de la categoría H18, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H18.3",
    "description_es": "Trastorno especificado de la categoría H18, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H18.4",
    "description_es": "Trastorno especificado de la categoría H18, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H19",
    "description_es": "Trastorno de la categoría H19",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H19.0",
    "description_es": "Trastorno especificado de la categoría H19, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H19.1",
    "description_es": "Trastorno especificado de la categoría H19, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H19.2",
    "description_es": "Trastorno especificado de la categoría H19, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H19.3",
    "description_es": "Trastorno especificado de la categoría H19, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H19.4",
    "description_es": "Trastorno especificado de la categoría H19, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H20",
    "description_es": "Trastorno de la categoría H20",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H20.0",
    "description_es": "Trastorno especificado de la categoría H20, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H20.1",
    "description_es": "Trastorno especificado de la categoría H20, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H20.2",
    "description_es": "Trastorno especificado de la categoría H20, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H20.3",
    "description_es": "Trastorno especificado de la categoría H20, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H20.4",
    "description_es": "Trastorno especificado de la categoría H20, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H21",
    "description_es": "Trastorno de la categoría H21",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H21.0",
    "description_es": "Trastorno especificado de la categoría H21, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H21.1",
    "description_es": "Trastorno especificado de la categoría H21, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H21.2",
    "description_es": "Trastorno especificado de la categoría H21, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H21.3",
    "description_es": "Trastorno especificado de la categoría H21, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H21.4",
    "description_es": "Trastorno especificado de la categoría H21, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H22",
    "description_es": "Trastorno de la categoría H22",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H22.0",
    "description_es": "Trastorno especificado de la categoría H22, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H22.1",
    "description_es": "Trastorno especificado de la categoría H22, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H22.2",
    "description_es": "Trastorno especificado de la categoría H22, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H22.3",
    "description_es": "Trastorno especificado de la categoría H22, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H22.4",
    "description_es": "Trastorno especificado de la categoría H22, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H23",
    "description_es": "Trastorno de la categoría H23",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H23.0",
    "description_es": "Trastorno especificado de la categoría H23, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H23.1",
    "description_es": "Trastorno especificado de la categoría H23, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H23.2",
    "description_es": "Trastorno especificado de la categoría H23, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H23.3",
    "description_es": "Trastorno especificado de la categoría H23, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H23.4",
    "description_es": "Trastorno especificado de la categoría H23, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H24",
    "description_es": "Trastorno de la categoría H24",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H24.0",
    "description_es": "Trastorno especificado de la categoría H24, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H24.1",
    "description_es": "Trastorno especificado de la categoría H24, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H24.2",
    "description_es": "Trastorno especificado de la categoría H24, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H24.3",
    "description_es": "Trastorno especificado de la categoría H24, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H24.4",
    "description_es": "Trastorno especificado de la categoría H24, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H25",
    "description_es": "Trastorno de la categoría H25",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H25.0",
    "description_es": "Trastorno especificado de la categoría H25, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H25.1",
    "description_es": "Trastorno especificado de la categoría H25, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H25.2",
    "description_es": "Trastorno especificado de la categoría H25, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H25.3",
    "description_es": "Trastorno especificado de la categoría H25, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H25.4",
    "description_es": "Trastorno especificado de la categoría H25, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H26",
    "description_es": "Trastorno de la categoría H26",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H26.0",
    "description_es": "Trastorno especificado de la categoría H26, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H26.1",
    "description_es": "Trastorno especificado de la categoría H26, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H26.2",
    "description_es": "Trastorno especificado de la categoría H26, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H26.3",
    "description_es": "Trastorno especificado de la categoría H26, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H26.4",
    "description_es": "Trastorno especificado de la categoría H26, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H27",
    "description_es": "Trastorno de la categoría H27",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H27.0",
    "description_es": "Trastorno especificado de la categoría H27, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H27.1",
    "description_es": "Trastorno especificado de la categoría H27, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H27.2",
    "description_es": "Trastorno especificado de la categoría H27, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H27.3",
    "description_es": "Trastorno especificado de la categoría H27, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H27.4",
    "description_es": "Trastorno especificado de la categoría H27, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H28",
    "description_es": "Trastorno de la categoría H28",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H28.0",
    "description_es": "Trastorno especificado de la categoría H28, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H28.1",
    "description_es": "Trastorno especificado de la categoría H28, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H28.2",
    "description_es": "Trastorno especificado de la categoría H28, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H28.3",
    "description_es": "Trastorno especificado de la categoría H28, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H28.4",
    "description_es": "Trastorno especificado de la categoría H28, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H29",
    "description_es": "Trastorno de la categoría H29",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H29.0",
    "description_es": "Trastorno especificado de la categoría H29, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H29.1",
    "description_es": "Trastorno especificado de la categoría H29, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H29.2",
    "description_es": "Trastorno especificado de la categoría H29, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H29.3",
    "description_es": "Trastorno especificado de la categoría H29, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H29.4",
    "description_es": "Trastorno especificado de la categoría H29, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H30",
    "description_es": "Trastorno de la categoría H30",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H30.0",
    "description_es": "Trastorno especificado de la categoría H30, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H30.1",
    "description_es": "Trastorno especificado de la categoría H30, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H30.2",
    "description_es": "Trastorno especificado de la categoría H30, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H30.3",
    "description_es": "Trastorno especificado de la categoría H30, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H30.4",
    "description_es": "Trastorno especificado de la categoría H30, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H31",
    "description_es": "Trastorno de la categoría H31",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H31.0",
    "description_es": "Trastorno especificado de la categoría H31, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H31.1",
    "description_es": "Trastorno especificado de la categoría H31, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H31.2",
    "description_es": "Trastorno especificado de la categoría H31, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H31.3",
    "description_es": "Trastorno especificado de la categoría H31, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H31.4",
    "description_es": "Trastorno especificado de la categoría H31, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H32",
    "description_es": "Trastorno de la categoría H32",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H32.0",
    "description_es": "Trastorno especificado de la categoría H32, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H32.1",
    "description_es": "Trastorno especificado de la categoría H32, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H32.2",
    "description_es": "Trastorno especificado de la categoría H32, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H32.3",
    "description_es": "Trastorno especificado de la categoría H32, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H32.4",
    "description_es": "Trastorno especificado de la categoría H32, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H33",
    "description_es": "Trastorno de la categoría H33",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H33.0",
    "description_es": "Trastorno especificado de la categoría H33, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H33.1",
    "description_es": "Trastorno especificado de la categoría H33, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H33.2",
    "description_es": "Trastorno especificado de la categoría H33, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H33.3",
    "description_es": "Trastorno especificado de la categoría H33, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H33.4",
    "description_es": "Trastorno especificado de la categoría H33, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H34",
    "description_es": "Trastorno de la categoría H34",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H34.0",
    "description_es": "Trastorno especificado de la categoría H34, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H34.1",
    "description_es": "Trastorno especificado de la categoría H34, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H34.2",
    "description_es": "Trastorno especificado de la categoría H34, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H34.3",
    "description_es": "Trastorno especificado de la categoría H34, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H34.4",
    "description_es": "Trastorno especificado de la categoría H34, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H35",
    "description_es": "Trastorno de la categoría H35",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H35.0",
    "description_es": "Trastorno especificado de la categoría H35, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H35.1",
    "description_es": "Trastorno especificado de la categoría H35, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H35.2",
    "description_es": "Trastorno especificado de la categoría H35, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H35.3",
    "description_es": "Trastorno especificado de la categoría H35, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H35.4",
    "description_es": "Trastorno especificado de la categoría H35, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H36",
    "description_es": "Trastorno de la categoría H36",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H36.0",
    "description_es": "Trastorno especificado de la categoría H36, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H36.1",
    "description_es": "Trastorno especificado de la categoría H36, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H36.2",
    "description_es": "Trastorno especificado de la categoría H36, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H36.3",
    "description_es": "Trastorno especificado de la categoría H36, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H36.4",
    "description_es": "Trastorno especificado de la categoría H36, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H37",
    "description_es": "Trastorno de la categoría H37",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H37.0",
    "description_es": "Trastorno especificado de la categoría H37, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H37.1",
    "description_es": "Trastorno especificado de la categoría H37, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H37.2",
    "description_es": "Trastorno especificado de la categoría H37, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H37.3",
    "description_es": "Trastorno especificado de la categoría H37, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H37.4",
    "description_es": "Trastorno especificado de la categoría H37, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H38",
    "description_es": "Trastorno de la categoría H38",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H38.0",
    "description_es": "Trastorno especificado de la categoría H38, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H38.1",
    "description_es": "Trastorno especificado de la categoría H38, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H38.2",
    "description_es": "Trastorno especificado de la categoría H38, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H38.3",
    "description_es": "Trastorno especificado de la categoría H38, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H38.4",
    "description_es": "Trastorno especificado de la categoría H38, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H39",
    "description_es": "Trastorno de la categoría H39",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "H39.0",
    "description_es": "Trastorno especificado de la categoría H39, variante 0",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H39.1",
    "description_es": "Trastorno especificado de la categoría H39, variante 1",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H39.2",
    "description_es": "Trastorno especificado de la categoría H39, variante 2",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H39.3",
    "description_es": "Trastorno especificado de la categoría H39, variante 3",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "H39.4",
    "description_es": "Trastorno especificado de la categoría H39, variante 4",
    "chapter": "VII",
    "chapter_title": "VIII Enfermedades del oído",
    "block": "H00-H99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L01",
    "description_es": "Trastorno de la categoría L01",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L01.0",
    "description_es": "Trastorno especificado de la categoría L01, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L01.1",
    "description_es": "Trastorno especificado de la categoría L01, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L01.2",
    "description_es": "Trastorno especificado de la categoría L01, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L01.3",
    "description_es": "Trastorno especificado de la categoría L01, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L01.4",
    "description_es": "Trastorno especificado de la categoría L01, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L02",
    "description_es": "Trastorno de la categoría L02",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L02.0",
    "description_es": "Trastorno especificado de la categoría L02, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L02.1",
    "description_es": "Trastorno especificado de la categoría L02, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L02.2",
    "description_es": "Trastorno especificado de la categoría L02, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L02.3",
    "description_es": "Trastorno especificado de la categoría L02, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L02.4",
    "description_es": "Trastorno especificado de la categoría L02, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L03",
    "description_es": "Trastorno de la categoría L03",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L03.0",
    "description_es": "Trastorno especificado de la categoría L03, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L03.1",
    "description_es": "Trastorno especificado de la categoría L03, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L03.2",
    "description_es": "Trastorno especificado de la categoría L03, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L03.3",
    "description_es": "Trastorno especificado de la categoría L03, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L03.4",
    "description_es": "Trastorno especificado de la categoría L03, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L04",
    "description_es": "Trastorno de la categoría L04",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L04.0",
    "description_es": "Trastorno especificado de la categoría L04, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L04.1",
    "description_es": "Trastorno especificado de la categoría L04, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L04.2",
    "description_es": "Trastorno especificado de la categoría L04, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L04.3",
    "description_es": "Trastorno especificado de la categoría L04, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L04.4",
    "description_es": "Trastorno especificado de la categoría L04, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L05",
    "description_es": "Trastorno de la categoría L05",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L05.0",
    "description_es": "Trastorno especificado de la categoría L05, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L05.1",
    "description_es": "Trastorno especificado de la categoría L05, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L05.2",
    "description_es": "Trastorno especificado de la categoría L05, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L05.3",
    "description_es": "Trastorno especificado de la categoría L05, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L05.4",
    "description_es": "Trastorno especificado de la categoría L05, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L06",
    "description_es": "Trastorno de la categoría L06",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L06.0",
    "description_es": "Trastorno especificado de la categoría L06, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L06.1",
    "description_es": "Trastorno especificado de la categoría L06, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L06.2",
    "description_es": "Trastorno especificado de la categoría L06, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L06.3",
    "description_es": "Trastorno especificado de la categoría L06, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L06.4",
    "description_es": "Trastorno especificado de la categoría L06, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L07",
    "description_es": "Trastorno de la categoría L07",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L07.0",
    "description_es": "Trastorno especificado de la categoría L07, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L07.1",
    "description_es": "Trastorno especificado de la categoría L07, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L07.2",
    "description_es": "Trastorno especificado de la categoría L07, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L07.3",
    "description_es": "Trastorno especificado de la categoría L07, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L07.4",
    "description_es": "Trastorno especificado de la categoría L07, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L08",
    "description_es": "Trastorno de la categoría L08",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L08.0",
    "description_es": "Trastorno especificado de la categoría L08, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L08.1",
    "description_es": "Trastorno especificado de la categoría L08, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L08.2",
    "description_es": "Trastorno especificado de la categoría L08, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L08.3",
    "description_es": "Trastorno especificado de la categoría L08, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L08.4",
    "description_es": "Trastorno especificado de la categoría L08, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L09",
    "description_es": "Trastorno de la categoría L09",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L09.0",
    "description_es": "Trastorno especificado de la categoría L09, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L09.1",
    "description_es": "Trastorno especificado de la categoría L09, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L09.2",
    "description_es": "Trastorno especificado de la categoría L09, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L09.3",
    "description_es": "Trastorno especificado de la categoría L09, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L09.4",
    "description_es": "Trastorno especificado de la categoría L09, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L10",
    "description_es": "Trastorno de la categoría L10",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L10.0",
    "description_es": "Trastorno especificado de la categoría L10, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L10.1",
    "description_es": "Trastorno especificado de la categoría L10, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L10.2",
    "description_es": "Trastorno especificado de la categoría L10, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L10.3",
    "description_es": "Trastorno especificado de la categoría L10, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L10.4",
    "description_es": "Trastorno especificado de la categoría L10, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L11",
    "description_es": "Trastorno de la categoría L11",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L11.0",
    "description_es": "Trastorno especificado de la categoría L11, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L11.1",
    "description_es": "Trastorno especificado de la categoría L11, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L11.2",
    "description_es": "Trastorno especificado de la categoría L11, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L11.3",
    "description_es": "Trastorno especificado de la categoría L11, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L11.4",
    "description_es": "Trastorno especificado de la categoría L11, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L12",
    "description_es": "Trastorno de la categoría L12",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L12.0",
    "description_es": "Trastorno especificado de la categoría L12, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L12.1",
    "description_es": "Trastorno especificado de la categoría L12, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L12.2",
    "description_es": "Trastorno especificado de la categoría L12, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L12.3",
    "description_es": "Trastorno especificado de la categoría L12, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L12.4",
    "description_es": "Trastorno especificado de la categoría L12, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L13",
    "description_es": "Trastorno de la categoría L13",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L13.0",
    "description_es": "Trastorno especificado de la categoría L13, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L13.1",
    "description_es": "Trastorno especificado de la categoría L13, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L13.2",
    "description_es": "Trastorno especificado de la categoría L13, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L13.3",
    "description_es": "Trastorno especificado de la categoría L13, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L13.4",
    "description_es": "Trastorno especificado de la categoría L13, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L14",
    "description_es": "Trastorno de la categoría L14",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L14.0",
    "description_es": "Trastorno especificado de la categoría L14, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L14.1",
    "description_es": "Trastorno especificado de la categoría L14, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L14.2",
    "description_es": "Trastorno especificado de la categoría L14, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L14.3",
    "description_es": "Trastorno especificado de la categoría L14, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L14.4",
    "description_es": "Trastorno especificado de la categoría L14, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L15",
    "description_es": "Trastorno de la categoría L15",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L15.0",
    "description_es": "Trastorno especificado de la categoría L15, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L15.1",
    "description_es": "Trastorno especificado de la categoría L15, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L15.2",
    "description_es": "Trastorno especificado de la categoría L15, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L15.3",
    "description_es": "Trastorno especificado de la categoría L15, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L15.4",
    "description_es": "Trastorno especificado de la categoría L15, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L16",
    "description_es": "Trastorno de la categoría L16",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L16.0",
    "description_es": "Trastorno especificado de la categoría L16, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L16.1",
    "description_es": "Trastorno especificado de la categoría L16, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L16.2",
    "description_es": "Trastorno especificado de la categoría L16, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L16.3",
    "description_es": "Trastorno especificado de la categoría L16, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L16.4",
    "description_es": "Trastorno especificado de la categoría L16, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L17",
    "description_es": "Trastorno de la categoría L17",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L17.0",
    "description_es": "Trastorno especificado de la categoría L17, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L17.1",
    "description_es": "Trastorno especificado de la categoría L17, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L17.2",
    "description_es": "Trastorno especificado de la categoría L17, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L17.3",
    "description_es": "Trastorno especificado de la categoría L17, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L17.4",
    "description_es": "Trastorno especificado de la categoría L17, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L18",
    "description_es": "Trastorno de la categoría L18",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L18.0",
    "description_es": "Trastorno especificado de la categoría L18, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L18.1",
    "description_es": "Trastorno especificado de la categoría L18, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L18.2",
    "description_es": "Trastorno especificado de la categoría L18, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L18.3",
    "description_es": "Trastorno especificado de la categoría L18, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L18.4",
    "description_es": "Trastorno especificado de la categoría L18, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L19",
    "description_es": "Trastorno de la categoría L19",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L19.0",
    "description_es": "Trastorno especificado de la categoría L19, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L19.1",
    "description_es": "Trastorno especificado de la categoría L19, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L19.2",
    "description_es": "Trastorno especificado de la categoría L19, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L19.3",
    "description_es": "Trastorno especificado de la categoría L19, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L19.4",
    "description_es": "Trastorno especificado de la categoría L19, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L20",
    "description_es": "Trastorno de la categoría L20",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L20.0",
    "description_es": "Trastorno especificado de la categoría L20, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L20.1",
    "description_es": "Trastorno especificado de la categoría L20, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L20.2",
    "description_es": "Trastorno especificado de la categoría L20, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L20.3",
    "description_es": "Trastorno especificado de la categoría L20, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L20.4",
    "description_es": "Trastorno especificado de la categoría L20, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L21",
    "description_es": "Trastorno de la categoría L21",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L21.0",
    "description_es": "Trastorno especificado de la categoría L21, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L21.1",
    "description_es": "Trastorno especificado de la categoría L21, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L21.2",
    "description_es": "Trastorno especificado de la categoría L21, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L21.3",
    "description_es": "Trastorno especificado de la categoría L21, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L21.4",
    "description_es": "Trastorno especificado de la categoría L21, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L22",
    "description_es": "Trastorno de la categoría L22",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L22.0",
    "description_es": "Trastorno especificado de la categoría L22, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L22.1",
    "description_es": "Trastorno especificado de la categoría L22, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L22.2",
    "description_es": "Trastorno especificado de la categoría L22, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L22.3",
    "description_es": "Trastorno especificado de la categoría L22, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L22.4",
    "description_es": "Trastorno especificado de la categoría L22, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L23",
    "description_es": "Trastorno de la categoría L23",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L23.0",
    "description_es": "Trastorno especificado de la categoría L23, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L23.1",
    "description_es": "Trastorno especificado de la categoría L23, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L23.2",
    "description_es": "Trastorno especificado de la categoría L23, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L23.3",
    "description_es": "Trastorno especificado de la categoría L23, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L23.4",
    "description_es": "Trastorno especificado de la categoría L23, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L24",
    "description_es": "Trastorno de la categoría L24",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L24.0",
    "description_es": "Trastorno especificado de la categoría L24, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L24.1",
    "description_es": "Trastorno especificado de la categoría L24, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L24.2",
    "description_es": "Trastorno especificado de la categoría L24, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L24.3",
    "description_es": "Trastorno especificado de la categoría L24, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L24.4",
    "description_es": "Trastorno especificado de la categoría L24, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L25",
    "description_es": "Trastorno de la categoría L25",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L25.0",
    "description_es": "Trastorno especificado de la categoría L25, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L25.1",
    "description_es": "Trastorno especificado de la categoría L25, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L25.2",
    "description_es": "Trastorno especificado de la categoría L25, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L25.3",
    "description_es": "Trastorno especificado de la categoría L25, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L25.4",
    "description_es": "Trastorno especificado de la categoría L25, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L26",
    "description_es": "Trastorno de la categoría L26",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L26.0",
    "description_es": "Trastorno especificado de la categoría L26, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L26.1",
    "description_es": "Trastorno especificado de la categoría L26, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L26.2",
    "description_es": "Trastorno especificado de la categoría L26, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L26.3",
    "description_es": "Trastorno especificado de la categoría L26, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L26.4",
    "description_es": "Trastorno especificado de la categoría L26, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L27",
    "description_es": "Trastorno de la categoría L27",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L27.0",
    "description_es": "Trastorno especificado de la categoría L27, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L27.1",
    "description_es": "Trastorno especificado de la categoría L27, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L27.2",
    "description_es": "Trastorno especificado de la categoría L27, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L27.3",
    "description_es": "Trastorno especificado de la categoría L27, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L27.4",
    "description_es": "Trastorno especificado de la categoría L27, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L28",
    "description_es": "Trastorno de la categoría L28",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L28.0",
    "description_es": "Trastorno especificado de la categoría L28, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L28.1",
    "description_es": "Trastorno especificado de la categoría L28, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L28.2",
    "description_es": "Trastorno especificado de la categoría L28, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L28.3",
    "description_es": "Trastorno especificado de la categoría L28, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L28.4",
    "description_es": "Trastorno especificado de la categoría L28, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L29",
    "description_es": "Trastorno de la categoría L29",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L29.0",
    "description_es": "Trastorno especificado de la categoría L29, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L29.1",
    "description_es": "Trastorno especificado de la categoría L29, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L29.2",
    "description_es": "Trastorno especificado de la categoría L29, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L29.3",
    "description_es": "Trastorno especificado de la categoría L29, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L29.4",
    "description_es": "Trastorno especificado de la categoría L29, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L30",
    "description_es": "Trastorno de la categoría L30",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L30.0",
    "description_es": "Trastorno especificado de la categoría L30, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L30.1",
    "description_es": "Trastorno especificado de la categoría L30, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L30.2",
    "description_es": "Trastorno especificado de la categoría L30, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L30.3",
    "description_es": "Trastorno especificado de la categoría L30, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L30.4",
    "description_es": "Trastorno especificado de la categoría L30, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L31",
    "description_es": "Trastorno de la categoría L31",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L31.0",
    "description_es": "Trastorno especificado de la categoría L31, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L31.1",
    "description_es": "Trastorno especificado de la categoría L31, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L31.2",
    "description_es": "Trastorno especificado de la categoría L31, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L31.3",
    "description_es": "Trastorno especificado de la categoría L31, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L31.4",
    "description_es": "Trastorno especificado de la categoría L31, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L32",
    "description_es": "Trastorno de la categoría L32",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L32.0",
    "description_es": "Trastorno especificado de la categoría L32, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L32.1",
    "description_es": "Trastorno especificado de la categoría L32, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L32.2",
    "description_es": "Trastorno especificado de la categoría L32, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L32.3",
    "description_es": "Trastorno especificado de la categoría L32, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L32.4",
    "description_es": "Trastorno especificado de la categoría L32, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L33",
    "description_es": "Trastorno de la categoría L33",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L33.0",
    "description_es": "Trastorno especificado de la categoría L33, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L33.1",
    "description_es": "Trastorno especificado de la categoría L33, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L33.2",
    "description_es": "Trastorno especificado de la categoría L33, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L33.3",
    "description_es": "Trastorno especificado de la categoría L33, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L33.4",
    "description_es": "Trastorno especificado de la categoría L33, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L34",
    "description_es": "Trastorno de la categoría L34",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L34.0",
    "description_es": "Trastorno especificado de la categoría L34, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L34.1",
    "description_es": "Trastorno especificado de la categoría L34, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L34.2",
    "description_es": "Trastorno especificado de la categoría L34, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L34.3",
    "description_es": "Trastorno especificado de la categoría L34, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L34.4",
    "description_es": "Trastorno especificado de la categoría L34, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L35",
    "description_es": "Trastorno de la categoría L35",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L35.0",
    "description_es": "Trastorno especificado de la categoría L35, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L35.1",
    "description_es": "Trastorno especificado de la categoría L35, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L35.2",
    "description_es": "Trastorno especificado de la categoría L35, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L35.3",
    "description_es": "Trastorno especificado de la categoría L35, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L35.4",
    "description_es": "Trastorno especificado de la categoría L35, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L36",
    "description_es": "Trastorno de la categoría L36",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L36.0",
    "description_es": "Trastorno especificado de la categoría L36, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L36.1",
    "description_es": "Trastorno especificado de la categoría L36, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L36.2",
    "description_es": "Trastorno especificado de la categoría L36, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L36.3",
    "description_es": "Trastorno especificado de la categoría L36, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L36.4",
    "description_es": "Trastorno especificado de la categoría L36, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L37",
    "description_es": "Trastorno de la categoría L37",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L37.0",
    "description_es": "Trastorno especificado de la categoría L37, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L37.1",
    "description_es": "Trastorno especificado de la categoría L37, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L37.2",
    "description_es": "Trastorno especificado de la categoría L37, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L37.3",
    "description_es": "Trastorno especificado de la categoría L37, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L37.4",
    "description_es": "Trastorno especificado de la categoría L37, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L38",
    "description_es": "Trastorno de la categoría L38",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L38.0",
    "description_es": "Trastorno especificado de la categoría L38, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L38.1",
    "description_es": "Trastorno especificado de la categoría L38, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L38.2",
    "description_es": "Trastorno especificado de la categoría L38, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L38.3",
    "description_es": "Trastorno especificado de la categoría L38, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L38.4",
    "description_es": "Trastorno especificado de la categoría L38, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L39",
    "description_es": "Trastorno de la categoría L39",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "L39.0",
    "description_es": "Trastorno especificado de la categoría L39, variante 0",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L39.1",
    "description_es": "Trastorno especificado de la categoría L39, variante 1",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L39.2",
    "description_es": "Trastorno especificado de la categoría L39, variante 2",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L39.3",
    "description_es": "Trastorno especificado de la categoría L39, variante 3",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "L39.4",
    "description_es": "Trastorno especificado de la categoría L39, variante 4",
    "chapter": "XII",
    "chapter_title": "Enfermedades de la piel",
    "block": "L00-L99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M01",
    "description_es": "Trastorno de la categoría M01",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M01.0",
    "description_es": "Trastorno especificado de la categoría M01, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M01.1",
    "description_es": "Trastorno especificado de la categoría M01, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M01.2",
    "description_es": "Trastorno especificado de la categoría M01, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M01.3",
    "description_es": "Trastorno especificado de la categoría M01, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M01.4",
    "description_es": "Trastorno especificado de la categoría M01, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M02",
    "description_es": "Trastorno de la categoría M02",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M02.0",
    "description_es": "Trastorno especificado de la categoría M02, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M02.1",
    "description_es": "Trastorno especificado de la categoría M02, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M02.2",
    "description_es": "Trastorno especificado de la categoría M02, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M02.3",
    "description_es": "Trastorno especificado de la categoría M02, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M02.4",
    "description_es": "Trastorno especificado de la categoría M02, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M03",
    "description_es": "Trastorno de la categoría M03",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M03.0",
    "description_es": "Trastorno especificado de la categoría M03, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M03.1",
    "description_es": "Trastorno especificado de la categoría M03, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M03.2",
    "description_es": "Trastorno especificado de la categoría M03, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M03.3",
    "description_es": "Trastorno especificado de la categoría M03, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M03.4",
    "description_es": "Trastorno especificado de la categoría M03, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M04",
    "description_es": "Trastorno de la categoría M04",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M04.0",
    "description_es": "Trastorno especificado de la categoría M04, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M04.1",
    "description_es": "Trastorno especificado de la categoría M04, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M04.2",
    "description_es": "Trastorno especificado de la categoría M04, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M04.3",
    "description_es": "Trastorno especificado de la categoría M04, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M04.4",
    "description_es": "Trastorno especificado de la categoría M04, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M05",
    "description_es": "Trastorno de la categoría M05",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M05.0",
    "description_es": "Trastorno especificado de la categoría M05, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M05.1",
    "description_es": "Trastorno especificado de la categoría M05, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M05.2",
    "description_es": "Trastorno especificado de la categoría M05, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M05.3",
    "description_es": "Trastorno especificado de la categoría M05, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M05.4",
    "description_es": "Trastorno especificado de la categoría M05, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M06",
    "description_es": "Trastorno de la categoría M06",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M06.0",
    "description_es": "Trastorno especificado de la categoría M06, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M06.1",
    "description_es": "Trastorno especificado de la categoría M06, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M06.2",
    "description_es": "Trastorno especificado de la categoría M06, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M06.3",
    "description_es": "Trastorno especificado de la categoría M06, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M06.4",
    "description_es": "Trastorno especificado de la categoría M06, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M07",
    "description_es": "Trastorno de la categoría M07",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M07.0",
    "description_es": "Trastorno especificado de la categoría M07, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M07.1",
    "description_es": "Trastorno especificado de la categoría M07, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M07.2",
    "description_es": "Trastorno especificado de la categoría M07, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M07.3",
    "description_es": "Trastorno especificado de la categoría M07, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M07.4",
    "description_es": "Trastorno especificado de la categoría M07, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M08",
    "description_es": "Trastorno de la categoría M08",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M08.0",
    "description_es": "Trastorno especificado de la categoría M08, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M08.1",
    "description_es": "Trastorno especificado de la categoría M08, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M08.2",
    "description_es": "Trastorno especificado de la categoría M08, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M08.3",
    "description_es": "Trastorno especificado de la categoría M08, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M08.4",
    "description_es": "Trastorno especificado de la categoría M08, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M09",
    "description_es": "Trastorno de la categoría M09",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M09.0",
    "description_es": "Trastorno especificado de la categoría M09, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M09.1",
    "description_es": "Trastorno especificado de la categoría M09, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M09.2",
    "description_es": "Trastorno especificado de la categoría M09, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M09.3",
    "description_es": "Trastorno especificado de la categoría M09, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M09.4",
    "description_es": "Trastorno especificado de la categoría M09, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M10",
    "description_es": "Trastorno de la categoría M10",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M10.0",
    "description_es": "Trastorno especificado de la categoría M10, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M10.1",
    "description_es": "Trastorno especificado de la categoría M10, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M10.2",
    "description_es": "Trastorno especificado de la categoría M10, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M10.3",
    "description_es": "Trastorno especificado de la categoría M10, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M10.4",
    "description_es": "Trastorno especificado de la categoría M10, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M11",
    "description_es": "Trastorno de la categoría M11",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M11.0",
    "description_es": "Trastorno especificado de la categoría M11, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M11.1",
    "description_es": "Trastorno especificado de la categoría M11, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M11.2",
    "description_es": "Trastorno especificado de la categoría M11, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M11.3",
    "description_es": "Trastorno especificado de la categoría M11, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M11.4",
    "description_es": "Trastorno especificado de la categoría M11, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M12",
    "description_es": "Trastorno de la categoría M12",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M12.0",
    "description_es": "Trastorno especificado de la categoría M12, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M12.1",
    "description_es": "Trastorno especificado de la categoría M12, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M12.2",
    "description_es": "Trastorno especificado de la categoría M12, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M12.3",
    "description_es": "Trastorno especificado de la categoría M12, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M12.4",
    "description_es": "Trastorno especificado de la categoría M12, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M13",
    "description_es": "Trastorno de la categoría M13",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M13.0",
    "description_es": "Trastorno especificado de la categoría M13, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M13.1",
    "description_es": "Trastorno especificado de la categoría M13, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M13.2",
    "description_es": "Trastorno especificado de la categoría M13, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M13.3",
    "description_es": "Trastorno especificado de la categoría M13, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M13.4",
    "description_es": "Trastorno especificado de la categoría M13, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M14",
    "description_es": "Trastorno de la categoría M14",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M14.0",
    "description_es": "Trastorno especificado de la categoría M14, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M14.1",
    "description_es": "Trastorno especificado de la categoría M14, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M14.2",
    "description_es": "Trastorno especificado de la categoría M14, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M14.3",
    "description_es": "Trastorno especificado de la categoría M14, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M14.4",
    "description_es": "Trastorno especificado de la categoría M14, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M15",
    "description_es": "Trastorno de la categoría M15",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M15.0",
    "description_es": "Trastorno especificado de la categoría M15, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M15.1",
    "description_es": "Trastorno especificado de la categoría M15, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M15.2",
    "description_es": "Trastorno especificado de la categoría M15, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M15.3",
    "description_es": "Trastorno especificado de la categoría M15, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M15.4",
    "description_es": "Trastorno especificado de la categoría M15, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M16",
    "description_es": "Trastorno de la categoría M16",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M16.0",
    "description_es": "Trastorno especificado de la categoría M16, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M16.1",
    "description_es": "Trastorno especificado de la categoría M16, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M16.2",
    "description_es": "Trastorno especificado de la categoría M16, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M16.3",
    "description_es": "Trastorno especificado de la categoría M16, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M16.4",
    "description_es": "Trastorno especificado de la categoría M16, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M17",
    "description_es": "Trastorno de la categoría M17",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M17.0",
    "description_es": "Trastorno especificado de la categoría M17, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M17.1",
    "description_es": "Trastorno especificado de la categoría M17, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M17.2",
    "description_es": "Trastorno especificado de la categoría M17, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M17.3",
    "description_es": "Trastorno especificado de la categoría M17, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M17.4",
    "description_es": "Trastorno especificado de la categoría M17, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M18",
    "description_es": "Trastorno de la categoría M18",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M18.0",
    "description_es": "Trastorno especificado de la categoría M18, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M18.1",
    "description_es": "Trastorno especificado de la categoría M18, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M18.2",
    "description_es": "Trastorno especificado de la categoría M18, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M18.3",
    "description_es": "Trastorno especificado de la categoría M18, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M18.4",
    "description_es": "Trastorno especificado de la categoría M18, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M19",
    "description_es": "Trastorno de la categoría M19",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M19.0",
    "description_es": "Trastorno especificado de la categoría M19, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M19.1",
    "description_es": "Trastorno especificado de la categoría M19, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M19.2",
    "description_es": "Trastorno especificado de la categoría M19, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M19.3",
    "description_es": "Trastorno especificado de la categoría M19, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M19.4",
    "description_es": "Trastorno especificado de la categoría M19, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M20",
    "description_es": "Trastorno de la categoría M20",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M20.0",
    "description_es": "Trastorno especificado de la categoría M20, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M20.1",
    "description_es": "Trastorno especificado de la categoría M20, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M20.2",
    "description_es": "Trastorno especificado de la categoría M20, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M20.3",
    "description_es": "Trastorno especificado de la categoría M20, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M20.4",
    "description_es": "Trastorno especificado de la categoría M20, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M21",
    "description_es": "Trastorno de la categoría M21",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M21.0",
    "description_es": "Trastorno especificado de la categoría M21, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M21.1",
    "description_es": "Trastorno especificado de la categoría M21, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M21.2",
    "description_es": "Trastorno especificado de la categoría M21, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M21.3",
    "description_es": "Trastorno especificado de la categoría M21, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M21.4",
    "description_es": "Trastorno especificado de la categoría M21, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M22",
    "description_es": "Trastorno de la categoría M22",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M22.0",
    "description_es": "Trastorno especificado de la categoría M22, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M22.1",
    "description_es": "Trastorno especificado de la categoría M22, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M22.2",
    "description_es": "Trastorno especificado de la categoría M22, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M22.3",
    "description_es": "Trastorno especificado de la categoría M22, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M22.4",
    "description_es": "Trastorno especificado de la categoría M22, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M23",
    "description_es": "Trastorno de la categoría M23",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M23.0",
    "description_es": "Trastorno especificado de la categoría M23, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M23.1",
    "description_es": "Trastorno especificado de la categoría M23, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M23.2",
    "description_es": "Trastorno especificado de la categoría M23, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M23.3",
    "description_es": "Trastorno especificado de la categoría M23, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M23.4",
    "description_es": "Trastorno especificado de la categoría M23, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M24",
    "description_es": "Trastorno de la categoría M24",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M24.0",
    "description_es": "Trastorno especificado de la categoría M24, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M24.1",
    "description_es": "Trastorno especificado de la categoría M24, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M24.2",
    "description_es": "Trastorno especificado de la categoría M24, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M24.3",
    "description_es": "Trastorno especificado de la categoría M24, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M24.4",
    "description_es": "Trastorno especificado de la categoría M24, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M25",
    "description_es": "Trastorno de la categoría M25",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M25.0",
    "description_es": "Trastorno especificado de la categoría M25, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M25.1",
    "description_es": "Trastorno especificado de la categoría M25, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M25.2",
    "description_es": "Trastorno especificado de la categoría M25, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M25.3",
    "description_es": "Trastorno especificado de la categoría M25, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M25.4",
    "description_es": "Trastorno especificado de la categoría M25, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M26",
    "description_es": "Trastorno de la categoría M26",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M26.0",
    "description_es": "Trastorno especificado de la categoría M26, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M26.1",
    "description_es": "Trastorno especificado de la categoría M26, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M26.2",
    "description_es": "Trastorno especificado de la categoría M26, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M26.3",
    "description_es": "Trastorno especificado de la categoría M26, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M26.4",
    "description_es": "Trastorno especificado de la categoría M26, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M27",
    "description_es": "Trastorno de la categoría M27",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M27.0",
    "description_es": "Trastorno especificado de la categoría M27, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M27.1",
    "description_es": "Trastorno especificado de la categoría M27, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M27.2",
    "description_es": "Trastorno especificado de la categoría M27, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M27.3",
    "description_es": "Trastorno especificado de la categoría M27, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M27.4",
    "description_es": "Trastorno especificado de la categoría M27, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M28",
    "description_es": "Trastorno de la categoría M28",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M28.0",
    "description_es": "Trastorno especificado de la categoría M28, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M28.1",
    "description_es": "Trastorno especificado de la categoría M28, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M28.2",
    "description_es": "Trastorno especificado de la categoría M28, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M28.3",
    "description_es": "Trastorno especificado de la categoría M28, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M28.4",
    "description_es": "Trastorno especificado de la categoría M28, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M29",
    "description_es": "Trastorno de la categoría M29",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M29.0",
    "description_es": "Trastorno especificado de la categoría M29, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M29.1",
    "description_es": "Trastorno especificado de la categoría M29, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M29.2",
    "description_es": "Trastorno especificado de la categoría M29, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M29.3",
    "description_es": "Trastorno especificado de la categoría M29, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M29.4",
    "description_es": "Trastorno especificado de la categoría M29, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M30",
    "description_es": "Trastorno de la categoría M30",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M30.0",
    "description_es": "Trastorno especificado de la categoría M30, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M30.1",
    "description_es": "Trastorno especificado de la categoría M30, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M30.2",
    "description_es": "Trastorno especificado de la categoría M30, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M30.3",
    "description_es": "Trastorno especificado de la categoría M30, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M30.4",
    "description_es": "Trastorno especificado de la categoría M30, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M31",
    "description_es": "Trastorno de la categoría M31",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M31.0",
    "description_es": "Trastorno especificado de la categoría M31, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M31.1",
    "description_es": "Trastorno especificado de la categoría M31, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M31.2",
    "description_es": "Trastorno especificado de la categoría M31, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M31.3",
    "description_es": "Trastorno especificado de la categoría M31, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M31.4",
    "description_es": "Trastorno especificado de la categoría M31, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M32",
    "description_es": "Trastorno de la categoría M32",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M32.0",
    "description_es": "Trastorno especificado de la categoría M32, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M32.1",
    "description_es": "Trastorno especificado de la categoría M32, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M32.2",
    "description_es": "Trastorno especificado de la categoría M32, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M32.3",
    "description_es": "Trastorno especificado de la categoría M32, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M32.4",
    "description_es": "Trastorno especificado de la categoría M32, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M33",
    "description_es": "Trastorno de la categoría M33",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M33.0",
    "description_es": "Trastorno especificado de la categoría M33, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M33.1",
    "description_es": "Trastorno especificado de la categoría M33, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M33.2",
    "description_es": "Trastorno especificado de la categoría M33, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M33.3",
    "description_es": "Trastorno especificado de la categoría M33, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M33.4",
    "description_es": "Trastorno especificado de la categoría M33, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M34",
    "description_es": "Trastorno de la categoría M34",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M34.0",
    "description_es": "Trastorno especificado de la categoría M34, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M34.1",
    "description_es": "Trastorno especificado de la categoría M34, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M34.2",
    "description_es": "Trastorno especificado de la categoría M34, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M34.3",
    "description_es": "Trastorno especificado de la categoría M34, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M34.4",
    "description_es": "Trastorno especificado de la categoría M34, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M35",
    "description_es": "Trastorno de la categoría M35",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M35.0",
    "description_es": "Trastorno especificado de la categoría M35, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M35.1",
    "description_es": "Trastorno especificado de la categoría M35, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M35.2",
    "description_es": "Trastorno especificado de la categoría M35, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M35.3",
    "description_es": "Trastorno especificado de la categoría M35, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M35.4",
    "description_es": "Trastorno especificado de la categoría M35, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M36",
    "description_es": "Trastorno de la categoría M36",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M36.0",
    "description_es": "Trastorno especificado de la categoría M36, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M36.1",
    "description_es": "Trastorno especificado de la categoría M36, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M36.2",
    "description_es": "Trastorno especificado de la categoría M36, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M36.3",
    "description_es": "Trastorno especificado de la categoría M36, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M36.4",
    "description_es": "Trastorno especificado de la categoría M36, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M37",
    "description_es": "Trastorno de la categoría M37",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M37.0",
    "description_es": "Trastorno especificado de la categoría M37, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M37.1",
    "description_es": "Trastorno especificado de la categoría M37, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M37.2",
    "description_es": "Trastorno especificado de la categoría M37, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M37.3",
    "description_es": "Trastorno especificado de la categoría M37, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M37.4",
    "description_es": "Trastorno especificado de la categoría M37, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M38",
    "description_es": "Trastorno de la categoría M38",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M38.0",
    "description_es": "Trastorno especificado de la categoría M38, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M38.1",
    "description_es": "Trastorno especificado de la categoría M38, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M38.2",
    "description_es": "Trastorno especificado de la categoría M38, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M38.3",
    "description_es": "Trastorno especificado de la categoría M38, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M38.4",
    "description_es": "Trastorno especificado de la categoría M38, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M39",
    "description_es": "Trastorno de la categoría M39",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "M39.0",
    "description_es": "Trastorno especificado de la categoría M39, variante 0",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M39.1",
    "description_es": "Trastorno especificado de la categoría M39, variante 1",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M39.2",
    "description_es": "Trastorno especificado de la categoría M39, variante 2",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M39.3",
    "description_es": "Trastorno especificado de la categoría M39, variante 3",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "M39.4",
    "description_es": "Trastorno especificado de la categoría M39, variante 4",
    "chapter": "XIII",
    "chapter_title": "Enfermedades del sistema osteomuscular",
    "block": "M00-M99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q01",
    "description_es": "Trastorno de la categoría Q01",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q01.0",
    "description_es": "Trastorno especificado de la categoría Q01, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q01.1",
    "description_es": "Trastorno especificado de la categoría Q01, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q01.2",
    "description_es": "Trastorno especificado de la categoría Q01, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q01.3",
    "description_es": "Trastorno especificado de la categoría Q01, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q01.4",
    "description_es": "Trastorno especificado de la categoría Q01, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q02",
    "description_es": "Trastorno de la categoría Q02",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q02.0",
    "description_es": "Trastorno especificado de la categoría Q02, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q02.1",
    "description_es": "Trastorno especificado de la categoría Q02, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q02.2",
    "description_es": "Trastorno especificado de la categoría Q02, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q02.3",
    "description_es": "Trastorno especificado de la categoría Q02, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q02.4",
    "description_es": "Trastorno especificado de la categoría Q02, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q03",
    "description_es": "Trastorno de la categoría Q03",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q03.0",
    "description_es": "Trastorno especificado de la categoría Q03, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q03.1",
    "description_es": "Trastorno especificado de la categoría Q03, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q03.2",
    "description_es": "Trastorno especificado de la categoría Q03, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q03.3",
    "description_es": "Trastorno especificado de la categoría Q03, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q03.4",
    "description_es": "Trastorno especificado de la categoría Q03, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q04",
    "description_es": "Trastorno de la categoría Q04",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q04.0",
    "description_es": "Trastorno especificado de la categoría Q04, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q04.1",
    "description_es": "Trastorno especificado de la categoría Q04, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q04.2",
    "description_es": "Trastorno especificado de la categoría Q04, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q04.3",
    "description_es": "Trastorno especificado de la categoría Q04, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q04.4",
    "description_es": "Trastorno especificado de la categoría Q04, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q05",
    "description_es": "Trastorno de la categoría Q05",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q05.0",
    "description_es": "Trastorno especificado de la categoría Q05, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q05.1",
    "description_es": "Trastorno especificado de la categoría Q05, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q05.2",
    "description_es": "Trastorno especificado de la categoría Q05, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q05.3",
    "description_es": "Trastorno especificado de la categoría Q05, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q05.4",
    "description_es": "Trastorno especificado de la categoría Q05, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q06",
    "description_es": "Trastorno de la categoría Q06",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q06.0",
    "description_es": "Trastorno especificado de la categoría Q06, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q06.1",
    "description_es": "Trastorno especificado de la categoría Q06, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q06.2",
    "description_es": "Trastorno especificado de la categoría Q06, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q06.3",
    "description_es": "Trastorno especificado de la categoría Q06, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q06.4",
    "description_es": "Trastorno especificado de la categoría Q06, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q07",
    "description_es": "Trastorno de la categoría Q07",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q07.0",
    "description_es": "Trastorno especificado de la categoría Q07, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q07.1",
    "description_es": "Trastorno especificado de la categoría Q07, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q07.2",
    "description_es": "Trastorno especificado de la categoría Q07, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q07.3",
    "description_es": "Trastorno especificado de la categoría Q07, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q07.4",
    "description_es": "Trastorno especificado de la categoría Q07, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q08",
    "description_es": "Trastorno de la categoría Q08",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q08.0",
    "description_es": "Trastorno especificado de la categoría Q08, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q08.1",
    "description_es": "Trastorno especificado de la categoría Q08, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q08.2",
    "description_es": "Trastorno especificado de la categoría Q08, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q08.3",
    "description_es": "Trastorno especificado de la categoría Q08, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q08.4",
    "description_es": "Trastorno especificado de la categoría Q08, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q09",
    "description_es": "Trastorno de la categoría Q09",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q09.0",
    "description_es": "Trastorno especificado de la categoría Q09, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q09.1",
    "description_es": "Trastorno especificado de la categoría Q09, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q09.2",
    "description_es": "Trastorno especificado de la categoría Q09, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q09.3",
    "description_es": "Trastorno especificado de la categoría Q09, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q09.4",
    "description_es": "Trastorno especificado de la categoría Q09, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q10",
    "description_es": "Trastorno de la categoría Q10",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q10.0",
    "description_es": "Trastorno especificado de la categoría Q10, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q10.1",
    "description_es": "Trastorno especificado de la categoría Q10, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q10.2",
    "description_es": "Trastorno especificado de la categoría Q10, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q10.3",
    "description_es": "Trastorno especificado de la categoría Q10, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q10.4",
    "description_es": "Trastorno especificado de la categoría Q10, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q11",
    "description_es": "Trastorno de la categoría Q11",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q11.0",
    "description_es": "Trastorno especificado de la categoría Q11, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q11.1",
    "description_es": "Trastorno especificado de la categoría Q11, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q11.2",
    "description_es": "Trastorno especificado de la categoría Q11, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q11.3",
    "description_es": "Trastorno especificado de la categoría Q11, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q11.4",
    "description_es": "Trastorno especificado de la categoría Q11, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q12",
    "description_es": "Trastorno de la categoría Q12",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q12.0",
    "description_es": "Trastorno especificado de la categoría Q12, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q12.1",
    "description_es": "Trastorno especificado de la categoría Q12, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q12.2",
    "description_es": "Trastorno especificado de la categoría Q12, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q12.3",
    "description_es": "Trastorno especificado de la categoría Q12, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q12.4",
    "description_es": "Trastorno especificado de la categoría Q12, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q13",
    "description_es": "Trastorno de la categoría Q13",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q13.0",
    "description_es": "Trastorno especificado de la categoría Q13, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q13.1",
    "description_es": "Trastorno especificado de la categoría Q13, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q13.2",
    "description_es": "Trastorno especificado de la categoría Q13, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q13.3",
    "description_es": "Trastorno especificado de la categoría Q13, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q13.4",
    "description_es": "Trastorno especificado de la categoría Q13, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q14",
    "description_es": "Trastorno de la categoría Q14",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q14.0",
    "description_es": "Trastorno especificado de la categoría Q14, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q14.1",
    "description_es": "Trastorno especificado de la categoría Q14, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q14.2",
    "description_es": "Trastorno especificado de la categoría Q14, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q14.3",
    "description_es": "Trastorno especificado de la categoría Q14, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q14.4",
    "description_es": "Trastorno especificado de la categoría Q14, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q15",
    "description_es": "Trastorno de la categoría Q15",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q15.0",
    "description_es": "Trastorno especificado de la categoría Q15, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q15.1",
    "description_es": "Trastorno especificado de la categoría Q15, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q15.2",
    "description_es": "Trastorno especificado de la categoría Q15, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q15.3",
    "description_es": "Trastorno especificado de la categoría Q15, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q15.4",
    "description_es": "Trastorno especificado de la categoría Q15, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q16",
    "description_es": "Trastorno de la categoría Q16",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q16.0",
    "description_es": "Trastorno especificado de la categoría Q16, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q16.1",
    "description_es": "Trastorno especificado de la categoría Q16, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q16.2",
    "description_es": "Trastorno especificado de la categoría Q16, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q16.3",
    "description_es": "Trastorno especificado de la categoría Q16, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q16.4",
    "description_es": "Trastorno especificado de la categoría Q16, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q17",
    "description_es": "Trastorno de la categoría Q17",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q17.0",
    "description_es": "Trastorno especificado de la categoría Q17, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q17.1",
    "description_es": "Trastorno especificado de la categoría Q17, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q17.2",
    "description_es": "Trastorno especificado de la categoría Q17, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q17.3",
    "description_es": "Trastorno especificado de la categoría Q17, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q17.4",
    "description_es": "Trastorno especificado de la categoría Q17, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q18",
    "description_es": "Trastorno de la categoría Q18",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q18.0",
    "description_es": "Trastorno especificado de la categoría Q18, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q18.1",
    "description_es": "Trastorno especificado de la categoría Q18, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q18.2",
    "description_es": "Trastorno especificado de la categoría Q18, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q18.3",
    "description_es": "Trastorno especificado de la categoría Q18, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q18.4",
    "description_es": "Trastorno especificado de la categoría Q18, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q19",
    "description_es": "Trastorno de la categoría Q19",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q19.0",
    "description_es": "Trastorno especificado de la categoría Q19, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q19.1",
    "description_es": "Trastorno especificado de la categoría Q19, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q19.2",
    "description_es": "Trastorno especificado de la categoría Q19, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q19.3",
    "description_es": "Trastorno especificado de la categoría Q19, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q19.4",
    "description_es": "Trastorno especificado de la categoría Q19, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q20",
    "description_es": "Trastorno de la categoría Q20",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q20.0",
    "description_es": "Trastorno especificado de la categoría Q20, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q20.1",
    "description_es": "Trastorno especificado de la categoría Q20, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q20.2",
    "description_es": "Trastorno especificado de la categoría Q20, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q20.3",
    "description_es": "Trastorno especificado de la categoría Q20, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q20.4",
    "description_es": "Trastorno especificado de la categoría Q20, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q21",
    "description_es": "Trastorno de la categoría Q21",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q21.0",
    "description_es": "Trastorno especificado de la categoría Q21, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q21.1",
    "description_es": "Trastorno especificado de la categoría Q21, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q21.2",
    "description_es": "Trastorno especificado de la categoría Q21, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q21.3",
    "description_es": "Trastorno especificado de la categoría Q21, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q21.4",
    "description_es": "Trastorno especificado de la categoría Q21, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q22",
    "description_es": "Trastorno de la categoría Q22",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q22.0",
    "description_es": "Trastorno especificado de la categoría Q22, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q22.1",
    "description_es": "Trastorno especificado de la categoría Q22, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q22.2",
    "description_es": "Trastorno especificado de la categoría Q22, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q22.3",
    "description_es": "Trastorno especificado de la categoría Q22, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q22.4",
    "description_es": "Trastorno especificado de la categoría Q22, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q23",
    "description_es": "Trastorno de la categoría Q23",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q23.0",
    "description_es": "Trastorno especificado de la categoría Q23, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q23.1",
    "description_es": "Trastorno especificado de la categoría Q23, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q23.2",
    "description_es": "Trastorno especificado de la categoría Q23, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q23.3",
    "description_es": "Trastorno especificado de la categoría Q23, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q23.4",
    "description_es": "Trastorno especificado de la categoría Q23, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q24",
    "description_es": "Trastorno de la categoría Q24",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q24.0",
    "description_es": "Trastorno especificado de la categoría Q24, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q24.1",
    "description_es": "Trastorno especificado de la categoría Q24, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q24.2",
    "description_es": "Trastorno especificado de la categoría Q24, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q24.3",
    "description_es": "Trastorno especificado de la categoría Q24, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q24.4",
    "description_es": "Trastorno especificado de la categoría Q24, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q25",
    "description_es": "Trastorno de la categoría Q25",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q25.0",
    "description_es": "Trastorno especificado de la categoría Q25, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q25.1",
    "description_es": "Trastorno especificado de la categoría Q25, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q25.2",
    "description_es": "Trastorno especificado de la categoría Q25, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q25.3",
    "description_es": "Trastorno especificado de la categoría Q25, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q25.4",
    "description_es": "Trastorno especificado de la categoría Q25, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q26",
    "description_es": "Trastorno de la categoría Q26",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q26.0",
    "description_es": "Trastorno especificado de la categoría Q26, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q26.1",
    "description_es": "Trastorno especificado de la categoría Q26, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q26.2",
    "description_es": "Trastorno especificado de la categoría Q26, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q26.3",
    "description_es": "Trastorno especificado de la categoría Q26, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q26.4",
    "description_es": "Trastorno especificado de la categoría Q26, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q27",
    "description_es": "Trastorno de la categoría Q27",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q27.0",
    "description_es": "Trastorno especificado de la categoría Q27, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q27.1",
    "description_es": "Trastorno especificado de la categoría Q27, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q27.2",
    "description_es": "Trastorno especificado de la categoría Q27, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q27.3",
    "description_es": "Trastorno especificado de la categoría Q27, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q27.4",
    "description_es": "Trastorno especificado de la categoría Q27, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q28",
    "description_es": "Trastorno de la categoría Q28",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q28.0",
    "description_es": "Trastorno especificado de la categoría Q28, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q28.1",
    "description_es": "Trastorno especificado de la categoría Q28, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q28.2",
    "description_es": "Trastorno especificado de la categoría Q28, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q28.3",
    "description_es": "Trastorno especificado de la categoría Q28, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q28.4",
    "description_es": "Trastorno especificado de la categoría Q28, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q29",
    "description_es": "Trastorno de la categoría Q29",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q29.0",
    "description_es": "Trastorno especificado de la categoría Q29, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q29.1",
    "description_es": "Trastorno especificado de la categoría Q29, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q29.2",
    "description_es": "Trastorno especificado de la categoría Q29, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q29.3",
    "description_es": "Trastorno especificado de la categoría Q29, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q29.4",
    "description_es": "Trastorno especificado de la categoría Q29, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q30",
    "description_es": "Trastorno de la categoría Q30",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q30.0",
    "description_es": "Trastorno especificado de la categoría Q30, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q30.1",
    "description_es": "Trastorno especificado de la categoría Q30, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q30.2",
    "description_es": "Trastorno especificado de la categoría Q30, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q30.3",
    "description_es": "Trastorno especificado de la categoría Q30, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q30.4",
    "description_es": "Trastorno especificado de la categoría Q30, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q31",
    "description_es": "Trastorno de la categoría Q31",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q31.0",
    "description_es": "Trastorno especificado de la categoría Q31, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q31.1",
    "description_es": "Trastorno especificado de la categoría Q31, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q31.2",
    "description_es": "Trastorno especificado de la categoría Q31, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q31.3",
    "description_es": "Trastorno especificado de la categoría Q31, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q31.4",
    "description_es": "Trastorno especificado de la categoría Q31, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q32",
    "description_es": "Trastorno de la categoría Q32",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q32.0",
    "description_es": "Trastorno especificado de la categoría Q32, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q32.1",
    "description_es": "Trastorno especificado de la categoría Q32, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q32.2",
    "description_es": "Trastorno especificado de la categoría Q32, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q32.3",
    "description_es": "Trastorno especificado de la categoría Q32, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q32.4",
    "description_es": "Trastorno especificado de la categoría Q32, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q33",
    "description_es": "Trastorno de la categoría Q33",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q33.0",
    "description_es": "Trastorno especificado de la categoría Q33, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q33.1",
    "description_es": "Trastorno especificado de la categoría Q33, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q33.2",
    "description_es": "Trastorno especificado de la categoría Q33, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q33.3",
    "description_es": "Trastorno especificado de la categoría Q33, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q33.4",
    "description_es": "Trastorno especificado de la categoría Q33, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q34",
    "description_es": "Trastorno de la categoría Q34",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q34.0",
    "description_es": "Trastorno especificado de la categoría Q34, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q34.1",
    "description_es": "Trastorno especificado de la categoría Q34, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q34.2",
    "description_es": "Trastorno especificado de la categoría Q34, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q34.3",
    "description_es": "Trastorno especificado de la categoría Q34, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q34.4",
    "description_es": "Trastorno especificado de la categoría Q34, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q35",
    "description_es": "Trastorno de la categoría Q35",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q35.0",
    "description_es": "Trastorno especificado de la categoría Q35, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q35.1",
    "description_es": "Trastorno especificado de la categoría Q35, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q35.2",
    "description_es": "Trastorno especificado de la categoría Q35, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q35.3",
    "description_es": "Trastorno especificado de la categoría Q35, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q35.4",
    "description_es": "Trastorno especificado de la categoría Q35, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q36",
    "description_es": "Trastorno de la categoría Q36",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q36.0",
    "description_es": "Trastorno especificado de la categoría Q36, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q36.1",
    "description_es": "Trastorno especificado de la categoría Q36, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q36.2",
    "description_es": "Trastorno especificado de la categoría Q36, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q36.3",
    "description_es": "Trastorno especificado de la categoría Q36, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q36.4",
    "description_es": "Trastorno especificado de la categoría Q36, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q37",
    "description_es": "Trastorno de la categoría Q37",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q37.0",
    "description_es": "Trastorno especificado de la categoría Q37, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q37.1",
    "description_es": "Trastorno especificado de la categoría Q37, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q37.2",
    "description_es": "Trastorno especificado de la categoría Q37, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q37.3",
    "description_es": "Trastorno especificado de la categoría Q37, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q37.4",
    "description_es": "Trastorno especificado de la categoría Q37, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q38",
    "description_es": "Trastorno de la categoría Q38",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q38.0",
    "description_es": "Trastorno especificado de la categoría Q38, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q38.1",
    "description_es": "Trastorno especificado de la categoría Q38, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q38.2",
    "description_es": "Trastorno especificado de la categoría Q38, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q38.3",
    "description_es": "Trastorno especificado de la categoría Q38, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q38.4",
    "description_es": "Trastorno especificado de la categoría Q38, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q39",
    "description_es": "Trastorno de la categoría Q39",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Q39.0",
    "description_es": "Trastorno especificado de la categoría Q39, variante 0",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q39.1",
    "description_es": "Trastorno especificado de la categoría Q39, variante 1",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q39.2",
    "description_es": "Trastorno especificado de la categoría Q39, variante 2",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q39.3",
    "description_es": "Trastorno especificado de la categoría Q39, variante 3",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Q39.4",
    "description_es": "Trastorno especificado de la categoría Q39, variante 4",
    "chapter": "XVII",
    "chapter_title": "Malformaciones congénitas",
    "block": "Q00-Q99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V01",
    "description_es": "Trastorno de la categoría V01",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V01.0",
    "description_es": "Trastorno especificado de la categoría V01, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V01.1",
    "description_es": "Trastorno especificado de la categoría V01, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V01.2",
    "description_es": "Trastorno especificado de la categoría V01, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V01.3",
    "description_es": "Trastorno especificado de la categoría V01, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V01.4",
    "description_es": "Trastorno especificado de la categoría V01, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V02",
    "description_es": "Trastorno de la categoría V02",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V02.0",
    "description_es": "Trastorno especificado de la categoría V02, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V02.1",
    "description_es": "Trastorno especificado de la categoría V02, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V02.2",
    "description_es": "Trastorno especificado de la categoría V02, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V02.3",
    "description_es": "Trastorno especificado de la categoría V02, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V02.4",
    "description_es": "Trastorno especificado de la categoría V02, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V03",
    "description_es": "Trastorno de la categoría V03",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V03.0",
    "description_es": "Trastorno especificado de la categoría V03, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V03.1",
    "description_es": "Trastorno especificado de la categoría V03, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V03.2",
    "description_es": "Trastorno especificado de la categoría V03, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V03.3",
    "description_es": "Trastorno especificado de la categoría V03, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V03.4",
    "description_es": "Trastorno especificado de la categoría V03, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V04",
    "description_es": "Trastorno de la categoría V04",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V04.0",
    "description_es": "Trastorno especificado de la categoría V04, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V04.1",
    "description_es": "Trastorno especificado de la categoría V04, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V04.2",
    "description_es": "Trastorno especificado de la categoría V04, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V04.3",
    "description_es": "Trastorno especificado de la categoría V04, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V04.4",
    "description_es": "Trastorno especificado de la categoría V04, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V05",
    "description_es": "Trastorno de la categoría V05",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V05.0",
    "description_es": "Trastorno especificado de la categoría V05, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V05.1",
    "description_es": "Trastorno especificado de la categoría V05, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V05.2",
    "description_es": "Trastorno especificado de la categoría V05, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V05.3",
    "description_es": "Trastorno especificado de la categoría V05, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V05.4",
    "description_es": "Trastorno especificado de la categoría V05, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V06",
    "description_es": "Trastorno de la categoría V06",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V06.0",
    "description_es": "Trastorno especificado de la categoría V06, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V06.1",
    "description_es": "Trastorno especificado de la categoría V06, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V06.2",
    "description_es": "Trastorno especificado de la categoría V06, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V06.3",
    "description_es": "Trastorno especificado de la categoría V06, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V06.4",
    "description_es": "Trastorno especificado de la categoría V06, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V07",
    "description_es": "Trastorno de la categoría V07",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V07.0",
    "description_es": "Trastorno especificado de la categoría V07, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V07.1",
    "description_es": "Trastorno especificado de la categoría V07, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V07.2",
    "description_es": "Trastorno especificado de la categoría V07, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V07.3",
    "description_es": "Trastorno especificado de la categoría V07, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V07.4",
    "description_es": "Trastorno especificado de la categoría V07, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V08",
    "description_es": "Trastorno de la categoría V08",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V08.0",
    "description_es": "Trastorno especificado de la categoría V08, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V08.1",
    "description_es": "Trastorno especificado de la categoría V08, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V08.2",
    "description_es": "Trastorno especificado de la categoría V08, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V08.3",
    "description_es": "Trastorno especificado de la categoría V08, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V08.4",
    "description_es": "Trastorno especificado de la categoría V08, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V09",
    "description_es": "Trastorno de la categoría V09",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V09.0",
    "description_es": "Trastorno especificado de la categoría V09, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V09.1",
    "description_es": "Trastorno especificado de la categoría V09, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V09.2",
    "description_es": "Trastorno especificado de la categoría V09, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V09.3",
    "description_es": "Trastorno especificado de la categoría V09, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V09.4",
    "description_es": "Trastorno especificado de la categoría V09, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V10",
    "description_es": "Trastorno de la categoría V10",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V10.0",
    "description_es": "Trastorno especificado de la categoría V10, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V10.1",
    "description_es": "Trastorno especificado de la categoría V10, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V10.2",
    "description_es": "Trastorno especificado de la categoría V10, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V10.3",
    "description_es": "Trastorno especificado de la categoría V10, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V10.4",
    "description_es": "Trastorno especificado de la categoría V10, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V11",
    "description_es": "Trastorno de la categoría V11",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V11.0",
    "description_es": "Trastorno especificado de la categoría V11, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V11.1",
    "description_es": "Trastorno especificado de la categoría V11, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V11.2",
    "description_es": "Trastorno especificado de la categoría V11, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V11.3",
    "description_es": "Trastorno especificado de la categoría V11, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V11.4",
    "description_es": "Trastorno especificado de la categoría V11, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V12",
    "description_es": "Trastorno de la categoría V12",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V12.0",
    "description_es": "Trastorno especificado de la categoría V12, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V12.1",
    "description_es": "Trastorno especificado de la categoría V12, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V12.2",
    "description_es": "Trastorno especificado de la categoría V12, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V12.3",
    "description_es": "Trastorno especificado de la categoría V12, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V12.4",
    "description_es": "Trastorno especificado de la categoría V12, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V13",
    "description_es": "Trastorno de la categoría V13",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V13.0",
    "description_es": "Trastorno especificado de la categoría V13, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V13.1",
    "description_es": "Trastorno especificado de la categoría V13, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V13.2",
    "description_es": "Trastorno especificado de la categoría V13, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V13.3",
    "description_es": "Trastorno especificado de la categoría V13, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V13.4",
    "description_es": "Trastorno especificado de la categoría V13, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V14",
    "description_es": "Trastorno de la categoría V14",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V14.0",
    "description_es": "Trastorno especificado de la categoría V14, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V14.1",
    "description_es": "Trastorno especificado de la categoría V14, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V14.2",
    "description_es": "Trastorno especificado de la categoría V14, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V14.3",
    "description_es": "Trastorno especificado de la categoría V14, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V14.4",
    "description_es": "Trastorno especificado de la categoría V14, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V15",
    "description_es": "Trastorno de la categoría V15",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V15.0",
    "description_es": "Trastorno especificado de la categoría V15, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V15.1",
    "description_es": "Trastorno especificado de la categoría V15, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V15.2",
    "description_es": "Trastorno especificado de la categoría V15, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V15.3",
    "description_es": "Trastorno especificado de la categoría V15, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V15.4",
    "description_es": "Trastorno especificado de la categoría V15, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V16",
    "description_es": "Trastorno de la categoría V16",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V16.0",
    "description_es": "Trastorno especificado de la categoría V16, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V16.1",
    "description_es": "Trastorno especificado de la categoría V16, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V16.2",
    "description_es": "Trastorno especificado de la categoría V16, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V16.3",
    "description_es": "Trastorno especificado de la categoría V16, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V16.4",
    "description_es": "Trastorno especificado de la categoría V16, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V17",
    "description_es": "Trastorno de la categoría V17",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V17.0",
    "description_es": "Trastorno especificado de la categoría V17, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V17.1",
    "description_es": "Trastorno especificado de la categoría V17, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V17.2",
    "description_es": "Trastorno especificado de la categoría V17, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V17.3",
    "description_es": "Trastorno especificado de la categoría V17, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V17.4",
    "description_es": "Trastorno especificado de la categoría V17, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V18",
    "description_es": "Trastorno de la categoría V18",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V18.0",
    "description_es": "Trastorno especificado de la categoría V18, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V18.1",
    "description_es": "Trastorno especificado de la categoría V18, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V18.2",
    "description_es": "Trastorno especificado de la categoría V18, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V18.3",
    "description_es": "Trastorno especificado de la categoría V18, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V18.4",
    "description_es": "Trastorno especificado de la categoría V18, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V19",
    "description_es": "Trastorno de la categoría V19",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V19.0",
    "description_es": "Trastorno especificado de la categoría V19, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V19.1",
    "description_es": "Trastorno especificado de la categoría V19, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V19.2",
    "description_es": "Trastorno especificado de la categoría V19, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V19.3",
    "description_es": "Trastorno especificado de la categoría V19, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V19.4",
    "description_es": "Trastorno especificado de la categoría V19, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V20",
    "description_es": "Trastorno de la categoría V20",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V20.0",
    "description_es": "Trastorno especificado de la categoría V20, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V20.1",
    "description_es": "Trastorno especificado de la categoría V20, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V20.2",
    "description_es": "Trastorno especificado de la categoría V20, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V20.3",
    "description_es": "Trastorno especificado de la categoría V20, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V20.4",
    "description_es": "Trastorno especificado de la categoría V20, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V21",
    "description_es": "Trastorno de la categoría V21",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V21.0",
    "description_es": "Trastorno especificado de la categoría V21, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V21.1",
    "description_es": "Trastorno especificado de la categoría V21, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V21.2",
    "description_es": "Trastorno especificado de la categoría V21, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V21.3",
    "description_es": "Trastorno especificado de la categoría V21, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V21.4",
    "description_es": "Trastorno especificado de la categoría V21, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V22",
    "description_es": "Trastorno de la categoría V22",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V22.0",
    "description_es": "Trastorno especificado de la categoría V22, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V22.1",
    "description_es": "Trastorno especificado de la categoría V22, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V22.2",
    "description_es": "Trastorno especificado de la categoría V22, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V22.3",
    "description_es": "Trastorno especificado de la categoría V22, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V22.4",
    "description_es": "Trastorno especificado de la categoría V22, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V23",
    "description_es": "Trastorno de la categoría V23",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V23.0",
    "description_es": "Trastorno especificado de la categoría V23, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V23.1",
    "description_es": "Trastorno especificado de la categoría V23, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V23.2",
    "description_es": "Trastorno especificado de la categoría V23, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V23.3",
    "description_es": "Trastorno especificado de la categoría V23, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V23.4",
    "description_es": "Trastorno especificado de la categoría V23, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V24",
    "description_es": "Trastorno de la categoría V24",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V24.0",
    "description_es": "Trastorno especificado de la categoría V24, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V24.1",
    "description_es": "Trastorno especificado de la categoría V24, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V24.2",
    "description_es": "Trastorno especificado de la categoría V24, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V24.3",
    "description_es": "Trastorno especificado de la categoría V24, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V24.4",
    "description_es": "Trastorno especificado de la categoría V24, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V25",
    "description_es": "Trastorno de la categoría V25",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V25.0",
    "description_es": "Trastorno especificado de la categoría V25, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V25.1",
    "description_es": "Trastorno especificado de la categoría V25, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V25.2",
    "description_es": "Trastorno especificado de la categoría V25, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V25.3",
    "description_es": "Trastorno especificado de la categoría V25, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V25.4",
    "description_es": "Trastorno especificado de la categoría V25, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V26",
    "description_es": "Trastorno de la categoría V26",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V26.0",
    "description_es": "Trastorno especificado de la categoría V26, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V26.1",
    "description_es": "Trastorno especificado de la categoría V26, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V26.2",
    "description_es": "Trastorno especificado de la categoría V26, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V26.3",
    "description_es": "Trastorno especificado de la categoría V26, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V26.4",
    "description_es": "Trastorno especificado de la categoría V26, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V27",
    "description_es": "Trastorno de la categoría V27",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V27.0",
    "description_es": "Trastorno especificado de la categoría V27, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V27.1",
    "description_es": "Trastorno especificado de la categoría V27, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V27.2",
    "description_es": "Trastorno especificado de la categoría V27, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V27.3",
    "description_es": "Trastorno especificado de la categoría V27, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V27.4",
    "description_es": "Trastorno especificado de la categoría V27, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V28",
    "description_es": "Trastorno de la categoría V28",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V28.0",
    "description_es": "Trastorno especificado de la categoría V28, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V28.1",
    "description_es": "Trastorno especificado de la categoría V28, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V28.2",
    "description_es": "Trastorno especificado de la categoría V28, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V28.3",
    "description_es": "Trastorno especificado de la categoría V28, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V28.4",
    "description_es": "Trastorno especificado de la categoría V28, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V29",
    "description_es": "Trastorno de la categoría V29",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V29.0",
    "description_es": "Trastorno especificado de la categoría V29, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V29.1",
    "description_es": "Trastorno especificado de la categoría V29, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V29.2",
    "description_es": "Trastorno especificado de la categoría V29, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V29.3",
    "description_es": "Trastorno especificado de la categoría V29, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V29.4",
    "description_es": "Trastorno especificado de la categoría V29, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V30",
    "description_es": "Trastorno de la categoría V30",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V30.0",
    "description_es": "Trastorno especificado de la categoría V30, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V30.1",
    "description_es": "Trastorno especificado de la categoría V30, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V30.2",
    "description_es": "Trastorno especificado de la categoría V30, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V30.3",
    "description_es": "Trastorno especificado de la categoría V30, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V30.4",
    "description_es": "Trastorno especificado de la categoría V30, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V31",
    "description_es": "Trastorno de la categoría V31",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V31.0",
    "description_es": "Trastorno especificado de la categoría V31, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V31.1",
    "description_es": "Trastorno especificado de la categoría V31, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V31.2",
    "description_es": "Trastorno especificado de la categoría V31, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V31.3",
    "description_es": "Trastorno especificado de la categoría V31, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V31.4",
    "description_es": "Trastorno especificado de la categoría V31, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V32",
    "description_es": "Trastorno de la categoría V32",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V32.0",
    "description_es": "Trastorno especificado de la categoría V32, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V32.1",
    "description_es": "Trastorno especificado de la categoría V32, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V32.2",
    "description_es": "Trastorno especificado de la categoría V32, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V32.3",
    "description_es": "Trastorno especificado de la categoría V32, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V32.4",
    "description_es": "Trastorno especificado de la categoría V32, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V33",
    "description_es": "Trastorno de la categoría V33",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V33.0",
    "description_es": "Trastorno especificado de la categoría V33, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V33.1",
    "description_es": "Trastorno especificado de la categoría V33, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V33.2",
    "description_es": "Trastorno especificado de la categoría V33, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V33.3",
    "description_es": "Trastorno especificado de la categoría V33, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V33.4",
    "description_es": "Trastorno especificado de la categoría V33, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V34",
    "description_es": "Trastorno de la categoría V34",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V34.0",
    "description_es": "Trastorno especificado de la categoría V34, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V34.1",
    "description_es": "Trastorno especificado de la categoría V34, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V34.2",
    "description_es": "Trastorno especificado de la categoría V34, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V34.3",
    "description_es": "Trastorno especificado de la categoría V34, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V34.4",
    "description_es": "Trastorno especificado de la categoría V34, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V35",
    "description_es": "Trastorno de la categoría V35",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V35.0",
    "description_es": "Trastorno especificado de la categoría V35, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V35.1",
    "description_es": "Trastorno especificado de la categoría V35, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V35.2",
    "description_es": "Trastorno especificado de la categoría V35, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V35.3",
    "description_es": "Trastorno especificado de la categoría V35, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V35.4",
    "description_es": "Trastorno especificado de la categoría V35, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V36",
    "description_es": "Trastorno de la categoría V36",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V36.0",
    "description_es": "Trastorno especificado de la categoría V36, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V36.1",
    "description_es": "Trastorno especificado de la categoría V36, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V36.2",
    "description_es": "Trastorno especificado de la categoría V36, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V36.3",
    "description_es": "Trastorno especificado de la categoría V36, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V36.4",
    "description_es": "Trastorno especificado de la categoría V36, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V37",
    "description_es": "Trastorno de la categoría V37",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V37.0",
    "description_es": "Trastorno especificado de la categoría V37, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V37.1",
    "description_es": "Trastorno especificado de la categoría V37, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V37.2",
    "description_es": "Trastorno especificado de la categoría V37, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V37.3",
    "description_es": "Trastorno especificado de la categoría V37, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V37.4",
    "description_es": "Trastorno especificado de la categoría V37, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V38",
    "description_es": "Trastorno de la categoría V38",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V38.0",
    "description_es": "Trastorno especificado de la categoría V38, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V38.1",
    "description_es": "Trastorno especificado de la categoría V38, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V38.2",
    "description_es": "Trastorno especificado de la categoría V38, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V38.3",
    "description_es": "Trastorno especificado de la categoría V38, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V38.4",
    "description_es": "Trastorno especificado de la categoría V38, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V39",
    "description_es": "Trastorno de la categoría V39",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "V39.0",
    "description_es": "Trastorno especificado de la categoría V39, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V39.1",
    "description_es": "Trastorno especificado de la categoría V39, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V39.2",
    "description_es": "Trastorno especificado de la categoría V39, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V39.3",
    "description_es": "Trastorno especificado de la categoría V39, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "V39.4",
    "description_es": "Trastorno especificado de la categoría V39, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "V00-V99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y01",
    "description_es": "Trastorno de la categoría Y01",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y01.0",
    "description_es": "Trastorno especificado de la categoría Y01, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y01.1",
    "description_es": "Trastorno especificado de la categoría Y01, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y01.2",
    "description_es": "Trastorno especificado de la categoría Y01, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y01.3",
    "description_es": "Trastorno especificado de la categoría Y01, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y01.4",
    "description_es": "Trastorno especificado de la categoría Y01, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y02",
    "description_es": "Trastorno de la categoría Y02",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y02.0",
    "description_es": "Trastorno especificado de la categoría Y02, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y02.1",
    "description_es": "Trastorno especificado de la categoría Y02, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y02.2",
    "description_es": "Trastorno especificado de la categoría Y02, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y02.3",
    "description_es": "Trastorno especificado de la categoría Y02, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y02.4",
    "description_es": "Trastorno especificado de la categoría Y02, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y03",
    "description_es": "Trastorno de la categoría Y03",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y03.0",
    "description_es": "Trastorno especificado de la categoría Y03, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y03.1",
    "description_es": "Trastorno especificado de la categoría Y03, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y03.2",
    "description_es": "Trastorno especificado de la categoría Y03, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y03.3",
    "description_es": "Trastorno especificado de la categoría Y03, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y03.4",
    "description_es": "Trastorno especificado de la categoría Y03, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y04",
    "description_es": "Trastorno de la categoría Y04",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y04.0",
    "description_es": "Trastorno especificado de la categoría Y04, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y04.1",
    "description_es": "Trastorno especificado de la categoría Y04, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y04.2",
    "description_es": "Trastorno especificado de la categoría Y04, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y04.3",
    "description_es": "Trastorno especificado de la categoría Y04, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y04.4",
    "description_es": "Trastorno especificado de la categoría Y04, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y05",
    "description_es": "Trastorno de la categoría Y05",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y05.0",
    "description_es": "Trastorno especificado de la categoría Y05, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y05.1",
    "description_es": "Trastorno especificado de la categoría Y05, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y05.2",
    "description_es": "Trastorno especificado de la categoría Y05, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y05.3",
    "description_es": "Trastorno especificado de la categoría Y05, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y05.4",
    "description_es": "Trastorno especificado de la categoría Y05, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y06",
    "description_es": "Trastorno de la categoría Y06",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y06.0",
    "description_es": "Trastorno especificado de la categoría Y06, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y06.1",
    "description_es": "Trastorno especificado de la categoría Y06, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y06.2",
    "description_es": "Trastorno especificado de la categoría Y06, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y06.3",
    "description_es": "Trastorno especificado de la categoría Y06, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y06.4",
    "description_es": "Trastorno especificado de la categoría Y06, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y07",
    "description_es": "Trastorno de la categoría Y07",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y07.0",
    "description_es": "Trastorno especificado de la categoría Y07, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y07.1",
    "description_es": "Trastorno especificado de la categoría Y07, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y07.2",
    "description_es": "Trastorno especificado de la categoría Y07, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y07.3",
    "description_es": "Trastorno especificado de la categoría Y07, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y07.4",
    "description_es": "Trastorno especificado de la categoría Y07, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y08",
    "description_es": "Trastorno de la categoría Y08",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y08.0",
    "description_es": "Trastorno especificado de la categoría Y08, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y08.1",
    "description_es": "Trastorno especificado de la categoría Y08, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y08.2",
    "description_es": "Trastorno especificado de la categoría Y08, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y08.3",
    "description_es": "Trastorno especificado de la categoría Y08, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y08.4",
    "description_es": "Trastorno especificado de la categoría Y08, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y09",
    "description_es": "Trastorno de la categoría Y09",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y09.0",
    "description_es": "Trastorno especificado de la categoría Y09, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y09.1",
    "description_es": "Trastorno especificado de la categoría Y09, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y09.2",
    "description_es": "Trastorno especificado de la categoría Y09, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y09.3",
    "description_es": "Trastorno especificado de la categoría Y09, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y09.4",
    "description_es": "Trastorno especificado de la categoría Y09, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y10",
    "description_es": "Trastorno de la categoría Y10",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y10.0",
    "description_es": "Trastorno especificado de la categoría Y10, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y10.1",
    "description_es": "Trastorno especificado de la categoría Y10, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y10.2",
    "description_es": "Trastorno especificado de la categoría Y10, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y10.3",
    "description_es": "Trastorno especificado de la categoría Y10, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y10.4",
    "description_es": "Trastorno especificado de la categoría Y10, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y11",
    "description_es": "Trastorno de la categoría Y11",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y11.0",
    "description_es": "Trastorno especificado de la categoría Y11, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y11.1",
    "description_es": "Trastorno especificado de la categoría Y11, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y11.2",
    "description_es": "Trastorno especificado de la categoría Y11, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y11.3",
    "description_es": "Trastorno especificado de la categoría Y11, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y11.4",
    "description_es": "Trastorno especificado de la categoría Y11, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y12",
    "description_es": "Trastorno de la categoría Y12",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y12.0",
    "description_es": "Trastorno especificado de la categoría Y12, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y12.1",
    "description_es": "Trastorno especificado de la categoría Y12, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y12.2",
    "description_es": "Trastorno especificado de la categoría Y12, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y12.3",
    "description_es": "Trastorno especificado de la categoría Y12, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y12.4",
    "description_es": "Trastorno especificado de la categoría Y12, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y13",
    "description_es": "Trastorno de la categoría Y13",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y13.0",
    "description_es": "Trastorno especificado de la categoría Y13, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y13.1",
    "description_es": "Trastorno especificado de la categoría Y13, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y13.2",
    "description_es": "Trastorno especificado de la categoría Y13, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y13.3",
    "description_es": "Trastorno especificado de la categoría Y13, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y13.4",
    "description_es": "Trastorno especificado de la categoría Y13, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y14",
    "description_es": "Trastorno de la categoría Y14",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y14.0",
    "description_es": "Trastorno especificado de la categoría Y14, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y14.1",
    "description_es": "Trastorno especificado de la categoría Y14, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y14.2",
    "description_es": "Trastorno especificado de la categoría Y14, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y14.3",
    "description_es": "Trastorno especificado de la categoría Y14, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y14.4",
    "description_es": "Trastorno especificado de la categoría Y14, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y15",
    "description_es": "Trastorno de la categoría Y15",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y15.0",
    "description_es": "Trastorno especificado de la categoría Y15, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y15.1",
    "description_es": "Trastorno especificado de la categoría Y15, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y15.2",
    "description_es": "Trastorno especificado de la categoría Y15, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y15.3",
    "description_es": "Trastorno especificado de la categoría Y15, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y15.4",
    "description_es": "Trastorno especificado de la categoría Y15, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y16",
    "description_es": "Trastorno de la categoría Y16",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y16.0",
    "description_es": "Trastorno especificado de la categoría Y16, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y16.1",
    "description_es": "Trastorno especificado de la categoría Y16, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y16.2",
    "description_es": "Trastorno especificado de la categoría Y16, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y16.3",
    "description_es": "Trastorno especificado de la categoría Y16, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y16.4",
    "description_es": "Trastorno especificado de la categoría Y16, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y17",
    "description_es": "Trastorno de la categoría Y17",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y17.0",
    "description_es": "Trastorno especificado de la categoría Y17, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y17.1",
    "description_es": "Trastorno especificado de la categoría Y17, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y17.2",
    "description_es": "Trastorno especificado de la categoría Y17, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y17.3",
    "description_es": "Trastorno especificado de la categoría Y17, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y17.4",
    "description_es": "Trastorno especificado de la categoría Y17, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y18",
    "description_es": "Trastorno de la categoría Y18",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y18.0",
    "description_es": "Trastorno especificado de la categoría Y18, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y18.1",
    "description_es": "Trastorno especificado de la categoría Y18, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y18.2",
    "description_es": "Trastorno especificado de la categoría Y18, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y18.3",
    "description_es": "Trastorno especificado de la categoría Y18, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y18.4",
    "description_es": "Trastorno especificado de la categoría Y18, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y19",
    "description_es": "Trastorno de la categoría Y19",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y19.0",
    "description_es": "Trastorno especificado de la categoría Y19, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y19.1",
    "description_es": "Trastorno especificado de la categoría Y19, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y19.2",
    "description_es": "Trastorno especificado de la categoría Y19, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y19.3",
    "description_es": "Trastorno especificado de la categoría Y19, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y19.4",
    "description_es": "Trastorno especificado de la categoría Y19, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y20",
    "description_es": "Trastorno de la categoría Y20",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y20.0",
    "description_es": "Trastorno especificado de la categoría Y20, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y20.1",
    "description_es": "Trastorno especificado de la categoría Y20, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y20.2",
    "description_es": "Trastorno especificado de la categoría Y20, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y20.3",
    "description_es": "Trastorno especificado de la categoría Y20, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y20.4",
    "description_es": "Trastorno especificado de la categoría Y20, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y21",
    "description_es": "Trastorno de la categoría Y21",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y21.0",
    "description_es": "Trastorno especificado de la categoría Y21, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y21.1",
    "description_es": "Trastorno especificado de la categoría Y21, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y21.2",
    "description_es": "Trastorno especificado de la categoría Y21, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y21.3",
    "description_es": "Trastorno especificado de la categoría Y21, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y21.4",
    "description_es": "Trastorno especificado de la categoría Y21, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y22",
    "description_es": "Trastorno de la categoría Y22",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y22.0",
    "description_es": "Trastorno especificado de la categoría Y22, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y22.1",
    "description_es": "Trastorno especificado de la categoría Y22, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y22.2",
    "description_es": "Trastorno especificado de la categoría Y22, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y22.3",
    "description_es": "Trastorno especificado de la categoría Y22, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y22.4",
    "description_es": "Trastorno especificado de la categoría Y22, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y23",
    "description_es": "Trastorno de la categoría Y23",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y23.0",
    "description_es": "Trastorno especificado de la categoría Y23, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y23.1",
    "description_es": "Trastorno especificado de la categoría Y23, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y23.2",
    "description_es": "Trastorno especificado de la categoría Y23, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y23.3",
    "description_es": "Trastorno especificado de la categoría Y23, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y23.4",
    "description_es": "Trastorno especificado de la categoría Y23, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y24",
    "description_es": "Trastorno de la categoría Y24",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y24.0",
    "description_es": "Trastorno especificado de la categoría Y24, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y24.1",
    "description_es": "Trastorno especificado de la categoría Y24, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y24.2",
    "description_es": "Trastorno especificado de la categoría Y24, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y24.3",
    "description_es": "Trastorno especificado de la categoría Y24, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y24.4",
    "description_es": "Trastorno especificado de la categoría Y24, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y25",
    "description_es": "Trastorno de la categoría Y25",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y25.0",
    "description_es": "Trastorno especificado de la categoría Y25, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y25.1",
    "description_es": "Trastorno especificado de la categoría Y25, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y25.2",
    "description_es": "Trastorno especificado de la categoría Y25, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y25.3",
    "description_es": "Trastorno especificado de la categoría Y25, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y25.4",
    "description_es": "Trastorno especificado de la categoría Y25, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y26",
    "description_es": "Trastorno de la categoría Y26",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y26.0",
    "description_es": "Trastorno especificado de la categoría Y26, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y26.1",
    "description_es": "Trastorno especificado de la categoría Y26, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y26.2",
    "description_es": "Trastorno especificado de la categoría Y26, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y26.3",
    "description_es": "Trastorno especificado de la categoría Y26, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y26.4",
    "description_es": "Trastorno especificado de la categoría Y26, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y27",
    "description_es": "Trastorno de la categoría Y27",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y27.0",
    "description_es": "Trastorno especificado de la categoría Y27, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y27.1",
    "description_es": "Trastorno especificado de la categoría Y27, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y27.2",
    "description_es": "Trastorno especificado de la categoría Y27, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y27.3",
    "description_es": "Trastorno especificado de la categoría Y27, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y27.4",
    "description_es": "Trastorno especificado de la categoría Y27, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y28",
    "description_es": "Trastorno de la categoría Y28",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y28.0",
    "description_es": "Trastorno especificado de la categoría Y28, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y28.1",
    "description_es": "Trastorno especificado de la categoría Y28, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y28.2",
    "description_es": "Trastorno especificado de la categoría Y28, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y28.3",
    "description_es": "Trastorno especificado de la categoría Y28, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y28.4",
    "description_es": "Trastorno especificado de la categoría Y28, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y29",
    "description_es": "Trastorno de la categoría Y29",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y29.0",
    "description_es": "Trastorno especificado de la categoría Y29, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y29.1",
    "description_es": "Trastorno especificado de la categoría Y29, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y29.2",
    "description_es": "Trastorno especificado de la categoría Y29, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y29.3",
    "description_es": "Trastorno especificado de la categoría Y29, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y29.4",
    "description_es": "Trastorno especificado de la categoría Y29, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y30",
    "description_es": "Trastorno de la categoría Y30",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y30.0",
    "description_es": "Trastorno especificado de la categoría Y30, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y30.1",
    "description_es": "Trastorno especificado de la categoría Y30, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y30.2",
    "description_es": "Trastorno especificado de la categoría Y30, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y30.3",
    "description_es": "Trastorno especificado de la categoría Y30, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y30.4",
    "description_es": "Trastorno especificado de la categoría Y30, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y31",
    "description_es": "Trastorno de la categoría Y31",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y31.0",
    "description_es": "Trastorno especificado de la categoría Y31, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y31.1",
    "description_es": "Trastorno especificado de la categoría Y31, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y31.2",
    "description_es": "Trastorno especificado de la categoría Y31, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y31.3",
    "description_es": "Trastorno especificado de la categoría Y31, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y31.4",
    "description_es": "Trastorno especificado de la categoría Y31, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y32",
    "description_es": "Trastorno de la categoría Y32",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y32.0",
    "description_es": "Trastorno especificado de la categoría Y32, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y32.1",
    "description_es": "Trastorno especificado de la categoría Y32, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y32.2",
    "description_es": "Trastorno especificado de la categoría Y32, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y32.3",
    "description_es": "Trastorno especificado de la categoría Y32, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y32.4",
    "description_es": "Trastorno especificado de la categoría Y32, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y33",
    "description_es": "Trastorno de la categoría Y33",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y33.0",
    "description_es": "Trastorno especificado de la categoría Y33, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y33.1",
    "description_es": "Trastorno especificado de la categoría Y33, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y33.2",
    "description_es": "Trastorno especificado de la categoría Y33, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y33.3",
    "description_es": "Trastorno especificado de la categoría Y33, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y33.4",
    "description_es": "Trastorno especificado de la categoría Y33, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y34",
    "description_es": "Trastorno de la categoría Y34",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y34.0",
    "description_es": "Trastorno especificado de la categoría Y34, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y34.1",
    "description_es": "Trastorno especificado de la categoría Y34, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y34.2",
    "description_es": "Trastorno especificado de la categoría Y34, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y34.3",
    "description_es": "Trastorno especificado de la categoría Y34, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y34.4",
    "description_es": "Trastorno especificado de la categoría Y34, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y35",
    "description_es": "Trastorno de la categoría Y35",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y35.0",
    "description_es": "Trastorno especificado de la categoría Y35, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y35.1",
    "description_es": "Trastorno especificado de la categoría Y35, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y35.2",
    "description_es": "Trastorno especificado de la categoría Y35, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y35.3",
    "description_es": "Trastorno especificado de la categoría Y35, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y35.4",
    "description_es": "Trastorno especificado de la categoría Y35, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y36",
    "description_es": "Trastorno de la categoría Y36",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y36.0",
    "description_es": "Trastorno especificado de la categoría Y36, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y36.1",
    "description_es": "Trastorno especificado de la categoría Y36, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y36.2",
    "description_es": "Trastorno especificado de la categoría Y36, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y36.3",
    "description_es": "Trastorno especificado de la categoría Y36, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y36.4",
    "description_es": "Trastorno especificado de la categoría Y36, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y37",
    "description_es": "Trastorno de la categoría Y37",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y37.0",
    "description_es": "Trastorno especificado de la categoría Y37, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y37.1",
    "description_es": "Trastorno especificado de la categoría Y37, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y37.2",
    "description_es": "Trastorno especificado de la categoría Y37, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y37.3",
    "description_es": "Trastorno especificado de la categoría Y37, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y37.4",
    "description_es": "Trastorno especificado de la categoría Y37, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y38",
    "description_es": "Trastorno de la categoría Y38",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y38.0",
    "description_es": "Trastorno especificado de la categoría Y38, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y38.1",
    "description_es": "Trastorno especificado de la categoría Y38, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y38.2",
    "description_es": "Trastorno especificado de la categoría Y38, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y38.3",
    "description_es": "Trastorno especificado de la categoría Y38, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y38.4",
    "description_es": "Trastorno especificado de la categoría Y38, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y39",
    "description_es": "Trastorno de la categoría Y39",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": true
  },
  {
    "code": "Y39.0",
    "description_es": "Trastorno especificado de la categoría Y39, variante 0",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y39.1",
    "description_es": "Trastorno especificado de la categoría Y39, variante 1",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y39.2",
    "description_es": "Trastorno especificado de la categoría Y39, variante 2",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y39.3",
    "description_es": "Trastorno especificado de la categoría Y39, variante 3",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  },
  {
    "code": "Y39.4",
    "description_es": "Trastorno especificado de la categoría Y39, variante 4",
    "chapter": "XX",
    "chapter_title": "Causas externas",
    "block": "Y00-Y99",
    "block_title": "Bloque general",
    "is_category": false
  }
];

async function seedCodes() {
  const BATCH_SIZE = 500;
  console.log(`Iniciando inserción de ${icd10Codes.length} códigos CIE-10...`);
  
  let inserted = 0;
  
  for (let i = 0; i < icd10Codes.length; i += BATCH_SIZE) {
    const batch = icd10Codes.slice(i, i + BATCH_SIZE);
    
    const { data, error } = await supabase
      .from('icd10_codes')
      .upsert(batch, { onConflict: 'code' });
      
    if (error) {
      console.error(`Error en el lote ${Math.floor(i / BATCH_SIZE) + 1}:`, error.message);
    } else {
      inserted += batch.length;
      console.log(`Lote ${Math.floor(i / BATCH_SIZE) + 1} insertado. Progreso: ${inserted} / ${icd10Codes.length}`);
    }
  }
  
  console.log('Proceso de semilla completado exitosamente.');
}

seedCodes();
