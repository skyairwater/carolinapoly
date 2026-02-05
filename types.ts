
export interface Product {
  id: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  benefits: string[];
  imagePrompt: string;
  category: 'Consumer' | 'Industrial' | 'Construction' | 'Agriculture';
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SiteConfig {
  companyName: string;
  location: string;
  parentCompany: string;
}
