
import React from "react";
import { NavLink } from "react-router-dom";

import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { RiDashboardFill } from "react-icons/ri";
import { IoHome } from "react-icons/io5";
import { LiaBlogSolid } from "react-icons/lia";
import { SiAboutdotme } from "react-icons/si";
import { TbBrandSafari } from "react-icons/tb";
import { MdOutlineEventSeat } from "react-icons/md";
import { MdProductionQuantityLimits } from "react-icons/md";

export default function Sidebar({
  darkMode,
  isExpanded,
  setIsExpanded
}) {

  const toggleSidebar = () => {
    setIsExpanded(!isExpanded);
  };

  const menuItems = [
    {
      name: "DASHBOARD",
      icon: <RiDashboardFill size={20} />,
      path: "/"
    },
    {
      name: "HOME",
      icon: <IoHome size={20} />,
      path: "/home"
    },
    {
      name: "BLOG",
      icon: <LiaBlogSolid size={20} />,
      path: "/blog"
    },
    {
      name: "ABOUT",
      icon: <SiAboutdotme size={20} />,
      path: "/about"
    },
    {
      name: "BRAND",
      icon: <TbBrandSafari size={20} />,
      path: "/brand"
    },
    {
      name: "EVENTS",
      icon: <MdOutlineEventSeat size={20} />,
      path: "/event"
    },
    {
      name: "PRODUCTS",
      icon: <MdProductionQuantityLimits size={20} />,
      path: "/product"
    },
  ];

  return (
    <aside
      className={`
        fixed left-0 top-[90px]
        h-[calc(100vh-90px)]
        ${isExpanded ? "w-[250px]" : "w-[75px]"}
        transition-all duration-500
        z-40 shadow-lg

        ${
          darkMode
            ? "bg-slate-950 text-gray-200 border-r border-slate-700"
            : "bg-white text-gray-700 border-r border-gray-200"
        }
      `}
    >

      <div className="px-3 pt-15">

        {menuItems.map((item) => (

          <NavLink
            to={item.path}
            key={item.name}
            title={!isExpanded ? item.name : ""}
            className={({ isActive }) => `
              flex items-center gap-3
              mt-3 p-3 rounded-xl
              cursor-pointer
              transition-all duration-300

              ${
                isActive
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20"
                  : darkMode
                    ? "text-gray-300 hover:bg-indigo-500/20 hover:text-indigo-300"
                    : "text-gray-700 hover:bg-indigo-50 hover:text-indigo-600"
              }

              ${!isExpanded ? "justify-center" : ""}
            `}
          >

            <span className="text-xl shrink-0">
              {item.icon}
            </span>

            {isExpanded && (
              <span className="text-sm font-bold tracking-wide whitespace-nowrap">
                {item.name}
              </span>
            )}

          </NavLink>

        ))}

      </div>

      {/* Bottom Collapse Button */}

      <div className="absolute bottom-4 left-0 w-full px-3">

        <button
          onClick={toggleSidebar}
          title={isExpanded ? "Close Sidebar" : "Open Sidebar"}
          className={`
            flex items-center
            ${isExpanded ? "justify-start gap-3 px-3" : "justify-center"}
            w-full h-11 rounded-xl
            shadow-lg
            bg-indigo-600 text-white
            hover:bg-indigo-700
            hover:scale-[1.02]
            transition-all duration-300
            cursor-pointer
          `}
        >

          {isExpanded ? (
            <>
              <FaChevronLeft />
              <span className="text-sm font-semibold whitespace-nowrap">
                Close Sidebar
              </span>
            </>
          ) : (
            <FaChevronRight />
          )}

        </button>

      </div>

    </aside>
  );
}
