export interface SearchEntry {
	title: string;
	category: 'Historia' | 'Biografías' | 'Patrimonio' | 'Geografía' | 'Símbolos' | 'Galería';
	description: string;
	url: string;
	keywords: string[];
}

export const searchIndex: SearchEntry[] = [
	// Biografías
	{
		title: 'Isora del Carmen Molina (Autobiografía Completa)',
		category: 'Biografías',
		description: 'Autobiografía íntegra: "¡He aquí lo que he luchado!". Infancia, voleibol con Nelson "Cotejo" Fajardo y fundación de la Casa de la Cultura.',
		url: '/biografia-isora-molina',
		keywords: ['isora', 'molina', 'autobiografia', 'voleibol', 'cotejo', 'fajardo', 'casa de la cultura', 'montenegro', 'lucha'],
	},
	{
		title: 'José "Cheo" Peña (El Rey de las Taparas)',
		category: 'Biografías',
		description: 'Biografía completa del maestro artesano y escultor. Tallado en totumas, hornos de tabaco en El Espinal y taller en El Retoño.',
		url: '/biografia-cheo-pena',
		keywords: ['cheo', 'peña', 'taparas', 'totuma', 'escultor', 'artesano', 'el retoño', 'juguetes', 'pesebre'],
	},
	{
		title: 'José Ysaac Mujica Álvarez (Cronista Oficial)',
		category: 'Biografías',
		description: 'Cronista oficial, poeta y coautor de los símbolos patrios. Letrista del Himno "Estampas Veguenses".',
		url: '/cultura#isaac-mujica',
		keywords: ['isaac', 'mujica', 'cronista', 'poeta', 'oda al campesino', 'himno', 'estampas veguenses'],
	},
	{
		title: 'Cultores Populares y Poetas Veguenses',
		category: 'Biografías',
		description: 'Semblanzas de Italia Salomone, Braulio Sánchez (El Tigre del Charquito), Dixon Rattia y Carmen Maritza Páez (El Mango de Cojedes).',
		url: '/cultura',
		keywords: ['italia', 'salomone', 'braulio', 'sanchez', 'dixon', 'rattia', 'carmen', 'paez', 'mango de cojedes'],
	},

	// Alcaldes y Poder Público
	{
		title: 'Abrahan Martín (Alcalde Reelecto · Gestión Actual)',
		category: 'Historia',
		description: 'Quinto alcalde electo por sufragio directo (2021-2025) y reelecto para la continuidad municipal.',
		url: '/historia',
		keywords: ['abrahan', 'martin', 'abraham', 'alcalde', 'reelecto', 'vamos vamos cojedes', 'gestion actual'],
	},
	{
		title: 'Ismael Fernández (Alcalde 2013-2017 · 2017-2021)',
		category: 'Historia',
		description: 'Cuarto alcalde del municipio Rómulo Gallegos, reelecto para dos periodos constitucionales.',
		url: '/historia',
		keywords: ['ismael', 'fernandez', 'alcalde', 'psuv', 'periodos'],
	},
	{
		title: 'Jesús Francisco Oviedo Guerra (Alcalde 2004-2008 · 2008-2013)',
		category: 'Historia',
		description: 'Tercer alcalde electo y reelecto. Promotor del concurso y proclamación de la Bandera Municipal en 2005.',
		url: '/historia',
		keywords: ['jesus', 'oviedo', 'alcalde', 'bandera', '2005', 'reelecto', 'misiones'],
	},
	{
		title: 'Alberto Molina (Alcalde 2000-2004)',
		category: 'Historia',
		description: 'Segundo alcalde electo, fundador y primer director de la Casa de la Cultura Octavio Páez.',
		url: '/historia',
		keywords: ['alberto', 'molina', 'alcalde', 'iap', 'ferias del milenio', 'casa de la cultura'],
	},
	{
		title: 'Héctor Velásquez (Primer Alcalde 1995-2000)',
		category: 'Historia',
		description: 'Primer alcalde constitucional tras la autonomía. Remodeló la Plaza Bolívar y construyó la Concha Acústica Elsa Sandoval.',
		url: '/historia',
		keywords: ['hector', 'velasquez', 'primer alcalde', 'copei', 'plaza bolivar', 'elsa sandoval'],
	},

	// Historia y Poblamiento
	{
		title: 'Fundación de Las Matas (12 de Marzo de 1916)',
		category: 'Historia',
		description: 'Llegada de los primeros labriegos a orillas del Caño Buen Pan: Faustino Morales, Felipe Mena, Tomasa Morales y Epifanio Rivas.',
		url: '/historia',
		keywords: ['fundacion', '1916', 'las matas', 'pobladores', 'faustino', 'morales', 'buen pan'],
	},
	{
		title: 'Éxodo del Paludismo y Nacimiento de Las Vegas (1930)',
		category: 'Historia',
		description: 'Migración campesina huyendo de epidemias en El Amparo y El Baúl. Primera bodega del Señor Marín.',
		url: '/historia',
		keywords: ['paludismo', 'exodo', '1930', 'bodega', 'marin', 'origen', 'nombre'],
	},
	{
		title: 'Autonomía Municipal (30 de Diciembre de 1994)',
		category: 'Historia',
		description: 'Promulgación del Municipio Autónomo Rómulo Gallegos por la Asamblea Legislativa de Cojedes.',
		url: '/historia',
		keywords: ['autonomia', '1994', 'municipio', 'creacion', 'asamblea legislativa'],
	},

	// Patrimonio y Lugares
	{
		title: 'Iglesia Parroquial San Roberto Bellarmino (Crónica 1956-2024)',
		category: 'Patrimonio',
		description: 'Crónica documental eclesiástica completa por Pastora Herrera: construcción, bendición de 1958 y cronología de párrocos.',
		url: '/resena-iglesia',
		keywords: ['iglesia', 'catolica', 'san roberto bellarmino', 'coromoto', 'ragli', 'pastora herrera', 'parrocos'],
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
		url: '/simbolos',
		keywords: ['bandera', 'simbolos', 'juan noguera', 'rojo bermejo', 'verde grama', 'marron', 'estrella cuatro vientos'],
	},
	{
		title: 'Escudo de Armas del Municipio Rómulo Gallegos',
		category: 'Símbolos',
		description: 'Diseño heráldico de Rafael Carbonell Arreaza, Armando González Segovia e Isaac Mujica.',
		url: '/simbolos',
		keywords: ['escudo', 'heraldica', 'carbonell', 'simbologia', 'cuarteles'],
	},
	{
		title: 'Himno Municipal "Estampas Veguenses"',
		category: 'Símbolos',
		description: 'Letra de José Ysaac Mujica Álvarez y música de Héctor González (padre).',
		url: '/simbolos',
		keywords: ['himno', 'estampas veguenses', 'letra', 'musica', 'orquesta alma llanera'],
	},

	// Geografía, Sectores y Ecosistemas
	{
		title: 'Directorio Oficial de Sectores y Barrios (55+ Comunidades)',
		category: 'Geografía',
		description: 'Clasificación completa por ejes territoriales: Centro, La Blanca, Las Margaritas, El Espinal, El Charcote y caseríos.',
		url: '/geografia#directorio-sectores',
		keywords: ['sectores', 'barrios', 'comunidades', 'la blanca', 'el espinal', 'las margaritas', 'mata abdon', 'el charcote', 'guasimo'],
	},
	{
		title: 'Fauna Silvestre y Catálogo Taxonómico (Eduardo Röhl)',
		category: 'Geografía',
		description: 'Inventario científico de 21 mamíferos, 46 aves, 24 reptiles y 14 especies de peces nativos con sus nombres científicos.',
		url: '/geografia',
		keywords: ['fauna', 'animales', 'chiguire', 'jaguar', 'lapa', 'venado', 'aves', 'peces', 'coporo', 'bagre', 'baba', 'rohl'],
	},
	{
		title: 'Vegetación, Árboles y Flora Arbórea',
		category: 'Geografía',
		description: 'Samán Negro, Caoba, Apamate, Saquisaqui, Guácimo, Totumo, Chaparro y Palma Llanera.',
		url: '/geografia',
		keywords: ['vegetacion', 'flora', 'arboles', 'saman', 'caoba', 'apamate', 'totumo', 'palma llanera'],
	},
	{
		title: 'Hacienda La Ponderosa (535 Has · Caña de Azúcar)',
		category: 'Geografía',
		description: 'Unidad de producción azucarera del Central El Palmar (Azúcar Montalbán): zonas San Roque, J.R., La Estrella y La Chivera.',
		url: '/geografia',
		keywords: ['ponderosa', 'hacienda', 'caña de azucar', 'central el palmar', 'montalban', 'vollmer', 'paco herrera'],
	},
	{
		title: 'Hacienda Monasterios (El Espinal · Naranja California)',
		category: 'Geografía',
		description: 'Pionera de cítricos en Cojedes fundada en los años 40. Desarrollo de la variedad de naranja California por Isidoro Mena.',
		url: '/geografia',
		keywords: ['monasterios', 'naranja', 'california', 'citricos', 'el espinal', 'isidoro mena'],
	},

	// Galería
	{
		title: 'Galería Fotográfica Patrimonial (130+ Fotografías)',
		category: 'Galería',
		description: 'Mosaico interactivo con visor Lightbox en alta definición de templos, cultores, pobladores pioneros y deportes.',
		url: '/galeria',
		keywords: ['galeria', 'fotos', 'fotografias', 'imagenes', 'archivo visual', 'lightbox'],
	},
];
