import type { NextConfig } from "next";
import { subCompanies } from "./src/data/companies";

const nextConfig: NextConfig = {
  redirects() {
    return subCompanies
      .filter(({ hrefLink }) => hrefLink.startsWith("/companies/nutech-"))
      .map(({ hrefLink }) => ({
        source: hrefLink.slice("/companies".length),
        destination: hrefLink,
        permanent: false,
      }));
  },
};

export default nextConfig;
