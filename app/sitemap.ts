import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://elifdigital.co.za",
      lastModified: new Date(),
    },
    {
      url: "https://elifdigital.co.za/#about",
      lastModified: new Date(),
    },
    {
      url: "https://elifdigital.co.za/#services",
      lastModified: new Date(),
    },
    {
      url: "https://elifdigital.co.za/#pricing",
      lastModified: new Date(),
    },
    {
      url: "https://elifdigital.co.za/#contact",
      lastModified: new Date(),
    },
  ];
}