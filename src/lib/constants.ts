import { Service, Testimonial, NavLink } from "@/types";

export const COMPANY = {
  name: "E.S.D. Home Renovations",
  phone: "347-444-4448",
  phoneFormatted: "(347) 444-4448",
  phoneTel: "tel:+13474444448",
  email: "esdhomerenovations@gmail.com",
  social: {
    instagram: "https://instagram.com/esdhomerenovations",
    handle: "@esdhomerenovations",
  },
  region: "Southeast Michigan",
  tagline: "Residential | Commercial",
  description:
    "E.S.D. Home Renovations specializes in residential and commercial renovation services across Southeast Michigan. From kitchen and bathroom remodeling to basement finishing and flooring, we bring your vision to life with transparent guidance and expert craftsmanship.",
} as const;

export const SERVICE_AREAS = [
  "Detroit",
  "Dearborn",
  "Ann Arbor",
  "Livonia",
  "Sterling Heights",
  "Warren",
  "Troy",
  "Southfield",
  "Royal Oak",
  "Canton",
  "Westland",
  "Farmington Hills",
  "Novi",
  "Rochester Hills",
  "Bloomfield Hills",
  "Plymouth",
  "Northville",
  "West Bloomfield",
  "Taylor",
  "Ypsilanti",
  "Grosse Pointe",
] as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const PROCESS_STEPS = [
  {
    title: "Inquire",
    description: "Transparent and personalized guidance",
    detail:
      "Reach out to us for a free consultation. We listen to your ideas, assess your space, and provide honest, upfront guidance tailored to your goals and budget.",
  },
  {
    title: "Build",
    description: "Bringing your vision to life",
    detail:
      "Our skilled team gets to work transforming your space with quality materials and expert craftsmanship. We keep you informed every step of the way.",
  },
  {
    title: "Cherish",
    description: "Take pleasure in your new and improved divine space",
    detail:
      "Enjoy the results of a job done right. Your renovated space is built to last and designed to delight for years to come.",
  },
];

export const SERVICES: Service[] = [
  {
    slug: "kitchen-remodeling",
    title: "Kitchen Remodeling",
    shortDescription:
      "Transform your kitchen into a modern, functional space perfect for cooking and entertaining.",
    fullDescription:
      "Your kitchen is the heart of your home. We specialize in complete kitchen renovations across Southeast Michigan, from custom cabinetry and countertop installation to lighting, backsplashes, and layout redesigns. Whether you want a sleek modern kitchen or a warm traditional space, our team delivers results that exceed expectations.",
    image: "/images/services/kitchen.webp",
    features: [
      "Custom cabinetry and countertops",
      "Backsplash design and installation",
      "Lighting upgrades and under-cabinet lighting",
      "Kitchen island design and construction",
      "Appliance installation and plumbing updates",
      "Open-concept layout conversions",
    ],
    faqs: [
      {
        question: "How long does a kitchen remodel take?",
        answer:
          "A typical kitchen remodel takes 4-8 weeks depending on the scope. We provide a detailed timeline during your free consultation.",
      },
      {
        question: "Can you work with my existing layout?",
        answer:
          "Absolutely. We can refresh your current layout with new finishes, or redesign the entire space to better suit your needs.",
      },
    ],
  },
  {
    slug: "bathroom-remodeling",
    title: "Bathroom Remodeling",
    shortDescription:
      "Upgrade your bathroom with modern fixtures, tile work, and elegant design.",
    fullDescription:
      "From simple updates to full-scale bathroom renovations, we create spa-like retreats in homes across Southeast Michigan. Our bathroom remodeling services cover everything from tile and flooring to vanities, showers, tubs, and lighting. We handle all plumbing and electrical work to deliver a seamless transformation.",
    image: "/images/services/bathroom.webp",
    features: [
      "Shower and tub installation or conversion",
      "Custom tile work and flooring",
      "Vanity and countertop installation",
      "Lighting and mirror upgrades",
      "Plumbing fixture replacement",
      "Accessibility modifications",
    ],
    faqs: [
      {
        question: "Can you convert a tub to a walk-in shower?",
        answer:
          "Yes, tub-to-shower conversions are one of our most popular services. We design walk-in showers with modern tile and glass enclosures.",
      },
      {
        question: "Do you handle the plumbing?",
        answer:
          "Yes, our team handles all plumbing work as part of the renovation so you have a single point of contact.",
      },
    ],
  },
  {
    slug: "basement-finishing",
    title: "Basement Finishing",
    shortDescription:
      "Turn your unfinished basement into a livable, functional space for your family.",
    fullDescription:
      "Unlock the full potential of your home with a professionally finished basement. We transform dark, unused basements into beautiful living spaces — home theaters, guest suites, home offices, play rooms, and more. Serving homeowners throughout Southeast Michigan, our basement finishing services include framing, drywall, flooring, lighting, and full electrical and plumbing work.",
    image: "/images/services/basement.webp",
    features: [
      "Framing and drywall installation",
      "Flooring installation (LVP, carpet, tile)",
      "Recessed lighting and electrical work",
      "Bathroom addition in basement",
      "Egress window installation",
      "Home theater and entertainment setups",
    ],
    faqs: [
      {
        question: "How much does basement finishing cost?",
        answer:
          "Costs vary based on size and features. Contact us for a free estimate — we provide transparent pricing with no hidden fees.",
      },
      {
        question: "Can you add a bathroom to my basement?",
        answer:
          "Yes, we regularly add full or half bathrooms to basement renovations, including all plumbing and fixtures.",
      },
    ],
  },
  {
    slug: "flooring",
    title: "Flooring",
    shortDescription:
      "Professional flooring installation including hardwood, LVP, tile, and carpet.",
    fullDescription:
      "New flooring can completely transform the look and feel of your home. E.S.D. Home Renovations offers expert flooring installation services across Southeast Michigan. We work with all flooring types — hardwood, luxury vinyl plank (LVP), tile, laminate, and carpet — ensuring a flawless finish that stands the test of time.",
    image: "/images/services/flooring.webp",
    features: [
      "Hardwood floor installation and refinishing",
      "Luxury vinyl plank (LVP) installation",
      "Ceramic and porcelain tile flooring",
      "Carpet installation",
      "Subfloor repair and preparation",
      "Removal and disposal of old flooring",
    ],
    faqs: [
      {
        question: "What type of flooring is best for kitchens?",
        answer:
          "We often recommend luxury vinyl plank or tile for kitchens due to their water resistance and durability. We can help you choose the right option for your space.",
      },
      {
        question: "Do you remove the old flooring?",
        answer:
          "Yes, our service includes removal and disposal of existing flooring, subfloor inspection, and preparation before installation.",
      },
    ],
  },
  {
    slug: "tiling",
    title: "Tiling",
    shortDescription:
      "Expert tile installation for floors, walls, backsplashes, and showers.",
    fullDescription:
      "From intricate backsplash patterns to large-format floor tiles, our skilled tile installers deliver precision and beauty. We serve homeowners and businesses across Southeast Michigan with tile installation for kitchens, bathrooms, entryways, and commercial spaces. We work with ceramic, porcelain, natural stone, and mosaic tiles.",
    image: "/images/services/tiling.webp",
    features: [
      "Kitchen and bathroom backsplashes",
      "Floor tile installation",
      "Shower wall and floor tiling",
      "Natural stone and mosaic work",
      "Grout repair and replacement",
      "Waterproofing for wet areas",
    ],
    faqs: [
      {
        question: "What types of tile do you work with?",
        answer:
          "We install ceramic, porcelain, natural stone (marble, travertine, slate), glass, and mosaic tiles in any pattern or layout.",
      },
      {
        question: "Can you fix cracked or missing tiles?",
        answer:
          "Yes, we offer tile repair services including replacing cracked tiles, re-grouting, and fixing loose tiles.",
      },
    ],
  },
  {
    slug: "painting",
    title: "Painting",
    shortDescription:
      "Interior and exterior painting services with clean lines and lasting finishes.",
    fullDescription:
      "A fresh coat of paint is one of the most impactful home improvements you can make. E.S.D. Home Renovations provides professional interior and exterior painting services throughout Southeast Michigan. We use premium paints and meticulous preparation techniques to deliver smooth, even finishes that last.",
    image: "/images/services/painting.webp",
    features: [
      "Interior wall and ceiling painting",
      "Exterior house painting",
      "Cabinet and trim painting",
      "Drywall repair and preparation",
      "Color consultation",
      "Accent wall and specialty finishes",
    ],
    faqs: [
      {
        question: "Do you help choose paint colors?",
        answer:
          "Yes, we offer color consultation to help you find the perfect palette for your space and style.",
      },
      {
        question: "How do you prepare surfaces before painting?",
        answer:
          "We thoroughly clean, sand, patch, and prime surfaces before applying paint to ensure a smooth, long-lasting finish.",
      },
    ],
  },
  {
    slug: "cosmetic-repair",
    title: "Cosmetic Repair",
    shortDescription:
      "Fix drywall damage, trim, molding, and other cosmetic imperfections throughout your home.",
    fullDescription:
      "Small imperfections can make a big difference in how your home looks and feels. Our cosmetic repair services address drywall damage, trim and molding repairs, patching, touch-ups, and other finishing work that restores your home to its best. Serving Southeast Michigan, we handle repairs both large and small with attention to detail.",
    image: "/images/services/cosmetic-repair.webp",
    features: [
      "Drywall patching and repair",
      "Crown molding and trim installation",
      "Baseboard replacement",
      "Door and window casing repair",
      "Ceiling repair and texturing",
      "General touch-ups and finishing work",
    ],
    faqs: [
      {
        question: "Can you match existing trim and molding?",
        answer:
          "Yes, we carefully match profiles and finishes so repairs blend seamlessly with your existing woodwork.",
      },
      {
        question: "Do you handle small jobs?",
        answer:
          "Absolutely. No job is too small — we are happy to help with individual repairs or combine multiple small fixes into one visit.",
      },
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Sarah M.",
    location: "Dearborn, MI",
    text: "E.S.D. completely transformed our kitchen. The team was professional, on time, and the results are stunning. Highly recommend!",
    rating: 5,
  },
  {
    name: "James R.",
    location: "Detroit, MI",
    text: "We had our basement finished and could not be happier. They walked us through every step and delivered exactly what they promised.",
    rating: 5,
  },
  {
    name: "Linda K.",
    location: "Ann Arbor, MI",
    text: "Great experience from start to finish. Our bathroom remodel turned out beautiful and was completed on schedule.",
    rating: 5,
  },
];
