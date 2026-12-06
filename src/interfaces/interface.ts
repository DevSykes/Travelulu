export type Language = "en" | "es";

export interface StatItem {
  number: string;
  description: string;
  iconAlt: string;
}

export interface TripPlansContent {
  logo: string;
  navMenuAlt: string;
  title: string;
  beginPlans: string;
  reviewPlans: string;
  illustrationAlt: string;
  stats: {
    locations: StatItem;
    reviews: StatItem;
    travellers: StatItem;
  };
}

export interface TravelToolItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface TravelToolsContent {
  eyebrow: string;
  title: string;
  description: string;
  learnMore: string;
  items: TravelToolItem[];
}

export interface GalleryItem {
  image: string;
  imageAlt: string;
}

export interface PhotoGalleryContent {
  eyebrow: string;
  title: string;
  description: string;
  items: GalleryItem[];
}

export interface PlanningAheadContent {
  eyebrow: string;
  title: string;
  illustrationAlt: string;
  items: string[];
}

export interface TestimonialItem {
  name: string;
  visited: string;
  quote: string;
  avatar: string;
  avatarAlt: string;
}

export interface TestimonialsContent {
  eyebrow: string;
  title: string;
  prevAlt: string;
  nextAlt: string;
  items: TestimonialItem[];
}

export interface ContactSectionContent {
  title: string;
  buttonText: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface FooterContent {
  logo: string;
  description: string;
  copyright: string;
  servicesTitle: string;
  services: NavLinkItem[];
  continentsTitle: string;
  continents: NavLinkItem[];
  contactTitle: string;
  email: string;
  addressLines: string[];
  mobileAddressLines: string[];
  phone: string;
}

export interface PlansSearchBarContent {
  title: string;
  destinationPlaceholder: string;
  destinations: string[];
  datesPlaceholder: string;
  dateOptions: string[];
  guestsPlaceholder: string;
  guestOptions: string[];
  searchButton: string;
}

export interface PropertyItem {
  id: string;
  name: string;
  stars: number;
  totalStars: number;
  location: string;
  distance: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface PlansResultsContent {
  sidebarTitle: string;
  destinationLabel: string;
  destinationPlaceholder: string;
  checkInLabel: string;
  checkInPlaceholder: string;
  checkOutLabel: string;
  checkOutPlaceholder: string;
  travellersLabel: string;
  travellersPlaceholder: string;
  searchButton: string;
  heading: string;
  showOnMap: string;
  bookButton: string;
  properties: PropertyItem[];
}

export interface PlansAlertsContent {
  expandMoreAria: string;
  closeAlertAria: string;
  successLine1: string;
  successLine2: string;
  warningText: string;
}

export interface PlansPageContent {
  searchBar: PlansSearchBarContent;
  results: PlansResultsContent;
  alerts: PlansAlertsContent;
}

export interface NavMenuContent {
  closeAlt: string;
  home: string;
  plans?: string;
  services: string;
  servicesItems: NavLinkItem[];
  continents: string;
  continentsItems: NavLinkItem[];
  contact: string;
  privacy: string;
  privacyNotice?: string;
}

export interface Translations {
  tripPlans: TripPlansContent;
  travelTools: TravelToolsContent;
  photoGallery: PhotoGalleryContent;
  planningAhead: PlanningAheadContent;
  testimonials: TestimonialsContent;
  contactSection: ContactSectionContent;
  footer: FooterContent;
  plansPage: PlansPageContent;
  navMenu: NavMenuContent;
}

export interface LangProps {
  lang: Language;
}

export interface LayoutProps extends LangProps {
  title: string;
}
