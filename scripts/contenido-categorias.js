/**
 * NEWCONCRET — contenido-categorias.js
 * Guías técnicas visibles de cada categoría. Las inyecta scripts/contenido.js.
 *
 * REGLA: solo datos de las fichas técnicas propias (assets/docs) o de los artículos del blog.
 * Si se corrige una ficha, corregir también acá y correr `npm run seo`.
 *
 * Clave = ruta de la página. resumen = respuesta directa (es lo que cita un buscador con IA).
 */
const D = '/assets/docs/';
const B = '/blog/';

module.exports = {
  'pulido/equipos/pulidoras': {
    titulo: 'Cómo elegir una pulidora de pisos de hormigón',
    resumen: 'La pulidora se elige por tres datos: los metros de la obra, el tipo de energía disponible (220 V o 380 V) y el ancho de trabajo. En NewConcret, las Frida 400, Frida 450 y Chavela 550s trabajan con 220 V y cubren obras chicas y medianas; desde la Chavela 680 en adelante son equipos industriales de 380 V, con anchos de 680 a 1366 mm.',
    tabla: {
      titulo: 'Comparativa de pulidoras NewConcret',
      cab: ['Modelo', 'Motor', 'Energía', 'Ancho de trabajo', 'Peso', 'Cabezales', 'Para qué obra'],
      filas: [
        ['Frida 400 ECO', '5,5 HP', '220 V', '—', '86 kg', '3', 'Superficies chicas y espacios reducidos'],
        ['Frida 450', '5,5 HP', '220 V', '—', '115 kg', '4', 'Obras chicas y medianas; pulido, lavado y lustrado'],
        ['Chavela 550s', '5,5 HP', '220 V', '550 mm', '190 kg', '3', 'Desde viviendas hasta obras medianas'],
        ['Chavela 680', '15 HP', '380 V', '680 mm', '290 kg', '4', 'Obras medianas y grandes'],
        ['Chavela 750', '20 HP', '380 V', '750 mm', '430 kg', '4', 'Trabajo industrial, superficies medianas y grandes'],
        ['Chavela 750CR', '20 HP', '380 V', '750 mm', '520 kg', '4', 'Obras de gran escala, con control remoto'],
        ['Chavela 850', '20 HP', '380 V', '850 mm', '390 kg', '4', 'Superficies grandes'],
        ['Chavela 900', '30 HP', '380 V', 'Consultar', 'Consultar', '4', 'Proyectos industriales, con control remoto'],
        ['Chavela 1366', '2 × 20 HP', '380 V', '1366 mm', '1500 kg', '8', 'Grandes superficies industriales, con control remoto']
      ],
      nota: 'Datos de las fichas técnicas de cada equipo. “—”: la ficha no informa el ancho.'
    },
    faq: [
      ['¿Qué pulidora puedo usar con 220 V?', 'La Frida 400 ECO, la Frida 450 y la Chavela 550s. Las tres llevan motor de 5,5 HP. Desde la Chavela 680 en adelante los equipos trabajan con 380 V.'],
      ['¿Qué modelos tienen control remoto?', 'La Chavela 750CR, la Chavela 900 y la Chavela 1366. El control remoto baja la fatiga del operario en superficies amplias; en la 1366 tiene un alcance de 100 metros.'],
      ['¿Se puede pulir sin levantar polvo?', 'Las pulidoras se conectan a una aspiradora industrial, que retira el polvo mientras se trabaja. Los modelos con tanque de agua, como la Frida 450 o la Chavela 550s, también permiten trabajar en húmedo.'],
      ['¿Para qué sirve el fondo magnético?', 'Para cambiar rápido los metales y discos entre un grano y el siguiente, sin desarmar el plato.']
    ],
    links: [['Metales para desbaste', '/pulido/insumos/metales-desbaste/'], ['Discos resinoides', '/pulido/insumos/discos-resinoides/'], ['Aspiradoras industriales', '/pulido/equipos/aspiradoras/'], ['Guía: qué terminación de pulido elegir', B + 'como-elegir-el-piso-de-hormigon-pulido/']]
  },

  'pulido/productos-quimicos/densificadores': {
    titulo: 'Densificador de litio o de sodio: cuál conviene',
    resumen: 'Un densificador es un líquido que penetra en el hormigón, reacciona con su cal libre y lo deja más duro, con menos poros y menos polvo, sin formar película. El de litio (Concret Litium) tiene una partícula más fina, penetra más y se recomienda para pisos pulidos de alto tránsito. El de sodio (Concret Sodium) sirve para tránsito moderado a intenso, en pisos nuevos o existentes, interiores y exteriores.',
    tabla: {
      titulo: 'Concret Litium y Concret Sodium, lado a lado',
      cab: ['Dato', 'Concret Litium', 'Concret Sodium'],
      filas: [
        ['Base', 'Litio en solución acuosa', 'Compuestos de sodio en dilución acuosa'],
        ['Rendimiento en hormigón pulido', '15 m² por litro aprox.', '15 m² por litro aprox.'],
        ['Rendimiento en hormigón alisado o poroso', '10 m² por litro aprox.', '10 m² por litro aprox.'],
        ['Tiempo que se mantiene húmedo', '15 a 20 minutos', '20 a 30 minutos'],
        ['Curado total', '24 a 48 horas', '24 a 48 horas'],
        ['pH', '11 a 11,5', '11 ± 0,5'],
        ['Forma película', 'No', 'No'],
        ['Presentación', '5, 10 y 20 litros', '5, 10 y 20 litros']
      ],
      nota: 'Datos de las fichas técnicas. El rendimiento real depende de la absorción del piso.'
    },
    pasos: {
      titulo: 'Cómo se aplica Concret Litium',
      items: ['Pulir o limpiar el piso hasta grano 120 o superior. Tiene que quedar seco y sin polvo, grasa ni residuos.', 'Aplicar con rociador de baja presión, sin formar charcos, y repartir con mopa de microfibra.', 'Mantener la superficie húmeda entre 15 y 20 minutos. Si el hormigón absorbe rápido, reaplicar.', 'Cuando deje de absorber, dejar secar sin enjuagar.', 'Esperar al menos 8 horas antes de seguir con el sellado, el pulido o el tránsito.'],
      nota: 'Es un producto alcalino que irrita ojos y piel: usar guantes, gafas y ropa adecuada, y trabajar con ventilación. Leer la ficha técnica y la hoja de seguridad antes de aplicar.'
    },
    faq: [
      ['¿Cuánto densificador necesito?', 'Alrededor de 0,067 litros por m² en hormigón pulido y 0,100 litros por m² en hormigón alisado o poroso. Para 300 m² pulidos son unos 20 litros por mano.'],
      ['¿El densificador le da brillo al piso?', 'No forma película ni cambia el color. Endurece el hormigón para que el pulido posterior logre y conserve el brillo. Si se busca una capa brillante, el producto indicado es un sellador.'],
      ['¿Cuánto hay que esperar en un piso nuevo?', 'Con Concret Sodium, un mínimo de 7 días de curado inicial, o hasta que el hormigón tenga resistencia suficiente.'],
      ['¿Reemplaza al impermeabilizante?', 'No. El densificador endurece; para repeler agua y aceite se aplica después un impermeabilizante como Concret Lock.']
    ],
    links: [['Impermeabilizantes', '/pulido/productos-quimicos/impermeabilizantes/'], ['Selladores', '/pulido/productos-quimicos/selladores/'], ['Calcular cuánto producto necesito', '/calculadora/'], ['Ficha técnica Concret Litium (PDF)', D + 'ficha-tcnica-concret-litium-1784567228412.pdf'], ['Ficha técnica Concret Sodium (PDF)', D + 'ficha-tcnica-concret-sodium-1784567193545.pdf']]
  },

  'pulido/productos-quimicos/selladores': {
    titulo: 'Qué sellador usar en un piso de hormigón',
    resumen: 'Un sellador forma una película que protege el piso y le da brillo; a diferencia del densificador, trabaja en la superficie y se repone con el uso. Concret Max es un acrílico de alto brillo para tránsito medio a intenso, y permite reaplicar sin decapar. Concret Finish es un acrílico de altos sólidos con cera sintética, para dar brillo y tacto suave a superficies porosas.',
    tabla: {
      titulo: 'Concret Max y Concret Finish',
      cab: ['Dato', 'Concret Max', 'Concret Finish'],
      filas: [
        ['Tipo', 'Acrílico base acuosa', 'Acrílico en emulsión acuosa con cera sintética'],
        ['Superficies', 'Hormigón, mármol, mosaico, terrazo, cemento alisado', 'Hormigón pulido, cemento alisado, microcemento, mosaico, calcáreo, mármol, terrazo'],
        ['Manos', '2 a 3 manos cruzadas', 'Capa fina; segunda mano a las 1 o 2 horas'],
        ['Rendimiento en hormigón pulido', '15 m² por litro aprox.', '15 m² por litro aprox.'],
        ['Rayos UV', 'Resistente', 'Resistencia alta'],
        ['Presentación', '5, 10 y 20 litros', '5, 10 y 20 litros']
      ],
      nota: 'Datos de las fichas técnicas de cada producto.'
    },
    faq: [
      ['¿Cada cuánto se renueva el sellador?', 'En superficies de mucho desgaste conviene revisarlo cada 6 meses y reaplicar si hace falta. Con tránsito moderado, el plazo se estira.'],
      ['¿Hay que sacar el sellador viejo antes de reaplicar?', 'Con Concret Max no: admite reaplicaciones sin decapar.'],
      ['¿Se puede usar en exteriores?', 'Concret Max resiste los rayos UV y se puede usar afuera, pero no se debe aplicar con lluvia, con humedad excesiva ni sobre superficies muy calientes.'],
      ['¿Cuándo se puede transitar?', 'Con Concret Finish, tránsito liviano entre las 4 y las 6 horas y curado total a las 24 horas.']
    ],
    links: [['Densificadores', '/pulido/productos-quimicos/densificadores/'], ['Lustradoras', '/pulido/equipos/lustradoras/'], ['Guía de limpieza y mantenimiento', B + 'mantenimiento-de-pisos-pulidos/'], ['Calcular cuánto producto necesito', '/calculadora/']]
  },

  'pulido/productos-quimicos/impermeabilizantes': {
    titulo: 'Impermeabilizar un piso de hormigón sin cambiarle el aspecto',
    resumen: 'Concret Lock es un impermeabilizante de base acuosa que penetra en el poro del hormigón y repele agua, aceites y grasas. No forma película, no cambia el color ni el brillo y deja respirar el piso. Se usa sobre hormigón densificado o pulido, terrazo, ladrillo no cerámico y piedra.',
    pasos: {
      titulo: 'Cómo se aplica Concret Lock',
      items: ['Limpiar y secar el piso. No debe tener selladores previos, ceras, grasa ni polvo.', 'Proteger zócalos, muros y vidrios, y ventilar el lugar.', 'Aplicar con rociador de baja presión, parejo y sin charcos, y repartir con mopa o paño de microfibra.', 'Si se absorbe de inmediato, dar una segunda aplicación húmedo sobre húmedo.', 'Retirar el exceso antes de que seque. No dejar agua estancada durante las primeras 24 horas.'],
      nota: 'Aplicar entre 5 y 30 °C, sin lluvia ni condensación prevista. Usar guantes, gafas y ropa adecuada, y leer la hoja de seguridad.'
    },
    faq: [
      ['¿Cuánto rinde?', 'Unos 15 m² por litro en hormigón pulido y 10 m² por litro en hormigón alisado o poroso.'],
      ['¿En cuánto tiempo seca?', 'Seca al tacto entre 1 y 2 horas y cura por completo a las 24 horas.'],
      ['¿Qué diferencia tiene con un sellador?', 'El sellador deja una capa sobre el piso, con brillo. El impermeabilizante trabaja dentro del poro y no se ve.'],
      ['¿Se pone amarillo con el sol?', 'No. Según su ficha técnica, resiste los rayos UV y no amarillea.']
    ],
    links: [['Densificadores: el paso previo', '/pulido/productos-quimicos/densificadores/'], ['Fórmula NC: protección completa', '/proteccion/'], ['Ficha técnica Concret Lock (PDF)', D + 'ficha-tcnica---new-concret---concret-lock-1778606837774.pdf']]
  },

  'pulido/productos-quimicos/desengrasantes': {
    titulo: 'Con qué se limpia un piso de hormigón pulido',
    resumen: 'Un piso de hormigón pulido se limpia con un desengrasante alcalino de baja espuma, no con ácidos, lavandina concentrada ni limpiadores cítricos, que opacan el brillo. Concret D tiene pH 10 a 11 concentrado y 8 a 9 diluido, sirve para lavado manual o con lavasecapisos y rinde entre 300 y 500 m² por litro de concentrado.',
    tabla: {
      titulo: 'Cómo diluir Concret D',
      cab: ['Tipo de limpieza', 'Dilución', 'Por litro de agua'],
      filas: [['Liviana, de mantenimiento', '1:20', '50 mL'], ['Media, de uso general', '1:10', '100 mL'], ['Pesada o puntual', '1:5', '200 mL']],
      nota: 'No mezclar con otros productos químicos. Usar guantes y gafas de protección.'
    },
    faq: [
      ['¿Cada cuánto hay que lavar el piso?', 'Mopa atrapapolvo o aspirado todos los días, y lavado húmedo 2 a 3 veces por semana. Los derrames se secan en el momento.'],
      ['¿Hace falta enjuagar?', 'No, salvo en casos de suciedad extrema.'],
      ['¿Un detergente neutro sirve?', 'No es lo ideal. Muchos limpiadores de pH 7 tienen componentes cítricos o solventes que atacan el hormigón. Conviene un producto alcalino, compatible con el piso.']
    ],
    links: [['Guía completa de limpieza y mantenimiento', B + 'mantenimiento-de-pisos-pulidos/'], ['Lavasecapisos', '/mantenimiento/equipos/lavasecapisos/'], ['Ficha técnica Concret D (PDF)', D + 'ficha-tcnica-concret-d-1784567245888.pdf']]
  },

  'pulido/equipos/aspiradoras': {
    titulo: 'Qué aspiradora industrial usar para polvo de hormigón',
    resumen: 'Para pulir o desbastar hormigón hace falta una aspiradora industrial con filtro para polvo fino, conectada a la pulidora. Se elige por la energía disponible y por el volumen de polvo: las Gala B301 y D301 son monofásicas de 220 V, para obras medianas; las JS400, G551, W552 y SW551 son trifásicas de 380 V, para trabajo continuo.',
    tabla: {
      titulo: 'Comparativa de aspiradoras Gala',
      cab: ['Modelo', 'Energía', 'Caudal de aire', 'Recolección', 'Limpieza del filtro', 'Ruido', 'Peso'],
      filas: [
        ['Gala B301', '220 V monofásica', '600 m³/h', 'Tanque de 100 L', 'Manual por contragolpe', '80 dBA', '80 kg'],
        ['Gala D301', '220 V monofásica', '420 m³/h', 'Bolsa continua', 'Manual por contragolpe', '76 dBA', '65 kg'],
        ['Gala JS400', '380 V trifásica', '318 m³/h', 'Tambor de 50 L', 'Manual por contragolpe', '74 dBA', '59 kg'],
        ['Gala G551', '380 V trifásica', '530 m³/h', 'Tanque de 100 L', 'Sacudidor manual', '—', '168 kg'],
        ['Gala W552', '380 V trifásica', '700 m³/h', 'Bolsa continua', 'Manual por contragolpe', '76 dBA', '131 kg'],
        ['Gala SW551', '380 V trifásica', '530 m³/h', 'Bolsa continua, con ciclón integrado', 'Manual por contragolpe', '76 dBA', '156 kg']
      ],
      nota: 'Datos de las fichas técnicas de cada equipo. “—”: la ficha no lo informa.'
    },
    faq: [
      ['¿Para qué sirve un ciclón preseparador?', 'Captura hasta el 90 % del polvo antes de que llegue a la aspiradora. El filtro se satura menos y dura más. La Gala SW551 ya lo trae integrado.'],
      ['¿Tanque o bolsa?', 'La bolsa continua permite descargar sin que el operario quede expuesto al polvo. El tanque tiene más capacidad antes de tener que vaciarlo.'],
      ['¿Por qué es importante aspirar el polvo de hormigón?', 'Porque es muy fino y no conviene respirarlo. Además, el polvo suelto raya el piso que se está puliendo. La aspiración se complementa con la protección personal que corresponda a la tarea.']
    ],
    links: [['Pulidoras', '/pulido/equipos/pulidoras/'], ['Accesorios para aspiradoras', '/pulido/equipos/accesorios-aspiradoras/'], ['Aspiradoras para mantenimiento', '/mantenimiento/equipos/aspiradoras/']]
  },

  'mantenimiento/equipos/lavasecapisos': {
    titulo: 'Qué lavasecapisos conviene según la superficie',
    resumen: 'Una lavasecapisos lava y seca el piso en una sola pasada. Se elige por los metros a limpiar: la MB460 rinde 1.850 m² por hora y se conecta a 220 V; la MX3 y la MX3T son a batería y rinden 2.850 y 3.200 m² por hora; la MB135, con operador a bordo, llega a entre 4.500 y 5.600 m² por hora.',
    tabla: {
      titulo: 'Comparativa de lavasecapisos',
      cab: ['Modelo', 'Alimentación', 'Rendimiento', 'Ancho de limpieza', 'Tanques (limpia / sucia)', 'Autonomía', 'Peso'],
      filas: [
        ['MB460', 'Cable, 220 V', '1.850 m²/h', '450 mm', '35 / 42 L', 'Sin límite de carga', '90 kg'],
        ['MX3', 'Batería, 24 V', '2.850 m²/h', '530 mm', '60 / 65 L', '3 a 4 horas', '160 kg'],
        ['MX3T, con tracción', 'Batería, 24 V', '3.200 m²/h', '530 mm', '60 / 65 L', '3 a 4 horas', '175 kg'],
        ['MB135, con operador a bordo', 'Batería, 24 V', '4.500 a 5.600 m²/h', '800 mm', '130 / 135 L', '3 a 4 horas', '340 kg']
      ],
      nota: 'Datos de las fichas técnicas de cada equipo.'
    },
    faq: [
      ['¿Qué producto se usa en la máquina?', 'Un desengrasante de baja espuma, como Concret D, diluido 1:20 para la limpieza de mantenimiento.'],
      ['¿Qué diferencia hay entre la MX3 y la MX3T?', 'La MX3T tiene tracción propia: avanza sola y el operario hace menos esfuerzo. La MX3 se empuja.'],
      ['¿Cada cuánto conviene lavar un piso pulido?', 'De 2 a 3 veces por semana, además del barrido o la mopa diaria.']
    ],
    links: [['Desengrasantes', '/pulido/productos-quimicos/desengrasantes/'], ['Lustradoras', '/mantenimiento/equipos/lustradoras/'], ['Guía de limpieza y mantenimiento', B + 'mantenimiento-de-pisos-pulidos/']]
  },

  'pulido/insumos/discos-resinoides': {
    titulo: 'Qué disco resinoide usar en cada etapa del pulido',
    resumen: 'Los discos resinoides se usan después de los metales, para pulir y dar brillo. El espesor define el uso: los de 15 y 12 mm duran más y van en el pulido de alto rendimiento; los de 8 mm, en el pulido intermedio y la terminación; los de 3 mm son flexibles y se usan en las etapas finales de abrillantado. Todos miden 100 mm de diámetro y se montan con velcro.',
    tabla: {
      titulo: 'Espesores y granos disponibles',
      cab: ['Espesor', 'Etapa', 'Granos'],
      filas: [
        ['15 mm', 'Pulido de alto rendimiento', '50, 100, 200 y 400'],
        ['12 mm', 'Pulido intermedio y final', '50, 100, 200, 400, 800 y 1500'],
        ['8 mm', 'Pulido intermedio y terminación', '50, 100, 150, 200, 300, 400, 500, 800, 1000, 1500, 2000 y 3000'],
        ['3 mm', 'Etapas finales y abrillantado', '50, 100, 200, 400, 800, 1500, 3000 y buff']
      ],
      nota: 'Datos de las fichas técnicas. Confirmar disponibilidad de cada grano antes de comprar.'
    },
    faq: [
      ['¿En qué orden se usan los granos?', 'De menor a mayor: el número más bajo corta más y el más alto da brillo. Se avanza grano por grano para borrar las marcas del anterior.'],
      ['¿Sirven para mármol o terrazo?', 'Sí. Los discos de 3, 12 y 15 mm están indicados para hormigón, mármol, granito y terrazo.'],
      ['¿Se usan en seco o con agua?', 'Los de 8 mm trabajan en seco y en húmedo. Para los demás, seguir la ficha técnica y la indicación de la máquina.']
    ],
    links: [['Metales para desbaste: la etapa previa', '/pulido/insumos/metales-desbaste/'], ['Pulidoras', '/pulido/equipos/pulidoras/'], ['Densificadores', '/pulido/productos-quimicos/densificadores/']]
  },

  'pulido/insumos/metales-desbaste': {
    titulo: 'Cómo elegir los metales para desbastar hormigón',
    resumen: 'Los metales con diamante hacen el desbaste inicial del piso, antes de los discos resinoides. Los granos gruesos, de 8 a 30, remueven material; los finos, de 60 a 400, nivelan y preparan el pulido. Si el piso tiene epoxi, poliuretano, pintura o adhesivo, primero se retira con metales PCD.',
    tabla: {
      titulo: 'Qué metal usar según el trabajo',
      cab: ['Línea', 'Uso', 'Granos o formato'],
      filas: [
        ['PCD y PCD/S', 'Remover epoxi, poliuretano, pintura industrial y adhesivos', 'Circular, trapezoidal, derecho e izquierdo'],
        ['Trapezoidal Alto Rendimiento', 'Desbaste intensivo en grandes superficies', '16, 30, 60, 120, 220 y 400'],
        ['Trapezoidal ECO', 'Desbaste con equilibrio entre velocidad y control', '8, 16, 30, 60, 120, 240 y 400']
      ],
      nota: 'Datos de las fichas técnicas. Las líneas trapezoidales están indicadas para hormigón de alta, media y baja dureza.'
    },
    faq: [
      ['¿Con qué grano se empieza?', 'Depende del estado del piso. Para remover material se arranca con granos gruesos, de 8 a 30; si el piso está sano y parejo, se puede empezar más fino.'],
      ['¿Cuánto rinden los metales PCD?', 'La ficha técnica indica más de 1.300 m². El rendimiento real depende del espesor y la dureza del recubrimiento.'],
      ['¿Qué viene después del desbaste?', 'La densificación y el pulido con discos resinoides, avanzando de grano grueso a fino.']
    ],
    links: [['Discos resinoides: la etapa siguiente', '/pulido/insumos/discos-resinoides/'], ['Pulidoras', '/pulido/equipos/pulidoras/'], ['Aspiradoras industriales', '/pulido/equipos/aspiradoras/']]
  },

  'construccion/materiales/endurecedor-superficial': {
    titulo: 'Qué endurecedor superficial usar en un piso nuevo',
    resumen: 'Un endurecedor superficial es un polvo que se esparce sobre el hormigón fresco y se incorpora con el llaneado, para que la superficie resista el desgaste. Concret Dur es no metálico, a base de cemento Portland y áridos minerales, y viene en tres versiones según la exigencia: 100 para uso medio, 200 para uso intenso y 300 para uso extremo.',
    tabla: {
      titulo: 'Concret Dur según el uso del piso',
      cab: ['Versión', 'Uso', 'Dónde se aplica'],
      filas: [
        ['Concret Dur 100', 'Medio', 'Depósitos, talleres, supermercados, escuelas, hospitales, oficinas y ambientes domésticos'],
        ['Concret Dur 200', 'Intenso', 'Centros logísticos, playas de carga y sectores con tránsito de maquinaria'],
        ['Concret Dur 300', 'Extremo', 'Industrias pesadas, plantas de acopio y sectores con abrasión permanente']
      ],
      nota: 'Se presenta en bolsas de 25 kg, color gris cemento. Otros colores, a pedido.'
    },
    faq: [
      ['¿Se puede aplicar sobre un piso ya hecho?', 'No: se incorpora al hormigón fresco durante el llaneado. En un piso existente, lo que corresponde es un densificador líquido.'],
      ['¿Hay que agregarle agua?', 'No. La ficha técnica indica no añadir agua sobre el producto ya esparcido.'],
      ['¿Cómo se cura después?', 'Al terminar el llaneado se protege del secado prematuro con un curador como Concret Scudo.'],
      ['¿Cuánto necesito?', 'La calculadora de materiales de NewConcret da la cantidad según los metros y el tipo de uso.']
    ],
    links: [['Calculadora de materiales', '/calculadora/'], ['Curadores', '/construccion/productos-quimicos/curadores/'], ['Aditivo para llaneado', '/construccion/productos-quimicos/aditivo-llaneado/'], ['Densificadores para pisos existentes', '/pulido/productos-quimicos/densificadores/']]
  },

  'calculadora': {
    titulo: 'Qué calcula esta herramienta',
    resumen: 'La calculadora de NewConcret estima cuántos materiales lleva un piso de hormigón a partir de los metros cuadrados. Tiene tres módulos: construcción de piso (nylon, fibras, endurecedor, aditivo de llaneado, curador y juntas), protección con Fórmula NC (Concret Sodium, Lock y Finish) y reparación (Concret Fix y Concret MicroStrong). Es gratuita y no pide registro.',
    faq: [
      ['¿Cuánto rinden los químicos?', 'En densificadores, impermeabilizante y selladores, unos 15 m² por litro sobre hormigón pulido y 10 m² por litro sobre hormigón alisado o poroso.'],
      ['¿El resultado es exacto?', 'Es orientativo. La cantidad real cambia según la absorción del piso, el método de aplicación y el clima de la obra.'],
      ['¿Me sirve para pedir presupuesto?', 'Sí. Con el resultado podés escribir por WhatsApp y el equipo ajusta las cantidades a tu obra.']
    ],
    links: [['Endurecedor superficial', '/construccion/materiales/endurecedor-superficial/'], ['Densificadores', '/pulido/productos-quimicos/densificadores/'], ['Fórmula NC', '/proteccion/'], ['Reparación de pisos', '/reparacion/']]
  }
};
