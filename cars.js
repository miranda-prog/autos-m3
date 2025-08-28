const carDatabase = [
  {
    id: "jeep-wrangler",
    nombre: "Jeep Wrangler",
    ano: "2014",
    precio: "Q.160,000",
    descripcion: "Vehículo importado, único dueño, 4x4, sistema de sonido premium, llantas todoterreno, aire acondicionado, vidrios eléctricos y mucho más.<br>¡En excelente estado, listo para traspaso!",
    imagenes: [
      { src: "assets/Jeep Wrangler/jeep7.jpeg", thumb: "assets/Jeep Wrangler/jeep7.jpeg", alt: "Jeep Wrangler 1" },
      { src: "assets/Jeep Wrangler/jeep1.jpeg", thumb: "assets/Jeep Wrangler/jeep1.jpeg", alt: "Jeep Wrangler 2" },
      { src: "assets/Jeep Wrangler/jeep3.jpeg", thumb: "assets/Jeep Wrangler/jeep3.jpeg", alt: "Jeep Wrangler 3" },
      { src: "assets/Jeep Wrangler/jeep lateral 2.jpg", thumb: "assets/Jeep Wrangler/jeep lateral 2.jpg", alt: "Jeep Wrangler 4" },
      { src: "assets/Jeep Wrangler/Jeep Frontal.jpg", thumb: "assets/Jeep Wrangler/Jeep Frontal.jpg", alt: "Jeep Wrangler 5" },
      { src: "assets/Jeep Wrangler/jeep interio.jpg", thumb: "assets/Jeep Wrangler/jeep interio.jpg", alt: "Jeep Wrangler 6" },
      { src: "assets/Jeep Wrangler/jeep2.jpeg", thumb: "assets/Jeep Wrangler/jeep2.jpeg", alt: "Jeep Wrangler 7" },
      { src: "assets/Jeep Wrangler/jeep5.jpg", thumb: "assets/Jeep Wrangler/jeep5.jpg", alt: "Jeep Wrangler 8" },
      { src: "assets/Jeep Wrangler/jeep4.jpeg", thumb: "assets/Jeep Wrangler/jeep4.jpeg", alt: "Jeep Wrangler 9" },
      { src: "assets/Jeep Wrangler/jeep6.jpeg", thumb: "assets/Jeep Wrangler/jeep6.jpeg", alt: "Jeep Wrangler 10" }
    ],
    fichaTecnica: [
      { icono: "fa-tags", texto: "Q.160,000" },
      { icono: "fa-calendar-days", texto: "2014" },
      { icono: "fa-palette", texto: "Gris" },
      { icono: "fa-gauge-high", texto: "140,000 mi" },
      { icono: "fa-car-on", texto: "Transmisión 4x4" },
      { icono: "fa-gas-pump", texto: "Gasolina" },
      { icono: "fa-gauge", texto: "Motor PENTASTAR de 3.6 litros V6" },
      { icono: "fa-gear", texto: "Automática" },
      { icono: "fa-gears", texto: "6 Cilindros" },
      { icono: "fa-door-open", texto: "4 puertas" },
      { icono: "fa-window-restore", texto: "Vidrios Eléctricos" },
      { icono: "fa-users", texto: "Capacidad para 5 pasajeros" },
      { icono: "fa-volume-high", texto: "Sonido premium con Pantalla Android" },
      { icono: "fa-snowflake", texto: "Aire Acondicionado" },
      { icono: "fa-tools", texto: "Suspensión Fox" },
      { icono: "fa-lightbulb", texto: "Neblineras con Interruptores individuales" },
      { icono: "fa-bolt", texto: "Techo y puertas Desmontables" }
    ]
  },
  {
    id: "hyundai-tucson",
    nombre: "Hyundai TUCSON",
    ano: "2019",
    precio: "Q.99,900",
    descripcion: "<p>Vehículo importado US, listo para traspaso. Equipado con un potente motor 2.0L y transmisión automática. Disfruta de la seguridad de su sistema de frenado de emergencia y asistencia de carril, así como de la comodidad de su pantalla con Apple CarPlay y Android Auto. ¡Una excelente oportunidad para tu próximo viaje!</p>",
    imagenes: [
      { src: "assets/tucson/tucson originales/01.jpeg", thumb: "assets/tucson/tucson originales/01.jpeg", alt: "Hyundai Tucson 1" },
      { src: "assets/tucson/02.jpeg", thumb: "assets/tucson/02.jpeg", alt: "Hyundai Tucson 2" },
      { src: "assets/tucson/03.jpeg", thumb: "assets/tucson/03.jpeg", alt: "Hyundai Tucson 3" },
      { src: "assets/tucson/04.jpeg", thumb: "assets/tucson/04.jpeg", alt: "Hyundai Tucson 4" },
      { src: "assets/tucson/05.jpeg", thumb: "assets/tucson/05.jpeg", alt: "Hyundai Tucson 5" },
      { src: "assets/tucson/06.jpeg", thumb: "assets/tucson/06.jpeg", alt: "Hyundai Tucson 6" },
      { src: "assets/tucson/07.jpeg", thumb: "assets/tucson/07.jpeg", alt: "Hyundai Tucson 7" },
      { src: "assets/tucson/08.jpeg", thumb: "assets/tucson/08.jpeg", alt: "Hyundai Tucson 8" },
      { src: "assets/tucson/09.jpeg", thumb: "assets/tucson/09.jpeg", alt: "Hyundai Tucson 9" }
    ],
    fichaTecnica: [
      { icono: "fa-tags", texto: "Q. 99,900" },
      { icono: "fa-calendar-days", texto: "2019" },
      { icono: "fa-gauge-high", texto: "45,000 mi" },
      { icono: "fa-palette", texto: "Blanco" },
      { icono: "fa-gears", texto: "Automática" },
      { icono: "fa-gas-pump", texto: "Gasolina" },
      { icono: "fa-gauge", texto: "Motor 2.0L 4 Cilindros (161 hp)" },
      { icono: "fa-car-on", texto: "Tracción Delantera (FWD)" },
      { icono: "fa-check-circle", texto: "Sistema de frenado de emergencia" },
      { icono: "fa-car-side", texto: "Asistencia mantenimiento de carril" },
      { icono: "fa-crosshairs", texto: "Sensor punto ciego en retrovisores" },
      { icono: "fa-car-on", texto: "Bolsas de aire frontales" },
      { icono: "fa-camera-retro", texto: "Cámara de retroceso" },
      { icono: "fa-brands fa-apple", texto: "Apple CarPlay" },
      { icono: "fa-brands fa-android", texto: "Android Auto" },
      { icono: "fa-snowflake", texto: "Aire Acondicionado" },
      { icono: "fa-road", texto: "Modos de conducción" },
      { icono: "fa-lightbulb", texto: "Neblineras con luz LED" }
    ]
  }
];