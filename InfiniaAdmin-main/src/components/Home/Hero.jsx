import axios from "axios";
import React, { useEffect, useState } from "react";

const Hero = ({ darkMode }) => {
  const [hero, setHero] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // FETCH HERO DATA
  const fetchHero = async () => {
    try {
      const res = await axios.get(
        "https://infiniaback.onrender.com/hero"
      );

      setHero(res.data.data[0]);
    } catch (error) {
      console.log(error.message);
      alert("Unable to fetch Hero data!");
    } finally {
      setLoading(false);
    }
  };

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setHero((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // UPDATE HERO DATA
  const handleUpdate = async () => {
    if (!hero._id) {
      alert("Hero data not found!");
      return;
    }

    try {
      setSaving(true);

      const res = await axios.patch(
        `https://infinia-backend.onrender.com/hero/update/${hero._id}`,
        hero
      );

      alert(res.data.msg);
    } catch (error) {
      console.log(error);
      alert("Unable to update Hero section!");
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    fetchHero();
  }, []);

  // THEME STYLES
  const page = darkMode
    ? "bg-slate-950 text-white"
    : "bg-slate-50 text-slate-900";

  const card = darkMode
    ? "bg-slate-900 border-slate-800"
    : "bg-white border-slate-200";

  const muted = darkMode
    ? "text-slate-400"
    : "text-slate-500";

  const inputStyle = `
    w-full min-w-0 rounded-xl border px-4 py-3
    text-sm outline-none transition-all duration-300
    focus:ring-2 focus:ring-indigo-500/30
    focus:border-indigo-500
    ${
      darkMode
        ? "bg-slate-800 border-slate-700 text-white placeholder-slate-500"
        : "bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400"
    }
  `;

  const updateButton = `
    w-full flex items-center justify-center gap-2
    px-5 py-3 rounded-xl text-sm font-semibold text-white
    bg-gradient-to-r from-blue-600 to-violet-600
    hover:from-blue-700 hover:to-violet-700
    shadow-lg shadow-indigo-500/20
    transition-all duration-300
    hover:-translate-y-0.5
    active:scale-95
    cursor-pointer
    disabled:opacity-50 disabled:cursor-not-allowed
  `;

  // STATISTICS DATA
  const stats = [
    {
      label: "First",
      number: "num1",
      description: "num1Des",
      icon: "★",
      color: "blue",
    },
    {
      label: "Second",
      number: "num2",
      description: "num2Des",
      icon: "◆",
      color: "violet",
    },
    {
      label: "Third",
      number: "num3",
      description: "num3Des",
      icon: "♣",
      color: "emerald",
    },
    {
      label: "Fourth",
      number: "num4",
      description: "num4Des",
      icon: "✦",
      color: "orange",
    },
  ];

  const iconColors = {
    blue: "bg-blue-500/10 text-blue-500",
    violet: "bg-violet-500/10 text-violet-500",
    emerald: "bg-emerald-500/10 text-emerald-500",
    orange: "bg-orange-500/10 text-orange-500",
  };

  // LOADING
  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${page}`}>
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className={muted}>Loading website content...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen w-full p-4 md:p-6 lg:p-8 transition-colors duration-300 ${page}`}>


      {/* HERO SECTION */}

      <section className={`${card} border rounded-2xl shadow-sm mb-8 overflow-hidden`}>

        {/* SECTION HEADER */}

        <div className="px-5 md:px-7 py-5 border-b border-inherit flex items-center gap-3">

          <div className="w-11 h-11 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center text-2xl">
            ✨
          </div>

          <div>
            <h2 className="text-lg md:text-xl font-bold">
              Hero Section
            </h2>

            <p className={`text-xs mt-1 ${muted}`}>
              Manage your homepage heading and description.
            </p>
          </div>

        </div>


        {/* HERO FORM */}

        <div className="p-5 md:p-7">

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

            {/* TITLE */}

            <div>
              <label className="block text-sm font-semibold mb-3">
                📄 Title
              </label>

              <textarea
                name="title"
                rows="4"
                placeholder="Enter hero title"
                className={`${inputStyle} resize-none`}
                value={hero.title || ""}
                onChange={handleChange}
              />
            </div>


            {/* SUBTITLE */}

            <div>
              <label className="block text-sm font-semibold mb-3">
                💻 Subtitle
              </label>

              <textarea
                name="subTitle"
                rows="4"
                placeholder="Enter hero subtitle"
                className={`${inputStyle} resize-none`}
                value={hero.subTitle || ""}
                onChange={handleChange}
              />
            </div>


            {/* BUTTON TEXT */}

            <div>
              <label className="block text-sm font-semibold mb-3">
                🖱️ Button Text
              </label>

              <input
                type="text"
                name="buttonText"
                placeholder="Enter button text"
                className={inputStyle}
                value={hero.buttonText || ""}
                onChange={handleChange}
              />

              <div className={`mt-4 p-4 rounded-xl border border-dashed ${darkMode ? "border-slate-700 bg-slate-800/50" : "border-slate-300 bg-slate-50"}`}>
                <p className={`text-xs mb-3 ${muted}`}>
                  Button Preview
                </p>

                <button className="px-5 py-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 cursor-pointer">
                  {hero.buttonText || "Button Preview"}
                </button>
              </div>
            </div>


            {/* ACTION */}

            <div className="flex flex-col">

              <label className="block text-sm font-semibold mb-3">
                ⚡ Action
              </label>

              <div className={`flex-1 rounded-xl border flex flex-col items-center justify-center p-5 ${darkMode ? "border-slate-700 bg-slate-800/40" : "border-slate-200 bg-slate-50"}`}>

                <div className="text-3xl mb-3">
                  🚀
                </div>

                <p className={`text-xs mb-5 text-center ${muted}`}>
                  Save your hero section changes.
                </p>

                <button
                  className={updateButton} 
                  onClick={handleUpdate}
                  disabled={saving}
                >
                  {saving ? (
                    <>
                      <span className="animate-spin">◌</span>
                      Updating...
                    </>
                  ) : (
                    <>
                      ↻ Update Hero
                    </>
                  )}
                </button>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* STATS SECTION */}

      <section className={`${card} border rounded-2xl shadow-sm overflow-hidden`}>

        {/* SECTION HEADER */}

        <div className="px-5 md:px-7 py-5 border-b border-inherit flex items-center gap-3">

          <div className="w-11 h-11 rounded-xl bg-violet-500/10 text-violet-500 flex items-center justify-center text-2xl">
            ▥
          </div>

          <div>
            <h2 className="text-lg md:text-xl font-bold">
              Statistics Section
            </h2>

            <p className={`text-xs mt-1 ${muted}`}>
              Update your company's achievements and statistics.
            </p>
          </div>

        </div>


        {/* STATS CARDS */}

        <div className="p-5 md:p-7">

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

            {stats.map((item, index) => (

              <div
                key={item.number}
                className={`rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                  darkMode
                    ? "bg-slate-800/70 border-slate-700 hover:border-indigo-500/50"
                    : "bg-slate-50 border-slate-200 hover:border-indigo-300"
                }`}
              >

                {/* CARD HEADER */}

                <div className="flex items-center gap-3 mb-5">

                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl ${iconColors[item.color]}`}>
                    {item.icon}
                  </div>

                  <div>
                    <h3 className="font-bold text-sm">
                      {item.label}
                    </h3>

                    <p className={`text-xs ${muted}`}>
                      Statistic {index + 1}
                    </p>
                  </div>

                </div>


                {/* NUMBER */}

                <label className={`block text-xs font-semibold mb-2 ${muted}`}>
                  Number / Value
                </label>

                <input
                  type="text"
                  name={item.number}
                  placeholder="Enter number"
                  className={`${inputStyle} mb-4`}
                  value={hero[item.number] || ""}
                  onChange={handleChange}
                />


                {/* DESCRIPTION */}

                <label className={`block text-xs font-semibold mb-2 ${muted}`}>
                  Description
                </label>

                <input
                  type="text"
                  name={item.description}
                  placeholder="Enter description"
                  className={inputStyle}
                  value={hero[item.description] || ""}
                  onChange={handleChange}
                />

              </div>

            ))}

          </div>


          {/* STATS UPDATE BUTTON */}

          <div className="mt-7 flex justify-end">

            <button
              className={`${updateButton} sm:w-auto sm:min-w-52`}
              onClick={handleUpdate}
              disabled={saving}
            >
              {saving ? (
                <>
                  <span className="animate-spin">◌</span>
                  Updating...
                </>
              ) : (
                <>
                  ↻ Update Statistics
                </>
              )}
            </button>

          </div>

        </div>

      </section>


      {/* FOOTER */}

      <div className={`mt-6 text-center text-xs ${muted}`}>
        © {new Date().getFullYear()} Infinia Admin Panel. All rights reserved.
      </div>

    </div>
  );
};

export default Hero;