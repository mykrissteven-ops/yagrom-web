/* =====================================================================
   YAGROM HOLDINGS · TEXTOS DEL SITIO
   Misión, visión, valores y descripción de cada pilar.
   Cuando el sitio pase a Astro + Sanity, cada bloque de aquí se vuelve
   un documento editable desde el panel.
   ===================================================================== */

window.YAGROM_CONTENIDO = {
  holding: {
    quienes: "Yagrom Holdings es una corporación peruana de base tecnológica, fundada por ingenieros de industrias alimentarias, dedicada al desarrollo práctico de soluciones: fabricación digital, instrumentación, formación especializada, acompañamiento técnico y académico, software de gestión y marketing digital.",
    diferencial: "No somos un taller de impresión 3D más. Somos un equipo de ingenieros de alimentos que diseña, fabrica, enseña, documenta, digitaliza y comunica soluciones para su propio sector y para quienes se forman en él.",
    origen: "Fundada en Juliaca por egresados de Ingeniería de Industrias Alimentarias de la Universidad Nacional de Juliaca (UNAJ).",
    mision: "Desarrollar y acercar soluciones tecnológicas, formativas y de acompañamiento académico, creadas desde la ingeniería aplicada, para que estudiantes, profesionales y empresas puedan crear, aprender y resolver con herramientas accesibles, confiables y bien ejecutadas.",
    vision: "Ser al 2032 la corporación referente de la región sur del Perú en integrar fabricación digital, instrumentación, formación, soluciones digitales e investigación aplicada, consolidando desde Juliaca un modelo que convierte el conocimiento técnico en soluciones reales al alcance de quienes recién empiezan.",
    valores: [
      ["Cumplimiento", "Lo que prometemos, lo entregamos en el plazo y con la calidad acordada."],
      ["Rigor técnico", "Cada pieza, equipo, curso o informe se sustenta en criterio de ingeniería."],
      ["Cercanía", "Trabajamos al lado del cliente, en su idioma y a su ritmo."],
      ["Conocimiento compartido", "Lo que aprendimos lo enseñamos, para que más personas avancen."],
      ["Integridad académica", "Acompañamos y asesoramos; nunca sustituimos el trabajo del estudiante."]
    ],
    ruta: [
      ["academy", "Aprende", "Llevas un curso aplicado con ingenieros en ejercicio."],
      ["lab", "Fabrica", "Diseñamos e imprimimos en 3D el prototipo de tu proyecto."],
      ["store", "Equipa", "Consigues los sensores y el kit de instrumentación que necesitas."],
      ["soluciones", "Sustenta", "Te acompañamos en el informe, el análisis de datos y la tesis."]
    ],
    // Segunda ruta: para negocios de alimentos (restaurantes, pollerías, almacenes)
    rutaNegocio: [
      ["soluciones", "Formaliza", "Preparamos tu manual BPM, tu plan HACCP y la documentación sanitaria."],
      ["digilab", "Digitaliza", "Ordenamos tu almacén, tus pedidos y tu caja con un sistema hecho para ti."],
      ["academy", "Capacita", "Tu personal aprende higiene, calidad y el uso del sistema."],
      ["pixelab", "Difunde", "Llevamos tu marca a más clientes con campañas en redes sociales."]
    ]
  },

  pilares: {
    lab: {
      nombre: "Yagrom Lab",
      area: "Prototipado y fabricación digital",
      frase: "Tu idea, en tus manos",
      seoTitulo: "Impresión 3D en Juliaca y Puno · Yagrom Lab / DAYAMIX 3D",
      seoDesc: "Diseño CAD, impresión 3D y prototipos en Juliaca, Puno. Piezas a medida, repuestos, carcasas, juguetes, recordatorios y regalos personalizados con DAYAMIX 3D.",
      titular: "Impresión 3D y prototipos en Juliaca",
      descripcion: "Es el brazo de fabricación de la corporación y opera de cara al público bajo la marca DAYAMIX 3D (“Tu idea, en todos los colores.”). Diseño CAD, impresión 3D y fabricación de prototipos de complejidad inicial a media: piezas a medida, repuestos, carcasas y soportes para equipos e instrumentos, prototipos funcionales, juguetes, recordatorios y regalos personalizados.",
      servicios: [
        ["Diseño CAD", "Modelamos tu idea en 3D a partir de un boceto, una foto o una pieza existente."],
        ["Impresión 3D", "PLA, PETG y otros filamentos, en uno o varios colores."],
        ["Prototipos funcionales", "De complejidad inicial a media, para probar antes de producir."],
        ["Piezas a medida y repuestos", "Reemplazos de piezas que ya no se consiguen."],
        ["Carcasas y soportes", "Para equipos, sensores e instrumentos de laboratorio."],
        ["Juguetes, recordatorios y regalos", "Productos personalizados con la marca DAYAMIX 3D."]
      ],
      mision: "Transformar ideas en objetos reales mediante diseño CAD y fabricación digital, entregando prototipos y piezas a medida con precisión, buen acabado y plazos cumplidos, al alcance de cualquier persona o emprendimiento.",
      vision: "Ser al 2028 el taller de fabricación digital de referencia en Juliaca y la región Puno, y proyectarse al sur del país, reconocido porque ninguna idea es demasiado pequeña ni demasiado compleja para producirse aquí.",
      horizonte: "2028",
      alcance: "Juliaca y región Puno",
      cta: "Cotizar mi pieza"
    },

    store: {
      nombre: "Yagrom Store",
      area: "Equipamiento e instrumentación",
      frase: "Equipos para empezar bien",
      seoTitulo: "Sensores e instrumentación para la industria alimentaria en Puno · Yagrom Store",
      seoDesc: "Sensores de color, visión artificial, cajas de captura y kits con Arduino y ESP32 para la industria alimentaria, tesis y laboratorios en Juliaca y el sur del Perú.",
      titular: "Sensores e instrumentación para la industria alimentaria",
      descripcion: "Equipos, componentes y sensores de nivel básico e intermedio, con especialización en instrumentación para la industria alimentaria.",
      servicios: [
        ["Cajas de captura de imagen", "Cajas o cámaras de simulación y captura controlada de imagen, con iluminación normalizada."],
        ["Sensores de color", "Para determinar el grado de maduración de frutas y verduras, con lectura en los espacios RGB, CIELAB y HSV."],
        ["Visión artificial", "Sistemas para evaluar propiedades físicas de los alimentos: color, tamaño, forma y defectos superficiales."],
        ["Módulos Arduino y ESP32", "Temperatura, humedad, pH, conductividad y registro de datos."],
        ["Kits listos para usar", "Pensados para proyectos de tesis y prácticas de laboratorio."]
      ],
      mision: "Proveer equipos, sensores e instrumentos confiables y accesibles, con especialización en instrumentación para la industria alimentaria, acompañando al cliente desde la elección hasta la puesta en marcha.",
      vision: "Ser al 2030 el proveedor de confianza en instrumentación aplicada a alimentos de la región sur del Perú, reconocido por ofrecer equipos que un estudiante puede comprar y un profesional puede usar.",
      horizonte: "2030",
      alcance: "Región sur del Perú",
      cta: "Consultar un equipo"
    },

    academy: {
      nombre: "Yagrom Academy",
      area: "Formación especializada",
      frase: "Aprende haciendo",
      seoTitulo: "Cursos de industrias alimentarias en Juliaca · Yagrom Academy",
      seoDesc: "Cursos y talleres aplicados de lácteos, bebidas gasificadas, análisis de alimentos, control de calidad, diseño 3D y Arduino, dictados por ingenieros de industrias alimentarias en Juliaca, Puno.",
      titular: "Cursos aplicados de industrias alimentarias",
      descripcion: "Cursos y talleres dictados por ingenieros de industrias alimentarias formados en la Universidad Nacional de Juliaca, con contenido nacido de su propia experiencia académica y profesional. Transmiten a estudiantes de semestres inferiores y a profesionales en ejercicio un conocimiento ya probado en la práctica.",
      servicios: [
        ["Procesamiento de lácteos", "Quesos, yogur y derivados."],
        ["Bebidas gasificadas", "Elaboración de bebidas gasificadas y refrescos."],
        ["Análisis de alimentos", "Análisis fisicoquímico y sensorial de alimentos."],
        ["Control de calidad", "Control de calidad y normativa sanitaria aplicada."],
        ["Diseño 3D e instrumentación", "Diseño 3D e instrumentación con Arduino aplicada a alimentos."],
        ["Software para informes", "Manejo de software y herramientas para informes y análisis de datos."]
      ],
      nota: "Modalidad aplicada, con ejercicios reales y acompañamiento. Asesoría profesional remunerada, que reconoce el valor del conocimiento especializado que se entrega.",
      mision: "Formar estudiantes y profesionales mediante cursos y talleres aplicados, dictados por ingenieros en ejercicio, convirtiendo la experiencia real de planta y laboratorio en aprendizaje útil desde el primer día.",
      vision: "Ser al 2030 la escuela práctica de referencia en ingeniería de industrias alimentarias del sur del Perú, donde se aprende haciendo lo que después se hará en el trabajo.",
      horizonte: "2030",
      alcance: "Sur del Perú",
      cta: "Pedir información del curso"
    },

    soluciones: {
      nombre: "Yagrom Soluciones",
      area: "Acompañamiento técnico y académico",
      frase: "Lo resolvemos contigo",
      seoTitulo: "Asesoría de tesis y manuales BPM y HACCP en Puno · Yagrom Soluciones",
      seoDesc: "Asesoría de tesis e investigación formativa, análisis estadístico, informes, manuales BPM, planes HACCP y PHS para estudiantes y empresas en Juliaca y Puno.",
      titular: "Asesoría de tesis y documentación técnica en Puno",
      descripcion: "Asesoría profesional a estudiantes, profesionales y empresas en el desarrollo de documentación técnica y trabajos de investigación.",
      servicios: [
        ["Investigación formativa", "Proyectos de investigación formativa y artículos académicos."],
        ["Proyectos de tesis", "Desde la formulación del tema hasta la redacción, el formato y la defensa."],
        ["Análisis estadístico", "Procesamiento y análisis estadístico de datos, con presentación de resultados."],
        ["Informes", "Informes de laboratorio y de prácticas preprofesionales."],
        ["BPM, HACCP y PHS", "Manuales BPM, planes HACCP y manuales de higiene y saneamiento (PHS)."],
        ["Fichas y registro sanitario", "Fichas técnicas, procedimientos operativos y documentación para registro sanitario."],
        ["Trámites", "Orientación en trámites y requisitos ante entidades."],
        ["Material gráfico técnico", "Infografías, presentaciones y material gráfico de carácter técnico."],
        ["Desarrollos a medida", "Hojas de cálculo, formatos y pequeñas herramientas digitales."]
      ],
      nota: "Nuestro servicio es de acompañamiento y asesoría profesional, nunca de sustitución del trabajo del estudiante.",
      mision: "Acompañar a estudiantes, profesionales y empresas en el desarrollo de su documentación técnica, investigación y trámites, aportando criterio profesional y rigor metodológico para que cada trabajo se sustente con solidez.",
      vision: "Ser al 2030 el aliado de confianza en investigación y documentación técnica para estudiantes y empresas del sector alimentario de la región sur, reconocido por la calidad de su asesoría y por formar mientras acompaña.",
      horizonte: "2030",
      alcance: "Región sur del Perú",
      cta: "Solicitar asesoría"
    },

    digilab: {
      nombre: "Yagrom Digi Lab",
      area: "Software de gestión para negocios de alimentos",
      frase: "Tu negocio, bajo control",
      seoTitulo: "Software para restaurantes, pollerías y almacenes en Juliaca y Puno · Yagrom Digi Lab",
      seoDesc: "Software y páginas web de gestión para restaurantes, pollerías y almacenes en Juliaca, Puno: pedidos, control de almacén, trazabilidad de insumos, caja y atención al cliente.",
      titular: "Software y páginas web para negocios de alimentos",
      descripcion: "Desarrollamos software y páginas web de gestión para restaurantes, pollerías, almacenes y demás negocios del sector alimentario. Son sistemas pensados por ingenieros de alimentos para llevar la trazabilidad de los insumos, el control del almacén, el seguimiento de los pedidos y la atención al cliente, sin complicar el día a día del negocio.",
      servicios: [
        ["Páginas web para negocios", "Tu carta, tus servicios y tu ubicación en internet, listas para el celular y con pedidos por WhatsApp."],
        ["Pedidos y atención al cliente", "Registro de pedidos en salón, para llevar y delivery, con el seguimiento de cada orden."],
        ["Control de almacén e inventario", "Entradas, salidas, stock mínimo y alertas de insumos por vencer."],
        ["Trazabilidad de insumos", "Del proveedor al plato: lotes, fechas y responsables, listos para una inspección sanitaria."],
        ["Ventas y caja", "Cierre de caja, reportes de ventas y los productos más pedidos."],
        ["Paneles de administración", "Los números del negocio en una sola pantalla, para decidir con datos."]
      ],
      nota: "Diseñamos cada sistema junto a quienes lo van a usar: quien cocina, quien atiende el almacén y quien cobra.",
      mision: "Desarrollar software y páginas web de gestión a la medida de los negocios de alimentos, para que restaurantes, pollerías y almacenes controlen sus insumos, sus pedidos y su atención al cliente con herramientas simples, confiables y al alcance de un emprendimiento.",
      vision: "Ser al 2030 el aliado digital de referencia para los negocios de alimentos de la región sur del Perú, reconocido por convertir el conocimiento del sector en sistemas que se usan todos los días, desde la cocina hasta la caja.",
      horizonte: "2030",
      alcance: "Región sur del Perú",
      cta: "Quiero digitalizar mi negocio"
    },

    pixelab: {
      nombre: "Yagrom Pixelab",
      area: "Marketing digital y publicidad",
      frase: "Que tu marca llegue más lejos",
      seoTitulo: "Marketing digital y publicidad en redes sociales en Juliaca y Puno · Yagrom Pixelab",
      seoDesc: "Marketing digital en Juliaca, Puno: gestión de redes sociales, anuncios en Facebook, Instagram y TikTok, campañas por tipo de negocio, diseño publicitario y video para empresas e instituciones.",
      titular: "Marketing digital y publicidad en redes sociales",
      descripcion: "Creamos anuncios, contenido y campañas de publicidad en redes sociales para empresas, emprendimientos e instituciones. Diseñamos cada campaña según el tipo de negocio y su público, para llegar al consumidor de la manera correcta y ampliar el alcance de cada marca.",
      servicios: [
        ["Gestión de redes sociales", "Facebook, Instagram y TikTok con publicaciones planificadas y una línea gráfica propia."],
        ["Anuncios pagados", "Publicidad segmentada en Facebook, Instagram y TikTok, por zona, edad e intereses."],
        ["Campañas por tipo de negocio", "Una estrategia distinta para un restaurante, una tienda, un colegio o una institución."],
        ["Diseño gráfico publicitario", "Piezas para redes, afiches, cartas y material para tu local."],
        ["Fotografía y video de producto", "Reels, videos cortos y fotos que muestran tu producto tal como es."],
        ["Reportes de resultados", "Alcance, interacción y mensajes recibidos, explicados en palabras simples."]
      ],
      nota: "Cada campaña parte de conocer tu negocio y a tu cliente. Medimos los resultados y te los explicamos, para que sepas qué funciona.",
      mision: "Conectar a empresas, emprendimientos e instituciones con su público mediante marketing digital estratégico, creando contenido, anuncios y campañas pensados para cada tipo de negocio, que generen alcance real y resultados medibles.",
      vision: "Ser al 2030 la agencia de marketing digital de referencia de la región sur del Perú, reconocida por campañas que entienden al consumidor local y hacen crecer a los negocios de la región.",
      horizonte: "2030",
      alcance: "Región sur del Perú",
      cta: "Planificar mi campaña"
    }
  },

  // Portafolio: espacios reservados. Reemplazar con trabajos reales y sus fotos.
  proyectos: [
    ["lab", "Prototipo funcional impreso en 3D"],
    ["lab", "Recordatorios personalizados DAYAMIX 3D"],
    ["lab", "Carcasa para instrumento de laboratorio"],
    ["store", "Caja de captura con iluminación normalizada"],
    ["store", "Sensor de color para maduración de frutas"],
    ["academy", "Taller de procesamiento de lácteos"],
    ["academy", "Taller de Arduino aplicado a alimentos"],
    ["soluciones", "Manual BPM para planta artesanal"],
    ["soluciones", "Asesoría en proyecto de investigación formativa"],
    ["digilab", "Sistema de pedidos y almacén para pollería"],
    ["digilab", "Página web con carta digital para restaurante"],
    ["pixelab", "Campaña en redes para restaurante local"],
    ["pixelab", "Contenido para redes de una institución"]
  ]
};
