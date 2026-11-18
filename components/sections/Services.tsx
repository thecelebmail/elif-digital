"use client";

import { Globe, Server, Search } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    title: "Web Development",
    desc: "Modern, mobile-friendly websites designed to help small businesses build credibility, attract customers, and generate more inquiries online.",
    icon: <Globe className="text-indigo-400" />,
  },
  {
    title: "Hosting & Support",
    desc: "Affordable hosting for startups and small businesses. Many lower-traffic sites can start on reliable zero-cost platforms like Vercel, keeping monthly costs low, and scale up as your traffic grows.",
    icon: <Server className="text-purple-400" />,
  },
  {
    title: "SEO Setup",
    desc: "Basic SEO setup included to help your business appear on Google. We optimise site structure, speed, mobile responsiveness, and search visibility so customers can find your services online.",
    icon: <Search className="text-cyan-400" />,
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="max-w-6xl mx-auto px-6 py-24 scroll-mt-24"
    >
      <h2 className="text-4xl font-bold mb-12 text-center">Our Services</h2>

      <div className="grid md:grid-cols-3 gap-8">
        {services.map((s) => (
          <motion.div
            key={s.title}
            whileHover={{ y: -8 }}
            className="p-8 rounded-2xl bg-white/5 border border-white/10"
          >
            <div className="flex items-center gap-2 mb-4">
              {s.icon}
              <h3 className="text-xl font-semibold">{s.title}</h3>
            </div>
            <p className="text-gray-300">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
