export interface SectorAxis {
	id: string;
	shortName: string;
	cardinal: string;
	title: string;
	badge: string;
	population: string;
	focus: string;
	description: string;
	landmarks: string;
	nearestHealth: string;
	accentColor: 'amber' | 'emerald' | 'blue' | 'indigo';
	sectors: string[];
}

export interface HealthFacility {
	name: string;
	type: string;
	location: string;
	axisId: string;
}

export const sectorAxes: SectorAxis[] = [
	{
		id: 'zona-urbana',
		shortName: 'Las Vegas (Centro & Urbanismos)',
		cardinal: 'Norte · Casco Urbano',
		title: 'Eje Urbano Central (Las Vegas)',
		badge: 'Casco Central y Urbanismos',
		population: '82% de la Población',
		focus: 'Comercio, Servicios, Educación, Artesanía y Vida Cívica',
		description: 'Núcleo urbano administrativo, cívico, residencial y comercial del municipio.',
		landmarks:
			'Plaza Bolívar, Iglesia San Roberto Bellarmino, Casa de la Cultura Octavio Páez, Biblioteca Pública, CDI Las Vegas, Estadio Ramón Sánchez.',
		nearestHealth: 'CDI Las Vegas · Consultorios Populares del Casco Central',
		accentColor: 'amber',
		sectors: [
			'Centro I',
			'Centro II',
			'El Retoño',
			'Brisas del Retoño',
			'10 de Septiembre',
			'El Laurel',
			'Herederos de Zamora ("La Ponderosa")',
			'Las Rosas',
			'Los Cocos BM',
			'Los Mangos Stadium',
			'Mata Abdón I',
			'Mata Abdón II',
			'Mata Abdón III',
			'San José',
			'Urb. Gnl. Francisco de Miranda',
			'Urb. Hugo Chávez',
			'24 de Junio',
			'El Márquez',
			'El Silencio',
			'23 de Enero',
			'El Totumo',
			'Las Babas',
			'Belkis Lara',
		],
	},
	{
		id: 'zona-lablanca',
		shortName: 'La Blanca · Margaritas',
		cardinal: 'Noreste',
		title: 'Eje La Blanca · Las Margaritas · Gabinero',
		badge: 'Zona Agropecuaria y Expansión',
		population: 'Gran expansión demográfica',
		focus: 'Silos de Almacenamiento, Maíz, Frutales y Parcelas Campesinas',
		description:
			'Segundo centro de mayor envergadura demográfica, polo agrícola y comunidades adyacentes.',
		landmarks:
			'Planta de Silos La Blanca, Ambulatorio Rural Las Margaritas, Ambulatorio La Blanca, Escuela La Blanca.',
		nearestHealth: 'Ambulatorio Rural Tipo I La Blanca · Ambulatorio Las Margaritas',
		accentColor: 'emerald',
		sectors: [
			'La Blanca',
			'La Igualdad',
			'La Romana',
			'Las Margaritas 1 BM',
			'Las Margaritas 2 BM',
			'Las Margaritas "Los Mangos"',
			'Los Pajaritos',
			'Mafralet',
			'Pica 1',
			'Pica 2',
			'Pica 3',
			'Pica 4',
			'Rincón Moreno',
			'Sueño Bolivariano',
			'Virgen de Gabinero',
			'Jardines de Gabinero BM',
			'Yaguara de Gabinero',
			'Algarrobo',
			'Cañito',
		],
	},
	{
		id: 'zona-espinal',
		shortName: 'El Espinal · Puerta Negra',
		cardinal: 'Noroeste',
		title: 'Eje El Espinal · San Miguel · Puerta Negra',
		badge: 'Corredor Agroindustrial y Tabacalero',
		population: 'Tradición tabacalera y citrícola',
		focus: 'Caña de Azúcar, Naranja California, Talleres Agrícolas e Invernaderos',
		description:
			'Tierras históricas de los hornos de tabaco de Buen Pan y unidades de producción.',
		landmarks:
			'Hacienda La Ponderosa (535 Has), Hacienda Monasterios, Parroquia Santísima Trinidad, Hornos históricos de tabaco de Buen Pan, Ambulatorio El Espinal.',
		nearestHealth: 'Ambulatorio Rural Tipo I El Espinal · Consultorio Popular El Espinal',
		accentColor: 'blue',
		sectors: [
			'El Espinal 1 BM',
			'El Espinal 2A',
			'El Espinal 2B',
			'Las Delicias BM',
			'Las Villas BM',
			'Puertas Negras (Sector 1)',
			'Puertas Negras (Sector 2)',
			'San Miguel 1 BM',
			'San Miguel 2 BM',
			'Punta Blanca',
			'San Marcos',
			'La Yunta',
			'Flor Amarillo',
		],
	},
	{
		id: 'zona-sur',
		shortName: 'El Charcote · Sabana Sur & Caseríos',
		cardinal: 'Sur · Planicie Aluvial',
		title: 'Eje Sabana Sur · El Charcote · Caseríos Fluviales',
		badge: 'Planicie Aluvial y Asentamientos Rurales',
		population: 'Caseríos y fundos campesinos',
		focus: 'Ganadería Bovina (+67.000 Cabezas), Centros de Recría, Pesca y Bosques de Galería',
		description: 'Comunidades ribereñas, sabanas ganaderas y asentamientos del sur municipal.',
		landmarks:
			'Hatos ganaderos de recría, Humedales de Camoruquito, Confluencia de los ríos Tinaco y San Carlos, Ambulatorio La Vigía, Ambulatorio Sabana Larga.',
		nearestHealth:
			'Ambulatorios Rurales de La Vigía, Sabana Larga, Ojo de Agua y El Guásimo',
		accentColor: 'indigo',
		sectors: [
			'Caño La Iguana',
			'Charcote Camoruquito',
			'Taguara El Charcote',
			'El Amparo',
			'El Tirao',
			'El Guásimo',
			'El Jobal',
			'Guasimal 2',
			'La Fortuna',
			'La Vigía',
			'Las Pacas',
			'Maporal',
			'Sabana Larga',
			'Ojo de Agua',
			'Felipero',
		],
	},
];

export const totalSectorsCount = sectorAxes.reduce((acc, axis) => acc + axis.sectors.length, 0);

export const healthFacilities: HealthFacility[] = [
	{ name: 'CDI Las Vegas', type: 'Centro de Diagnóstico Integral', location: 'Las Vegas Casco Urbano', axisId: 'zona-urbana' },
	{ name: 'Ambulatorio Rural Tipo I Las Margaritas', type: 'Ambulatorio Rural', location: 'Las Margaritas', axisId: 'zona-lablanca' },
	{ name: 'Ambulatorio Rural Tipo I La Vigía', type: 'Ambulatorio Rural', location: 'La Vigía', axisId: 'zona-sur' },
	{ name: 'Ambulatorio Rural Tipo I La Blanca', type: 'Ambulatorio Rural', location: 'La Blanca', axisId: 'zona-lablanca' },
	{ name: 'Ambulatorio Rural Tipo I El Espinal', type: 'Ambulatorio Rural', location: 'El Espinal', axisId: 'zona-espinal' },
	{ name: 'Ambulatorio Rural Tipo I Sabana Larga', type: 'Ambulatorio Rural', location: 'Sabana Larga', axisId: 'zona-sur' },
	{ name: 'Ambulatorio Rural Tipo I Ojo de Agua', type: 'Ambulatorio Rural', location: 'Ojo de Agua', axisId: 'zona-sur' },
	{ name: 'Ambulatorio Rural Tipo I El Guásimo', type: 'Ambulatorio Rural', location: 'El Guásimo', axisId: 'zona-sur' },
	{ name: 'Consultorio Popular El Espinal', type: 'Consultorio Popular', location: 'El Espinal', axisId: 'zona-espinal' },
	{ name: 'Consultorio Popular El Vigía', type: 'Consultorio Popular', location: 'El Vigía', axisId: 'zona-sur' },
	{ name: 'Consultorio Popular Las Margaritas', type: 'Consultorio Popular', location: 'Las Margaritas', axisId: 'zona-lablanca' },
	{ name: 'Consultorio Popular Mata Abdón', type: 'Consultorio Popular', location: 'Mata Abdón', axisId: 'zona-urbana' },
	{ name: 'Consultorio Popular 24 de Junio', type: 'Consultorio Popular', location: '24 de Junio', axisId: 'zona-urbana' },
];
