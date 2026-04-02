"use client";

import { Globe, Server, Search } from "lucide-react";
import { motion } from "framer-motion";

export default function Services() {
  const services = [
    {
      title: "Web Development",
      desc: "Modern websites that convert visitors into customers.",
      icon: <Globe className="text-indigo-400" />,
    },
    {
      title: "Hosting & Support",
      desc: "We manage everything so your site runs smoothly.",
      icon: <Server className="text-purple-400" />,
    },
    {
      title: "SEO Setup",
      desc: "We help customers find your business online.",
      icon: <Search className="text-cyan-400" />,
    },
  ];

  return (
    <section
      id="services"
      className="max-w-6xl mx-auto px-6 py-24 scroll-mt-24"
    >
      <h2 className="text-4xl font-bold mb-12 text-center">
        Our Services
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {services.map((s, i) => (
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