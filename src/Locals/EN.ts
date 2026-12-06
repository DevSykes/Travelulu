import type { Translations } from "../interfaces/interface";

export const localsEN = {
  tripPlans: {
    logo: "Travelulu",
    navMenuAlt: "Open navigation menu",
    title: "Plan your next big trip overseas.",
    beginPlans: "BEGIN PLANS",
    reviewPlans: "REVIEW PLANS",
    illustrationAlt:
      "Couple walking with a suitcase at the airport in front of an airplane",
    stats: {
      locations: {
        number: "23,973",
        description: "Travel to over 23 thousand locations around the world.",
        iconAlt: "Airplane icon",
      },
      reviews: {
        number: "82,000",
        description: "Read tens of thousands of reviews of destinations.",
        iconAlt: "Globe icon",
      },
      travellers: {
        number: "4,000,000",
        description: "Visited by millions of travellers every single day.",
        iconAlt: "Bicycle icon",
      },
    },
  },

  travelTools: {
    eyebrow: "TOOL LIST",
    title: "Use our assortment of travel plan tools",
    description:
      "Everything you need to organize your itinerary, manage shared expenses, and book trusted local experiences from a single dashboard.",
    learnMore: "LEARN MORE",
    items: [
      {
        id: "dates",
        title: "Plan Trip Dates",
        description:
          "Sync flights, stays, and daily activities in one timeline.",
        image: "/Time.avif",
        imageAlt: "Illustration of two clocks representing trip date planning",
      },
      {
        id: "flights",
        title: "Pay For Your Flights",
        description: "Compare fares in real time and split costs with friends.",
        image: "/Plane_and_Money.avif",
        imageAlt: "Illustration of an airplane flying over banknotes",
      },
      {
        id: "finances",
        title: "Plan Your Finances",
        description:
          "Set a daily travel budget and track expenses by currency.",
        image: "/Money.avif",
        imageAlt: "Illustration of banknotes and gold coins",
      },
    ],
  },

  photoGallery: {
    eyebrow: "PHOTO GALLERY",
    title: "View the wonderful places you can visit",
    description:
      "Explore curated destinations, hidden coastal gems, and vibrant cities recommended by our global community of travelers.",
    items: [
      {
        image: "/Rectangle_12.avif",
        imageAlt: "Hammock hanging between palm trees on a white sand beach",
      },
      {
        image: "/Rectangle_13.avif",
        imageAlt:
          "Colorful pastel pink and blue brick house facade with arched doors",
      },
      {
        image: "/Rectangle_14.avif",
        imageAlt: "Turquoise coastal waters and green hillside",
      },
    ],
  },

  planningAhead: {
    eyebrow: "PLANNING AHEAD",
    title: "Let’s review your checklist of everything",
    illustrationAlt:
      "Traveller sitting on a suitcase checking a smartphone with an airplane in the background",
    items: [
      "Check passport validity and entry visas.",
      "Download offline maps and boarding passes.",
      "Book airport transfers and first-night stays.",
      "Compare travel insurance coverage options.",
      "Notify your bank and enable fee-free cards.",
      "Pack adapters, essentials, and light layers.",
    ],
  },

  testimonials: {
    eyebrow: "TESTIMONIALS",
    title: "Let’s see what fans of Travelulu have to say",
    prevAlt: "Previous testimonial",
    nextAlt: "Next testimonial",
    items: [
      {
        name: "Rinoa Heartilly",
        visited: "Visited: France",
        quote:
          "“Travelulu made organizing our route effortless. Having flights, stays, and budgets in one place saved us hours of stress.”",
        avatar: "/avatar-1.avif",
        avatarAlt: "Avatar illustration of Rinoa Heartilly",
      },
      {
        name: "Liam Payne",
        visited: "Visited: Amsterdam",
        quote:
          "“The checklist feature kept me from forgetting crucial travel documents. Easily the cleanest trip planner I have ever used.”",
        avatar: "/avatar-2.avif",
        avatarAlt: "Avatar illustration of Liam Payne",
      },
      {
        name: "Harry Styles",
        visited: "Visited: London",
        quote:
          "“Splitting expenses with friends used to be a headache. With Travelulu, everyone knew their share before we even landed.”",
        avatar: "/avatar-3.avif",
        avatarAlt: "Avatar illustration of Harry Styles",
      },
      {
        name: "Cloud Strife",
        visited: "Visited: Japan",
        quote:
          "“From tracking train passes to managing multi-currency budgets, this platform turned a complex route into pure enjoyment.”",
        avatar: "/avatar-1.avif",
        avatarAlt: "Avatar illustration of Cloud Strife",
      },
      {
        name: "Antonio Lobato",
        visited: "Visited: Italy",
        quote:
          "“Fast, precise, and super intuitive. Pinning local spots from the gallery straight into my itinerary worked like magic.”",
        avatar: "/avatar-2.avif",
        avatarAlt: "Avatar illustration of Antonio Lobato",
      },
    ],
  },

  contactSection: {
    title: "Need more information to get started?",
    buttonText: "CONTACT US",
  },

  footer: {
    logo: "Travelulu",
    description:
      "Your all-in-one digital companion to plan routes, split travel budgets, and explore unforgettable destinations worldwide.",
    copyright: "Copyright 2026, All Rights Reserved.",
    servicesTitle: "Services",
    services: [
      { label: "Planning", href: "#planning" },
      { label: "Financing", href: "#financing" },
      { label: "Purchasing", href: "#purchasing" },
      { label: "Meeting", href: "#meeting" },
      { label: "Flying", href: "#flying" },
    ],
    continentsTitle: "Continents",
    continents: [
      { label: "North America", href: "#north-america" },
      { label: "South America", href: "#south-america" },
      { label: "Asia", href: "#asia" },
      { label: "Africa", href: "#africa" },
      { label: "Europe", href: "#europe" },
      { label: "Australia", href: "#australia" },
    ],
    contactTitle: "Contact",
    email: "hello@travelulu.com",
    addressLines: [
      "42 Gran Vía Avenue,",
      "Suite 3B, Centro",
      "28013 Madrid,",
      "Spain",
    ],
    mobileAddressLines: ["42 Gran Vía Avenue, Suite 3B", "28013 Madrid, Spain"],
    phone: "+34 910 888 888",
  },

  plansPage: {
    searchBar: {
      title: "Find deals on hotels, homes and much more...",
      destinationPlaceholder: "Where are you going?",
      destinations: [
        "Gold Coast, Australia",
        "Newcastle upon Tyne, UK",
        "Kyoto, Japan",
        "Amsterdam, Netherlands",
        "Lisbon, Portugal",
      ],
      datesPlaceholder: "Check-in - Check-out",
      dateOptions: ["12 Oct - 19 Oct", "24 Nov - 01 Dec", "15 Jan - 22 Jan"],
      guestsPlaceholder: "2 adults - 0 children",
      guestOptions: [
        "1 adult - 0 children",
        "2 adults - 0 children",
        "2 adults - 2 children",
        "4 adults - 0 children",
      ],
      searchButton: "Search",
    },

    results: {
      sidebarTitle: "Search",
      destinationLabel: "Destination/property name",
      destinationPlaceholder: "Gold Coast",
      checkInLabel: "Check-in date",
      checkInPlaceholder: "Check-in date",
      checkOutLabel: "Check-out date",
      checkOutPlaceholder: "Check-out date",
      travellersLabel: "Travellers",
      travellersPlaceholder: "2 adults - 0 children",
      searchButton: "Search",
      heading: "254 Properties Found",
      showOnMap: "Show on map",
      bookButton: "Make a booking",
      properties: [
        {
          id: "maldron",
          name: "Maldron Hotel Newcastle",
          stars: 4.5,
          totalStars: 5,
          location: "Newcastle City Centre, Newcastle upon Tyne",
          distance: "0.3km from centre",
          description:
            "Situated in Newcastle City Centre, Maldron Hotel features free WiFi and a private court yard.",
          image: "/property-1.avif",
          imageAlt:
            "Modern white architectural facade of Maldron Hotel Newcastle",
        },
        {
          id: "estate",
          name: "Estate de la Newcastle",
          stars: 5,
          totalStars: 5,
          location: "Newcastle City Centre, Newcastle upon Tyne",
          distance: "0.1km from centre",
          description:
            "Situated in Newcastle City Centre, Estate de la Newcastle features a private pool and garden.",
          image: "/property-2.avif",
          imageAlt: "Two-story coastal villa with swimming pool and palm trees",
        },
        {
          id: "premier",
          name: "Newcastle Premier Hotel",
          stars: 3,
          totalStars: 5,
          location: "Newcastle City Centre, Newcastle upon Tyne",
          distance: "1.5km from centre",
          description:
            "Situated in Newcastle City Centre, Newcastle Premier Hotel features panoramic terraces and WiFi.",
          image: "/property-3.avif",
          imageAlt:
            "Contemporary glass and white stone hotel overlooking a pool",
        },
        {
          id: "airbnb",
          name: "AirBnB Residence",
          stars: 3.5,
          totalStars: 5,
          location: "Newcastle City Centre, Newcastle upon Tyne",
          distance: "2.2km from centre",
          description:
            "Situated in Newcastle City Centre, AirBnB Residence features modern suites and a private court yard.",
          image: "/property-4.avif",
          imageAlt:
            "Modern cantilevered residence with infinity pool at sunset",
        },
      ],
    },
    alerts: {
      expandMoreAria: "Show more properties",
      closeAlertAria: "Dismiss notification",
      successLine1: "Lock in a great price for your upcoming stay",
      successLine2:
        "Get instant confirmation with FREE cancellation on most rooms!",
      warningText:
        "From 6 April 2022, your chosen cancellation policy will apply, regardless of Coronavirus. We recommend booking a free cancellation option in case your travel plans need to change.",
    },
  },
  navMenu: {
    closeAlt: "Close navigation menu",
    home: "Home",
    services: "Services",
    servicesItems: [
      { label: "Planning", href: "#planning" },
      { label: "Financing", href: "#financing" },
      { label: "Purchasing", href: "#purchasing" },
      { label: "Reviewing", href: "#reviewing" },
      { label: "Flying", href: "#flying" },
    ],
    continents: "Continents",
    continentsItems: [
      { label: "North America", href: "#north-america" },
      { label: "South America", href: "#south-america" },
      { label: "Asia", href: "#asia" },
      { label: "Africa", href: "#africa" },
      { label: "Europe", href: "#europe" },
      { label: "Australia", href: "#australia" },
    ],
    contact: "Contact",
    privacy: "Privacy",
  },
};
