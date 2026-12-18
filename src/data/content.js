import reeferTruck from '../assets/images/reefer-truck.webp';
import reeferTruckSm from '../assets/images/reefer-truck-800.webp';
import containerTrailer from '../assets/images/container-trailer.webp';
import containerTrailerSm from '../assets/images/container-trailer-800.webp';
import commercialTruck from '../assets/images/commercial-truck.webp';
import commercialTruckSm from '../assets/images/commercial-truck-800.webp';

export const PHONE = '+91 91852 03335';
export const PHONE_HREF = 'tel:+919185203335';
export const EMAIL = 'sales@saarthilogistics.in';
export const EMAIL_HREF = 'mailto:sales@saarthilogistics.in';
export const LOCATION = 'Baner, Pune';

// ---------- WhatsApp (click-to-chat) ----------
// Number in international format, digits only (no +, spaces or dashes).
export const WHATSAPP_NUMBER = '919185203335';
export const WHATSAPP_DISPLAY = '+91 91852 03335';

// Pre-filled messages – edit the wording here.
export const WHATSAPP_MESSAGES = {
  general: 'Hello SAARTHI LOGISTICS, I would like to know more about your transportation and fleet services.',
  quote: 'Hello SAARTHI LOGISTICS, I would like to get a transportation quote.',
  formIntro: 'Hello SAARTHI LOGISTICS, I would like a transportation quote. Here are my details:'
};

export const waLink = (text = WHATSAPP_MESSAGES.general) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

// Vehicle categories – the values used by the quote form's "Vehicle Requirement" select.
export const VEHICLE = {
  REEFER: 'Refrigerated & Temperature-Controlled',
  TRAILER: 'Trailers & Heavy Transportation',
  COMMERCIAL: 'Commercial Transportation Vehicles',
  GENERAL: 'General Cargo & Other'
};

export const NAV_LINKS = [
  { href: '#about', label: 'About Us' },
  { href: '#services', label: 'Our Services' },
  { href: '#why', label: 'Why Choose Us' },
  { href: '#contact', label: 'Contact Us' }
];

export const SERVICES = [
  {
    num: '01',
    title: 'Refrigerated & Temperature-Controlled Vehicles',
    text: 'Specialised transportation solutions for goods that require controlled temperature conditions throughout transit.',
    items: ['Mini Reefer Vehicles', 'Small & Medium Reefer Trucks', 'Heavy-Duty Reefer Trucks', 'Freezer Trucks', 'Multi-Temperature Refrigerated Vehicles'],
    vehicle: VEHICLE.REEFER,
    image: { src: reeferTruck, srcSm: reeferTruckSm, alt: 'SAARTHI LOGISTICS branded refrigerated truck on a highway' }
  },
  {
    num: '02',
    title: 'Trailers & Heavy Transportation',
    text: 'Flexible heavy transportation solutions for oversized, industrial and specialised cargo requirements.',
    items: ['Flatbed Trailers', 'Container Trailers', 'Open Trailers', 'Lowbed Trailers', 'Heavy-Duty & Specialised Trailers'],
    vehicle: VEHICLE.TRAILER,
    image: { src: containerTrailer, srcSm: containerTrailerSm, alt: 'SAARTHI LOGISTICS branded container trailer at sunset' }
  },
  {
    num: '03',
    title: 'Commercial Transportation Vehicles',
    text: 'A wide selection of commercial vehicles designed to support everyday business transportation and distribution requirements.',
    items: ['Light Commercial Vehicles (LCV)', 'Intermediate Commercial Vehicles (ICV)', 'Heavy Commercial Vehicles (HCV)', 'Multi-Axle Trucks', 'Container Trucks'],
    vehicle: VEHICLE.COMMERCIAL,
    image: { src: commercialTruck, srcSm: commercialTruckSm, alt: 'SAARTHI LOGISTICS branded commercial truck at a warehouse' }
  },
  {
    num: '04',
    title: 'General Cargo & Other Transportation',
    text: 'Practical transportation solutions for general cargo, goods movement and everyday logistics operations.',
    items: ['Mini Trucks & Tempos', 'Pickup Vehicles', 'Closed-Body Trucks', 'Open-Body Trucks', 'Specialised Cargo Vehicles'],
    vehicle: VEHICLE.GENERAL,
    image: null,
    placeholder: 'Mini truck / tempo photo'
  }
];

export const INDUSTRIES = [
  { name: 'Manufacturing & Industrial', short: 'manufacturing', vehicle: VEHICLE.TRAILER, icon: 'M3 21V10l6 4V10l6 4V6l6 4v11z M7 17h2 M12 17h2 M17 17h2', text: 'Raw materials, machinery and finished goods moved between plants, warehouses and ports.', vehicles: ['Flatbed Trailers', 'Container Trailers', 'Multi-Axle Trucks', 'Heavy Commercial Vehicles (HCV)'] },
  { name: 'Pharmaceuticals & Healthcare', short: 'pharma & healthcare', vehicle: VEHICLE.REEFER, icon: 'M10.5 3.5a5 5 0 0 1 7 7l-7 7a5 5 0 0 1-7-7z M7 10l7 7', text: 'Temperature-sensitive medicines and medical supplies that need controlled conditions throughout transit.', vehicles: ['Mini Reefer Vehicles', 'Small & Medium Reefer Trucks', 'Multi-Temperature Refrigerated Vehicles'] },
  { name: 'Food & Beverage', short: 'food & beverage', vehicle: VEHICLE.REEFER, icon: 'M3 11h18 M5 11a7 7 0 0 0 14 0 M12 4v3 M8 5l1 2 M16 5l-1 2', text: 'Fresh, chilled and frozen produce, dairy and packaged food moved from source to shelf.', vehicles: ['Freezer Trucks', 'Heavy-Duty Reefer Trucks', 'Closed-Body Trucks'] },
  { name: 'FMCG & Distribution', short: 'FMCG & distribution', vehicle: VEHICLE.COMMERCIAL, icon: 'M3 8l9-5 9 5v8l-9 5-9-5z M3 8l9 5 9-5 M12 13v8', text: 'Regular distribution runs to distributors, depots and retail outlets, scheduled around your supply chain.', vehicles: ['Light Commercial Vehicles (LCV)', 'Intermediate Commercial Vehicles (ICV)', 'Container Trucks', 'Closed-Body Trucks'] },
  { name: 'Infrastructure & Construction', short: 'infrastructure projects', vehicle: VEHICLE.TRAILER, icon: 'M4 15a8 8 0 0 1 16 0 M2 15h20v3H2z M10 7V4h4v3', text: 'Steel, equipment and heavy building materials delivered to project sites.', vehicles: ['Lowbed Trailers', 'Flatbed Trailers', 'Heavy-Duty & Specialised Trailers', 'Open-Body Trucks'] },
  { name: 'Retail & Wholesale', short: 'retail & wholesale', vehicle: VEHICLE.GENERAL, icon: 'M3 9l2-5h14l2 5 M3 9h18v11H3z M9 20v-6h6v6', text: 'Stock replenishment and local deliveries across cities and regions.', vehicles: ['Mini Trucks & Tempos', 'Pickup Vehicles', 'Closed-Body Trucks'] }
];

export const STEPS = [
  { title: 'Understand Your Requirements', text: 'Tell us about your cargo, transportation needs, destination and vehicle requirements.' },
  { title: 'Identify the Right Vehicle', text: 'We help identify suitable vehicle categories and transportation arrangements.' },
  { title: 'Coordinate Transportation', text: 'Our team coordinates the required transportation arrangements.' },
  { title: 'Move Your Business Forward', text: 'We work towards dependable transportation solutions that support your business operations.' }
];

export const pad = (n) => (n < 10 ? '0' : '') + n;
