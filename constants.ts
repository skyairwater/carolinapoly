
import { Product, SiteConfig } from './types';

export const SITE_CONFIG: SiteConfig = {
  companyName: "Carolina Poly",
  location: "Chester, South Carolina",
  parentCompany: "Poly-America",
};

export const PRODUCTS: Product[] = [
  {
    id: "husky-trash-bags",
    name: "Husky® Trash Bags",
    shortDescription: "The industry standard for strength and reliability in waste management.",
    fullDescription: "As a subsidiary of Poly-America, Carolina Poly produces the world-renowned Husky® brand trash bags. These bags feature advanced multi-layer technology for maximum puncture resistance and drawstring closures for ease of use.",
    benefits: ["One-by-one dispensing", "Superior tear resistance", "Multiple sizes for home and industrial use"],
    imagePrompt: "High-quality studio photograph of a sleek, black heavy-duty drawstring trash bag standing upright, professional industrial lighting, clean background.",
    category: "Consumer"
  },
  {
    id: "construction-film",
    name: "Construction Film",
    shortDescription: "Heavy-duty vapor barriers and protective sheeting for construction sites.",
    fullDescription: "Our polyethylene construction film is designed to withstand the toughest jobsites. It serves as an excellent vapor barrier in crawl spaces and under concrete slabs, protecting structures from moisture and debris.",
    benefits: ["Compliant with ASTM standards", "Available in various thicknesses (mil)", "UV stabilized options available"],
    imagePrompt: "A roll of clear heavy-duty polyethylene construction film partially unrolled on a clean concrete floor, sunlight hitting the texture, high resolution.",
    category: "Construction"
  },
  {
    id: "stretch-film",
    name: "Industrial Stretch Film",
    shortDescription: "High-performance pallet wrap for secure logistics and shipping.",
    fullDescription: "Engineered for maximum load containment, our stretch film provides exceptional clarity and cling. It is ideal for high-speed automated wrapping systems or manual application.",
    benefits: ["High puncture resistance", "Quiet unwind technology", "Reduced material usage per pallet"],
    imagePrompt: "A neatly wrapped industrial pallet with clear stretch film, highlighting the gloss and tight containment, warehouse background blurred.",
    category: "Industrial"
  },
  {
    id: "geomembranes",
    name: "Poly-Flex® Geomembranes",
    shortDescription: "Critical environmental protection for landfills and containment projects.",
    fullDescription: "Carolina Poly contributes to environmental safety through high-density polyethylene (HDPE) and linear low-density polyethylene (LLDPE) geomembranes. These are essential for waste containment and water resource management.",
    benefits: ["Chemical resistant", "Extreme durability", "Used in large-scale environmental projects"],
    imagePrompt: "Wide shot of a massive textured black HDPE geomembrane being installed in a professional containment site, geometric patterns, daylight.",
    category: "Industrial"
  },
  {
    id: "drop-cloths",
    name: "Painter's Drop Cloths",
    shortDescription: "Reliable surface protection for professional and DIY painting projects.",
    fullDescription: "Our lightweight yet durable drop cloths protect floors and furniture from paint spills and dust. They are a staple for contractors across North America.",
    benefits: ["Spill-proof barrier", "Easy to drape", "Available in multi-packs"],
    imagePrompt: "Clear plastic drop cloth covering furniture in a modern room, subtle paint splatters on the plastic, professional lighting.",
    category: "Consumer"
  },
  {
    id: "silage-bags",
    name: "Agricultural Silage Bags",
    shortDescription: "High-capacity storage solutions for modern farming and feed management.",
    fullDescription: "Built to endure harsh outdoor conditions, our agricultural films and silage bags preserve the nutritional value of feed by creating an airtight environment.",
    benefits: ["UV protection for 12+ months", "Superior oxygen barrier", "Impact and tear resistance"],
    imagePrompt: "Large white agricultural silage bags in a neat row on a green farm field, blue sky, professional agricultural photography.",
    category: "Agriculture"
  }
];
