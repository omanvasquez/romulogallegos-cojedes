export interface PhotoItem {
	id: string;
	title: string;
	category: 'historia' | 'iglesia' | 'cultores' | 'lugares' | 'deporte';
	categoryLabel: string;
	imageSrc: string;
	description: string;
	year?: string;
	featured?: boolean;
}

const featuredGalleryItems: PhotoItem[] = [
	{
		id: 'cultor-isaac-mujica',
		title: 'José Ysaac Mujica Álvarez · Reconocimiento Municipal',
		category: 'cultores',
		categoryLabel: 'Cultores & Pioneros',
		imageSrc: '/galeria/isaac_mujica.webp',
		description:
			'El cronista oficial, poeta y letrista del Himno Municipal "Estampas Veguenses", José Ysaac Mujica Álvarez, recibiendo reconocimiento institucional.',
		year: 'Actualidad',
		featured: true,
	},
	{
		id: 'historia-nueva-1',
		title: 'Francisco Tovar y Caporales de la Lancaster (1960)',
		category: 'historia',
		categoryLabel: 'Historia & Orígenes',
		imageSrc: '/galeria/new_historia_del_municipio_r_mulo_gallegos_pdf_0.webp',
		description:
			'Francisco Tovar, de los legendarios caporales traídos desde Apure por la empresa Lancaster General Investment entre 1960 y 1961.',
		year: '1960',
		featured: true,
	},
	{
		id: 'historia-nueva-2',
		title: 'Primera Bodega de Las Vegas y el Señor Marín',
		category: 'historia',
		categoryLabel: 'Historia & Orígenes',
		imageSrc: '/galeria/new_historia_del_municipio_r_mulo_gallegos_pdf_1.webp',
		description:
			'El Señor Marín, esposo de la recordada maestra Miriam de Marín, frente a la primera bodega comercial del pueblo.',
		year: 'Años 50',
		featured: true,
	},
	{
		id: 'historia-nueva-3',
		title: 'Terrenos del Estero antes de la Plaza Bolívar',
		category: 'historia',
		categoryLabel: 'Historia & Orígenes',
		imageSrc: '/galeria/new_historia_del_municipio_r_mulo_gallegos_pdf_2.webp',
		description:
			'Fotografía histórica de los terrenos baldíos y aljibe comunitario antes de la construcción de la Plaza de Las Vegas en 1956.',
		year: '1956',
		featured: true,
	},
	{
		id: 'historia-nueva-4',
		title: 'Promoción Escolar Estefana González',
		category: 'historia',
		categoryLabel: 'Historia & Orígenes',
		imageSrc: '/galeria/new_historia_del_municipio_r_mulo_gallegos_pdf_3.webp',
		description:
			'Promoción de sexto grado de la Escuela Estefana González, forjadora de generaciones de estudiantes veguenses.',
		year: '1979-1980',
		featured: true,
	},
	{
		id: 'iglesia-1',
		title: 'Fachada del Templo Parroquial',
		category: 'iglesia',
		categoryLabel: 'Iglesia & Fe',
		imageSrc: '/galeria/_iglesia_católica_img_0.webp',
		description:
			'Iglesia Nuestra Señora de Coromoto y San Roberto Bellarmino, construida entre 1956 y 1958 en Las Vegas.',
		year: '1958',
		featured: true,
	},
	{
		id: 'iglesia-2',
		title: 'Altar Mayor y Retablo Parroquial',
		category: 'iglesia',
		categoryLabel: 'Iglesia & Fe',
		imageSrc: '/galeria/_iglesia_católica_img_1.webp',
		description:
			'Espacio sagrado y nichos de veneración de la patrona Nuestra Señora de Coromoto y San Roberto Bellarmino.',
		featured: true,
	},
	{
		id: 'iglesia-3',
		title: 'Procesión Mariana Comunitaria',
		category: 'iglesia',
		categoryLabel: 'Iglesia & Fe',
		imageSrc: '/galeria/_iglesia_católica_img_3.webp',
		description:
			'Feligreses veguenses acompañando las fiestas patronales por las calles del casco histórico.',
		featured: true,
	},
	{
		id: 'iglesia-4',
		title: 'Primera Comunión en Las Vegas',
		category: 'iglesia',
		categoryLabel: 'Iglesia & Fe',
		imageSrc: '/galeria/_iglesia_católica_img_10.webp',
		description:
			'Generaciones de jóvenes veguenses en la tradicional ceremonia de primera comunión.',
		year: '1971',
		featured: true,
	},
	{
		id: 'iglesia-nazareno',
		title: 'Venerada Imagen de Jesús Nazareno',
		category: 'iglesia',
		categoryLabel: 'Iglesia & Fe',
		imageSrc: '/galeria/_iglesia_católica_img_16.webp',
		description:
			'Imagen sacra de El Nazareno adquirida en 1966 bajo el pastoreo del Pbro. Eladio Aguirre, emblema de la Semana Santa veguense.',
		year: '1966',
		featured: true,
	},
	{
		id: 'cheo-1',
		title: 'José "Cheo" Peña en su Taller',
		category: 'cultores',
		categoryLabel: 'Cultores & Artesanos',
		imageSrc: '/galeria/_biografía_de_jose_peña_img_0.webp',
		description:
			'"El Rey de las Taparas", maestro artesano esculpiendo totumas y maderas autóctonas del llano.',
		featured: true,
	},
	{
		id: 'cheo-2',
		title: 'Esculturas y Juguetes en Tapara',
		category: 'cultores',
		categoryLabel: 'Cultores & Artesanos',
		imageSrc: '/galeria/_biografía_de_jose_peña_img_1.webp',
		description:
			'Obras costumbristas de Cheo Peña: trompos, carros campesinos y figuras de la vida cotidiana llanera.',
		featured: true,
	},
	{
		id: 'cheo-3',
		title: 'Exposición Artesanal de Cheo Peña',
		category: 'cultores',
		categoryLabel: 'Cultores & Artesanos',
		imageSrc: '/galeria/_biografía_de_jose_peña_img_2.webp',
		description: 'Muestra representativa del patrimonio inmaterial y artístico de Las Vegas.',
		featured: true,
	},
	{
		id: 'cheo-4',
		title: 'El Pesebre Llanero en Totuma',
		category: 'cultores',
		categoryLabel: 'Cultores & Artesanos',
		imageSrc: '/galeria/_biografía_de_jose_peña_img_7.webp',
		description: 'Tradición y fe popular plasmadas en piezas de arte rústico llanero.',
		featured: true,
	},
	{
		id: 'cheo-totumo',
		title: 'Cheo Peña bajo su Árbol de Totumo',
		category: 'cultores',
		categoryLabel: 'Cultores & Artesanos',
		imageSrc: '/galeria/_biografía_de_jose_peña_img_45.webp',
		description:
			'El maestro escultor junto a los frutos silvestres de tapara (Crescentia cujete) que dan vida a su obra en El Retoño.',
		featured: true,
	},
	{
		id: 'isora-1',
		title: 'Isora Molina en su Juventud Deportiva',
		category: 'cultores',
		categoryLabel: 'Cultores & Artesanos',
		imageSrc: '/galeria/_biografía_de_isora_molina_img_0.webp',
		description:
			'Destacada atleta de voleibol nacida en 1964, ejemplo de superación y disciplina veguense.',
		year: 'Años 80',
		featured: true,
	},
	{
		id: 'isora-2',
		title: 'Isora Molina en la Casa de la Cultura',
		category: 'cultores',
		categoryLabel: 'Cultores & Artesanos',
		imageSrc: '/galeria/_biografía_de_isora_molina_img_1.webp',
		description:
			'Liderando actividades de rescate patrimonial y formación juvenil en la Casa de la Cultura.',
		featured: true,
	},
	{
		id: 'isora-3',
		title: 'Encuentro Comunitario de Isora Molina',
		category: 'cultores',
		categoryLabel: 'Cultores & Artesanos',
		imageSrc: '/galeria/_biografía_de_isora_molina_img_2.webp',
		description:
			'Labor social y vocación pedagógica al servicio de la infancia y cultura de Las Vegas.',
		featured: true,
	},
	{
		id: 'casa-cultura-1',
		title: 'Casa de la Cultura Prof. Octavio Páez',
		category: 'lugares',
		categoryLabel: 'Patrimonio & Lugares',
		imageSrc: '/galeria/_casa_de_la_cultura_img_0.webp',
		description: 'Sede cultural inaugurada en 1994, antiguo Centro Social de Las Vegas.',
		year: '1994',
		featured: true,
	},
	{
		id: 'casa-cultura-2',
		title: 'Talleres Artísticos y Danza Tradicional',
		category: 'lugares',
		categoryLabel: 'Patrimonio & Lugares',
		imageSrc: '/galeria/_casa_de_la_cultura_img_1.webp',
		description:
			'Ensayos y formación de agrupaciones de baile folclórico como "Talento Unido".',
		featured: true,
	},
	{
		id: 'casa-cultura-danza',
		title: 'Presentación de Danza Juvenil Veguense',
		category: 'lugares',
		categoryLabel: 'Patrimonio & Lugares',
		imageSrc: '/galeria/_casa_de_la_cultura_img_2.webp',
		description:
			'Jóvenes bailarinas en escenario durante las muestras culturales de la Casa de la Cultura Prof. Octavio Páez.',
		featured: true,
	},
	{
		id: 'casa-cultura-3',
		title: 'Muestra de Pintura y Dibujo Infantil',
		category: 'lugares',
		categoryLabel: 'Patrimonio & Lugares',
		imageSrc: '/galeria/_casa_de_la_cultura_img_3.webp',
		description:
			'Espacio de libre expresión plástica para los niños y niñas del municipio.',
		featured: true,
	},
	{
		id: 'deporte-1',
		title: 'Estadio Municipal Ramón Sánchez',
		category: 'deporte',
		categoryLabel: 'Deportes',
		imageSrc: '/galeria/_deporte_img_0.webp',
		description:
			'Cuna del béisbol y sóftbol veguense, escenario de encuentros memorables de la pelota criolla.',
		featured: true,
	},
	{
		id: 'deporte-2',
		title: 'Campeonato de Sóftbol Municipal',
		category: 'deporte',
		categoryLabel: 'Deportes',
		imageSrc: '/galeria/_deporte_img_1.webp',
		description: 'Equipos locales y atletas del Municipio Rómulo Gallegos en competencia.',
		featured: true,
	},
	{
		id: 'deporte-entrada-estadio',
		title: 'Acceso Principal al Estadio Ramón Sánchez',
		category: 'deporte',
		categoryLabel: 'Deportes',
		imageSrc: '/galeria/_deporte_img_2.webp',
		description:
			'Entrada y tribunas del histórico recinto deportivo de Las Vegas, punto de encuentro familiar cada fin de semana.',
		featured: true,
	},
	{
		id: 'historia-1',
		title: 'Acto Histórico en la Plaza Bolívar',
		category: 'historia',
		categoryLabel: 'Historia & Orígenes',
		imageSrc: '/galeria/_historia_del_municipio_rómulo_gallegos_img_0.webp',
		description:
			'Encuentro ciudadano en la emblemática Plaza Bolívar de Las Vegas bajo la sombra del Samán.',
		featured: true,
	},
	{
		id: 'historia-2',
		title: 'Pobladores y Pioneros Veguenses',
		category: 'historia',
		categoryLabel: 'Historia & Orígenes',
		imageSrc: '/galeria/_historia_del_municipio_rómulo_gallegos_img_1.webp',
		description:
			'Testimonios fotográficos del desarrollo cívico y social del pueblo de Las Vegas.',
		featured: true,
	},
	{
		id: 'biblioteca-1',
		title: 'Biblioteca Pública Rómulo Gallegos',
		category: 'lugares',
		categoryLabel: 'Patrimonio & Lugares',
		imageSrc: '/galeria/_biblioteca_img_0.webp',
		description:
			'Sala de lectura e investigación bibliográfica escolar para la juventud veguense.',
		featured: true,
	},
	{
		id: 'municipio-1',
		title: 'Comunidades Rurales y Sabana Cojedeña',
		category: 'historia',
		categoryLabel: 'Historia & Orígenes',
		imageSrc: '/galeria/_municipio_img_1.webp',
		description:
			'Paisaje del llano fértil y asentamientos campesinos en los alrededores del Caño Buen Pan.',
		featured: true,
	},
	{
		id: 'historia-alcalde-oviedo-comunidad',
		title: 'Encuentro Comunitario · Gestión Municipal (2004–2013)',
		category: 'historia',
		categoryLabel: 'Historia & Orígenes',
		imageSrc: '/galeria/alcalde_jesus_oviedo_comunidad.webp',
		description:
			'Registro gráfico de actividades comunitarias durante el período constitucional del alcalde Jesús Francisco Oviedo Guerra.',
		year: '2004–2013',
		featured: true,
	},
	{
		id: 'historia-alcalde-ismael-evento',
		title: 'Acto Institucional Municipal (2013–2021)',
		category: 'historia',
		categoryLabel: 'Historia & Orígenes',
		imageSrc: '/galeria/alcalde_ismael_fernandez_evento.webp',
		description:
			'Memoria gráfica de jornada institucional en el Municipio Rómulo Gallegos durante la gestión de Ismael Fernández.',
		year: '2013–2021',
		featured: true,
	},
];

// Series documentales completas rescatadas de los archivos municipales y parroquiales
const archivalSeries: Array<{
	prefix: string;
	idBase: string;
	indices: number[];
	category: PhotoItem['category'];
	categoryLabel: string;
	titlePrefix: string;
	description: string;
}> = [
	{
		prefix: '/galeria/_iglesia_católica_img_',
		idBase: 'iglesia-archivo',
		indices: [4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21, 22, 23, 24],
		category: 'iglesia',
		categoryLabel: 'Iglesia & Fe',
		titlePrefix: 'Archivo Parroquial · Vida Religiosa de Las Vegas',
		description:
			'Registro documental de la Parroquia Nuestra Señora de Coromoto y San Roberto Bellarmino: liturgias, imágenes sacras y comunidad parroquial.',
	},
	{
		prefix: '/galeria/_casa_de_la_cultura_img_',
		idBase: 'cultura-archivo',
		indices: [4, 5, 6, 7, 8, 9, 10, 11],
		category: 'lugares',
		categoryLabel: 'Patrimonio & Lugares',
		titlePrefix: 'Casa de la Cultura · Actividad Artística',
		description:
			'Memoria visual de talleres, festivales folclóricos y encuentros culturales en la Casa de la Cultura Prof. Octavio Páez.',
	},
	{
		prefix: '/galeria/_deporte_img_',
		idBase: 'deporte-archivo',
		indices: [3, 4, 5, 6, 7, 8],
		category: 'deporte',
		categoryLabel: 'Deportes',
		titlePrefix: 'Memoria Deportiva Veguense',
		description:
			'Registro fotográfico de instalaciones, equipos y encuentros deportivos del Municipio Rómulo Gallegos.',
	},
	{
		prefix: '/galeria/_biblioteca_img_',
		idBase: 'biblioteca-archivo',
		indices: [1, 3, 5],
		category: 'lugares',
		categoryLabel: 'Patrimonio & Lugares',
		titlePrefix: 'Biblioteca Pública Rómulo Gallegos · Acervo',
		description:
			'Espacios de consulta, jornadas de lectura y archivo bibliográfico escolar en Las Vegas.',
	},
	{
		prefix: '/galeria/_historia_del_municipio_rómulo_gallegos_img_',
		idBase: 'historia-archivo',
		indices: [2, 3, 4, 5, 6, 7],
		category: 'historia',
		categoryLabel: 'Historia & Orígenes',
		titlePrefix: 'Crónica Visual del Municipio Rómulo Gallegos',
		description:
			'Fotografía histórica rescatada del compendio documental sobre la evolución urbana, social y cívica de Las Vegas.',
	},
	{
		prefix: '/galeria/_municipio_img_',
		idBase: 'municipio-archivo',
		indices: [0, 2, 3, 4, 5, 6, 7, 8],
		category: 'historia',
		categoryLabel: 'Historia & Orígenes',
		titlePrefix: 'Territorio y Estampas de Las Vegas',
		description:
			'Vistas del entorno rural, espacios comunitarios y paisajes del Municipio Autónomo Rómulo Gallegos.',
	},
	{
		prefix: '/galeria/_biografía_de_isora_molina_img_',
		idBase: 'isora-archivo',
		indices: [3, 4, 5],
		category: 'cultores',
		categoryLabel: 'Cultores & Pioneros',
		titlePrefix: 'Archivo Fotográfico de Isora Molina',
		description:
			'Recuerdos fotográficos del legado deportivo, cultural y comunitario de Isora del Carmen Molina en Las Vegas.',
	},
	{
		prefix: '/galeria/_biografía_de_jose_peña_img_',
		idBase: 'cheo-obra',
		indices: [
			3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25,
			26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 46, 47,
			48, 49, 50, 51, 52, 53, 54, 55,
		],
		category: 'cultores',
		categoryLabel: 'Cultores & Artesanos',
		titlePrefix: 'Catálogo de Obra · José "Cheo" Peña',
		description:
			'Piezas talladas en tapara, madera rústica, retratos del taller en El Retoño y exposiciones del maestro escultor José "Cheo" Peña.',
	},
];

const archivalGalleryItems: PhotoItem[] = archivalSeries.flatMap((series) =>
	series.indices.map((num, idx) => ({
		id: `${series.idBase}-${num}`,
		title: `${series.titlePrefix} #${idx + 1}`,
		category: series.category,
		categoryLabel: series.categoryLabel,
		imageSrc: `${series.prefix}${num}.webp`,
		description: series.description,
	}))
);

export const galleryItems: PhotoItem[] = [...featuredGalleryItems, ...archivalGalleryItems];
