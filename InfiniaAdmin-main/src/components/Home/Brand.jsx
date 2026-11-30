import React from "react";
import { useNavigate } from "react-router-dom";

import {
  FiArrowLeft,
  FiShoppingBag,
  FiLayers,
  FiBox,
  FiCloud,
  FiArrowUpRight,
  FiGrid,
} from "react-icons/fi";

export default function Brand({ darkMode }) {
  const navigate = useNavigate();

  const isDark = darkMode;

  const brands = [
    {
      name: "Ecomagix",
      description: "Manage Ecomagix content, images and information.",
      icon: <FiShoppingBag size={28} />,
      path: "/ecomagix",
      gradient: "from-blue-500 to-indigo-600",
    },
    {
      name: "Claymagix",
      description: "Manage Claymagix sections, images and content.",
      icon: <FiLayers size={28} />,
      path: "/claymagix",
      gradient: "from-orange-500 to-amber-600",
    },
    {
      name: "Woodmagix",
      description: "Manage Woodmagix brand content and details.",
      icon: <FiBox size={28} />,
      path: "/woodmagix",
      gradient: "from-emerald-500 to-teal-600",
    },
    {
      name: "Skyace",
      description: "Manage Skyace information and website content.",
      icon: <FiCloud size={28} />,
      path: "/skyace",
      gradient: "from-violet-500 to-purple-600",
    },
  ];

  return (
    <div
      className={`min-h-screen p-4 sm:p-6 lg:p-8 transition-colors duration-300 ${
        isDark
          ? "bg-slate-950 text-white"
          : "bg-slate-50 text-slate-900"
      }`}
    >
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">

          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-500">
                <FiGrid size={22} />
              </div>

            </div>

            <h1 className="text-2xl sm:text-3xl font-bold">
              Brand Management
            </h1>

            <p
              className={`mt-2 text-sm ${
                isDark ? "text-slate-400" : "text-slate-500"
              }`}
            >
              Select a brand to manage its content and information.
            </p>
          </div>

          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-lg hover:shadow-indigo-500/25 hover:-translate-y-1 transition-all"
          >
            <FiArrowLeft />
            Back
          </button>

        </div>

        {/* Brand Cards */}
        <div className="mb-6">
          <h2 className="text-xl font-bold">
            Available Brands
          </h2>

          <p
            className={`text-sm mt-1 ${
              isDark ? "text-slate-400" : "text-slate-500"
            }`}
          >
            Choose a brand to open its management section.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

          {brands.map((brand, index) => (
            <div
              key={brand.name}
              onClick={() => navigate(brand.path)}
              className={`group relative overflow-hidden rounded-2xl border cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
                isDark
                  ? "bg-slate-900 border-slate-800 hover:border-indigo-500/50"
                  : "bg-white border-slate-200 hover:border-indigo-300"
              }`}
            >

              {/* Card Top Gradient */}
              <div className={`h-2 bg-gradient-to-r ${brand.gradient}`} />

              <div className="p-6">

                {/* Icon */}
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${brand.gradient} text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                >
                  {brand.icon}
                </div>

                {/* Brand Name */}
                <h3 className="text-xl font-bold mt-6">
                  {brand.name}
                </h3>

                {/* Description */}
                <p
                  className={`text-sm leading-6 mt-3 min-h-[48px] ${
                    isDark ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  {brand.description}
                </p>

                {/* Open Button */}
                <div
                  className={`mt-6 flex items-center justify-between pt-4 border-t ${
                    isDark
                      ? "border-slate-800"
                      : "border-slate-100"
                  }`}
                >
                  <span className="text-sm font-semibold text-indigo-500">
                    Manage Brand
                  </span>

                  <div className="w-9 h-9 rounded-lg bg-indigo-500/10 text-indigo-500 flex items-center justify-center group-hover:bg-indigo-500 group-hover:text-white transition-all">
                    <FiArrowUpRight size={19} />
                  </div>
                </div>

              </div>

            </div>
          ))}

        </div>

        {/* Footer */}
        <div
          className={`mt-10 pt-6 border-t ${
            isDark ? "border-slate-800" : "border-slate-200"
          }`}
        >
          <p
            className={`text-center text-sm ${
              isDark ? "text-slate-400" : "text-slate-500"
            }`}
          >
            © {new Date().getFullYear()} Infinia Admin Panel. All rights reserved.
          </p>
        </div>

      </div>
    </div>
  );
}