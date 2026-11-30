
import React from "react";
import {
  FiGlobe,
  FiTarget,
  FiLayers,
  FiBriefcase,
  FiBookOpen,
  FiMessageSquare,
  FiArrowUpRight,
  FiCheckCircle,
  FiCompass,
} from "react-icons/fi";

export default function Dashboard({ darkMode }) {

  // THEME STYLES

  const pageStyle = darkMode
    ? "bg-slate-950 text-white"
    : "bg-slate-50 text-slate-900";

  const cardStyle = darkMode
    ? "bg-slate-900 border-slate-800"
    : "bg-white border-slate-200";

  const mutedStyle = darkMode
    ? "text-slate-400"
    : "text-slate-500";


  // COMPANY INFORMATION

  const companySections = [

    {
      title: "Our Offerings",
      description:
        "Explore the services and solutions presented by Infinia.",
      icon: <FiLayers />,
      color: "from-blue-500 to-indigo-600",
    },

    {
      title: "Our Expertise",
      description:
        "Discover Infinia's areas of knowledge, capabilities and expertise.",
      icon: <FiBriefcase />,
      color: "from-purple-500 to-pink-600",
    },

    {
      title: "Company Overview",
      description:
        "Learn about Infinia, its background and company information.",
      icon: <FiGlobe />,
      color: "from-emerald-400 to-teal-600",
    },

    {
      title: "Latest Insights",
      description:
        "Read articles, updates and information shared through Infinia's blog.",
      icon: <FiBookOpen />,
      color: "from-orange-400 to-red-500",
    },

    {
      title: "Client Experiences",
      description:
        "Explore testimonials and feedback shared by clients.",
      icon: <FiMessageSquare />,
      color: "from-cyan-500 to-blue-600",
    },

    {
      title: "Our Direction",
      description:
        "Get an overview of the company's areas of focus and professional direction.",
      icon: <FiCompass />,
      color: "from-violet-500 to-purple-600",
    },

  ];


  return (

    <div
      className={`min-h-screen w-full p-4 md:p-6 lg:p-8 transition-colors duration-300 ${pageStyle}`}
    >


      {/* HEADER */}

      <div className="mb-8">

        <div className="flex items-center gap-2 mb-3">

          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>

          <span className="text-xs font-bold text-indigo-500 uppercase tracking-[3px]">
            Company Overview
          </span>

        </div>

        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
          Welcome to Infinia
          <span className="text-indigo-500">.</span>
        </h1>

        <p className={`mt-3 text-sm md:text-base max-w-2xl ${mutedStyle}`}>
          Discover Infinia, explore its offerings, understand its expertise
          and stay connected with the latest company updates.
        </p>

      </div>



      {/* HERO BANNER */}

      <section className="relative overflow-hidden rounded-3xl mb-8">

        <div className="absolute inset-0 bg-gradient-to-br from-blue-700 via-indigo-700 to-violet-800"></div>

        {/* Decorative Elements */}

        <div className="absolute -top-24 -right-20 w-80 h-80 rounded-full bg-white/10 blur-3xl"></div>

        <div className="absolute -bottom-32 right-1/3 w-72 h-72 rounded-full bg-violet-300/20 blur-3xl"></div>


        <div className="relative z-10 p-7 md:p-12 lg:p-14">

          <div className="max-w-3xl">

            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold mb-6">

              <FiCheckCircle />

              INFINIA COMPANY PROFILE

            </span>


            <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">

              Discover More.
              <br />

              Explore Infinia.

            </h2>


            <p className="text-blue-100 text-sm md:text-base mt-5 leading-7 max-w-xl">

              A central place to explore Infinia's company information,
              offerings, expertise, insights and client experiences.

            </p>


            <div className="flex flex-wrap gap-3 mt-8">

              <div className="px-5 py-3 rounded-xl bg-white text-indigo-700 font-semibold text-sm flex items-center gap-2">

                <FiGlobe />

                About Infinia

              </div>

              <div className="px-5 py-3 rounded-xl bg-white/10 border border-white/20 text-white font-semibold text-sm flex items-center gap-2">

                <FiLayers />

                Our Offerings

              </div>

            </div>

          </div>

        </div>

      </section>



      {/* ABOUT INFINIA */}

      <section className={`${cardStyle} border rounded-2xl p-6 md:p-8 mb-8`}>

        <div className="flex items-center gap-3 mb-6">

          <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center text-2xl">

            <FiGlobe />

          </div>

          <div>

            <h2 className="text-xl font-bold">
              About Infinia
            </h2>

            <p className={`text-xs mt-1 ${mutedStyle}`}>
              Getting to know the company
            </p>

          </div>

        </div>


        <p className={`text-sm md:text-base leading-8 ${mutedStyle}`}>

          Infinia's company profile brings together its introduction,
          offerings, areas of expertise and other important information.
          Through its website, visitors can explore the company's
          information, read published articles and discover experiences
          shared through client testimonials.

        </p>


        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-7">


          <div className={`p-5 rounded-xl ${darkMode ? "bg-slate-800" : "bg-indigo-50"}`}>

            <FiTarget className="text-indigo-500 text-2xl mb-3" />

            <h3 className="font-bold text-sm">
              Company Introduction
            </h3>

            <p className={`text-xs mt-2 leading-6 ${mutedStyle}`}>
              Explore the background and introduction of Infinia.
            </p>

          </div>


          <div className={`p-5 rounded-xl ${darkMode ? "bg-slate-800" : "bg-purple-50"}`}>

            <FiLayers className="text-purple-500 text-2xl mb-3" />

            <h3 className="font-bold text-sm">
              Services & Offerings
            </h3>

            <p className={`text-xs mt-2 leading-6 ${mutedStyle}`}>
              Understand the offerings presented by the company.
            </p>

          </div>


          <div className={`p-5 rounded-xl ${darkMode ? "bg-slate-800" : "bg-emerald-50"}`}>

            <FiBriefcase className="text-emerald-500 text-2xl mb-3" />

            <h3 className="font-bold text-sm">
              Professional Expertise
            </h3>

            <p className={`text-xs mt-2 leading-6 ${mutedStyle}`}>
              Discover the expertise and capabilities highlighted by Infinia.
            </p>

          </div>


        </div>

      </section>



      {/* EXPLORE INFINIA */}

      <section className="mb-8">


        <div className="mb-6">

          <h2 className="text-xl md:text-2xl font-bold">
            Explore Infinia
          </h2>

          <p className={`text-sm mt-2 ${mutedStyle}`}>
            Get familiar with different areas of the company's website.
          </p>

        </div>


        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">


          {companySections.map((item, index) => (

            <div
              key={index}
              className={`${cardStyle} border rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}
            >

              <div className="flex items-center justify-between mb-5">

                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} text-white flex items-center justify-center text-xl shadow-lg`}
                >

                  {item.icon}

                </div>


                <FiArrowUpRight className="text-indigo-500 text-xl" />

              </div>


              <h3 className="font-bold text-lg mb-2">
                {item.title}
              </h3>


              <p className={`text-sm leading-6 ${mutedStyle}`}>
                {item.description}
              </p>


              <div className="mt-5 pt-4 border-t border-slate-500/20">

                <span className="text-xs font-semibold text-indigo-500">
                  INFINIA
                </span>

              </div>


            </div>

          ))}


        </div>

      </section>



      {/* CLOSING SECTION */}

      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-700 p-7 md:p-10">

        <div className="relative z-10 max-w-2xl">

          <h2 className="text-2xl md:text-3xl font-bold text-white">
            Thank You for Exploring Infinia.
          </h2>

          <p className="text-indigo-100 text-sm md:text-base mt-3 leading-7">

            Explore the company's information, discover its offerings
            and stay updated with the latest content from Infinia.

          </p>

        </div>

        <div className="absolute -right-10 -bottom-20 text-[200px] text-white/10 font-bold select-none">

          I

        </div>

      </section>



      {/* FOOTER */}

      <footer className={`mt-8 pt-6 border-t border-slate-500/20 text-center ${mutedStyle}`}>

        <h3 className="font-bold text-lg text-indigo-500 tracking-widest">
          INFINIA
        </h3>

        <p className="text-xs mt-2">
          © {new Date().getFullYear()} Infinia. All rights reserved.
        </p>

        <p className="text-xs mt-1">
          Company Overview
        </p>

      </footer>


    </div>

  );

}