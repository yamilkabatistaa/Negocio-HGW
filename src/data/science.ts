export interface ScienceTopic {
  id: string;
  title: string;
  subtitle: string;
  latinName?: string;
  summary: string;
  keyPoints: { title: string; text: string }[];
  clinicalHighlights: string[];
  nutritionalProfile?: { component: string; amount: string }[];
  actionPhases?: { phase: string; period: string; description: string }[];
  chakrasAndColors?: { color: string; chakra: string; property: string }[];
  bibliography: string[];
}

export const SCIENCE_TOPICS: ScienceTopic[] = [
  {
    id: 'arandanos',
    title: 'Arándanos Azules de Canadá (Blueberries)',
    subtitle: 'El Superalimento Antioxidante del Siglo XXI y Cuidado Visual',
    latinName: 'Vaccinium myrtillus / Vaccinium corymbosum L.',
    summary: 'Los arándanos azules son frutos reconocidos mundialmente por su extraordinaria concentración de polifenoles y antocianinas, compuestos bioactivos con una potencia antioxidante hasta 50 veces superior a la vitamina E y 200 veces superior a la vitamina C, con un 100% de biodisponibilidad para el organismo humano.',
    keyPoints: [
      {
        title: 'Protección Visual y Ocular',
        text: 'Las antocianinas de arándano mejoran la microcirculación retiniana, favorecen la regeneración de la rodopsina (pigmento visual) y ayudan a mitigar la fatiga ocular ocasionada por la exposición a pantallas digitales.',
      },
      {
        title: 'Salud Cardiovascular y Colesterol',
        text: 'Sus fibras solubles y polifenoles actúan reduciendo los niveles de colesterol LDL y triglicéridos en sangre, previniendo la oxidación lipídica en las paredes de los vasos sanguíneos.',
      },
      {
        title: 'Capacidad Cognitiva y Memoria',
        text: 'Estudios neurológicos demuestran que las antocianinas cruzan la barrera hematoencefálica, reduciendo la inflamación de las neuronas y protegiendo frente al deterioro cognitivo prematuro.',
      },
      {
        title: 'Efecto Prebiótico y Microbiota',
        text: 'Fracciones no absorbibles de los polifenoles estimulan el crecimiento de bacterias intestinales benéficas como Lactobacillus y Bifidobacterias, optimizando la salud digestiva.',
      },
      {
        title: 'Salud Urinaria y Vías Renales',
        text: 'Contiene proantocianidinas que impiden la adhesión bacteriana (especialmente de E. Coli) a las paredes del urotelio, favoreciendo el bienestar del tracto urinario.',
      },
    ],
    clinicalHighlights: [
      'Disminución del estrés oxidativo y protección del ADN celular contra agentes ambientales (Johnson & Arjmandi, 2013).',
      'Mejora de la sensibilidad a la insulina y control de glucemia en adultos (Stull et al., Journal of Nutrition, 2010).',
      'Optimización de parámetros cardiometabólicos en ensayos clínicos doble ciego (Stote et al., Pubmed, 2020).',
      'Aceleración de la recuperación muscular tras el ejercicio físico intenso gracias a sus propiedades antiinflamatorias.',
    ],
    nutritionalProfile: [
      { component: 'Energía', amount: '64 kcal' },
      { component: 'Agua', amount: '84.2 g' },
      { component: 'Proteínas', amount: '0.74 g' },
      { component: 'Grasas', amount: '0.31 g' },
      { component: 'Carbohidratos', amount: '14.6 g' },
      { component: 'Fibra Dietética', amount: '2.4 g' },
      { component: 'Vitamina C', amount: '8.1 mg' },
      { component: 'Vitamina K', amount: '19.3 mg' },
      { component: 'Potasio', amount: '86 mg' },
      { component: 'Antocianinas Bioactivas', amount: '201.4 a 402.8 mg' },
    ],
    bibliography: [
      'Presley, Gabriel MD; Williston, Laurel MD. In women with recurrent UTI, does daily blueberry consumption lead to a decreased risk? Evidence Based Practice, 2019.',
      'Stull AJ, Cash KC, Johnson WD, Cefalu WT. Bioactives in Blueberries Improve Insulin Sensitivity. The Journal of Nutrition, 2010.',
      'Stote KS, Wilson MM, Hallenbeck D, et al. Effect of Blueberry Consumption on Cardiometabolic Health Parameters: Randomized Controlled Trial. Pubmed, 2020.',
      'Silva S, Costa EM, Calhau C, Pintado M. Health promoting properties of blueberries: a review. Critical Reviews in Food Science and Nutrition, 2018.',
      'USDA Food Composition Databases: Standard Reference for Raw Blueberries.',
    ],
  },
  {
    id: 'ganoderma',
    title: 'Ganoderma Lucidum (Hongo Reishi / Lingzhi)',
    subtitle: 'El Hongo de la Inmortalidad y Modulador Inmunológico',
    latinName: 'Ganoderma lucidum (Curt.:Fr.) P. Karst. / Lingzhi',
    summary: 'Documentado desde hace más de 2000 años en la farmacopea oriental clásica ("Shen Nong\'s Herbal Classic"), el Ganoderma lucidum es reverenciado como un adaptógeno superior capaz de regular las funciones biológicas, neutralizar toxinas y armonizar la respuesta inmunológica del organismo.',
    keyPoints: [
      {
        title: 'Polisacáridos y β-Glucanos',
        text: 'Más de 200 polisacáridos bioactivos que estimulan la proliferación de linfocitos, macrófagos y la producción de anticuerpos, ejerciendo una potente acción inmunomoduladora.',
      },
      {
        title: 'Triterpenos y Ácidos Ganodéricos',
        text: 'Compuestos amargos específicos (más de 130 aislados) que protegen la función hepática, inhiben la agregación plaquetaria excesiva y ayudan a regular la presión arterial y el colesterol.',
      },
      {
        title: 'Germanio Orgánico',
        text: 'Mineral traza valioso que incrementa la capacidad de los glóbulos rojos para transportar oxígeno a los tejidos celulares entre 1.5 y 2 veces más.',
      },
      {
        title: 'Superóxido Dismutasa (SOD) y Adenosina',
        text: 'Enzima antioxidante primaria que elimina radicales superóxidos, mientras que la adenosina apoya la vasodilatación y el equilibrio cardiovascular.',
      },
    ],
    actionPhases: [
      {
        phase: '1. Exploración y Escaneo',
        period: 'Día 1 a 30',
        description: 'Los principios activos comienzan a regular las funciones corporales y a detectar toxinas y desequilibrios acumulados.',
      },
      {
        phase: '2. Limpieza y Desintoxicación',
        period: 'Semana 1 a 30',
        description: 'Conocido como el "Rey de los eliminadores de toxinas", ayuda a drenar ácido úrico, ácido láctico, depósitos de grasa y residuos metabólicos a través de la respiración, orina y sudor.',
      },
      {
        phase: '3. Regulación Metabólica',
        period: 'Mes 1 a 12',
        description: 'Los componentes activos modulan la respuesta del sistema inmune, nivelan la glucemia y apoyan la homeostasis del organismo.',
      },
      {
        phase: '4. Construcción y Reparación',
        period: 'Mes 6 a 24',
        description: 'Fortalecimiento de la médula ósea, reparación de tejidos y órganos vitales, aporte de minerales esenciales y aceleración de la recuperación física.',
      },
      {
        phase: '5. Regeneración y Longevidad',
        period: 'Año 1 a 3+',
        description: 'Mantenimiento de las funciones corporales en su nivel óptimo, retardando el envejecimiento celular prematuro.',
      },
    ],
    clinicalHighlights: [
      'Aumento significativo en la producción de interleucina-2 (IL-2) e interferón (IFN) demostrado por Tao y Feng (1991).',
      'Actividad antioxidante y citotóxica selectiva documentada por Huie and Di (2004).',
      'Propiedades hipoglucémicas y protectoras hepáticas confirmadas por Gunde-Cimerman (1999).',
    ],
    bibliography: [
      'Huie CW, Di X. Chromatographic and electrophoretic methods for Lingzhi pharmacologically active components. J Chromatography B, 2004.',
      'Sliva D, Labarrere C, et al. Ganoderma lucidum suppresses motility of invasive breast and prostate cancer cells. Biochem Biophys Res Commun, 2002.',
      'Berger A, Rein D, Kratky E, et al. Cholesterol-lowering properties of Ganoderma lucidum in vitro and in vivo. Lipid in Health and Disease, 2004.',
      'Chiu SW, Wang ZM, Leung TM, Moore D. Nutritional value of Ganoderma extract and antigenotoxicity. Food and Chemical Toxicology, 2000.',
    ],
  },
  {
    id: 'turmalina',
    title: 'Turmalina Mineral ("La Piedra Eléctrica")',
    subtitle: 'Piezoelectricidad, Rayos Infrarrojos Lejanos y Emisión de Aniones',
    summary: 'Descrita en el siglo XVIII por el botánico Carl Von Linné como "la piedra eléctrica", la turmalina es un mineral borosilicato complejo con propiedades piezoeléctricas y piroeléctricas naturales. Al calentarse o frotarse con la piel, emite iones negativos (aniones) y rayos infrarrojos lejanos beneficiosos para la microcirculación y la relajación neuromuscular.',
    keyPoints: [
      {
        title: 'Generación Natural de Aniones (Iones Negativos)',
        text: 'Emite más de 2000 iones negativos/cm³. Los aniones en el aire aumentan el flujo de oxígeno al cerebro, mitigan la somnolencia y neutralizan contaminantes en suspensión (Dr. Pierre J. Howard & Dr. Michael Terman, Columbia University).',
      },
      {
        title: 'Calor Infrarrojo Lejano Autocalentable',
        text: 'La nanoturmalina en protectores y apósitos se activa con el calor dérmico y la fricción, penetrando profundamente en los músculos, tendones y articulaciones para activar la circulación.',
      },
      {
        title: 'Alcalinización del Agua Potable',
        text: 'En el Termo Waterson, los cartuchos de turmalina interactúan con las moléculas de agua, dividiendo los clusters moleculares y liberando microiones alcalinos que neutralizan la acidez corporal.',
      },
      {
        title: 'Protección contra la Contaminación EMF',
        text: 'La turmalina negra es un potente catalizador que ayuda a disipar campos electromagnéticos emitidos por teléfonos inteligentes, computadoras, routers Wi-Fi y pantallas.',
      },
    ],
    chakrasAndColors: [
      { color: 'Negra / Marrón / Roja', chakra: 'Chakra Raíz (Muladhara)', property: 'Seguridad, protección, enraizamiento y absorción de ondas electromagnéticas.' },
      { color: 'Rosa / Verde', chakra: 'Chakra del Corazón (Anahata)', property: 'Amor propio, serenidad, compasión y alivio de tensiones emocionales.' },
      { color: 'Azul', chakra: 'Chakra de la Garganta (Vishuddha)', property: 'Comunicación clara, calma mental y armonía tiroidea.' },
      { color: 'Morada / Violeta', chakra: 'Chakra Corona (Sahasrara)', property: 'Claridad mental superior, reducción de cefaleas y meditación profunda.' },
      { color: 'Amarilla / Dorada', chakra: 'Chakra Plexo Solar (Manipura)', property: 'Fuerza de voluntad, creatividad y confianza en uno mismo.' },
    ],
    clinicalHighlights: [
      'Comprobación de la influencia bioenergética mediante fotografía GDV (Gas Discharge Visualization) por Il Kwang Tech, Corea.',
      'Efectos térmicos y de microcirculación certificados en aplicaciones de ortesis elásticas y apósitos sanitarios.',
    ],
    bibliography: [
      'Howard PJ, Ph.D. The Owners Manual for The Brain; Charlotte, N.C.',
      'Terman M, Ph.D. Negative air ions and mental energy research; Columbia University, New York.',
      'GemSelect Mineralogical Bulletin: Tourmaline piezoelectric characteristics and Mohs hardness (7.5).',
    ],
  },
];
