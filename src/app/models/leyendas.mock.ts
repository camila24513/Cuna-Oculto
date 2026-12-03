import { Leyenda } from './leyenda.model';

export const LEYENDAS_MOCK: Leyenda[] = [
  // --- Mitos Dolorenses ---
  {
    titulo: 'El estandarte de la madrugada',
    descripcion: 'En las fechas previas a los festejos patrios, se percibe un susurro fuerte de viento y la silueta de un jinete sosteniendo un paño oscuro que ondea sin necesidad de brisa.',
    imagen: 'assets/madrugada.png',
    categoria: 'Mitos Dolorenses',
    ubicacion: 'Plaza Principal (Jardín del Grande Hidalgo)',
    lat: 21.1574,
    lng: -100.9332
  },
  {
    titulo: 'El eco de la campana sumergida',
    descripcion: 'Una réplica de bronce escondida en el cauce del río durante los conflictos del siglo XIX repica grave y distante en las noches de lluvia intensa.',
    imagen: 'assets/sumergida.png',
    categoria: 'Mitos Dolorenses',
    ubicacion: 'Río Batán y alrededores del centro',
    lat: 21.1550,
    lng: -100.9300
  },
  {
    titulo: 'El guardián de los mosaicos',
    descripcion: 'Un fiel seguidor del compositor limpia el sombrero y la tumba cada madrugada para que los turistas siempre encuentren impecable el mausoleo del "Rey".',
    imagen: 'assets/mosaicos.png',
    categoria: 'Mitos Dolorenses',
    ubicacion: 'Mausoleo de José Alfredo Jiménez, Panteón Municipal',
    lat: 21.1535,
    lng: -100.9298
  },

  // --- Mitos escolares ---
  {
    titulo: 'La aparición de la zona arbolada',
    descripcion: 'Una figura femenina de edad avanzada con ropa oscura y sin pies visibles aparece durante la madrugada observando los edificios desde los árboles.',
    imagen: 'assets/arbolada.png',
    categoria: 'Mitos escolares',
    ubicacion: 'CBTis 75',
    lat: 21.1612,
    lng: -100.9380
  },
  {
    titulo: 'El eco de los uniformes grises',
    descripcion: 'Tras caer la tarde, suele escucharse el trote acelerado de botas escolares y murmullos en los pasillos vacíos de los talleres.',
    imagen: 'assets/grises.png',
    categoria: 'Mitos escolares',
    ubicacion: 'Escuela Secundaria Técnica No. 4',
    lat: 21.1520,
    lng: -100.9250
  },
  {
    titulo: 'La niña de la biblioteca del Centro',
    descripcion: 'El espíritu de una niña llamada "Lupita" habita la antigua biblioteca; los tomos de cuentos amanecen fuera de su lugar tras sus lecturas nocturnas.',
    imagen: 'assets/biblioteca.png',
    categoria: 'Mitos escolares',
    ubicacion: 'Escuela Primaria Centenario',
    lat: 21.1580,
    lng: -100.9350
  },

  // --- Mitos escondidos ---
  {
    titulo: 'Las galerías subterráneas del Curato',
    descripcion: 'Una red de túneles secretos coloniales donde se escuchan el eco de pisadas de botas de montar y rezos en latín al pasar cerca de los pozos antiguos.',
    imagen: 'assets/subterráneas.png',
    categoria: 'Mitos escondidos',
    ubicacion: 'Parroquia de Nuestra Señora de los Dolores',
    lat: 21.1574,
    lng: -100.9332
  },
  {
    titulo: 'La habitación sellada del Hotel Plaza',
    descripcion: 'Un cuarto clausurado desde mediados del siglo pasado donde por las noches se escucha girar una llave en una cerradura inexistente y olor a pipa.',
    imagen: 'assets/Hotel-Plaza.png',
    categoria: 'Mitos escondidos',
    ubicacion: 'Centro Histórico',
    lat: 21.1561,
    lng: -100.9323
  },
  {
    titulo: 'El espejo roto del Bazar de la Calle Hidalgo',
    descripcion: 'Un espejo antiguo donde al mirarse a la luz de una vela se proyecta la fisonomía de la ciudad tal como lucía hace doscientos años.',
    imagen: 'assets/Bazar.png',
    categoria: 'Mitos escondidos',
    ubicacion: 'Calle Hidalgo',
    lat: 21.1565,
    lng: -100.9338
  },
  {
    titulo: 'El último trabajo del alfarero',
    descripcion: 'El espíritu de un viejo artesano regresa de noche a su taller para revisar y acomodar cuidadosamente sus vasijas de barro.',
    imagen: 'assets/alfarero.png',
    categoria: 'Mitos escondidos',
    ubicacion: 'Taller de Alfarería Coronilla',
    lat: 21.1500,
    lng: -100.9400
  },
  {
    titulo: 'Los sonidos del antiguo panteón',
    descripcion: 'En noches silenciosas se escucha una melodía ranchera distante proveniente del mausoleo de José Alfredo Jiménez.',
    imagen: 'assets/antiguo.png',
    categoria: 'Mitos escondidos',
    ubicacion: 'Mausoleo de José Alfredo Jiménez',
    lat: 21.1535,
    lng: -100.9298
  },
  {
    titulo: 'La nevería de los sabores olvidados',
    descripcion: 'Al probar la última cucharada de una nieve artesanal en tardes calurosas se percibe un efímero retrogusto a azahar y canela de una receta secreta.',
    imagen: 'assets/olvidados.png',
    categoria: 'Mitos escondidos',
    ubicacion: 'Plaza Principal (Jardín del Grande Hidalgo)',
    lat: 21.1574,
    lng: -100.9332
  },

  // --- Leyendas Locales ---
  {
    titulo: 'Sucesos y relatos icónicos',
    descripcion: 'Relatos y memorias transmitidos de generación en generación en los rincones más antiguos de Dolores Hidalgo.',
    imagen: 'assets/fondo-patron.png',
    categoria: 'Leyendas Locales',
    ubicacion: 'Dolores Hidalgo, Guanajuato',
    lat: 21.1561,
    lng: -100.9323
  },

  // --- Apariciones Nocturnas ---
  {
    titulo: 'El sereno de la Campana de la Libertad',
    descripcion: 'Un hombre con farol de aceite y capa colonial recorre el atrio parroquial cerca de las tres de la mañana custodiando la cuna de la patria.',
    imagen: 'assets/Libertad.png',
    categoria: 'Apariciones Nocturnas',
    ubicacion: 'Atrio de la Parroquia de Nuestra Señora de los Dolores',
    lat: 21.1574,
    lng: -100.9332
  },
  {
    titulo: 'La carreta de la Calle Querétaro',
    descripcion: 'En noches de niebla pesada retumban ruedas de hierro y cascos de caballos de una carreta mercante del periodo novohispano.',
    imagen: 'assets/Calle-Querétaro.png',
    categoria: 'Apariciones Nocturnas',
    ubicacion: 'Calle Querétaro',
    lat: 21.1555,
    lng: -100.9315
  },
  {
    titulo: 'El viajero de la rotonda de entrada',
    descripcion: 'Un hombre elegante vestido a la usanza tradicional aborda taxis de noche y desaparece a mitad del camino dejando olor a incienso y copal.',
    imagen: 'assets/entrada.png',
    categoria: 'Apariciones Nocturnas',
    ubicacion: 'Entrada Sur a Dolores Hidalgo',
    lat: 21.1450,
    lng: -100.9300
  },

  // --- Ánimas y Espíritus ---
  {
    titulo: 'El espíritu protector de la presa',
    descripcion: 'La voz e imagen de un niño velan en las orillas de la presa durante las tormentas para advertir a los visitantes sobre los peligros del agua.',
    imagen: 'assets/presa.png',
    categoria: 'Ánimas y Espíritus',
    ubicacion: 'Presa Peñuelitas',
    lat: 21.2100,
    lng: -100.9500
  },
  {
    titulo: 'La dama de blanco de San Francisco de la Erre',
    descripcion: 'El espectro de una aristócrata del siglo XVIII camina entre los arcos y patios rodeados de mezquites esperando a su prometido.',
    imagen: 'assets/Erre.png',
    categoria: 'Ánimas y Espíritus',
    ubicacion: 'Hacienda de San Francisco de la Erre',
    lat: 21.2400,
    lng: -100.8900
  },
  {
    titulo: 'El fraile del Convento del Señor del Llanito',
    descripcion: 'Un fraile franciscano arrodillado frente al altar principal bendice en sueños a los enfermos para brindarles alivio milagroso.',
    imagen: 'assets/Llanito.png',
    categoria: 'Ánimas y Espíritus',
    ubicacion: 'Comunidad del Llanito',
    lat: 21.1200,
    lng: -100.9100
  },

  // --- Casas Embrujadas ---
  {
    titulo: 'La Casona de la Calle Puebla',
    descripcion: 'Antigua finca donde a medianoche los arbotantes de cristal se encienden solos y resuena el estruendo de vajillas pesadas rompiéndose.',
    imagen: 'assets/Calle-Puebla.png',
    categoria: 'Casas Embrujadas',
    ubicacion: 'Calle Puebla, Centro Histórico',
    lat: 21.1580,
    lng: -100.9310
  },
  {
    titulo: 'La casa de los azulejos rotos',
    descripcion: 'Construcción cuyos revestimientos cerámicos se agrietan siempre en espiral debido al espíritu de un alquimista que buscaba vitrificar oro.',
    imagen: 'assets/rotos.png',
    categoria: 'Casas Embrujadas',
    ubicacion: 'Cercanías de la Estación del Ferrocarril',
    lat: 21.1650,
    lng: -100.9200
  },
  {
    titulo: 'La Finca del Callejón del Beso Dolorense',
    descripcion: 'Casona deshabitada donde los enamorados que se toman de la mano a medianoche observan sombras abrazándose en el balcón.',
    imagen: 'assets/Beso-Dolorense.png',
    categoria: 'Casas Embrujadas',
    ubicacion: 'Callejón cercano al cauce del Río Batán',
    lat: 21.1550,
    lng: -100.9300
  },

  // --- Cuentos del Más Allá ---
  {
    titulo: 'La serenata eterna de la calle Veracruz',
    descripcion: 'Cada 12 de noviembre a las dos de la mañana se escucha el rasgueo de una guitarra acústica y coplas románticas entonadas desde el más allá.',
    imagen: 'assets/calle-Veracruz.png',
    categoria: 'Cuentos del Más Allá',
    ubicacion: 'Calle Veracruz',
    lat: 21.1540,
    lng: -100.9340
  },
  {
    titulo: 'El arriero de las mil leguas',
    descripcion: 'Un viejo arriero ofrece agua fresca con sabor a azahar a los viajeros en brechas antiguas antes de desvanecerse en el llano.',
    imagen: 'assets/mil-leguas.png',
    categoria: 'Cuentos del Más Allá',
    ubicacion: 'Antiguo Camino Real a San Miguel de Allende',
    lat: 21.1300,
    lng: -100.9000
  },
  {
    titulo: 'La mesa reservada de la cantina colonial',
    descripcion: 'En una cantina tradicional, el asiento de la esquina amanecerá corrido con una copa de tequila servida para un cliente del más allá.',
    imagen: 'assets/cantina-colonial.png',
    categoria: 'Cuentos del Más Allá',
    ubicacion: 'Cantina tradicional frente al Jardín Principal',
    lat: 21.1574,
    lng: -100.9332
  },

  // --- Brujería y Hechicería ---
  {
    titulo: 'Las luces de los cerros',
    descripcion: 'Esferas brillantes misteriosas flotan y cambian de dirección sobre las elevaciones del cerro al caer la noche.',
    imagen: 'assets/cerros.png',
    categoria: 'Brujería y Hechicería',
    ubicacion: 'Cerro del Peñón',
    lat: 21.1800,
    lng: -100.9800
  },
  {
    titulo: 'El atado de hierbas del Mercado Hidalgo',
    descripcion: 'Pequeños atados de pirul, ruda y floripondio colocados en las puertas del mercado por una anciana traen prosperidad inusitada.',
    imagen: 'assets/Mercado-Hidalgo.png',
    categoria: 'Brujería y Hechicería',
    ubicacion: 'Mercado Municipal Miguel Hidalgo',
    lat: 21.1585,
    lng: -100.9330
  },
  {
    titulo: 'La lechuza de la torre norte',
    descripcion: 'Una hechicera colonial transformada en lechuza blanca se posa sobre la torre de la iglesia buscando escuchar las campanas para romper un conjuro.',
    imagen: 'assets/norte.png',
    categoria: 'Brujería y Hechicería',
    ubicacion: 'Torre lateral de la Parroquia de la Asunción',
    lat: 21.1574,
    lng: -100.9332
  },

  // --- Leyendas del Panteón ---
  {
    titulo: 'El ángel de mármol que cambia de posición',
    descripcion: 'Una escultura sobre una tumba cambia la postura de sus manos a lo largo del año señalando las fosas que requieren oración.',
    imagen: 'assets/posición.png',
    categoria: 'Leyendas del Panteón',
    ubicacion: 'Panteón Municipal de Dolores Hidalgo',
    lat: 21.1535,
    lng: -100.9298
  },
  {
    titulo: 'El velador invisible',
    descripcion: 'El ánima de Don Mateito continúa custodiando con su lámpara de carbón el portón del camposanto para cuidar la paz de los difuntos.',
    imagen: 'assets/invisible.png',
    categoria: 'Leyendas del Panteón',
    ubicacion: 'Entrada antigua del Panteón Municipal',
    lat: 21.1535,
    lng: -100.9298
  },
  {
    titulo: 'La tumba del soldado desconocido',
    descripcion: 'Una humilde tumba revolucionaria sin nombre concede protección en los caminos a quienes dedican una oración por los héroes olvidados.',
    imagen: 'assets/desconocido.png',
    categoria: 'Leyendas del Panteón',
    ubicacion: 'Sección Histórica del Panteón Municipal',
    lat: 21.1535,
    lng: -100.9298
  },

  // --- Sucesos Inexplicables ---
  {
    titulo: 'La campana que sonó sin cordel',
    descripcion: 'En 1910, durante trabajos de remodelación sin campaneros ni cuerdas, las campanas repicaron solas a mediodía presagiando buenas cosechas.',
    imagen: 'assets/cordel.png',
    categoria: 'Sucesos Inexplicables',
    ubicacion: 'Templo del Señor del Salitre',
    lat: 21.1590,
    lng: -100.9310
  },
  {
    titulo: 'El reloj detenido del Museo de la Independencia',
    descripcion: 'El reloj de la antigua cárcel se detiene de forma inexplicable siempre a las 2:30 AM, hora exacta en que Hidalgo liberó a los presos.',
    imagen: 'assets/Independencia.png',
    categoria: 'Sucesos Inexplicables',
    ubicacion: 'Museo de la Independencia Nacional',
    lat: 21.1568,
    lng: -100.9341
  },

  // --- Historias Rurales y del Campo ---
  {
    titulo: 'El mezquite de los juramentos',
    descripcion: 'Un enorme mezquite de trescientos años donde los pactos de lealtad, amor o amistad hechos al tocar su tronco se vuelven indestructibles.',
    imagen: 'assets/juramentos.png',
    categoria: 'Historias Rurales y del Campo',
    ubicacion: 'Llanos de la comunidad de El Llanito',
    lat: 21.1200,
    lng: -100.9100
  },
  {
    titulo: 'Los guardianes de las milpas',
    descripcion: 'Cántaros de barro con granos colocados en las parcelas como ofrenda a los Chaneques para proteger las cosechas de plagas y granizo.',
    imagen: 'assets/fondo-patron.png',
    categoria: 'Historias Rurales y del Campo',
    ubicacion: 'Comunidades rurales de la zona norte',
    lat: 21.1800,
    lng: -100.9300
  },
  {
    titulo: 'El silbato del viento en la Sierra de la Xonotla',
    descripcion: 'Ráfagas de aire en los cañones emiten un sonido similar a silbatos prehispánicos atribuidos a antiguos pobladores chichimecas.',
    imagen: 'assets/Xonotla.png',
    categoria: 'Historias Rurales y del Campo',
    ubicacion: 'Sierra de la Xonotla',
    lat: 21.1900,
    lng: -100.9700
  },

  // --- Tesoros Ocultos y En entierros ---
  {
    titulo: 'Las mulas de plata del lecho del Río Batán',
    descripcion: 'Un resplandor plateado bajo la arena seca del río revela un convoy de plata hundido que solo se mostrará a quien busque hacer caridad.',
    imagen: 'assets/Río-Batán.png',
    categoria: 'Tesoros Ocultos y En entierros',
    ubicacion: 'Cauce del Río Batán',
    lat: 21.1550,
    lng: -100.9300
  },
  {
    titulo: 'El entierro del Callejón de las Ánimas',
    descripcion: 'El espíritu de un anciano en casaca colonial se aparecía señalando una chimenea donde se descubrió una botija de barro repleta de reales.',
    imagen: 'assets/Ánimas.png',
    categoria: 'Tesoros Ocultos y En entierros',
    ubicacion: 'Callejón cercano al Centro Histórico',
    lat: 21.1560,
    lng: -100.9320
  },
  {
    titulo: 'La luz del pozo seco de la Hacienda de Trancas',
    descripcion: 'Una flama azulada sobre un pozo señala un entierro de dinero antiguo que se hundirá más si no se extrae en total silencio.',
    imagen: 'assets/Trancas.png',
    categoria: 'Tesoros Ocultos y En entierros',
    ubicacion: 'Antigua Hacienda de Trancas',
    lat: 21.1000,
    lng: -100.8500
  },

  // --- Pactos y Maldiciones ---
  {
    titulo: 'El manantial del diablo en la sierra',
    descripcion: 'Un hilo de agua helada producto de un trato oscuro que se convierte en fango instantáneamente si alguien intenta comerciar con ella.',
    imagen: 'assets/sierra.png',
    categoria: 'Pactos y Maldiciones',
    ubicacion: 'Paraje cercano a las colinas occidentales',
    lat: 21.1700,
    lng: -100.9600
  },
  {
    titulo: 'La sombra del jugador de naipes',
    descripcion: 'En una vieja casa de juego clandestina resuena a medianoche el crujido del barajeo de cartas de un sujeto que apostó su alma.',
    imagen: 'assets/naipes.png',
    categoria: 'Pactos y Maldiciones',
    ubicacion: 'Antiguo pasaje comercial cerca de la plaza de armas',
    lat: 21.1574,
    lng: -100.9332
  },
  {
    titulo: 'La maldición de la joya de la Novia',
    descripcion: 'Un collar de granates que se rompió en el altar y carga con la lección de la honestidad: quien lo posea sin amor sincero sufrirá desamores.',
    imagen: 'assets/Novia.png',
    categoria: 'Pactos y Maldiciones',
    ubicacion: 'Parroquia de la Asunción',
    lat: 21.1574,
    lng: -100.9332
  }
];