
import React from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

import { RiDashboardFill } from "react-icons/ri";
import { IoHome } from "react-icons/io5";
import { LiaBlogSolid } from "react-icons/lia";
import { SiAboutdotme } from "react-icons/si";
import { TbBrandSafari } from "react-icons/tb";
import {
  MdOutlineEventSeat,
  MdProductionQuantityLimits,
} from "react-icons/md";

import { NavLink } from "react-router-dom";

const menuItems = [
  { name: "Dashboard", path: "/", icon: RiDashboardFill },
  { name: "Home", path: "/home", icon: IoHome },
  { name: "Blog", path: "/blog", icon: LiaBlogSolid },
  { name: "About", path: "/about", icon: SiAboutdotme },
  { name: "Brand", path: "/brand", icon: TbBrandSafari },
  { name: "Events", path: "/event", icon: MdOutlineEventSeat },
  { name: "Products", path: "/product", icon: MdProductionQuantityLimits },
];

export default function Sidebar({
  darkMode,
  isExpanded,
  setIsExpanded,
}) {
  return (
    <aside
      className={`
        fixed top-[68px] left-0 bottom-0 z-40
        flex flex-col
        transition-all duration-300 ease-in-out
        border-r shadow-sm
        ${isExpanded ? "w-[220px]" : "w-[65px]"}
        ${
          darkMode
            ? "bg-slate-950 border-slate-800 text-gray-300"
            : "bg-white border-gray-200 text-gray-500"
        }
      `}
    >
      {/* MENU */}
      <nav className="flex-1 px-2 py-5 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              title={!isExpanded ? item.name : ""}
              className={({ isActive }) => `
                flex items-center gap-3 px-3 py-3
                rounded-xl font-semibold text-lg
                transition-all duration-200

                ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20"
                    : darkMode
                      ? "text-gray-400 hover:bg-slate-800 hover:text-white"
                      : "text-gray-500 hover:bg-indigo-50 hover:text-indigo-700"
                }

                ${!isExpanded ? "justify-center px-2" : ""}
              `}
            >
              <Icon className="text-lg shrink-0" />

              {isExpanded && (
                <span className="whitespace-nowrap">
                  {item.name}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* COLLAPSE BUTTON */}
      <div
        className={`p-3 border-t ${
          darkMode ? "border-slate-800" : "border-gray-200"
        }`}
      >
        <button
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          className={`
            w-full flex items-center justify-center gap-3
            py-2.5 rounded-xl transition-all duration-200

            ${
              darkMode
                ? "bg-slate-800 text-gray-300 hover:bg-slate-700"
                : "bg-gray-100 text-gray-600 hover:bg-indigo-100 hover:text-indigo-700"
            }
          `}
        >
          {isExpanded ? <FaChevronLeft /> : <FaChevronRight />}

          {isExpanded && (
            <span className="text-lg font-semibold">
              Collapse Sidebar
            </span>
          )}
        </button>
      </div>
    </aside>
  );
}
