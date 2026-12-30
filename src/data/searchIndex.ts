import { sectorAxes, healthFacilities, totalSectorsCount } from './sectoresData';
import { galleryItems } from './galeriaData';

export interface SearchEntry {
	title: string;
	category: 'Historia' | 'Biografías' | 'Patrimonio' | 'Geografía' | 'Símbolos' | 'Galería';
	description: string;
	url: string;
	keywords: string[];
}

const coreEntries: SearchEntry[] = [
	// Biografías
	{
		title: 'Isora del Carmen Molina (Autobiografía Completa)',
		category: 'Biografías',
		description: 'Autobiografía íntegra: "¡He aquí lo que he luchado!". Infancia, voleibol con Nelson "Cotejo" Fajardo y fundación de la Casa de la Cultura.',
		url: '/biografia-isora-molina',
		keywords: ['isora', 'molina', 'autobiografia', 'voleibol', 'cotejo', 'fajardo', 'casa de la cultura', 'montenegro', 'lucha', '1964'],
	},
	{
		title: 'José "Cheo" Peña (El Rey de las Taparas)',
		category: 'Biografías',
		description: 'Biografía completa del maestro artesano y escultor. Tallado en totumas, hornos de tabaco en El Espinal y taller en El Retoño.',
		url: '/biografia-cheo-pena',
		keywords: ['cheo', 'pena', 'taparas', 'totuma', 'escultor', 'artesano', 'el retono', 'juguetes', 'pesebre', '1949'],
	},
	{
		title: 'José Ysaac Mujica Álvarez (Cronista Oficial)',
		category: 'Biografías',
		description: 'Cronista oficial, poeta y coautor de los símbolos patrios. Letrista del Himno "Estampas Veguenses".',
		url: '/cultura#isaac-mujica',
		keywords: ['isaac', 'ysaac', 'mujica', 'cronista', 'poeta', 'oda al campesino', 'himno', 'estampas veguenses'],
	},
	{
		title: 'Cultores Populares, Poetas y Músicos Veguenses',
		category: 'Biografías',
		description: 'Semblanzas de Italia Salomone, Braulio Sánchez (El Tigre del Charquito), Dixon Rattia y Carmen Maritza Páez (El Mango de Cojedes).',
		url: '/cultura#poetas-musicos',
		keywords: ['italia', 'salomone', 'braulio', 'sanchez', 'dixon', 'rattia', 'carmen', 'paez', 'mango de cojedes'],
	},
	{
		title: 'Tradiciones, Parrandas Navideñas, Locainas y Leyendas',
		category: 'Biografías',
		description: 'Los Arreboles, Los Vencedores, Las Locainas del 28 de diciembre, El Fantasma del Mango Pequeñero y El Silbón.',
		url: '/cultura#tradiciones',
		keywords: ['parrandas', 'locainas', '28 de diciembre', 'leyendas', 'silbon', 'mango pequenero', 'burra', 'folclore', 'mitos'],
	},

	// Alcaldes y Poder Público
	{
		title: 'Abrahan Martín (Alcalde Reelecto · Gestión Actual)',
		category: 'Historia',
		description: 'Quinto alcalde electo por sufragio directo (2021-2025) y reelecto para la continuidad municipal.',
		url: '/historia#alcaldes',
		keywords: ['abrahan', 'martin', 'abraham', 'alcalde', 'reelecto', 'vamos vamos cojedes', 'gestion actual'],
	},
	{
		title: 'Ismael Fernández (Alcalde 2013-2017 · 2017-2021)',
		category: 'Historia',
		description: 'Cuarto alcalde del municipio Rómulo Gallegos, reelecto para dos periodos constitucionales.',
		url: '/historia#alcaldes',
		keywords: ['ismael', 'fernandez', 'alcalde', 'psuv', 'periodos'],
	},
	{
		title: 'Jesús Francisco Oviedo Guerra (Alcalde 2004-2008 · 2008-2013)',
		category: 'Historia',
		description: 'Tercer alcalde electo y reelecto. Promotor del concurso y proclamación de la Bandera Municipal en 2005.',
		url: '/historia#alcaldes',
		keywords: ['jesus', 'oviedo', 'alcalde', 'bandera', '2005', 'reelecto', 'misiones'],
	},
	{
		title: 'Alberto Molina (Alcalde 2000-2004)',
		category: 'Historia',
		description: 'Segundo alcalde electo, fundador y primer director de la Casa de la Cultura Octavio Páez.',
		url: '/historia#alcaldes',
		keywords: ['alberto', 'molina', 'alcalde', 'iap', 'ferias del milenio', 'casa de la cultura'],
	},
	{
		title: 'Héctor Velásquez (Primer Alcalde 1995-2000)',
		category: 'Historia',
		description: 'Primer alcalde constitucional tras la autonomía. Remodeló la Plaza Bolívar y construyó la Concha Acústica Elsa Sandoval.',
		url: '/historia#alcaldes',
		keywords: ['hector', 'velasquez', 'primer alcalde', 'copei', 'plaza bolivar', 'elsa sandoval'],
	},
	{
		title: 'Prefectos Históricos y Jefaturas Civiles de Las Vegas',
		category: 'Historia',
		description: 'Don Demóstenes González ("Mota González"), Comisarías Mayores y los 8 prefectos de la etapa democrática.',
		url: '/historia#prefecturas',
		keywords: ['prefectos', 'demostenes', 'mota gonzalez', 'jefatura civil', 'comisario', 'pignataro', 'brigido hernandez'],
	},

	// Historia y Poblamiento
	{
		title: 'Fundación de Las Matas (12 de Marzo de 1916)',
		category: 'Historia',
		description: 'Llegada de los primeros labriegos a orillas del Caño Buen Pan: Faustino Morales, Felipe Mena, Tomasa Morales y Epifanio Rivas.',
		url: '/historia#cronologia',
		keywords: ['fundacion', '1916', 'las matas', 'pobladores', 'faustino', 'morales', 'felipe mena', 'buen pan', 'coaheri', 'federmann'],
	},
	{
		title: 'Éxodo del Paludismo y Nacimiento de Las Vegas (1930)',
		category: 'Historia',
		description: 'Migración campesina huyendo de epidemias en El Amparo y El Baúl. Primera bodega del Señor Marín.',
		url: '/historia#cronologia',
		keywords: ['paludismo', 'exodo', '1930', 'bodega', 'marin', 'origen', 'nombre', 'veguitas'],
	},
	{
		title: 'Autonomía Municipal (30 de Diciembre de 1994)',
		category: 'Historia',
		description: 'Promulgación del Municipio Autónomo Rómulo Gallegos por la Asamblea Legislativa de Cojedes.',
		url: '/historia#cronologia',
		keywords: ['autonomia', '1994', 'municipio', 'creacion', 'asamblea legislativa', '30 de diciembre'],
	},

	// Patrimonio y Lugares
	{
		title: 'Iglesia Parroquial San Roberto Bellarmino (Crónica 1956-2024)',
		category: 'Patrimonio',
		description: 'Crónica documental eclesiástica completa por Pastora Herrera: construcción, bendición de 1958 y cronología de párrocos.',
		url: '/resena-iglesia',
		keywords: ['iglesia', 'catolica', 'san roberto bellarmino', 'coromoto', 'ragli', 'pastora herrera', 'parrocos', 'santisima trinidad', 'emaus'],
	},
	{
		title: 'Casa de la Cultura Prof. Octavio Páez (1994)',
		category: 'Patrimonio',
		description: 'Epicentro cultural inaugurado en 1994 sobre las viejas instalaciones del Centro Social de Las Vegas.',
		url: '/lugares#casa-cultura',
		keywords: ['casa de la cultura', 'octavio paez', 'danza', 'musica', 'talento unido'],
	},
	{
		title: 'Plaza Bolívar y Samán Negro Centenario',
		category: 'Patrimonio',
		description: 'Corazón cívico construido en 1956-1957. Donación del busto por Federico Pignataro y estatua pedestre.',
		url: '/lugares#plaza-bolivar',
		keywords: ['plaza bolivar', 'saman negro', 'pignataro', 'demostenes gonzalez', 'estatua'],
	},
	{
		title: 'Biblioteca Pública Rómulo Gallegos',
		category: 'Patrimonio',
		description: 'Centro de estudio, investigación escolar y consulta bibliográfica para la juventud veguense.',
		url: '/lugares#biblioteca',
		keywords: ['biblioteca', 'lectura', 'libros', 'educacion'],
	},
	{
		title: 'Estadio Municipal Ramón Sánchez',
		category: 'Patrimonio',
		description: 'Templo deportivo del municipio, cuna de campeonatos históricos de béisbol y sóftbol.',
		url: '/lugares#estadio',
		keywords: ['estadio', 'ramon sanchez', 'beisbol', 'softbol', 'deportes'],
	},

	// Símbolos Patrios
	{
		title: 'Bandera Oficial y Discurso del 11 de Mayo de 2005',
		category: 'Símbolos',
		description: 'Significado vexilológico de los colores Rojo Bermejo, Verde Grama y Marrón Pardo. Discurso del Lic. Juan Noguera bajo la lluvia.',
		url: '/simbolos#emblemas',
		keywords: ['bandera', 'simbolos', 'juan noguera', 'rojo bermejo', 'verde grama', 'marron', 'estrella cuatro vientos', 'alejandro febres'],
	},
	{
		title: 'Escudo de Armas del Municipio Rómulo Gallegos',
		category: 'Símbolos',
		description: 'Diseño heráldico de Rafael Carbonell Arreaza, Armando González Segovia e Isaac Mujica.',
		url: '/simbolos#emblemas',
		keywords: ['escudo', 'heraldica', 'carbonell', 'simbologia', 'cuarteles'],
	},
	{
		title: 'Himno Municipal "Estampas Veguenses"',
		category: 'Símbolos',
		description: 'Letra de José Ysaac Mujica Álvarez y música de Héctor González (padre). Promulgado el 2 de agosto de 2023.',
		url: '/simbolos#himno',
		keywords: ['himno', 'estampas veguenses', 'letra', 'musica', 'orquesta alma llanera', '2023'],
	},

	// Geografía, Sectores y Ecosistemas
	{
		title: 'Climatología Köppen Aw, Suelos y Geomorfología',
		category: 'Geografía',
		description: 'Temperatura media (26°C–30°C), pluviosidad bimodal de 1.208 mm, vientos alisios, Cerro La Virgen y yacimientos de gas.',
		url: '/geografia#clima',
		keywords: ['clima', 'temperatura', 'lluvia', 'suelos', 'geomorfologia', 'koppen', 'cerro la virgen', 'gas natural'],
	},
	{
		title: 'Ríos San Carlos (Tirgua), Tinaco, Caño Buen Pan y Peces',
		category: 'Geografía',
		description: 'Red hidrográfica interfluvial y catálogo de 14 peces nativos: bagre rayado, coporo, pavón, cachama y guabina.',
		url: '/geografia#hidrografia',
		keywords: ['rios', 'san carlos', 'tirgua', 'tinaco', 'cano buen pan', 'peces', 'coporo', 'bagre', 'pavon', 'cachama', 'hidrografia'],
	},
	{
		title: 'Vegetación, Árboles y Flora Arbórea',
		category: 'Geografía',
		description: 'Samán Negro, Caoba, Apamate, Saquisaqui, Guácimo, Totumo, Chaparro y Palma Llanera.',
		url: '/geografia#flora',
		keywords: ['vegetacion', 'flora', 'arboles', 'saman', 'caoba', 'apamate', 'totumo', 'palma llanera', 'abrae'],
	},
	{
		title: 'Fauna Silvestre y Catálogo Taxonómico (Eduardo Röhl)',
		category: 'Geografía',
		description: 'Inventario científico de 21 mamíferos, 46 aves y 24 reptiles/anfibios con nombres científicos.',
		url: '/geografia#fauna',
		keywords: ['fauna', 'animales', 'chiguire', 'jaguar', 'puma', 'lapa', 'venado', 'aves', 'turpial', 'garza', 'baba', 'anaconda', 'morrocoy', 'rohl'],
	},
	{
		title: 'Hacienda La Ponderosa (535 Has · Caña de Azúcar)',
		category: 'Geografía',
		description: 'Unidad de producción azucarera del Central El Palmar (Azúcar Montalbán): zonas San Roque, J.R., La Estrella y La Chivera.',
		url: '/geografia#haciendas',
		keywords: ['ponderosa', 'hacienda', 'cana de azucar', 'central el palmar', 'montalban', 'vollmer', 'paco herrera'],
	},
	{
		title: 'Hacienda Monasterios (El Espinal · Naranja California)',
		category: 'Geografía',
		description: 'Pionera de cítricos en Cojedes fundada en los años 40. Desarrollo de la variedad de naranja California por Isidoro Mena.',
		url: '/geografia#haciendas',
		keywords: ['monasterios', 'naranja', 'california', 'citricos', 'el espinal', 'isidoro mena'],
	},
	{
		title: `Directorio Oficial de Sectores y Barrios (${totalSectorsCount} Comunidades)`,
		category: 'Geografía',
		description: 'Clasificación completa por 4 ejes territoriales: Centro, La Blanca, Las Margaritas, El Espinal, El Charcote y caseríos.',
		url: '/geografia#directorio-sectores',
		keywords: ['sectores', 'barrios', 'comunidades', 'caserios', 'directorio', ...sectorAxes.flatMap((a) => a.sectors)],
	},
	{
		title: `Red Pública de Salud (${healthFacilities.length} Centros y Ambulatorios)`,
		category: 'Geografía',
		description: 'CDI Las Vegas, 7 ambulatorios rurales tipo I y 5 consultorios populares comunitarios.',
		url: '/geografia#red-salud',
		keywords: ['salud', 'cdi', 'ambulatorio', 'consultorio', 'medico', ...healthFacilities.map((h) => h.location)],
	},

	// Galería
	{
		title: `Galería Fotográfica Patrimonial (${galleryItems.length} Fotografías)`,
		category: 'Galería',
		description: 'Mosaico interactivo con buscador y visor Lightbox navegable de templos, cultores, pobladores pioneros y deportes.',
		url: '/galeria',
		keywords: ['galeria', 'fotos', 'fotografias', 'imagenes', 'archivo visual', 'lightbox'],
	},
];

// Indexación automática de los 4 ejes territoriales (70 sectores buscables por nombre exacto)
const axisEntries: SearchEntry[] = sectorAxes.map((axis) => ({
	title: `${axis.title} (${axis.sectors.length} sectores)`,
	category: 'Geografía',
	description: `${axis.description} Sectores: ${axis.sectors.slice(0, 6).join(', ')} y más.`,
	url: '/geografia#directorio-sectores',
	keywords: [axis.shortName, axis.badge, axis.nearestHealth, ...axis.sectors],
}));

export const searchIndex: SearchEntry[] = [...coreEntries, ...axisEntries];
