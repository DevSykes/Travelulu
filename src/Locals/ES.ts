import type { Translations } from "../interfaces/interface";

export const localsES: Translations = {
  tripPlans: {
    logo: "Travelulu",
    navMenuAlt: "Abrir menú de navegación",
    title: "Planifica tu próximo gran viaje al extranjero.",
    beginPlans: "EMPEZAR PLANES",
    reviewPlans: "VER PLANES",
    illustrationAlt:
      "Pareja caminando con una maleta en el aeropuerto frente a un avión",
    stats: {
      locations: {
        number: "23,973",
        description: "Viaja a más de 23 mil destinos de todo el mundo.",
        iconAlt: "Icono de avión",
      },
      reviews: {
        number: "82,000",
        description: "Lee decenas de miles de opiniones de destinos.",
        iconAlt: "Icono de globo terráqueo",
      },
      travellers: {
        number: "4,000,000",
        description: "Visitado por millones de viajeros todos los días.",
        iconAlt: "Icono de bicicleta",
      },
    },
  },

  travelTools: {
    eyebrow: "LISTA DE HERRAMIENTAS",
    title: "Usa nuestra variedad de herramientas de viaje",
    description:
      "Todo lo que necesitas para organizar tu itinerario, gestionar gastos compartidos y reservar experiencias locales desde un solo panel.",
    learnMore: "SABER MÁS",
    items: [
      {
        id: "dates",
        title: "Planifica tus fechas",
        description:
          "Sincroniza vuelos, alojamientos y actividades en una línea temporal.",
        image: "/Time.avif",
        imageAlt:
          "Ilustración de dos relojes representando la planificación de fechas",
      },
      {
        id: "flights",
        title: "Paga tus vuelos",
        description:
          "Compara tarifas en tiempo real y divide gastos fácilmente en grupo.",
        image: "/Plane_and_Money.avif",
        imageAlt: "Ilustración de un avión volando sobre billetes",
      },
      {
        id: "finances",
        title: "Planifica tus finanzas",
        description:
          "Fija un presupuesto diario y registra gastos en distintas divisas.",
        image: "/Money.avif",
        imageAlt: "Ilustración de billetes y monedas",
      },
    ],
  },

  photoGallery: {
    eyebrow: "GALERÍA DE FOTOS",
    title: "Descubre los maravillosos lugares que puedes visitar",
    description:
      "Explora destinos seleccionados, calas escondidas y ciudades vibrantes recomendadas por nuestra comunidad global de viajeros.",
    items: [
      {
        image: "/Rectangle_12.avif",
        imageAlt: "Hamaca colgando entre palmeras en una playa de arena blanca",
      },
      {
        image: "/Rectangle_13.avif",
        imageAlt:
          "Fachada de ladrillo en tonos rosa pastel y azul con puertas arqueadas",
      },
      {
        image: "/Rectangle_14.avif",
        imageAlt: "Aguas cristalinas turquesas y ladera verde",
      },
    ],
  },

  planningAhead: {
    eyebrow: "PLANIFICANDO CON ANTELACIÓN",
    title: "Revisemos tu lista de verificación completa",
    illustrationAlt:
      "Viajera sentada sobre una maleta revisando su móvil con un avión de fondo",
    items: [
      "Revisa la vigencia del pasaporte y visados.",
      "Descarga mapas sin conexión y billetes.",
      "Reserva traslados y tu primera noche.",
      "Compara coberturas de seguro de viaje.",
      "Avisa a tu banco y activa tarjetas sin comisión.",
      "Prepara adaptadores y equipaje ligero.",
    ],
  },

  testimonials: {
    eyebrow: "TESTIMONIOS",
    title: "Veamos qué dicen los fans de Travelulu",
    prevAlt: "Testimonio anterior",
    nextAlt: "Siguiente testimonio",
    items: [
      {
        name: "Rinoa Heartilly",
        visited: "Visitó: Francia",
        quote:
          "“Travelulu hizo que organizar nuestra ruta en grupo fuera facilísimo. Tener vuelos, estancias y presupuestos juntos nos ahorró horas.”",
        avatar: "/avatar-1.avif",
        avatarAlt: "Ilustración de avatar de Rinoa Heartilly",
      },
      {
        name: "Liam Payne",
        visited: "Visitó: Ámsterdam",
        quote:
          "“La lista de verificación evitó que olvidara documentos clave. Sin duda el planificador de viajes más limpio que he probado.”",
        avatar: "/avatar-2.avif",
        avatarAlt: "Ilustración de avatar de Liam Payne",
      },
      {
        name: "Harry Styles",
        visited: "Visitó: Londres",
        quote:
          "“Dividir gastos con amigos solía ser un caos. Con Travelulu cada uno sabía su parte incluso antes de aterrizar.”",
        avatar: "/avatar-3.avif",
        avatarAlt: "Ilustración de avatar de Harry Styles",
      },
      {
        name: "Cloud Strife",
        visited: "Visitó: Japón",
        quote:
          "“Desde organizar pases de tren hasta controlar presupuestos en otra moneda, esta plataforma convirtió una ruta compleja en puro disfrute.”",
        avatar: "/avatar-1.avif",
        avatarAlt: "Ilustración de avatar de Cloud Strife",
      },
      {
        name: "Antonio Lobato",
        visited: "Visitó: Bali",
        quote:
          "“Rápido, preciso y súper intuitivo. Fijar rincones locales desde la galería directamente en mi itinerario fue mano de santo.”",
        avatar: "/avatar-2.avif",
        avatarAlt: "Ilustración de avatar de Antonio Lobato",
      },
    ],
  },

  contactSection: {
    title: "¿Necesitas más información para empezar?",
    buttonText: "CONTACTAR",
  },

  footer: {
    logo: "Travelulu",
    description:
      "Tu compañero digital todo en uno para trazar rutas, dividir presupuestos de viaje y explorar destinos inolvidables.",
    copyright: "Copyright 2026, Todos los derechos reservados.",
    servicesTitle: "Servicios",
    services: [
      { label: "Planificación", href: "#planning" },
      { label: "Financiación", href: "#financing" },
      { label: "Compras", href: "#purchasing" },
      { label: "Reuniones", href: "#meeting" },
      { label: "Vuelos", href: "#flying" },
    ],
    continentsTitle: "Continentes",
    continents: [
      { label: "América del Norte", href: "#north-america" },
      { label: "América del Sur", href: "#south-america" },
      { label: "Asia", href: "#asia" },
      { label: "África", href: "#africa" },
      { label: "Europa", href: "#europe" },
      { label: "Australia", href: "#australia" },
    ],
    contactTitle: "Contacto",
    email: "hola@travelulu.com",
    addressLines: [
      "Avenida Gran Vía, 42,",
      "Planta 3B, Centro",
      "28013 Madrid,",
      "España",
    ],
    mobileAddressLines: [
      "Avenida Gran Vía, 42, Planta 3B",
      "28013 Madrid, España",
    ],
    phone: "+34 910 888 888",
  },

  plansPage: {
    searchBar: {
      title: "Encuentra ofertas en hoteles, casas y mucho más...",
      destinationPlaceholder: "¿Adónde vas?",
      destinations: [
        "Gold Coast, Australia",
        "Newcastle upon Tyne, Reino Unido",
        "Kioto, Japón",
        "Ámsterdam, Países Bajos",
        "Lisboa, Portugal",
      ],
      datesPlaceholder: "Entrada - Salida",
      dateOptions: ["12 Oct - 19 Oct", "24 Nov - 01 Dic", "15 Ene - 22 Ene"],
      guestsPlaceholder: "2 adultos - 0 niños",
      guestOptions: [
        "1 adulto - 0 niños",
        "2 adultos - 0 niños",
        "2 adultos - 2 niños",
        "4 adultos - 0 niños",
      ],
      searchButton: "Buscar",
    },

    results: {
      sidebarTitle: "Buscar",
      destinationLabel: "Destino / nombre del alojamiento",
      destinationPlaceholder: "Gold Coast",
      checkInLabel: "Fecha de entrada",
      checkInPlaceholder: "Fecha de entrada",
      checkOutLabel: "Fecha de salida",
      checkOutPlaceholder: "Fecha de salida",
      travellersLabel: "Viajeros",
      travellersPlaceholder: "2 adultos - 0 niños",
      searchButton: "Buscar",
      heading: "254 alojamientos encontrados",
      showOnMap: "Ver en el mapa",
      bookButton: "Reservar ahora",
      properties: [
        {
          id: "maldron",
          name: "Maldron Hotel Newcastle",
          stars: 4.5,
          totalStars: 5,
          location: "Newcastle City Centre, Newcastle upon Tyne",
          distance: "A 0,3 km del centro",
          description:
            "Situado en el centro de Newcastle, el Maldron Hotel ofrece WiFi gratuito y un patio interior privado.",
          image: "/property-1.avif",
          imageAlt: "Fachada arquitectónica blanca del Maldron Hotel Newcastle",
        },
        {
          id: "estate",
          name: "Estate de la Newcastle",
          stars: 5,
          totalStars: 5,
          location: "Newcastle City Centre, Newcastle upon Tyne",
          distance: "A 0,1 km del centro",
          description:
            "Situado en el centro de Newcastle, Estate de la Newcastle cuenta con piscina privada y terraza ajardinada.",
          image: "/property-2.avif",
          imageAlt: "Villa costera de dos plantas con piscina y palmeras",
        },
        {
          id: "premier",
          name: "Newcastle Premier Hotel",
          stars: 3,
          totalStars: 5,
          location: "Newcastle City Centre, Newcastle upon Tyne",
          distance: "A 1,5 km del centro",
          description:
            "Situado en el centro de Newcastle, Newcastle Premier Hotel dispone de terrazas panorámicas y WiFi.",
          image: "/property-3.avif",
          imageAlt:
            "Hotel contemporáneo de cristal y piedra blanca frente a una piscina",
        },
        {
          id: "airbnb",
          name: "AirBnB Residence",
          stars: 3.5,
          totalStars: 5,
          location: "Newcastle City Centre, Newcastle upon Tyne",
          distance: "A 2,2 km del centro",
          description:
            "Situado en el centro de Newcastle, AirBnB Residence ofrece suites modernas y patio privado.",
          image: "/property-4.avif",
          imageAlt: "Residencia moderna con piscina infinita al atardecer",
        },
      ],
    },
    alerts: {
      expandMoreAria: "Ver más alojamientos",
      closeAlertAria: "Cerrar aviso",
      successLine1: "Asegura un gran precio para tu próxima estancia",
      successLine2:
        "¡Obtén confirmación inmediata con cancelación GRATUITA en la mayoría de habitaciones!",
      warningText:
        "A partir del 6 de abril de 2022 se aplicará la política de cancelación elegida. Recomendamos reservar una opción con cancelación gratuita por si cambian tus planes de viaje.",
    },
  },
  navMenu: {
    closeAlt: "Cerrar menú de navegación",
    home: "Inicio",
    services: "Servicios",
    servicesItems: [
      { label: "Planificación", href: "#planning" },
      { label: "Financiación", href: "#financing" },
      { label: "Compras", href: "#purchasing" },
      { label: "Revisión", href: "#reviewing" },
      { label: "Vuelos", href: "#flying" },
    ],
    continents: "Continentes",
    continentsItems: [
      { label: "Norteamérica", href: "#north-america" },
      { label: "Sudamérica", href: "#south-america" },
      { label: "Asia", href: "#asia" },
      { label: "África", href: "#africa" },
      { label: "Europa", href: "#europe" },
      { label: "Oceanía", href: "#australia" },
    ],
    contact: "Contacto",
    privacy: "Privacidad",
  },
};
