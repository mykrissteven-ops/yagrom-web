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

  // Línea principal de la empresa (WhatsApp y llamadas)
  whatsapp: "906269840",
  codigoPais: "51",

  // Formas de pago: se muestran igual en los cuatro pilares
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
    soluciones: { instagram: "", facebook: "", tiktok: "" }
  }
};
