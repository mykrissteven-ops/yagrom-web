/* =====================================================================
   YAGROM HOLDINGS · DATOS DE CONTACTO, PAGOS Y REDES
   ---------------------------------------------------------------------
   ESTE ES EL ÚNICO ARCHIVO QUE NECESITAS EDITAR para cambiar números,
   cuentas de pago, correos o redes sociales. Todo el sitio lee de aquí.

   Reglas simples:
   - Escribe los números SIN espacios ni +51 (el sitio lo agrega solo).
   - Si un dato todavía no existe, déjalo vacío: ""  → el sitio lo oculta
     o muestra "Por confirmar" donde corresponda.
   - Para agregar las redes de un pilar, pega el enlace completo entre
     las comillas (ejemplo: "https://www.instagram.com/yagrom_store/").
   ===================================================================== */

window.YAGROM_CONFIG = {
  empresa: {
    nombre: "Yagrom Holdings",
    lema: "Tecnología que se aprende, se crea y se resuelve",
    ruc: "",            // POR CONFIRMAR: RUC de la empresa
    razonSocial: "",    // POR CONFIRMAR: razón social exacta (S.A.C., E.I.R.L., etc.)
    correo: "",         // POR CONFIRMAR: ej. contacto@yagrom.pe
    direccion: "",      // POR CONFIRMAR: dirección pública en Juliaca
    ciudad: "Juliaca",
    provincia: "San Román",
    region: "Puno",
    pais: "Perú",
    horario: "",        // POR CONFIRMAR: ej. "Lunes a sábado, 9:00 a 19:00"
    sitio: ""           // POR CONFIRMAR: dominio cuando lo compren (ej. https://yagrom.pe)
  },

  // Equipo (página Nosotros). La sección solo aparece cuando hay al menos una persona.
  // Ejemplo: { nombre: "Ing. Nombre Apellido", cargo: "Gerente general", pilar: "holdings", foto: "assets/equipo/nombre.jpg" }
  equipo: [],

  // Mensajes que llegan ya escritos a WhatsApp según el botón que pulse el cliente.
  // Puedes cambiarlos aquí. {marca}, {servicio}, {nombre} y {mensaje} se reemplazan solos.
  mensajes: {
    general:    "Hola, Yagrom Holdings. Les escribo desde su página web y me gustaría recibir información sobre sus servicios. ¿Me podrían orientar, por favor?",
    idea:       "Hola, Yagrom Holdings. Visité su página web y tengo una idea (o un proyecto) que me gustaría conversar con ustedes. ¿Me ayudan a ver con qué área puedo trabajarla?",
    nosotros:   "Hola, Yagrom Holdings. Conocí su trabajo en la página web y me interesa conversar con ustedes sobre un proyecto o una posible colaboración.",
    proyectos:  "Hola, Yagrom Holdings. Vi la sección de proyectos de su web y tengo uno en mente. ¿Podemos conversar sobre cómo hacerlo realidad?",
    lab:        "Hola, DAYAMIX 3D (Yagrom Lab). Vi su página web y quisiera cotizar una impresión 3D. Les cuento mi idea para que me indiquen el precio y el tiempo de entrega.",
    store:      "Hola, Yagrom Store. Vi su página web y me interesa un equipo o sensor para mi proyecto. ¿Me podrían brindar información sobre disponibilidad y precios?",
    academy:    "Hola, Yagrom Academy. Vi su página web y me interesan sus cursos. ¿Me podrían compartir las próximas fechas, la modalidad y el costo?",
    soluciones: "Hola, Yagrom Soluciones. Vi su página web y necesito asesoría para un trabajo. ¿Podemos coordinar para contarles en qué consiste?",
    digilab:    "Hola, Yagrom Digi Lab. Vi su página web y me interesa un sistema o una página web para mi negocio. ¿Me podrían orientar sobre cómo trabajan y los costos?",
    pixelab:    "Hola, Yagrom Pixelab. Vi su página web y quisiera publicitar mi negocio en redes sociales. ¿Me podrían contar cómo trabajan sus campañas y los costos?",
    servicio:   "Hola, {marca}. Vi en su página web el servicio de «{servicio}» y me gustaría recibir más información y una cotización. ¿Me ayudan, por favor?",
    formulario: "Hola, {marca}. {nombre}Les escribo desde su página web. {mensaje}"
  },

  // Línea principal de la empresa (WhatsApp y llamadas)
  whatsapp: "906269840",
  codigoPais: "51",

  // Formas de pago: se muestran igual en todos los pilares
  pagos: {
    yape: { numero: "972976438", titular: "" },  // titular: POR CONFIRMAR
    plin: { numero: "991881222", titular: "" },  // titular: POR CONFIRMAR
    cuentas: []  // ej. { banco: "BCP", tipo: "Ahorros", numero: "...", cci: "..." }
  },

  // Redes sociales por marca. Las vacías no se muestran.
  redes: {
    holdings:   { instagram: "", facebook: "", tiktok: "", linkedin: "" },
    lab:        { instagram: "", facebook: "", tiktok: "" },
    dayamix:    {
      instagram: "https://www.instagram.com/dayamix_3d/",
      facebook:  "https://www.facebook.com/profile.php?id=61597570017242",
      tiktok:    "https://www.tiktok.com/@dayamix_3d"
    },
    store:      { instagram: "", facebook: "", tiktok: "" },
    academy:    { instagram: "", facebook: "", tiktok: "" },
    soluciones: { instagram: "", facebook: "", tiktok: "" },
    digilab:    { instagram: "", facebook: "", tiktok: "" },
    pixelab:    { instagram: "", facebook: "", tiktok: "" }
  }
};
