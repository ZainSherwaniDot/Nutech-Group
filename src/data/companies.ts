/* ---------------------------------- Types --------------------------------- */

export interface SubCompany {
  id: string;
  icon: string;
  iconOnDark?: string;
  chip: string;
  name: string;
  namePrefix?: string;
  fullName: string;
  isNew?: boolean;
  sub: string;
  detail: string;
  cardClass: string;
  hrefLink: string;
}

/* ---------------------------------- Data ---------------------------------- */

const nutechCompanies: Omit<SubCompany, "fullName">[] = [
  {
    id: "auto",
    icon: "/sub-company-icons/auto.png",
    chip: "Automotive",
    name: "Automotive",
    sub: "Tools, Equipment & Service Excellence",
    detail: "Professional automotive tools, service equipment, and dependable support for workshops, fleets, and technical teams.",
    cardClass: "cardAuto",
    hrefLink: "/companies/nutech-automotive",
  },
  {
    id: "solar",
    icon: "/sub-company-icons/solar.png",
    chip: "Energy",
    name: "Solar & Power",
    sub: "Renewable Energy Solutions",
    detail: "Solar, backup power, and renewable energy solutions designed for entities that need resilient infrastructure.",
    cardClass: "cardSolar",
    hrefLink: "/companies/nutech-solar",
  },
  {
    id: "dist",
    icon: "/sub-company-icons/dist.png",
    chip: "Distribution",
    name: "Distribution",
    sub: "Computer Hardware & Consumer Goods",
    detail: "Distribution strength for computer hardware, consumer goods, and trusted technology brands across regional channels.",
    cardClass: "cardDist",
    hrefLink: "/companies/nutech-distribution",
  },
  {
    id: "logi",
    icon: "/sub-company-icons/logi.png",
    chip: "Logistics",
    name: "Logistics",
    sub: "Shipping, Exporting & Customs",
    detail: "Shipping, export, customs, and coordination services that help products move with fewer delays and clearer control.",
    cardClass: "cardLogi",
    hrefLink: "/companies/nutech-logistics",
  },
  {
    id: "tele",
    icon: "/sub-company-icons/tele.png",
    chip: "Telecom",
    name: "Telecom",
    sub: "Connectivity & Telecommunication Infrastructure",
    detail: "Telecommunication infrastructure and connectivity solutions for networks that need uptime, coverage, and scale.",
    cardClass: "cardTele",
    hrefLink: "/companies/nutech-telecom",
  },
  {
    id: "tech",
    icon: "/sub-company-icons/tech.png",
    chip: "Technology",
    name: "Technologies",
    sub: "Software Development, Cloud Solutions & AI",
    detail: "Software development, cloud solutions, and AI products for organizations ready to modernize their operations.",
    cardClass: "cardTech",
    hrefLink: "/companies/nutech-technologies",
  },
];

export const oneBridge: SubCompany = {
  id: "bridge",
  icon: "/sub-company-icons/one-bridge.svg",
  iconOnDark: "/sub-company-icons/one-bridge-light.svg",
  chip: "Business & Travel",
  name: "One Bridge",
  fullName: "One Bridge",
  sub: "Business setup, visas, travel & PRO services",
  detail: "One Bridge helps founders and travelers with company formation in Dubai, visa applications, travel plans and government paperwork.",
  cardClass: "cardBridge",
  hrefLink: "/companies/one-bridge",
  isNew: true,
};

export const subCompanies: SubCompany[] = [
  ...nutechCompanies.map((company) => ({
    ...company,
    namePrefix: "Nutech",
    fullName: `Nutech ${company.name}`,
  })),
  oneBridge,
];
